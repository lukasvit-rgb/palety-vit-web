// 3D předmět do úvodu stránky: EUR paleta (EPAL 1200 × 800 × 144 mm), na ní ohrádka 200 mm s panty.
// Stejné textury a skladba jako 3D paleta (pallet3d.js). Jednotka: 1 = 100 mm.
// Osa x = délka, z = šířka (k divákovi), y = výška. Kóty kreslí SVG přes plátno.
import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';
import { RoundedBoxGeometry } from './RoundedBoxGeometry.js';

const TEX = (f) => new URL('../tex/' + f, import.meta.url).href;
const SVG = 'http://www.w3.org/2000/svg';

export function mount(canvas, svg, opts = {}) {
  const typ = opts.typ || 'ohradka', SCENA = ['stoh', 'vykup', 'oprava'].includes(typ);
  const L = (opts.rozmer?.[0] ?? 1200) / 100, W = (opts.rozmer?.[1] ?? 800) / 100;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dirty = true, visible = false, alive = true;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.86;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.45;
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 200);

  scene.add(new THREE.HemisphereLight(0xfff4e6, 0x2a2420, 0.4));
  const key = new THREE.DirectionalLight(0xfff6ea, 2.1);
  key.position.set(-9, 16, 11); key.castShadow = true;
  key.shadow.mapSize.set(SCENA ? 1024 : 2048, SCENA ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 60 });
  key.shadow.bias = -0.0004; key.shadow.radius = 4;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xfff0e0, 0.9); rim.position.set(10, 7, -12); scene.add(rim);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: 0.55 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  const loader = new THREE.TextureLoader();
  const tex = (f, wrap) => { const t = loader.load(TEX(f), () => (dirty = true)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const T = { a: tex('board_a.jpg'), b: tex('board_b.jpg'), end: tex('board_end.jpg'), chip: tex('block_chip.jpg', true), center: tex('block_center.jpg') };
  const std = (map, rough = 0.82, color = 0xf7ead2) => { const m = new THREE.MeshStandardMaterial({ map, roughness: rough, metalness: 0, color }); m.userData.drevo = true; return m; };
  const M = { chip: std(T.chip, 0.95), center: std(T.center, 0.95) };
  const headMat = new THREE.MeshStandardMaterial({ color: 0x4a4744, roughness: 0.55, metalness: 0.6 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x8e9196, roughness: 0.35, metalness: 0.85 });
  const zinc = new THREE.MeshStandardMaterial({ color: 0xc3c6ca, roughness: 0.42, metalness: 0.75 });

  const obj = new THREE.Group(); scene.add(obj);
  let cur = obj; // kam se právě staví (paleta se staví do vlastní skupiny)
  const add = (m) => { m.castShadow = m.receiveShadow = true; cur.add(m); return m; };

  // --- paleta (stejně jako pallet3d.js) ---
  const C = 0.22;
  function cutShape(l, w, cuts) {
    const has = (a, b) => cuts.some(([x, y]) => x === a && y === b);
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]], dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]], pts = [];
    corners.forEach(([a, b], i) => {
      const X = a * l, Y = b * w, din = dirs[(i + 3) % 4], dout = dirs[i];
      if (has(a, b)) pts.push([X - C * din[0], Y - C * din[1]], [X + C * dout[0], Y + C * dout[1]]); else pts.push([X, Y]);
    });
    const s = new THREE.Shape(); s.moveTo(...pts[0]); pts.slice(1).forEach((q) => s.lineTo(...q)); s.closePath(); return s;
  }
  function extrudeXZ(shape, h, bev) {
    const g = new THREE.ExtrudeGeometry(shape, { depth: h - bev * 2, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 1 });
    g.translate(0, 0, -(h - bev * 2) / 2); g.rotateX(-Math.PI / 2); return g;
  }
  const woodMat = (t, len, w) => { const m = t.clone(); m.wrapS = m.wrapT = THREE.ClampToEdgeWrapping; m.repeat.set(1 / len, -1 / w); m.offset.set(0.5, 0.5); m.needsUpdate = true; return std(m); };
  const sideMat = (t, len) => { const m = t.clone(); m.wrapS = m.wrapT = THREE.ClampToEdgeWrapping; m.repeat.set(1 / len, 0.6); m.offset.set(0.5, 0.2); m.needsUpdate = true; const mat = std(m); mat.color.setHex(0xe9dcc4); return mat; };
  function board(len, w, h, alongX, src, pos, worldCuts = []) {
    const cuts = worldCuts.map(([wx, wz]) => (alongX ? [wx, -wz] : [-wz, -wx]));
    const m = new THREE.Mesh(extrudeXZ(cutShape(len / 2 - 0.018, w / 2 - 0.018, cuts), h, 0.018), [woodMat(src, len, w), sideMat(src, len)]);
    if (!alongX) m.rotation.y = Math.PI / 2;
    m.position.copy(pos); return add(m);
  }
  const H_B = 0.22, H_K = 0.78, sg = Math.sign;
  const VYSKA_PALETY = H_B * 3 + H_K; // 1.44
  // o: ram, epal, vynechat (index horního prkna, které chybí). Vrací skupinu, userData.horni = [{z, w}].
  function paleta(o = {}) {
  const g = new THREE.Group(), prev = cur; cur = g; g.userData.horni = [];
  const xs = [-(L / 2 - 0.725), 0, L / 2 - 0.725];
  const ROWS = [[-(W / 2 - 0.5), 1.0], [0, 1.45], [W / 2 - 0.5, 1.0]];
  ROWS.forEach(([z, w], i) => board(L, w, H_B, true, i === 1 ? T.a : T.b, new THREE.Vector3(0, H_B / 2, z), z ? [[-1, sg(z)], [1, sg(z)]] : []));
  // rámová paleta (CP): spodní prkna i napříč pod sloupci špalíků
  if (o.ram) xs.forEach((x, i) => board(W, 1.45, H_B, false, i % 2 ? T.a : T.b, new THREE.Vector3(x, H_B / 2, 0), x ? [[sg(x), -1], [sg(x), 1]] : []));
  const stampTex = loader.load(TEX('stamp_epal.png'), () => (dirty = true)); stampTex.colorSpace = THREE.SRGBColorSpace; stampTex.anisotropy = 8;
  const M_STAMP = new THREE.MeshStandardMaterial({ map: stampTex, transparent: true, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2 });
  const yK = H_B + H_K / 2;
  ROWS.forEach(([z, depth]) => xs.forEach((x, ix) => {
    const corner = z !== 0 && ix !== 1; let m;
    if (corner) {
      m = new THREE.Mesh(extrudeXZ(cutShape(0.705, depth / 2 - 0.02, [[sg(x), -sg(z)]]), H_K, 0.02), [M.chip, M.chip]);
      if (o.epal !== false) {
        const fw = 1.45 - C - 0.08, decal = new THREE.Mesh(new THREE.PlaneGeometry(fw, fw * 312 / 580), M_STAMP);
        decal.position.set(-sg(x) * (C / 2 + 0.02), 0, sg(z) * (depth / 2 + 0.003)); if (z < 0) decal.rotation.y = Math.PI; m.add(decal);
      }
    } else {
      const mark = z === 0 || o.epal === false ? M.chip : M.center;
      m = new THREE.Mesh(new RoundedBoxGeometry(1.45, H_K, depth, 2, 0.022), [M.chip, M.chip, M.chip, M.chip, z > 0 ? mark : M.chip, z < 0 ? mark : M.chip]);
    }
    m.position.set(x, yK, z); add(m);
  }));
  const yS = H_B + H_K + H_B / 2;
  xs.forEach((x, i) => board(W, 1.45, H_B, false, i % 2 ? T.a : T.b, new THREE.Vector3(x, yS, 0), x ? [[sg(x), -1], [sg(x), 1]] : []));
  const yT = H_B * 2 + H_K + H_B / 2;
  const nTop = Math.max(5, Math.round(W / 1.6) | 1);
  const sirky = Array.from({ length: nTop }, (_, i) => (i === 0 || i === nTop - 1 || i === (nTop - 1) / 2 ? 1.45 : 1.0));
  const mezera = (W - sirky.reduce((a, b) => a + b, 0)) / (nTop - 1);
  const headGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.012, 16);
  let zc = -W / 2;
  sirky.forEach((w, i) => {
    const z = zc + w / 2; zc += w + mezera;
    const okraj = i === 0 || i === nTop - 1;
    g.userData.horni.push({ z, w, okraj, src: i % 2 ? T.b : T.a });
    if (i === o.vynechat) return;
    board(L, w, H_B, true, i % 2 ? T.b : T.a, new THREE.Vector3(0, yT, z), okraj ? [[-1, sg(z)], [1, sg(z)]] : []);
    xs.forEach((x) => [[-0.38, -0.25], [0.3, 0.25], [0, 0]].forEach(([dx, dz]) => {
      const h = new THREE.Mesh(headGeo, headMat); h.position.set(x + dx, yT + H_B / 2 + 0.006, z + dz * w * 0.7); cur.add(h);
    }));
  });
  cur = prev; return g;
  }
  // stará (tmavší, šedší) paleta: dřevěné materiály se naklonují a ztmaví
  const ztmav = (g, hex) => { const c = new THREE.Color(hex); g.traverse((m) => { if (!m.isMesh) return; const f = (x) => { if (!x.userData?.drevo) return x; const n = x.clone(); n.userData.drevo = true; n.color.multiply(c); return n; }; m.material = Array.isArray(m.material) ? m.material.map(f) : f(m.material); }); return g; };
  const STARA = 0xa39180;

  // --- ohrádka podle fotky (Marketing/Produktové fotografie): každá stěna ze dvou prken 100 × 20 mm,
  //     v každém rohu jeden pant přes celou výšku: dva pozinkované pásky 45 mm s vylisovanou drážkou,
  //     řada nýtů a článkovaný kloub na hraně ---
  // --- scény ---
  // anim: jednorázový pohyb, když se předmět poprvé objeví (stoh dosedne, paleta přijede, prkno dosedne)
  let vyska = VYSKA_PALETY, anim = null;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  if (typ === 'stoh') {
    const n = opts.kusu ?? 3, posun = [[0, 0], [0.05, 0.012], [-0.04, -0.016], [0.03, 0.01]];
    let horni;
    for (let i = 0; i < n; i++) {
      const p = paleta(opts); p.position.set(posun[i % 4][0], i * VYSKA_PALETY, 0); p.rotation.y = posun[i % 4][1]; obj.add(p); horni = p;
    }
    vyska = n * VYSKA_PALETY;
    const y1 = horni.position.y;
    anim = { dur: 900, apply: (t) => { const e = 1 - Math.pow(1 - t, 4); horni.position.y = y1 + (1 - e) * 1.6; } };
  } else if (typ === 'vykup') {
    // použitá paleta, jedno horní prkno chybí; přijede zleva a zastaví se
    const p = ztmav(paleta(opts), STARA); obj.add(p);
    const p2 = ztmav(paleta({ ...opts, vynechat: 3 }), STARA); p2.position.y = VYSKA_PALETY; p2.rotation.y = 0.05; p2.position.x = 0.12; obj.add(p2);
    vyska = 2 * VYSKA_PALETY;
    const g = new THREE.Group(); obj.remove(p); obj.remove(p2); g.add(p, p2); obj.add(g); g.rotation.y = 0.18;
    anim = { dur: 1000, apply: (t) => { const e = easeOut(t); g.position.x = -(1 - e) * 3.2; g.rotation.y = 0.18 + (1 - e) * 0.12; } };
  } else if (typ === 'oprava') {
    // stará paleta, chybějící prkno nahradí nové světlé: dosedne shora
    const ix = 3, p = ztmav(paleta({ ...opts, vynechat: ix }), STARA); obj.add(p);
    const b = p.userData.horni[ix], yT = H_B * 2 + H_K + H_B / 2;
    cur = new THREE.Group(); const nove = cur; obj.add(nove);
    board(L, b.w, H_B, true, b.src, new THREE.Vector3(0, yT, b.z), b.okraj ? [[-1, sg(b.z)], [1, sg(b.z)]] : []);
    nove.traverse((m) => { if (m.isMesh) (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => x.color.multiply(new THREE.Color(0xfffaf0))); });
    cur = obj;
    anim = { dur: 1100, apply: (t) => { const e = 1 - Math.pow(1 - t, 4); nove.position.y = (1 - e) * 1.5; nove.rotation.z = (1 - e) * 0.05; } };
  } else {
    obj.add(paleta(opts));
  }
  if (anim) anim.apply(RM ? 1 : 0);
  if (typ === 'ohradka') {
    const y0 = VYSKA_PALETY, H = 2.0, Tl = 0.2, MEZ = 0.025, HP = (H - MEZ) / 2;
    const stena = (w, d, src, pos, podelna, i) => {
      [0, 1].forEach((k) => {
        const t = (k ? T.b : src).clone(); t.needsUpdate = true;
        t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
        t.offset.set(0, k * 0.37 + i * 0.13); t.repeat.set(1, 0.5);
        const face = std(t, 0.85), hrana = std(T.end, 0.9); hrana.color.setHex(0xe6d6ba);
        const mats = podelna ? [hrana, hrana, hrana, hrana, face, face] : [face, face, hrana, hrana, hrana, hrana];
        const m = new THREE.Mesh(new RoundedBoxGeometry(w, HP, d, 2, 0.014), mats);
        m.position.set(pos.x, y0 + HP / 2 + k * (HP + MEZ), pos.z); add(m);
      });
    };
    stena(L, Tl, T.a, new THREE.Vector3(0, 0, W / 2 - Tl / 2), true, 0);
    stena(L, Tl, T.b, new THREE.Vector3(0, 0, -W / 2 + Tl / 2), true, 1);
    stena(Tl, W - 2 * Tl, T.b, new THREE.Vector3(-L / 2 + Tl / 2, 0, 0), false, 2);
    stena(Tl, W - 2 * Tl, T.a, new THREE.Vector3(L / 2 - Tl / 2, 0, 0), false, 3);

    const plech = new THREE.MeshStandardMaterial({ color: 0xa9adb2, roughness: 0.46, metalness: 0.78 });
    const plechTmavy = new THREE.MeshStandardMaterial({ color: 0x8d9196, roughness: 0.5, metalness: 0.75 });
    const nytGeo = new THREE.SphereGeometry(0.03, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    const PW = 0.45, PT = 0.022, PH = H - 0.06, yc = y0 + H / 2, NYTY = [-0.82, -0.5, -0.18, 0.18, 0.5, 0.82];
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
      // pásek na podélné stěně (normála ±z) a na čelní stěně (normála ±x)
      const pasek = (naZ) => {
        const g = new THREE.Group();
        const deska = new THREE.Mesh(new RoundedBoxGeometry(naZ ? PW : PT, PH, naZ ? PT : PW, 2, 0.008), plech);
        deska.castShadow = deska.receiveShadow = true; g.add(deska);
        // vylisovaná drážka uprostřed pásku (dvě žebra)
        [-0.09, 0.09].forEach((o) => {
          const z = new THREE.Mesh(new RoundedBoxGeometry(naZ ? 0.035 : 0.014, PH - 0.12, naZ ? 0.014 : 0.035, 1, 0.006), plechTmavy);
          z.position.set(naZ ? o : sx * 0.012, 0, naZ ? sz * 0.012 : o); g.add(z);
        });
        // nýty ve dvou řadách
        NYTY.forEach((ny, k) => [-0.16, 0.16].forEach((o, j) => {
          if ((k + j) % 2) return;
          const n = new THREE.Mesh(nytGeo, steel);
          if (naZ) { n.rotation.x = sz * Math.PI / 2; n.position.set(o, ny, sz * PT / 2); }
          else { n.rotation.z = -sx * Math.PI / 2; n.position.set(sx * PT / 2, ny, o); }
          g.add(n);
        }));
        if (naZ) g.position.set(sx * (L / 2 - PW / 2 + 0.01), yc, sz * (W / 2 + PT / 2));
        else g.position.set(sx * (L / 2 + PT / 2), yc, sz * (W / 2 - PW / 2 + 0.01));
        obj.add(g);
      };
      pasek(true); pasek(false);
      // článkovaný kloub na hraně: 5 článků s mezerami
      const n = 5, gap = 0.03, cl = (PH - gap * (n - 1)) / n;
      for (let i = 0; i < n; i++) {
        const c = add(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, cl, 18), i % 2 ? plechTmavy : plech));
        c.position.set(sx * (L / 2 + 0.03), yc - PH / 2 + cl / 2 + i * (cl + gap), sz * (W / 2 + 0.03));
      }
    });
    vyska = y0 + H;
  }

  // --- kóty (SVG přes plátno) ---
  const kotyDef = opts.koty === false ? [] : [
    { a: [-L / 2, 0, W / 2], b: [L / 2, 0, W / 2], o: [0, 0, 1.3], t: String(L * 100) },
    { a: [-L / 2, 0, -W / 2], b: [-L / 2, 0, W / 2], o: [-1.3, 0, 0], t: String(W * 100) },
    ...(opts.vyskaKota === false ? [] : [typ === 'ohradka'
      ? { a: [L / 2, VYSKA_PALETY, W / 2], b: [L / 2, vyska, W / 2], o: [1.1, 0, 0.0], t: '200' }
      : { a: [L / 2, 0, W / 2], b: [L / 2, vyska, W / 2], o: [1.1, 0, 0], t: String(Math.round(vyska * 100)) }]),
  ];
  const el = (n, a) => { const e = document.createElementNS(SVG, n); for (const k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; };
  const koty = svg ? kotyDef.map((k) => ({ k,
    p1: el('line', { class: 'k3-pom' }), p2: el('line', { class: 'k3-pom' }), c: el('line', { class: 'k3-cara' }),
    t1: el('line', { class: 'k3-cara' }), t2: el('line', { class: 'k3-cara' }), tx: el('text', { class: 'k3-text', 'text-anchor': 'middle' }) })) : [];
  koty.forEach((o) => (o.tx.textContent = o.k.t));
  const v = new THREE.Vector3();
  let cw = 1, ch = 1;
  const proj = (p) => { v.set(p[0], p[1], p[2]); obj.localToWorld(v); v.project(camera); return [(v.x * 0.5 + 0.5) * cw, (-v.y * 0.5 + 0.5) * ch]; };
  const set = (e, a, b) => { e.setAttribute('x1', a[0].toFixed(1)); e.setAttribute('y1', a[1].toFixed(1)); e.setAttribute('x2', b[0].toFixed(1)); e.setAttribute('y2', b[1].toFixed(1)); };
  function kresliKoty() {
    koty.forEach(({ k, p1, p2, c, t1, t2, tx }) => {
      const A = proj(k.a), B = proj(k.b);
      const add3 = (p, f) => [p[0] + k.o[0] * f, p[1] + k.o[1] * f, p[2] + k.o[2] * f];
      const A2 = proj(add3(k.a, 1)), B2 = proj(add3(k.b, 1)), A3 = proj(add3(k.a, 1.15)), B3 = proj(add3(k.b, 1.15)), A0 = proj(add3(k.a, 0.15)), B0 = proj(add3(k.b, 0.15));
      set(p1, A0, A3); set(p2, B0, B3); set(c, A2, B2);
      // šikmé značky na koncích (architektonický styl)
      const dx = B2[0] - A2[0], dy = B2[1] - A2[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, s = 5;
      const tick = (P) => [[P[0] - (ux + uy) * s, P[1] - (uy - ux) * s], [P[0] + (ux + uy) * s, P[1] + (uy - ux) * s]];
      set(t1, ...tick(A2)); set(t2, ...tick(B2));
      let ang = Math.atan2(dy, dx) * 180 / Math.PI; if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
      const nx = A3[0] - A2[0], ny = A3[1] - A2[1], nl = Math.hypot(nx, ny) || 1;
      const m = [(A2[0] + B2[0]) / 2 + nx / nl * 14, (A2[1] + B2[1]) / 2 + ny / nl * 14];
      tx.setAttribute('x', m[0].toFixed(1)); tx.setAttribute('y', m[1].toFixed(1));
      tx.setAttribute('transform', `rotate(${ang.toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)})`);
    });
  }

  // --- kamera, jemné natočení za myší ---
  let cil = 0, uhel = 0, cilV = 0, uhelV = 0;
  const host = canvas.parentElement;
  const onMove = (e) => { if (RM) return; const r = host.getBoundingClientRect(); cil = ((e.clientX - r.left) / r.width - 0.5) * 0.35; cilV = ((e.clientY - r.top) / r.height - 0.5) * 0.08; dirty = true; };
  const onLeave = () => { cil = 0; cilV = 0; dirty = true; };
  host.addEventListener('pointermove', onMove); host.addEventListener('pointerleave', onLeave);

  function resize() {
    cw = host.clientWidth; ch = host.clientHeight;
    renderer.setSize(cw, ch, false); camera.aspect = cw / ch; camera.updateProjectionMatrix();
    if (svg) svg.setAttribute('viewBox', `0 0 ${cw} ${ch}`);
    dirty = true;
  }
  const ro = new ResizeObserver(resize); ro.observe(host);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; dirty = true; }); io.observe(host);

  let last = performance.now();
  function frame(now) {
    if (!alive) return;
    requestAnimationFrame(frame);
    const dt = Math.min(100, now - last); last = now;
    const k = 1 - Math.exp(-dt / 220);
    const du = cil - uhel, dv = cilV - uhelV;
    if (visible && anim && !RM) {
      if (anim.start == null) anim.start = now + (opts.zpozdeni ?? 0);
      const t = Math.min(1, Math.max(0, (now - anim.start) / anim.dur));
      anim.apply(t); dirty = true; if (t >= 1) anim = null;
    }
    if (!visible || (!dirty && Math.abs(du) < 1e-4 && Math.abs(dv) < 1e-4)) return;
    uhel += du * k; uhelV += dv * k; dirty = false;
    const theta = -0.62 + uhel, phi = 0.46 + uhelV;
    const narrow = camera.aspect < 0.9;
    let dist = (narrow ? 40 : 30) * (typ === 'ohradka' ? 1.03 : 0.92) * Math.max(L, W * 1.2) / 12;
    if (SCENA) {
      // scény v kartách: celý předmět se vejde do plátna v jakémkoli poměru stran
      const vf = camera.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
      dist = 0.5 * Math.hypot(L, W, vyska) / Math.sin(Math.min(vf, hf) / 2) * (opts.zoom ?? 0.74);
    }
    const ty = vyska * 0.42;
    camera.position.set(Math.sin(theta) * Math.cos(phi) * dist, ty + Math.sin(phi) * dist, Math.cos(theta) * Math.cos(phi) * dist);
    camera.lookAt(SCENA ? 0 : 0.6, ty, 0);
    renderer.render(scene, camera);
    kresliKoty();
  }
  requestAnimationFrame(frame);

  return () => {
    alive = false; ro.disconnect(); io.disconnect();
    host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave);
    renderer.dispose(); pmrem.dispose();
    if (svg) svg.replaceChildren();
  };
}
