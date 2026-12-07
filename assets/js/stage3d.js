/* Erica Lanka — 3D hero stage (golden lotus, pink hearts, stardust) */
import * as THREE from 'three';
import { RoomEnvironment } from './RoomEnvironment.js';

const canvas = document.getElementById('stage');
const hero = document.getElementById('heroTop') || document.getElementById('home');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) { canvas.remove(); }

if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const key = new THREE.PointLight(0xff3fa0, 60, 30); key.position.set(-4, 3, 5); scene.add(key);
  const warm = new THREE.PointLight(0xffd27a, 80, 30); warm.position.set(5, -2, 6); scene.add(warm);
  scene.add(new THREE.AmbientLight(0xffffff, 0.25));

  /* ---------- materials ---------- */
  const gold = new THREE.MeshPhysicalMaterial({ color: 0xf2c25c, metalness: 1, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.15, side: THREE.DoubleSide });
  const goldDeep = new THREE.MeshPhysicalMaterial({ color: 0xc98b26, metalness: 1, roughness: 0.28, clearcoat: .6, side: THREE.DoubleSide });
  const pink = new THREE.MeshPhysicalMaterial({ color: 0xff2d95, metalness: 0.55, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08, iridescence: .35, side: THREE.DoubleSide, emissive: 0x4a0024, emissiveIntensity: .35 });

  /* ---------- lotus ---------- */
  function petalGeo(w, h, d) {
    const g = new THREE.SphereGeometry(1, 40, 24, 0, Math.PI, 0, Math.PI);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const t = (y + 1) / 2;                 // 0 bottom -> 1 top
      const taper = Math.sin(Math.PI * Math.pow(t, .65)) * (1 - .3 * t); // pointed tip
      x *= w * 1.35 * (0.2 + taper);
      z = Math.abs(z) * d * (0.4 + taper);   // cupped
      y = (y + 1) * h;
      z += Math.pow(t, 2.2) * h * .35;       // tip curls outward
      p.setXYZ(i, x, y, z);
    }
    g.computeVertexNormals();
    return g;
  }
  const lotus = new THREE.Group();
  const layers = [
    { n: 10, w: .55, h: 1.35, d: .32, tilt: 1.15, mat: goldDeep, r: .25 },
    { n: 9,  w: .52, h: 1.4,  d: .36, tilt: .82,  mat: gold,     r: .2 },
    { n: 8,  w: .48, h: 1.35, d: .38, tilt: .5,   mat: gold,     r: .14 },
    { n: 6,  w: .42, h: 1.15, d: .4,  tilt: .26,  mat: pink,     r: .08 },
    { n: 5,  w: .34, h: .9,   d: .42, tilt: .08,  mat: pink,     r: .02 }
  ];
  layers.forEach((L, li) => {
    const geo = petalGeo(L.w, L.h, L.d);
    for (let i = 0; i < L.n; i++) {
      const m = new THREE.Mesh(geo, L.mat);
      const holder = new THREE.Group();
      m.rotation.x = L.tilt;            // open outward
      m.position.z = L.r;
      holder.add(m);
      holder.rotation.y = (i / L.n) * Math.PI * 2 + li * .33;
      lotus.add(holder);
    }
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(.28, 32, 32), new THREE.MeshPhysicalMaterial({ color: 0xffe9a3, metalness: 1, roughness: .1, emissive: 0xffb340, emissiveIntensity: .6 }));
  core.position.y = .2; lotus.add(core);
  lotus.rotation.x = .38;
  scene.add(lotus);

  /* halo rings (poster swooshes) */
  const rings = new THREE.Group();
  [[3.1, .012, 0xf3c969], [3.6, .008, 0xff2d95], [4.2, .006, 0xf3c969]].forEach(([r, t, c], i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, t, 8, 200), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .55, blending: THREE.AdditiveBlending }));
    ring.rotation.set(1.2 + i * .25, i * .4, 0); rings.add(ring);
  });
  scene.add(rings);

  /* ---------- hearts: the original pink heart from the Erica Lanka logo ---------- */
  const heartTex = new THREE.TextureLoader().load('assets/img/heart.png');
  heartTex.colorSpace = THREE.SRGBColorSpace;
  const hearts = [];
  for (let i = 0; i < 7; i++) {
    const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex, transparent: true, depthWrite: false }));
    const s = .32 + Math.random() * .3; h.scale.set(s * 1.19, s, 1);
    h.userData = { a: Math.random() * Math.PI * 2, r: 2.6 + Math.random() * 1.8, y: (Math.random() - .5) * 3 + .4, sp: .12 + Math.random() * .15, spin: .5 + Math.random(), s: s };
    scene.add(h); hearts.push(h);
  }

  /* ---------- stardust ---------- */
  const dotTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,230,160,.8)'); g.addColorStop(1, 'rgba(255,200,100,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
  })();
  function dust(count, color, size, spread) {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - .5) * spread; pos[i * 3 + 1] = (Math.random() - .5) * spread * .7; pos[i * 3 + 2] = (Math.random() - .5) * spread * .6 - 2;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return new THREE.Points(g, new THREE.PointsMaterial({ map: dotTex, color, size, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .9 }));
  }
  const dustGold = dust(innerWidth < 700 ? 700 : 1500, 0xffd27a, .09, 26);
  const dustPink = dust(innerWidth < 700 ? 250 : 500, 0xff4fae, .11, 22);
  scene.add(dustGold, dustPink);

  /* ---------- layout ---------- */
  let mobile = false;
  function resize() {
    const w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    mobile = w < 880;
    const visW = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(20)) * camera.aspect;
    if (mobile) { lotus.position.set(0, -1.9, -2); lotus.scale.setScalar(.85); rings.position.set(0, -1.2, -2.5); rings.scale.setScalar(.8); }
    else { lotus.position.set(0, -1.7, -2.5); lotus.scale.setScalar(1.05); rings.position.set(0, -.3, -3); rings.scale.setScalar(1); }
  }
  addEventListener('resize', resize); resize();

  let mx = 0, my = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });

  let visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(hero);

  const clock = new THREE.Clock();
  function frame() {
    const t = clock.getElapsedTime();
    const sc = Math.min(scrollY / innerHeight, 1);
    lotus.rotation.y = t * .25 + sc * 2.5;
    lotus.position.y += ((mobile ? -1.9 : -1.7) + Math.sin(t * .8) * .12 - lotus.position.y) * .1;
    core.material.emissiveIntensity = .5 + Math.sin(t * 2.2) * .25;
    rings.rotation.z = t * .08; rings.children.forEach((r, i) => r.rotation.y = t * (.1 + i * .05));
    hearts.forEach(h => {
      const u = h.userData; u.a += u.sp * .01;
      h.position.set(lotus.position.x + Math.cos(u.a) * u.r * (mobile ? .55 : 1), (mobile ? lotus.position.y + 1.4 + u.y * .35 : u.y) + Math.sin(t + u.a * 3) * .3, lotus.position.z + Math.sin(u.a) * u.r * .6);
      h.material.rotation = Math.sin(t * u.spin + u.a) * .25; const k = u.s * (1 + Math.sin(t * 2.4 + u.a) * .06); h.scale.set(k * 1.19, k, 1);
    });
    dustGold.rotation.y = t * .015; dustPink.rotation.y = -t * .02;
    dustGold.material.opacity = .65 + Math.sin(t * 1.7) * .25;
    camera.position.x += (mx * 1.2 - camera.position.x) * .04;
    camera.position.y += (-my * .8 - sc * 1.5 - camera.position.y) * .04;
    camera.lookAt(0, -sc * 1.5, 0);
    canvas.style.opacity = 1 - sc * .6;
    renderer.render(scene, camera);
  }
  if (reduce) { frame(); }
  else renderer.setAnimationLoop(() => { if (visible) frame(); });
}
