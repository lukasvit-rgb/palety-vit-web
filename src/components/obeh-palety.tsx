"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* Oběh palety: jedna paleta projede při rolování celý kruh u nás
   (výkup → třídění → oprava → sklad → kamion k vám) a čára oběhu se za ní dokresluje.
   Styl značky „živý výkres“: matné bílé modely s černými obrysy na papíře.
   Při vypnutých animacích nebo bez WebGL zůstane pět zastávek jako obyčejný seznam. */

const NAMES = ["Výkup", "Třídění", "Oprava", "Sklad", "Doprava"];

const STOPS = [
  { n: "01", t: "Vykoupíme i rozbité", d: "Palety, které vám zabírají dvůr, vykoupíme. V okolí Lomničky přijedeme i pro menší množství.", link: "Prodat palety", href: "/vykup-palet/" },
  { n: "02", t: "Roztřídíme u sebe", d: "Každou paletu projdeme ručně a zařadíme do třídy A nebo B. Kvalitu každý měsíc kontroluje nezávislý inspektor.", link: "Jaké jsou třídy", href: "/katalog/eur-paleta/" },
  { n: "03", t: "Opravíme s licencí", d: "Prasklé prkno nebo špalík vyměníme. EUR palety opravujeme s licencí EPAL i UIC.", link: "Opravy palet", href: "/opravene-palety/" },
  { n: "04", t: "30 000 palet skladem", d: "Roztříděné a opravené palety čekají v Lomničce u Tišnova. Můžete si pro ně i přijet.", link: "Vybrat typ palety", href: "/prodej-palet/" },
  { n: "05", t: "Přivezeme, jak jsme se domluvili", d: "Nabídku pošleme nejpozději další pracovní den. Do kamionu naložíme 561 palet na sobě, nebo 756 v zámku.", link: "Poptat palety", href: "/kontakt/" },
];

export function ObehPalety() {
  const sec = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } })();
    if (RM || !gl) { setPlain(true); return; }
    let stop = () => {};
    let alive = true;
    import("three").then((THREE) => {
      if (!alive || !sec.current || !cv.current) return;
      stop = scene3d(THREE, sec.current, cv.current);
    });
    return () => { alive = false; stop(); };
  }, []);

  if (plain) {
    return (
      <section className="bg-sand" data-anchor="obeh">
        <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-12 md:py-28">
          <Head />
          <ol className="mt-12 grid gap-5 md:grid-cols-5">
            {STOPS.map((s) => (
              <li key={s.n} className="rounded-[8px] border border-black/10 bg-white p-5">
                <div className="font-mono text-[14px] text-grey">{s.n}</div>
                <h3 className="mt-2 text-[20px] font-semibold leading-snug">{s.t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-grey">{s.d}</p>
                <Link href={s.href} className="mt-4 inline-flex items-center gap-1.5 font-medium underline underline-offset-4">{s.link} <ArrowRight size={16} strokeWidth={1.5} /></Link>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[18px] text-grey">Až u vás palety doslouží, vykoupíme je zpátky a začne další cyklus.</p>
        </div>
      </section>
    );
  }

  return (
    <section ref={sec} className="obeh" data-anchor="obeh">
      <div className="stick">
        <canvas ref={cv} aria-hidden="true" />
        <div className="obeh-ui mx-auto max-w-[1280px] px-6 md:px-12">
          <div className="obeh-col">
          <Head />
          <div className="obeh-cards">
            {STOPS.map((s, i) => (
              <div key={s.n} className={`obeh-card${i === 0 ? " on" : ""}`} data-i={i}>
                <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.01em]">{s.t}</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-grey">{s.d}</p>
                <Link href={s.href} className={i === 4 ? "mt-5 inline-block rounded-[3px] bg-ink px-5 py-3 font-semibold text-white transition-colors hover:bg-ink-2" : "mt-5 inline-flex items-center gap-1.5 font-medium underline underline-offset-4"}>
                  {s.link} {i < 4 && <ArrowRight size={16} strokeWidth={1.5} />}
                </Link>
              </div>
            ))}
            <div className="obeh-card obeh-end" data-i={5}>
              <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.01em]">Až u vás palety doslouží, vykoupíme je zpátky a začne další cyklus.</h3>
              <Link href="/kontakt/" className="mt-5 inline-block rounded-[3px] bg-ink px-5 py-3 font-semibold text-white transition-colors hover:bg-ink-2">Poptat palety</Link>
            </div>
          </div>
          <nav className="obeh-steps" aria-label="Zastávky paletového cyklu">
            <div className="obeh-line"><i /></div>
            <ol>
              {NAMES.map((n, i) => (
                <li key={n} className={i === 0 ? "on" : ""}><button type="button" data-i={i}>{n}</button></li>
              ))}
            </ol>
          </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

function Head() {
  return (
    <div className="obeh-head">
      <p className="font-mono text-[14px] text-grey">Jak to u nás funguje</p>
      <h2 className="mt-3 text-[clamp(2rem,3.6vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.015em]">Celý paletový cyklus u nás</h2>
    </div>
  );
}

/* ---------------------------------------------------------------- 3D scéna */
// Jednotka: 1 = 100 mm (paleta EUR 12 × 1,44 × 8).
type T3 = typeof import("three");

function scene3d(THREE: T3, section: HTMLElement, canvas: HTMLCanvasElement) {
  const stick = section.querySelector(".stick") as HTMLElement;
  const cards = [...section.querySelectorAll<HTMLElement>(".obeh-card")];
  const steps = [...section.querySelectorAll<HTMLElement>(".obeh-steps li")];
  const lineFill = section.querySelector<HTMLElement>(".obeh-line i")!;
  const jump = (e: Event) => { const b = (e.target as HTMLElement).closest("button"); if (!b) return; const k = +b.dataset.i!; const top = section.getBoundingClientRect().top + scrollY; scrollTo({ top: top + ((k + 0.3) / 5) * (section.offsetHeight - innerHeight), behavior: "smooth" }); };
  section.addEventListener("click", jump);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xf6f3ee, 180, 520);
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 600);
  scene.add(new THREE.AmbientLight(0xffffff, 2.1));
  const key = new THREE.DirectionalLight(0xffffff, 1.3); key.position.set(-60, 120, 80); scene.add(key);

  const INK = 0x231f20;
  const LINE = new THREE.LineBasicMaterial({ color: INK });
  const LINE_SOFT = new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.35 });
  const mat = (c: number) => new THREE.MeshLambertMaterial({ color: c });
  const WHITE = mat(0xf8f5f0), OLD = mat(0xd8cfc1), DARK = mat(0x9c8f7f), NEW = mat(0xfbe9c6);
  const disposables: { dispose: () => void }[] = [];

  const box = (w: number, h: number, d: number, m: import("three").Material, soft = false) => {
    const g = new THREE.BoxGeometry(w, h, d); disposables.push(g);
    const mesh = new THREE.Mesh(g, m);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(g), soft ? LINE_SOFT : LINE);
    mesh.add(e); return mesh;
  };

  // paleta EUR z jednotlivých dílů
  const XS = [-5.275, 0, 5.275], ZS = [-3.275, 0, 3.275], TOPZ = [-3.275, -1.64, 0, 1.64, 3.275], TOPW = [1.45, 1.0, 1.45, 1.0, 1.45];
  function makePallet(m: import("three").Material) {
    const g = new THREE.Group(); const top: import("three").Mesh[] = [];
    ZS.forEach((z) => { const b = box(12, 0.22, 1.45, m); b.position.set(0, 0.11, z); g.add(b); });
    XS.forEach((x) => ZS.forEach((z) => { const b = box(1.45, 0.78, z === 0 ? 1.0 : 1.45, m); b.position.set(x, 0.61, z); g.add(b); }));
    XS.forEach((x) => { const b = box(1.45, 0.22, 8, m); b.position.set(x, 1.11, 0); g.add(b); });
    TOPZ.forEach((z, i) => { const b = box(12, 0.22, TOPW[i], m); b.position.set(0, 1.33, z); g.add(b); top.push(b); });
    return { g, top };
  }

  // stoh palet jako jedno těleso s nakresleným bokem (levné na vykreslení)
  const sideTex = (() => {
    const c = document.createElement("canvas"); c.width = 256; c.height = 32; const x = c.getContext("2d")!;
    x.fillStyle = "#f8f5f0"; x.fillRect(0, 0, 256, 32);
    x.strokeStyle = "#231f20"; x.lineWidth = 2; x.fillStyle = "#cfc5b6";
    // mezery mezi špalíky (tmavší okna), prkna nahoře a dole
    [[18, 108], [138, 228]].forEach(([a, b]) => { x.fillRect(a, 7, b - a, 18); x.strokeRect(a, 7, b - a, 18); });
    x.beginPath(); x.moveTo(0, 1); x.lineTo(256, 1); x.moveTo(0, 31); x.lineTo(256, 31); x.stroke();
    const t = new THREE.CanvasTexture(c); t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; disposables.push(t); return t;
  })();
  function makeStack(n: number) {
    const g = new THREE.BoxGeometry(12, 1.44, 8); g.translate(0, 0.72, 0); disposables.push(g);
    const side = new THREE.MeshLambertMaterial({ map: sideTex.clone() }); side.map!.needsUpdate = true; disposables.push(side);
    const mesh = new THREE.Mesh(g, [side, side, WHITE, WHITE, side, side]);
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), LINE));
    const set = (k: number) => { mesh.scale.y = Math.max(0.0001, k); side.map!.repeat.set(1, Math.max(1, Math.round(k))); mesh.visible = k > 0.05; };
    set(n); return { mesh, set };
  }

  // nápis: svislá deska (labelPlane), nebo položený na podlaze (floorLabel, čte se zvenku kruhu)
  function labelPlane(text: string, w = 22) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 96; const x = c.getContext("2d")!;
    x.fillStyle = "#231f20"; x.font = "600 54px 'IBM Plex Mono', ui-monospace, monospace"; x.textBaseline = "middle"; x.fillText(text, 8, 50);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; disposables.push(t);
    return new THREE.Mesh(new THREE.PlaneGeometry(w, w * 96 / 512), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
  }


  // kruh oběhu, který se dokresluje
  const R = 62, ANG = [0, 1, 2, 3, 4].map((k) => Math.PI / 2 + (k * 2 * Math.PI) / 5);
  const P = (a: number, r = R) => new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r);
  const ringPts: import("three").Vector3[] = [];
  const RN = 400; for (let i = 0; i <= RN; i++) { const a = ANG[0] + (i / RN) * Math.PI * 2; ringPts.push(P(a).setY(0.05)); }
  const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPts); disposables.push(ringGeo);
  const ring = new THREE.Line(ringGeo, new THREE.LineBasicMaterial({ color: INK })); scene.add(ring);
  const ghost = new THREE.Line(ringGeo, new THREE.LineDashedMaterial({ color: INK, dashSize: 1.2, gapSize: 1.6, transparent: true, opacity: 0.28 }));
  ghost.computeLineDistances(); scene.add(ghost);
  // šipky po obvodu
  ANG.forEach((a0) => {
    const a = a0 + 0.62, p = P(a), tang = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a));
    const side = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    const tip = p.clone().add(tang.clone().multiplyScalar(1.6)).setY(0.06);
    const g = new THREE.BufferGeometry().setFromPoints([p.clone().add(side.clone().multiplyScalar(1.2)).setY(0.06), tip, tip, p.clone().add(side.clone().multiplyScalar(-1.2)).setY(0.06)]);
    disposables.push(g); scene.add(new THREE.LineSegments(g, LINE_SOFT));
  });

  // místo pro každou zastávku: orientace „ven z kruhu“
  const place = (k: number, obj: import("three").Object3D, out = 0, along = 0) => {
    const a = ANG[k], o = P(a, R + out), t = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a));
    obj.position.copy(o.add(t.multiplyScalar(along))); obj.rotation.y = -a + Math.PI / 2; scene.add(obj); return obj;
  };
  // 01 výkup: rozházená hromada starých palet
  const pile = new THREE.Group();
  [[0, 0, 0, 0.0, 0.0], [0.6, 1.5, -0.4, 0.06, 0.18], [-0.8, 3.0, 0.5, -0.1, -0.12], [0.3, 4.6, -0.2, 0.12, 0.3], [9, 0, 3, 0.0, 0.5], [9.5, 1.5, 2.5, 0.08, 0.3], [-8, 0, -4, 0, -0.3]].forEach(([x, y, z, tz, ry]) => {
    const { g } = makePallet(Math.random() > 0.5 ? OLD : DARK); g.position.set(x, y, z); g.rotation.set(0, ry, tz); pile.add(g);
  });
  place(0, pile, -12, -3);

  // 02 třídění: tři řady Top, A, B
  const lanes = new THREE.Group();
  [["TOP", -14, 3], ["A", 0, 6], ["B", 14, 4]].forEach(([n, x, h]) => {
    const s = makeStack(h as number); s.mesh.position.set(x as number, 0, -14); lanes.add(s.mesh);
    const fg = new THREE.EdgesGeometry(new THREE.BoxGeometry(13, 0.01, 22)); disposables.push(fg);
    const frame = new THREE.LineSegments(fg, LINE_SOFT); frame.position.set(x as number, 0.02, -12); lanes.add(frame);
  });
  place(1, lanes, 0, 0);
  lanes.updateMatrixWorld(true);

  // 03 oprava: kozy pod paletou
  const bench = new THREE.Group();
  [-4.5, 4.5].forEach((x) => { const b = box(1.2, 3.2, 9, WHITE); b.position.set(x, 1.6, 0); bench.add(b); });
  place(2, bench, 0, 0);

  // 04 sklad: pole stohů, které rostou
  const yard = new THREE.Group(); const yardStacks: { set: (k: number) => void; full: number }[] = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
        const s = makeStack(0); s.mesh.position.set(-21 + i * 14, 0, -10 - j * 10); yard.add(s.mesh); yardStacks.push({ set: s.set, full: 9 + ((i * 7 + j * 5) % 6) });
  }
  place(3, yard, 0, 0);

  // 05 kamion: návěs otevřený vzadu, kabina vpředu
  const truck = new THREE.Group();
  const deck = box(24.8, 1.2, 80, WHITE); deck.position.set(0, 11.2 - 0.6, -40); truck.add(deck);
  const shell = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(24.8, 27, 80)), LINE); shell.position.set(0, 11.2 + 13.5, -40); truck.add(shell);
  const roof = box(24.8, 0.4, 80, WHITE, true); roof.position.set(0, 38.4, -40); truck.add(roof);
  const wallL = box(0.3, 27, 80, WHITE, true); wallL.position.set(12.25, 24.7, -40); truck.add(wallL);
  const cab = box(24.8, 30, 22, WHITE); cab.position.set(0, 18, -94); truck.add(cab);
  [-14, -62, -74, -98].forEach((z) => [-11.5, 11.5].forEach((x) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 3, 24).rotateZ(Math.PI / 2), WHITE); w.add(new THREE.LineSegments(new THREE.EdgesGeometry(w.geometry, 30), LINE)); w.position.set(x, 5, z); truck.add(w); }));
  const load = new THREE.Group(); truck.add(load);
  const inside = [makeStack(8), makeStack(8), makeStack(8), makeStack(8)];
  inside.forEach((s, i) => { s.mesh.position.set(i % 2 ? 6.2 : -6.2, 11.2, -10 - Math.floor(i / 2) * 12.4 - 14); s.mesh.rotation.y = Math.PI / 2; load.add(s.mesh); });
  truck.scale.setScalar(0.6);
  place(4, truck, 6, 0);
  truck.rotation.y = -ANG[4] - Math.PI / 2;

  // naše paleta + náklad pod ní (vozík ji veze se stohem)
  const hero = makePallet(OLD); scene.add(hero.g);
  hero.top[1].material = DARK; hero.top[1].rotation.z = 0.05;
  hero.top[3].visible = false;
  const fresh1 = box(12, 0.22, 1.0, NEW); const fresh3 = box(12, 0.22, 1.0, NEW);
  fresh1.position.set(0, 1.33, TOPZ[1]); fresh3.position.set(0, 1.33, TOPZ[3]); hero.g.add(fresh1, fresh3);
  const carry = makeStack(7); scene.add(carry.mesh);
  const tag = labelPlane("Třída A", 7); scene.add(tag);
  (tag.material as import("three").MeshBasicMaterial).opacity = 0;

  // ---------------------------------------------------------------- pohyb
  const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (v: number) => v * v * (3 - 2 * v);
  const seg = (v: number, a: number, b: number) => ease(clamp((v - a) / (b - a)));
  const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
  const DIST = [50, 48, 44, 62, 115], HGT = [24, 24, 22, 34, 85];
  const HOLD = 0.62;
  const v3 = new THREE.Vector3(), look = new THREE.Vector3();

  function pose(t: number) {
    const k = Math.min(4, Math.floor(t)), u = t - k;
    // poloha na kruhu
    let a = ANG[k];
    if (k < 4 && u > HOLD) a = lerp(ANG[k], ANG[k + 1], seg(u, HOLD, 1));
    const pos = P(a);
    let y = 0, tz = 0, ry = -a + Math.PI / 2;
    // 01 výkup: ze hromady na zem
    if (t < 1) { const s = seg(t, 0.05, HOLD); y = lerp(6.2, 0, s) + Math.sin(s * Math.PI) * 2.5; tz = lerp(0.22, 0, s); }
    // pohyb mezi zastávkami: lehce nadzvednutá (vidle)
    if (k < 4 && u > HOLD) y += Math.sin(seg(u, HOLD, 1) * Math.PI) * 1.2;
    // 03 oprava: na kozách
    if (k === 2 && u <= HOLD) y = 3.2 * seg(u, 0, 0.12);
    if (k === 2 && u > HOLD) y = lerp(3.2, 0, seg(u, HOLD, HOLD + 0.1)) + Math.sin(seg(u, HOLD, 1) * Math.PI) * 1.2;
    // 04 sklad: dosedne na náklad, se kterým pak jede
    const lift = t >= 3 ? 7 * 1.44 * seg(t, 3.08, 3.4) : 0;
    y += lift;
    hero.g.position.set(pos.x, y, pos.z); hero.g.rotation.set(0, ry, tz);
    carry.mesh.position.set(pos.x, (k < 4 && u > HOLD && t >= 3) ? Math.sin(seg(u, HOLD, 1) * Math.PI) * 1.2 : 0, pos.z); carry.mesh.rotation.y = ry;
    carry.set(t < 3 ? 0 : 7 * seg(t, 3.0, 3.25));

    // 05 do kamionu: náklad zajede dovnitř a zmizí v korbě
    if (t >= 4) {
      const s = seg(t, 4.05, 4.55), out = new THREE.Vector3(Math.cos(ANG[4]), 0, Math.sin(ANG[4]));
      const p2 = pos.clone().add(out.multiplyScalar(s * 16));
      const up = 11.2 * 0.6 * seg(t, 4.05, 4.2);
      hero.g.position.set(p2.x, y + up, p2.z); carry.mesh.position.set(p2.x, up, p2.z);
      const gone = seg(t, 4.5, 4.62) > 0.5; hero.g.visible = carry.mesh.visible = !gone;
    } else { hero.g.visible = true; carry.mesh.visible = t >= 3; }
    load.visible = true;

    // 01 → 02: štítek třídy
    const tagIn = seg(t, 1.12, 1.4) * (1 - seg(t, 1.9, 2.05));
    (tag.material as import("three").MeshBasicMaterial).opacity = tagIn;
    tag.position.set(hero.g.position.x, hero.g.position.y + 4.5, hero.g.position.z); tag.lookAt(camera.position);

    // 03 oprava: prasklé prkno pryč, nová prkna dosednou
    const off = seg(t, 2.1, 2.3), on1 = seg(t, 2.28, 2.45), on3 = seg(t, 2.36, 2.55);
    hero.top[1].position.y = 1.33 + off * 7; hero.top[1].visible = off < 0.98;
    fresh1.position.y = 1.33 + (1 - on1) * 7; fresh1.visible = on1 > 0.02;
    fresh3.position.y = 1.33 + (1 - on3) * 7; fresh3.visible = on3 > 0.02;
    const clean = seg(t, 2.45, 2.6); (hero.g.children as import("three").Mesh[]).forEach((c) => { if (c.material === OLD || c.material === WHITE) c.material = clean > 0.5 ? WHITE : OLD; });

    // 04 sklad roste
    const grow = seg(t, 3.0, 3.55);
    yardStacks.forEach((s, i) => s.set(s.full * clamp(grow * 1.6 - i * 0.05)));

    // kruh se dokresluje
    const done = clamp(t / 5 + (t >= 4.7 ? seg(t, 4.7, 5) * 0.2 : 0));
    ring.geometry.setDrawRange(0, Math.round(RN * done) + 1);

    // kamera: venku za paletou, kruh a další zastávky v pozadí
    const kk = Math.min(4, t), k0 = Math.floor(kk), k1 = Math.min(4, k0 + 1), f = seg(kk - k0, HOLD - 0.05, 1);
    const dist = lerp(DIST[k0], DIST[k1], f), hgt = lerp(HGT[k0], HGT[k1], f);
    const endPull = seg(t, 4.55, 5);
    const ca = a - 0.38 + endPull * 0.5;
    const rr = lerp(R + dist, R + 150, endPull);
    v3.set(Math.cos(ca) * rr, lerp(hgt, 230, endPull), Math.sin(ca) * rr);
    look.set(lerp(pos.x, 0, endPull), lerp(2, 0, endPull), lerp(pos.z, 0, endPull));
    camera.position.copy(v3); camera.lookAt(look);

    // texty
    const active = t >= 4.72 ? 5 : (k < 4 && u > 0.82 ? k + 1 : k);
    cards.forEach((c, i) => c.classList.toggle("on", i === active));
    steps.forEach((s, i) => { s.classList.toggle("on", i === Math.min(4, active)); s.classList.toggle("done", i < active); });
    lineFill.style.transform = `scaleX(${clamp(t / 5)})`;
  }

  // ---------------------------------------------------------------- smyčka
  let w = 0, h = 0, narrow = false, progress = 0, shown = 0, last = performance.now(), dirty = true, raf = 0, visible = true;
  function resize() {
    w = stick.clientWidth; h = stick.clientHeight; narrow = w < 900;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    if (narrow) camera.setViewOffset(w, h, 0, h * 0.06, w, h); else camera.setViewOffset(w, h, -w * 0.2, 0, w, h);
    camera.updateProjectionMatrix(); dirty = true;
  }
  function onScroll() {
    const r = section.getBoundingClientRect();
    progress = clamp(-r.top / (r.height - innerHeight));
  }
  const RATE = 1.8;
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(64, now - last); last = now;
    if (!visible) return;
    const target = progress * 5;
    if (Math.abs(target - shown) > 0.0005) {
      const d = (target - shown) * (1 - Math.exp(-dt / 90)), lim = (dt / 1000) * Math.max(RATE, Math.abs(target - shown) * 2.4);
      shown += Math.max(-lim, Math.min(lim, d)); dirty = true;
    }
    if (dirty) { pose(shown); renderer.render(scene, camera); dirty = false; }
  }
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) dirty = true; }, { rootMargin: "200px" });
  io.observe(section);
  addEventListener("resize", resize); addEventListener("scroll", onScroll, { passive: true });
  resize(); onScroll(); shown = progress * 5; raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf); io.disconnect(); section.removeEventListener("click", jump);
    removeEventListener("resize", resize); removeEventListener("scroll", onScroll);
    disposables.forEach((d) => d.dispose());
    scene.traverse((o) => { const m = o as import("three").Mesh; if (m.geometry) m.geometry.dispose(); });
    renderer.dispose();
  };
}
