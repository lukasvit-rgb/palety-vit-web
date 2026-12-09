// 3D předmět do úvodu stránky: EUR paleta (EPAL 1200 × 800 × 144 mm), na ní ohrádka 200 mm s panty.
// Stejné textury a skladba jako 3D paleta (pallet3d.js). Jednotka: 1 = 100 mm.
// Osa x = délka, z = šířka (k divákovi), y = výška. Kóty kreslí SVG přes plátno.
import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';
import { RoundedBoxGeometry } from './RoundedBoxGeometry.js';

const TEX = (f) => new URL('../tex/' + f, import.meta.url).href;
const SVG = 'http://www.w3.org/2000/svg';

export function mount(canvas, svg, opts = {}) {
  if (opts.jednorazova) opts = { ...opts, epal: false };
  const typ = opts.typ || 'ohradka', SCENA = opts.fit || ['stoh', 'vykup', 'oprava'].includes(typ);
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
  key.shadow.mapSize.set(SCENA && !opts.fit ? 1024 : 2048, SCENA && !opts.fit ? 1024 : 2048);
  const SS = typ === 'tridy' || typ === 'stohy' ? 30 : 12; // rozsah stínu
  Object.assign(key.shadow.camera, { left: -SS, right: SS, top: SS, bottom: -SS, near: 1, far: 80 });
  key.shadow.bias = -0.0004; key.shadow.radius = 4;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xfff0e0, 0.9); rim.position.set(10, 7, -12); scene.add(rim);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: 0.55 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  const loader = new THREE.TextureLoader();
  // po načtení obrázku se dokreslí opotřebené varianty textur (viz opotreb)
  const cekaji = new Map();
  const tex = (f, wrap) => {
    const t = loader.load(TEX(f), () => { dirty = true; (cekaji.get(t) || []).forEach((fn) => fn()); cekaji.delete(t); });
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  };
  const T = { a: tex('board_a.jpg'), b: tex('board_b.jpg'), end: tex('board_end.jpg'), chip: tex('block_chip.jpg', true), center: tex('block_center.jpg') };
  const std = (map, rough = 0.82, color = 0xf7ead2) => { const m = new THREE.MeshStandardMaterial({ map, roughness: rough, metalness: 0, color }); m.userData.drevo = true; return m; };
  const M = { chip: std(T.chip, 0.95), center: std(T.center, 0.95) };
  const headMat = new THREE.MeshStandardMaterial({ color: 0x4a4744, roughness: 0.55, metalness: 0.6 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x8e9196, roughness: 0.35, metalness: 0.85 });
  const zinc = new THREE.MeshStandardMaterial({ color: 0xc3c6ca, roughness: 0.42, metalness: 0.75 });

  // --- odstíny dřeva: každé prkno má vlastní barvu, zešednutí, skvrny a suky (podle fotek tříd Top, A, B) ---
  const nahoda = (seed) => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const rnd = nahoda(opts.seed ?? 11);
  const TONY = {
    top: { barvy: ['#fff7ea', '#fdf1dc', '#fbecd2'], sed: 0.0, skvrny: 0.06, suky: 2, konce: 0.0 },
    svetla: { barvy: ['#f6e6c8', '#eedbb8', '#f9ecd4', '#e6d0aa', '#f1dfc0'], sed: 0.08, skvrny: 0.2, suky: 4, konce: 0.12 },
    pouzita: { barvy: ['#dcc6a2', '#cfb690', '#e4d2b0', '#c4a985', '#d5be9a'], sed: 0.26, skvrny: 0.36, suky: 5, konce: 0.14 },
    tmava: { barvy: ['#b89a7e', '#a88a6e', '#c2a588', '#9c7f66', '#b09276', '#a4866c'], sed: 0.46, skvrny: 0.6, suky: 5, konce: 0.2 },
  };
  TONY.mix = { mix: [TONY.svetla, TONY.pouzita, TONY.tmava, TONY.pouzita] };
  const vyberTon = (ton) => { const t = typeof ton === 'string' ? TONY[ton] : ton; return t && t.mix ? t.mix[Math.floor(rnd() * t.mix.length)] : t; };
  const kopie = new Map(); // textura z plátna -> její klony (po dokreslení se musí znovu nahrát)
  const klon = (t) => { const m = t.clone(); if (kopie.has(t)) kopie.get(t).push(m); return m; };
  // klon nahrát do grafiky, až má základ obrázek (jinak three každý snímek varuje, že nemá data)
  const oziv = (m, t) => { if (t.image) m.needsUpdate = true; else { if (!cekaji.has(t)) cekaji.set(t, []); cekaji.get(t).push(() => (m.needsUpdate = true)); } };
  // opotřebená textura: základ × barva prkna, zešednutí, tmavé skvrny po délce vláken, špinavé konce, suky, odřeniny
  function opotreb(base, ton, blok) {
    ton = vyberTon(ton); if (!ton) return base;
    const cv = document.createElement('canvas'); cv.width = cv.height = 4;
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = base.wrapS; t.wrapT = base.wrapT;
    kopie.set(t, []);
    const seed = Math.floor(rnd() * 1e9), barva = ton.barvy[Math.floor(rnd() * ton.barvy.length)];
    const c0 = cv.getContext('2d'); c0.fillStyle = barva; c0.fillRect(0, 0, 4, 4);
    const kresli = () => {
      const img = base.image, r = nahoda(seed);
      const w = (cv.width = Math.min(1024, img.width)), h = (cv.height = Math.max(8, Math.round(img.height * w / img.width)));
      const c = cv.getContext('2d');
      c.drawImage(img, 0, 0, w, h);
      c.globalCompositeOperation = 'multiply'; c.fillStyle = barva; c.fillRect(0, 0, w, h);
      if (ton.sed) { c.globalCompositeOperation = 'color'; c.globalAlpha = ton.sed; c.fillStyle = '#8b8782'; c.fillRect(0, 0, w, h); c.globalAlpha = 1; }
      const skvrna = (x, y, rx, ry, barva2, a) => {
        const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, barva2.replace('A', a)); g.addColorStop(1, barva2.replace('A', 0));
        c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore();
      };
      // žádné měkké tmavé fleky ani černé suky (vypadají jako ohořelé): stáří dělají léta, zešednutí a drobná špína
      const s = ton.skvrny;
      const pruh = (x, y, len, tl, barva2, a) => {
        const g = c.createLinearGradient(x, 0, x + len, 0); g.addColorStop(0, barva2.replace('A', 0)); g.addColorStop(0.2, barva2.replace('A', a)); g.addColorStop(0.8, barva2.replace('A', a)); g.addColorStop(1, barva2.replace('A', 0));
        c.fillStyle = g; c.fillRect(x, y, len, tl);
      };
      // velké, sotva znatelné změny odstínu po délce
      c.globalCompositeOperation = 'multiply';
      for (let i = 0; i < 3; i++) skvrna(r() * w, r() * h, w * (0.2 + r() * 0.25), h * (blok ? 0.7 : 2), 'rgba(150,128,106,A)', 0.08 + 0.3 * s);
      if (!blok) {
        // léta: tenké tmavší a světlejší proužky po délce vláken
        const pocet = Math.round(16 + 130 * s);
        for (let i = 0; i < pocet; i++) {
          const svetly = r() < 0.42, len = w * (0.06 + r() * 0.4);
          c.globalCompositeOperation = svetly ? 'screen' : 'multiply';
          pruh(r() * (w + len) - len, r() * h, len, 1 + r() * h * 0.022, svetly ? 'rgba(206,198,186,A)' : 'rgba(132,112,94,A)', (svetly ? 0.08 : 0.1) + r() * 0.36 * s);
        }
        c.globalCompositeOperation = 'multiply';
        // zašlé konce prken, jen lehce
        if (ton.konce) [0, w].forEach((x) => skvrna(x, h / 2, w * (0.012 + r() * 0.02), h * 1.2, 'rgba(128,108,90,A)', ton.konce + r() * 0.1));
        // suky: malé, hnědé, s jasným okrajem
        for (let i = 0; i < ton.suky; i++) {
          if (r() < 0.5) continue;
          const x = r() * w, y = h * (0.2 + r() * 0.6), rr = h * (0.035 + r() * 0.04);
          const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(150,104,68,0.75)'); g.addColorStop(0.7, 'rgba(164,120,82,0.6)'); g.addColorStop(1, 'rgba(164,120,82,0)');
          c.save(); c.translate(x, y); c.scale(rr * 1.5, rr); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore();
        }
        // světlé odřeniny po délce
        c.globalCompositeOperation = 'screen';
        for (let i = 0; i < 5 * s; i++) skvrna(r() * w, r() * h, w * (0.03 + r() * 0.08), h * (0.05 + r() * 0.12), 'rgba(236,226,208,A)', 0.12 + r() * 0.12);
      }
      // drobná špína
      c.globalCompositeOperation = 'multiply'; c.fillStyle = '#6a5848';
      for (let i = 0; i < (blok ? 160 : 260) * s; i++) { c.globalAlpha = 0.08 + r() * 0.2; const d = 1 + r() * 1.6; c.fillRect(r() * w, r() * h, d * (blok ? 1 : 2), d); }
      c.globalAlpha = 1;
      c.globalCompositeOperation = 'source-over';
      [t, ...kopie.get(t)].forEach((x) => (x.needsUpdate = true)); dirty = true;
    };
    if (base.image) kresli(); else { if (!cekaji.has(base)) cekaji.set(base, []); cekaji.get(base).push(kresli); }
    return t;
  }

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
  const woodMat = (t, len, w) => { const m = klon(t); m.wrapS = m.wrapT = THREE.ClampToEdgeWrapping; m.repeat.set(1 / len, -1 / w); m.offset.set(0.5, 0.5); oziv(m, t); return std(m); };
  const sideMat = (t, len) => { const m = klon(t); m.wrapS = m.wrapT = THREE.ClampToEdgeWrapping; m.repeat.set(1 / len, 0.6); m.offset.set(0.5, 0.2); oziv(m, t); const mat = std(m); mat.color.setHex(0xe9dcc4); return mat; };
  let bezSrazu = false; // jednorázová paleta nemá sražené rohy prken
  let tonPrken = null;  // odstín právě stavěné palety (null = čisté nové dřevo)
  function board(len, w, h, alongX, src, pos, worldCuts = []) {
    if (bezSrazu) worldCuts = [];
    if (tonPrken) src = opotreb(src, tonPrken);
    const cuts = worldCuts.map(([wx, wz]) => (alongX ? [wx, -wz] : [-wz, -wx]));
    const m = new THREE.Mesh(extrudeXZ(cutShape(len / 2 - 0.018, w / 2 - 0.018, cuts), h, 0.018), [woodMat(src, len, w), sideMat(src, len)]);
    if (!alongX) m.rotation.y = Math.PI / 2;
    m.position.copy(pos); return add(m);
  }
  const H_B = 0.22, H_K = 0.78, sg = Math.sign;
  const VYSKA_PALETY = H_B * 3 + H_K; // 1.44
  const stampTex = loader.load(TEX('stamp_epal.png'), () => (dirty = true)); stampTex.colorSpace = THREE.SRGBColorSpace; stampTex.anisotropy = 8;
  const M_STAMP = new THREE.MeshStandardMaterial({ map: stampTex, transparent: true, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2 });
  // o: ram, epal, jednorazova, horni (počet horních prken), vynechat (index horního prkna, které chybí),
  //    ton (top | svetla | pouzita | tmava | mix), L a W (vlastní rozměr), sloupce: 2 (bez prostřední řady špalíků po délce).
  //    tl (tloušťka všech prken, 1 = 100 mm), sirka (šířka horních prken), sirky (šířky po jednom), cp (CP1), presah, spaliky: 'drevo'.
  // Vrací skupinu, userData.horni = [{z, w}].
  function paleta(o = {}) {
    const PL = o.L ?? L, PW = o.W ?? W, cp3 = !!o.cp3, cp = !!o.cp || cp3;
    // cp3 = chemická paleta CP3 1140 × 1140 × 138 podle listu EPAL: 9 horních prken 18 mm (3 × 120 a 6 × 80 mm),
    //       3 příčná prkna 100 × 22 mm, 9 špalíků 80 × 135 × 80 mm, 3 ližiny 135 × 18 mm ve směru horních prken;
    //       horní prkna a ližiny přesahují špalíky na koncích (špalík 50 mm od kraje, příčné prkno 40 mm).
    // tloušťky prken: ližiny, příčná prkna, horní prkna. tl = jedna tloušťka pro všechna (jednorázové palety podle nosnosti).
    // cp = chemická paleta CP1 podle EPAL: 9 horních prken 18 mm (3 × 100 a 6 × 80 mm), 3 příčná prkna 100 × 22 mm,
    //      špalíky 100 × 145 × 78 mm, 3 ližiny 18 mm; horní prkna a ližiny přesahují špalíky na koncích (40 mm).
    // navrhar: slaky (počet příčných prken = řad špalíků po délce), spalik [délka, šířka] v 1 = 100 mm, tlHorni (síla horních prken)
    // tlSlak, tlLizina: síla svlaků a ližin; sirkaSlak, sirkaLizina: jejich šířka; lizin: počet ližin (řad špalíků); spalik[2]: výška špalíku
    const hS = o.tlLizina ?? o.tl ?? (cp ? 0.18 : H_B), hP = o.tlSlak ?? o.tl ?? H_B, hT = o.tlHorni ?? o.tl ?? (cp ? 0.18 : H_B);
    const hK = o.spalik?.[2] ?? (cp ? 0.8 : H_K); // špalík CP1 je vysoký 80 mm, celá paleta 138 mm
    const bx = o.spalik ? o.spalik[0] : cp3 ? 0.8 : cp ? 1.0 : 1.45, wP = o.sirkaSlak ?? (o.spalik ? o.spalik[0] : cp ? 1.0 : 1.45), pres = o.presah ?? (cp3 ? 0.5 : cp ? 0.4 : 0);
    const g = new THREE.Group(), prev = cur; cur = g; g.userData.horni = []; bezSrazu = !!o.jednorazova && !cp; tonPrken = o.ton || null;
    g.userData.vyska = hS + hK + hP + hT;
    // návrhář: krajní svlak i špalík lícují s čelem palety, rozhoduje ten širší
    const xk = PL / 2 - (o.sirkaSlak ? Math.max(bx, wP) : bx) / 2 - pres;
    const xs = o.slaky ? Array.from({ length: o.slaky }, (_, i) => -xk + (2 * xk * i) / (o.slaky - 1)) : o.sloupce === 2 ? [-xk, xk] : [-xk, 0, xk];
    const sd = o.spalik?.[1];
    const nL = o.lizin ?? 3;
    // návrhář: šířka ližin zvlášť (sirkaLizina), krajní ližina i špalík lícují s bokem palety
    const wLiz = o.sirkaLizina ?? sd, kraj = sd ? Math.max(sd, wLiz) : 0;
    const ROWS = sd ? Array.from({ length: nL }, (_, i) => [-(PW / 2 - kraj / 2) + (i * (PW - kraj)) / (nL - 1), sd, wLiz]) : cp3 ? [[-(PW / 2 - 0.675), 1.35], [0, 1.35], [PW / 2 - 0.675, 1.35]] : cp ? [[-(PW / 2 - 0.725), 1.45], [0, 1.45], [PW / 2 - 0.725, 1.45]] : [[-(PW / 2 - 0.5), 1.0], [0, 1.45], [PW / 2 - 0.5, 1.0]];
    ROWS.forEach(([z, w, wl], i) => board(PL, wl ?? w, hS, true, i === 1 ? T.a : T.b, new THREE.Vector3(0, hS / 2, z), z ? [[-1, sg(z)], [1, sg(z)]] : []));
    // rámová paleta (CP): spodní prkna i napříč pod sloupci špalíků
    if (o.ram) xs.forEach((x, i) => board(PW, wP, hS, false, i % 2 ? T.a : T.b, new THREE.Vector3(x, hS / 2, 0), x ? [[sg(x), -1], [sg(x), 1]] : []));
    const tonB = vyberTon(o.ton);
    // spaliky: 'drevo' = špalíky z masivu (laťová paleta), jinak lisované
    const zakladSpaliku = o.spaliky === 'drevo' ? T.end : T.chip;
    const mChip = tonB ? std(opotreb(zakladSpaliku, tonB, true), 0.95) : o.spaliky === 'drevo' ? std(T.end, 0.9) : M.chip;
    let mCenter = M.center;
    if (tonB) { mCenter = M.center.clone(); mCenter.userData.drevo = true; mCenter.color.multiply(new THREE.Color(tonB.barvy[0])); }
    const yK = hS + hK / 2;
    ROWS.forEach(([z, depth]) => xs.forEach((x) => {
      const corner = z !== 0 && x !== 0; let m;
      if (corner && !o.jednorazova) {
        m = new THREE.Mesh(extrudeXZ(cutShape(0.705, depth / 2 - 0.02, [[sg(x), -sg(z)]]), H_K, 0.02), [mChip, mChip]);
        if (o.epal !== false) {
          const fw = 1.45 - C - 0.08, decal = new THREE.Mesh(new THREE.PlaneGeometry(fw, fw * 312 / 580), M_STAMP);
          decal.position.set(-sg(x) * (C / 2 + 0.02), 0, sg(z) * (depth / 2 + 0.003)); if (z < 0) decal.rotation.y = Math.PI; m.add(decal);
        }
      } else {
        const mark = z === 0 || o.epal === false ? mChip : mCenter;
        m = new THREE.Mesh(new RoundedBoxGeometry(bx, hK, depth, 2, 0.022), [mChip, mChip, mChip, mChip, z > 0 ? mark : mChip, z < 0 ? mark : mChip]);
      }
      m.position.set(x, yK, z); add(m);
    }));
    const yS = hS + hK + hP / 2;
    xs.forEach((x, i) => board(PW, wP, hP, false, i % 2 ? T.a : T.b, new THREE.Vector3(x, yS, 0), x ? [[sg(x), -1], [sg(x), 1]] : []));
    const yT = hS + hK + hP + hT / 2;
    const nTop = o.sirky?.length ?? (cp ? 9 : o.horni ?? Math.max(5, Math.round(PW / 1.6) | 1));
    // jednorázová paleta: všechna horní prkna stejně úzká (100 mm, nebo sirka), bez značky; sirky = šířky prken po jednom
    const sirky = o.sirky ?? (cp3 ? [1.2, 0.8, 0.8, 0.8, 1.2, 0.8, 0.8, 0.8, 1.2] : cp ? [1.0, 0.8, 0.8, 0.8, 1.0, 0.8, 0.8, 0.8, 1.0]
      : Array.from({ length: nTop }, (_, i) => (!o.jednorazova && (i === 0 || i === nTop - 1 || i === (nTop - 1) / 2) ? 1.45 : o.sirka ?? 1.0)));
    const mezera = (PW - sirky.reduce((a, b) => a + b, 0)) / (nTop - 1);
    const headGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.012, 16);
    let zc = -PW / 2;
    sirky.forEach((w, i) => {
      const z = zc + w / 2; zc += w + mezera;
      const okraj = i === 0 || i === nTop - 1;
      g.userData.horni.push({ z, w, okraj, src: i % 2 ? T.b : T.a });
      if (i === o.vynechat || (Array.isArray(o.vynechat) && o.vynechat.includes(i))) return;
      // jine: [index, ton] = jedno vyměněné prkno v jiném odstínu (u třídy B bývá světlejší)
      if (o.jine && o.jine[0] === i) tonPrken = o.jine[1];
      board(PL, w, hT, true, i % 2 ? T.b : T.a, new THREE.Vector3(0, yT, z), okraj ? [[-1, sg(z)], [1, sg(z)]] : []);
      tonPrken = o.ton || null;
      xs.forEach((x) => [[-0.38, -0.25], [0.3, 0.25], [0, 0]].forEach(([dx, dz]) => {
        const h = new THREE.Mesh(headGeo, headMat); h.position.set(x + dx * (bx / 1.45), yT + hT / 2 + 0.006, z + dz * w * 0.7); cur.add(h);
      }));
    });
    cur = prev; bezSrazu = false; tonPrken = null; return g;
  }
  // paleta podle voleb scény. pul: půlpaleta 800 × 600 podle fotky – 7 úzkých prken přes kratší stranu,
  // pod nimi 2 podélníky po delší straně, 6 špalíků, 3 ližiny přes kratší stranu (postaví se otočená o 90°).
  function paletaZVoleb(o) {
    if (!o.pul) return paleta(o);
    const p = paleta({ ...o, L: W, W: L, sloupce: 2, horni: o.horni ?? 7, jednorazova: true, epal: false });
    p.rotation.y = Math.PI / 2; return p;
  }

  // --- ohrádka podle fotky (Marketing/Produktové fotografie): každá stěna ze dvou prken 100 × 20 mm,
  //     v každém rohu jeden pant přes celou výšku: dva pozinkované pásky 45 mm s vylisovanou drážkou,
  //     řada nýtů a článkovaný kloub na hraně ---
  // --- scény ---
  // anim: jednorázový pohyb, když se předmět poprvé objeví (stoh dosedne, paleta přijede, prkno dosedne)
  let vyska = VYSKA_PALETY, anim = null, polomer = null;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  if (typ === 'stoh') {
    const n = opts.kusu ?? 3, posun = [[0, 0], [0.05, 0.012], [-0.04, -0.016], [0.03, 0.01]];
    let horni;
    for (let i = 0; i < n; i++) {
      const p = paleta({ ...opts, ton: opts.tony?.[i] ?? opts.ton }); p.position.set(posun[i % 4][0], i * VYSKA_PALETY, 0); p.rotation.y = posun[i % 4][1]; obj.add(p); horni = p;
    }
    vyska = n * VYSKA_PALETY;
    const y1 = horni.position.y;
    anim = { dur: 900, apply: (t) => { const e = 1 - Math.pow(1 - t, 4); horni.position.y = y1 + (1 - e) * 1.6; } };
  } else if (typ === 'vykup') {
    // použitá paleta, jedno horní prkno chybí; přijede zleva a zastaví se
    const p = paleta({ ...opts, ton: 'tmava' }); obj.add(p);
    const p2 = paleta({ ...opts, ton: 'tmava', vynechat: 3 }); p2.position.y = VYSKA_PALETY; p2.rotation.y = 0.05; p2.position.x = 0.12; obj.add(p2);
    vyska = 2 * VYSKA_PALETY;
    const g = new THREE.Group(); obj.remove(p); obj.remove(p2); g.add(p, p2); obj.add(g); g.rotation.y = 0.18;
    anim = { dur: 1000, apply: (t) => { const e = easeOut(t); g.position.x = -(1 - e) * 3.2; g.rotation.y = 0.18 + (1 - e) * 0.12; } };
  } else if (typ === 'oprava') {
    // stará paleta, chybějící prkno nahradí nové světlé: dosedne shora
    const ix = 3, p = paleta({ ...opts, ton: 'tmava', vynechat: ix }); obj.add(p);
    const b = p.userData.horni[ix], yT = H_B * 2 + H_K + H_B / 2;
    cur = new THREE.Group(); const nove = cur; obj.add(nove);
    board(L, b.w, H_B, true, b.src, new THREE.Vector3(0, yT, b.z), b.okraj ? [[-1, sg(b.z)], [1, sg(b.z)]] : []);
    cur = obj;
    anim = { dur: 1100, apply: (t) => { const e = 1 - Math.pow(1 - t, 4); nove.position.y = (1 - e) * 1.5; nove.rotation.z = (1 - e) * 0.05; } };
  } else if (typ === 'tridy') {
    // tři EUR palety vedle sebe: nová, světlá (A), tmavá (B), šikmo, ať je vidět horní plocha každé
    const tony = opts.tony ?? [null, 'svetla', 'tmava'], krok = [L * 0.98, W * 1.06];
    tony.forEach((ton, i) => {
      const k = i - (tony.length - 1) / 2, p = paleta({ ...opts, ton, jine: ton === 'tmava' ? [1, 'pouzita'] : undefined });
      p.position.set(k * krok[0], 0, k * krok[1]); p.rotation.y = [0.02, -0.03, 0.025][i % 3]; obj.add(p);
    });
    polomer = 0.5 * Math.hypot(L + (tony.length - 1) * krok[0], W + (tony.length - 1) * krok[1]) * 0.69;
  } else if (typ === 'stohy') {
    // několik stohů vedle sebe (dvůr, náklad, roztříděné palety): stohy = [{ x, z, n, ton, tony, rot, vynechat, rovne, … volby palety }]
    // vynechat = chybějící prkna horní palety stohu (číslo nebo pole); poskozene = chybějící prkna po paletách odspodu;
    // jine = [index, ton] vyměněné prkno, nebo pole takových dvojic po paletách (opravené palety)
    let top = 0; const B = [Infinity, -Infinity, Infinity, -Infinity]; // rozsah scény v x a z
    (opts.stohy || []).forEach((s) => {
      const n = s.n ?? 1, PL = s.L ?? L, PW = s.W ?? W; let y = 0;
      for (let i = 0; i < n; i++) {
        const posl = i === n - 1;
        const jine = Array.isArray(s.jine?.[0]) ? s.jine[i % s.jine.length] : s.jine;
        const p = paleta({ ...opts, ...s, jine, ton: s.tony?.[i % s.tony.length] ?? s.ton ?? opts.ton, vynechat: s.poskozene ? s.poskozene[i % s.poskozene.length] : posl ? s.vynechat : undefined });
        const k = s.rovne ? 0.35 : 1;
        p.position.set(s.x + (rnd() - 0.5) * 0.14 * k, y, s.z + (rnd() - 0.5) * 0.1 * k); p.rotation.y = (s.rot ?? 0) + (rnd() - 0.5) * 0.05 * k;
        obj.add(p); y += p.userData.vyska ?? VYSKA_PALETY;
      }
      top = Math.max(top, y);
      B[0] = Math.min(B[0], s.x - PL / 2); B[1] = Math.max(B[1], s.x + PL / 2); B[2] = Math.min(B[2], s.z - PW / 2); B[3] = Math.max(B[3], s.z + PW / 2);
    });
    // scéna se vystředí, ať je kolem ní ze všech stran stejně místa
    obj.position.set(-(B[0] + B[1]) / 2, 0, -(B[2] + B[3]) / 2);
    vyska = top; polomer = 0.5 * Math.hypot(B[1] - B[0], B[3] - B[2], top);
  } else if (typ === 'viko') {
    // paletové víko 1200 × 800 podle fotky: 6 prken 100 × 18 mm na délku, zespodu 3 lišty na šířku; stoh vík
    const n = opts.kusu ?? 5, HL = 0.22, HD = 0.18, VV = HL + HD;
    tonPrken = opts.ton || null;
    const headGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.012, 16);
    for (let i = 0; i < n; i++) {
      const y = i * VV, dx = [0, 0.04, -0.03, 0.02, -0.04][i % 5];
      [-(L / 2 - 0.5), 0, L / 2 - 0.5].forEach((x, k) => board(W - 0.3, 1.0, HL, false, k % 2 ? T.a : T.b, new THREE.Vector3(x + dx, y + HL / 2, 0)));
      const nb = 6, mez = (W - nb) / (nb - 1);
      for (let b = 0; b < nb; b++) {
        const z = -W / 2 + 0.5 + b * (1 + mez);
        board(L, 1.0, HD, true, (b + i) % 2 ? T.a : T.b, new THREE.Vector3(dx, y + HL + HD / 2, z));
        if (i === n - 1) [-(L / 2 - 0.5), 0, L / 2 - 0.5].forEach((x) => [-0.25, 0.25].forEach((dz) => {
          const h = new THREE.Mesh(headGeo, headMat); h.position.set(x + dx, y + VV + 0.006, z + dz); obj.add(h);
        }));
      }
    }
    vyska = n * VV; tonPrken = null;
  } else if (typ === 'gitterbox' || typ === 'mars') {
    // kovové bedny do výkupu, podle produktových fotek (Marketing/Produktové fotografie, 8. 12. 2026)
    // rez: 0 = šedý nátěr, 1 = hodně zrezivělé; plátno s rezavými skvrnami a stékáním
    const R = nahoda((opts.seed ?? 5) * 977), rez = opts.rez ?? 0.3;
    const rezTex = (zaklad, sila) => {
      const cv = document.createElement('canvas'); cv.width = cv.height = 512; const c = cv.getContext('2d');
      c.fillStyle = zaklad; c.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '255,255,255' : '40,40,40'},${0.02 + R() * 0.04})`; c.fillRect(R() * 512, R() * 512, 2 + R() * 30, 1 + R() * 3); }
      // rez: hodně drobných skvrn s nízkou krytím, víc u spodní hrany a u horního lemu, tenké stékance
      const n = Math.round(60 + 420 * sila);
      for (let i = 0; i < n; i++) {
        const u = R(), y = u < 0.35 ? 512 - Math.pow(R(), 2) * 150 : u < 0.5 ? Math.pow(R(), 2) * 70 : R() * 512;
        const x = R() * 512, r = 2 + Math.pow(R(), 3) * 26 * (0.5 + sila), g = c.createRadialGradient(x, y, 0, x, y, r);
        const tone = R() < 0.5 ? '146,86,44' : R() < 0.6 ? '120,70,36' : '168,112,62';
        g.addColorStop(0, `rgba(${tone},${0.18 + 0.4 * sila * R()})`); g.addColorStop(1, `rgba(${tone},0)`);
        c.fillStyle = g; c.beginPath(); c.ellipse(x, y, r * (1 + R()), r, 0, 0, 7); c.fill();
      }
      for (let i = 0; i < 20 * sila; i++) { const x = R() * 512, y = R() * 300; c.fillStyle = `rgba(130,76,38,${0.06 + 0.12 * sila})`; c.fillRect(x, y, 1 + R() * 1.5, 30 + R() * 140); }
      const spod = c.createLinearGradient(0, 512, 0, 380); spod.addColorStop(0, `rgba(128,78,40,${0.35 * sila})`); spod.addColorStop(1, 'rgba(128,78,40,0)');
      c.fillStyle = spod; c.fillRect(0, 380, 512, 132);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
    };
    const kov = (zaklad, sila, rough = 0.62) => new THREE.MeshStandardMaterial({ map: rezTex(zaklad, sila), roughness: rough, metalness: 0.45 });
    const box = (w, h, d, m, x, y, z) => { const b = add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)); b.position.set(x, y, z); return b; };
    if (typ === 'gitterbox') {
      // EPAL gitterbox 1240 × 835 × 970 mm: 4 nohy, dřevěná podlaha, drátěné stěny ok 50 × 50 mm,
      // přední stěna dělená: horní polovina sklopná, na ní a na spodní části plechové štítky
      const H = 9.7, YN = 1.0, Y0 = 1.45, D = 0.5, RW = 0.034;
      const ram = kov('#9ea3a2', rez), drat = kov('#a9adab', rez * 0.8, 0.5), stit = kov('#a4a8a6', rez * 0.7, 0.55);
      // u starého gitterboxu jsou dráty z velké části rezavé (na tenkém drátu by skvrny nebyly vidět)
      const dratRez = new THREE.MeshStandardMaterial({ color: 0x8a5a36, roughness: 0.85, metalness: 0.3 }), dratRez2 = new THREE.MeshStandardMaterial({ color: 0x9d8a74, roughness: 0.7, metalness: 0.4 });
      const dr = () => (R() < rez * 0.45 ? dratRez : R() < rez * 0.6 ? dratRez2 : drat);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => box(1.7, YN, 1.25, ram, sx * (L / 2 - 0.85), YN / 2, sz * (W / 2 - 0.62)));
      box(L, Y0 - YN, W, ram, 0, (YN + Y0) / 2, 0); // spodní rám
      // podlaha z prken (vidět skrz pletivo)
      const prkno = std(opotreb(T.a, 'tmava'), 0.9);
      for (let i = 0; i < 7; i++) box(L - 0.5, 0.18, W / 7 - 0.12, prkno, 0, Y0 + 0.09, -W / 2 + W / 14 + i * W / 7);
      // sloupky v rozích, horní obvodový úhelník
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => box(0.42, H - Y0, 0.42, ram, sx * (L / 2 - 0.21), (H + Y0) / 2, sz * (W / 2 - 0.21)));
      box(L, 0.2, 0.55, ram, 0, H - 0.1, W / 2 - 0.27); box(L, 0.2, 0.55, ram, 0, H - 0.1, -W / 2 + 0.27);
      box(0.55, 0.2, W, ram, L / 2 - 0.27, H - 0.1, 0); box(0.55, 0.2, W, ram, -L / 2 + 0.27, H - 0.1, 0);
      // pletivo: svislé a vodorovné dráty v rovině stěny
      const geoV = new THREE.CylinderGeometry(RW, RW, 1, 6);
      const pletivo = (osa, delka, y1, y2, rovina, odkud = -delka / 2) => {
        // osa 'x' = stěna rovnoběžná s x (podélná), 'z' = čelní
        for (let a = odkud + D / 2; a < odkud + delka; a += D) {
          const m = add(new THREE.Mesh(geoV, dr())); m.scale.y = y2 - y1; m.castShadow = true;
          m.position.set(osa === 'x' ? a : rovina, (y1 + y2) / 2, osa === 'x' ? rovina : a);
        }
        for (let y = y1 + D / 2; y < y2; y += D) {
          const m = add(new THREE.Mesh(geoV, dr())); m.scale.y = delka;
          if (osa === 'x') { m.rotation.z = Math.PI / 2; m.position.set(odkud + delka / 2, y, rovina); }
          else { m.rotation.x = Math.PI / 2; m.position.set(rovina, y, odkud + delka / 2); }
        }
      };
      const VL = L - 0.84, VW = W - 0.84, YM = Y0 + (H - Y0) * 0.47;
      pletivo('x', VL, Y0, H - 0.2, -W / 2 + 0.2);                 // zadní stěna
      box(0.3, H - Y0, 0.12, ram, 0, (H + Y0) / 2, -W / 2 + 0.2);  // zadní středový sloupek
      pletivo('z', VW, Y0, H - 0.2, -L / 2 + 0.2); pletivo('z', VW, Y0, H - 0.2, L / 2 - 0.2);
      // přední stěna: spodní část, kloub, sklopná horní polovina s rámem
      pletivo('x', VL, Y0, YM, W / 2 - 0.16);
      pletivo('x', VL - 0.3, YM + 0.25, H - 0.45, W / 2 - 0.06);
      box(L - 0.6, 0.22, 0.14, ram, 0, YM + 0.12, W / 2 - 0.06); box(L - 0.6, 0.18, 0.14, ram, 0, H - 0.4, W / 2 - 0.06);
      [-1, 1].forEach((sx) => box(0.16, H - YM - 0.5, 0.14, ram, sx * (L / 2 - 0.55), (H + YM) / 2 - 0.15, W / 2 - 0.06));
      const kloub = add(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, L - 0.9, 14), ram)); kloub.rotation.z = Math.PI / 2; kloub.position.set(0, YM, W / 2 - 0.02);
      box(1.9, YM - Y0 - 0.2, 0.06, stit, -L / 2 + 1.5, (YM + Y0) / 2, W / 2 - 0.1);       // štítek dole vlevo
      box(2.6, H - YM - 1.2, 0.06, stit, L / 2 - 2.0, (H + YM) / 2 - 0.15, W / 2 + 0.02);    // plech na klapce vpravo
      box(L - 0.4, 0.5, 0.1, ram, 0, Y0 + 0.1, W / 2 - 0.12);                              // spodní lišta zepředu
      vyska = H;
    } else {
      // MARS bedna: plné plechové stěny se třemi vylisovanými žebry, rohové sloupky z U profilu
      // jdou až na zem (nohy) a nahoře končí uchem s otvorem; velká má navíc dvě ližiny a středovou nohu
      const velka = !opts.mala, H = opts.vyskaBedny ?? (velka ? 6.2 : 6.6), YB = velka ? 1.2 : 0.9;
      const plech = kov('#b1ada2', rez), sloup = kov('#9d9a90', Math.min(1, rez * 1.2)), uvnitr = kov('#8f8c84', Math.min(1, rez * 1.3));
      const T0 = 0.06;
      // dno a stěny
      box(L - 0.4, 0.12, W - 0.4, uvnitr, 0, YB + 0.06, 0);
      const stena = (podel) => [-1, 1].forEach((s) => {
        const w = podel ? L - 0.6 : W - 0.6, x = podel ? 0 : s * (L / 2 - 0.3), z = podel ? s * (W / 2 - 0.3) : 0;
        const st = box(podel ? w : T0, H - YB - 0.3, podel ? T0 : w, plech, x, (H + YB) / 2 - 0.15, z);
        st.material = [plech, plech, plech, plech, plech, plech];
        // horní lem a tři žebra
        const y1 = YB + 0.25, y2 = H - 0.35;
        [y1, y1 + (y2 - y1) / 3, y1 + 2 * (y2 - y1) / 3, y2].forEach((y, i) => {
          const zb = add(new THREE.Mesh(new THREE.CylinderGeometry(i === 3 ? 0.11 : 0.075, i === 3 ? 0.11 : 0.075, w, 10), plech));
          if (podel) { zb.rotation.z = Math.PI / 2; zb.position.set(0, y, z + s * 0.04); } else { zb.rotation.x = Math.PI / 2; zb.position.set(x + s * 0.04, y, 0); }
        });
      });
      stena(true); stena(false);
      // rohové sloupky (U profil) s uchem nahoře
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
        const P = 0.75, x = sx * (L / 2 - P / 2 + 0.05), z = sz * (W / 2 - P / 2 + 0.05);
        box(P, H, 0.08, sloup, x, H / 2, z + sz * (P / 2 - 0.04)); box(0.08, H, P, sloup, x + sx * (P / 2 - 0.04), H / 2, z);
        const ucho = box(0.75, 0.75, 0.08, sloup, x, H + 0.3, z); ucho.rotation.y = Math.atan2(sx, sz);
        const dira = add(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 18), new THREE.MeshStandardMaterial({ color: 0x1d1a17, roughness: 0.9 })));
        dira.rotation.copy(ucho.rotation); dira.rotateX(Math.PI / 2); dira.position.set(x, H + 0.38, z);
      });
      if (velka) {
        const lizina = kov('#7b5a3c', 0.9, 0.8);
        [-1, 1].forEach((sz) => box(L - 1.4, 0.35, 0.9, lizina, 0, 0.175, sz * (W / 2 - 1.0)));
        box(1.0, YB, 1.0, sloup, 0, YB / 2, W / 2 - 0.6); box(1.0, YB, 1.0, sloup, 0, YB / 2, -W / 2 + 0.6);
        box(L - 0.6, 0.3, 0.25, sloup, 0, YB + 0.1, W / 2 - 0.2); box(L - 0.6, 0.3, 0.25, sloup, 0, YB + 0.1, -W / 2 + 0.2);
      } else {
        box(1.6, 0.7, 0.05, kov('#9a8f7c', 0.8), -L / 2 + 1.9, H - 1.25, W / 2 - 0.22); // ražený štítek
      }
      vyska = H + 0.7;
    }
    polomer = 0.5 * Math.hypot(L, W, vyska);
  } else {
    const p = paletaZVoleb(opts); obj.add(p); vyska = p.userData.vyska ?? vyska;
  }
  if (anim) anim.apply(RM ? 1 : 0);
  if (typ === 'ohradka') {
    const y0 = VYSKA_PALETY, H = 2.0, Tl = 0.2, MEZ = 0.025, HP = (H - MEZ) / 2;
    const stena = (w, d, src, pos, podelna, i) => {
      [0, 1].forEach((k) => {
        const zdroj0 = k ? T.b : src, zdroj = opts.tonOhradky ? opotreb(zdroj0, opts.tonOhradky) : zdroj0, t = klon(zdroj); oziv(t, zdroj);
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
    let dist = (narrow ? 40 : 30) * (typ === 'ohradka' ? 1.03 : 0.92) * (Math.max(L, W * 1.2) + 2.6) / 14.6; // +2,6: kóty mají pevný odstup, u malých předmětů potřebují místo
    if (SCENA) {
      // scény v kartách: celý předmět se vejde do plátna v jakémkoli poměru stran
      const vf = camera.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
      dist = (polomer ?? 0.5 * Math.hypot(L, W, vyska)) / Math.sin(Math.min(vf, hf) / 2) * (opts.zoom ?? 0.74);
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
