// Thế giới 3D: phố, nhà, cây, nhân vật, ánh sáng theo giờ trong ngày.
window.makeWorld = function (canvas, people) {
  const T = THREE, W = {};
  const C = h => new T.Color(h).convertSRGBToLinear();
  const mats = {}, geos = {};
  const M = (h, r = .85, m = 0) => mats[h + r + m] || (mats[h + r + m] = new T.MeshStandardMaterial({ color: C(h), roughness: r, metalness: m }));
  const G = (k, f) => geos[k] || (geos[k] = f());
  const box = (x, y, z) => G('b' + x + ',' + y + ',' + z, () => new T.BoxGeometry(x, y, z));
  const cyl = (a, b, h, s = 14) => G('c' + a + ',' + b + ',' + h + s, () => new T.CylinderGeometry(a, b, h, s));
  const sph = (r, s = 16) => G('s' + r + ',' + s, () => new T.SphereGeometry(r, s, Math.round(s * .75)));
  const mesh = (g, m, x = 0, y = 0, z = 0, cast = true) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; return o };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  const small = Math.min(innerWidth, innerHeight) < 600;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75));
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(55, 1, .1, 420);
  scene.fog = new T.Fog(0xffffff, 60, 230);
  Object.assign(W, { scene, cam, renderer });

  /* ---- canvas textures ---- */
  function tex(w, h, draw, rep) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8;
    if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]) } return t;
  }
  const speck = (g, w, h, n, a, cols) => { for (let i = 0; i < n; i++) { g.globalAlpha = rnd() * a; g.fillStyle = cols[i % cols.length]; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3) } g.globalAlpha = 1 };
  const asphalt = tex(512, 512, (g, w, h) => { g.fillStyle = '#54565a'; g.fillRect(0, 0, w, h); speck(g, w, h, 9000, .35, ['#2d2e31', '#8a8c90', '#3c3d40']) }, [40, 1]);
  const paving = tex(512, 512, (g, w, h) => {
    for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { const v = 172 + rnd() * 26; g.fillStyle = `rgb(${v},${v - 7},${v - 18})`; g.fillRect(x * 128 + (y % 2) * 64 - 64, y * 64, 128, 64); if (y % 2 === 0) g.fillRect(448, y * 64, 128, 64) }
    g.strokeStyle = 'rgba(70,60,50,.45)'; g.lineWidth = 3; for (let y = 0; y < 8; y++) { g.strokeRect(-9, y * 64, 540, 64); for (let x = 0; x < 5; x++) { g.beginPath(); g.moveTo(x * 128 + (y % 2) * 64, y * 64); g.lineTo(x * 128 + (y % 2) * 64, y * 64 + 64); g.stroke() } }
    speck(g, w, h, 5000, .16, ['#5a5045', '#ffffff'])
  }, [70, 1.5]);
  const grassT = tex(256, 256, (g, w, h) => { g.fillStyle = '#6f9a48'; g.fillRect(0, 0, w, h); speck(g, w, h, 7000, .4, ['#4a7a30', '#93b862', '#5c8a3b']) }, [40, 8]);

  /* ---- ground ---- */
  const plane = (w, d, m, x, y, z) => { const p = new T.Mesh(new T.PlaneGeometry(w, d), m); p.rotation.x = -Math.PI / 2; p.position.set(x, y, z); p.receiveShadow = true; scene.add(p); return p };
  plane(500, 300, new T.MeshStandardMaterial({ map: grassT, roughness: 1 }), 50, -.12, 0);
  const AV = [-48, 0, 48], CR = [-72, 74, 174], SEG = [[-92, -76.2], [-67.8, 69.8], [78.2, 169.8], [178.2, 194]];
  const road = new T.MeshStandardMaterial({ map: asphalt, roughness: .95 }), pave = new T.MeshStandardMaterial({ map: paving, roughness: .9 }), white = M('#e9e7df', .8), grassM = new T.MeshStandardMaterial({ map: grassT, roughness: 1 });
  paving.repeat.set(1, 1);
  const slab = (x0, x1, z0, z1) => { const l = x1 - x0, d = z1 - z0, g = new T.BoxGeometry(l, .16, d), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * l / 4.57, u.getY(i) * d / 4); scene.add(mesh(g, pave, (x0 + x1) / 2, .04, (z0 + z1) / 2, false)) };
  const dash = [], bars = [];
  for (const z of AV) {
    plane(286, 8.4, road, 51, 0, z);
    for (const [a, b] of SEG) for (const s of [-1, 1]) { slab(a, b, z + s * 7.2 - 3, z + s * 7.2 + 3); scene.add(mesh(box(b - a, .2, .25), M('#b9b4aa'), (a + b) / 2, .05, z + s * 4.2, false)) }
    for (let x = -90; x < 192; x += 5) if (CR.every(c => Math.abs(c - x) > 6)) dash.push([x, z, 0]);
    for (const c of CR) for (const s of [-1, 1]) for (let i = -3; i <= 3; i++) bars.push([c + s * 5.6, z + i * 1.15, 0]);
  }
  for (const i of [-12, 26, 140]) for (let k = -3; k <= 3; k++) bars.push([i, k * 1.15, 0]);
  for (const x of CR) { const q = plane(112, 8.4, road, x, .006, 0); q.rotation.z = Math.PI / 2; for (const [a, b] of [[-37.8, -10.2], [10.2, 37.8]]) for (const s of [-1, 1]) slab(x + s * 5.7 - 1.5, x + s * 5.7 + 1.5, a, b); for (let z = -34; z < 38; z += 5) if (Math.abs(z) > 10) dash.push([x, z, 1]) }
  for (const [a, b] of [[-64.8, 66.8], [81.2, 166.8]]) for (const z of [-24, 24]) { const q = plane(b - a, 27.6, grassM, (a + b) / 2, .1, z) }
  for (const [list, w, d] of [[dash, 2.2, .13], [bars, 1.8, .6]]) { const im = new T.InstancedMesh(new T.BoxGeometry(w, .012, d), white, list.length), o = new T.Object3D(); list.forEach(([x, z, v], i) => { o.position.set(x, .014, z); o.rotation.y = v ? Math.PI / 2 : 0; o.updateMatrix(); im.setMatrixAt(i, o.matrix) }); im.receiveShadow = true; im.frustumCulled = false; scene.add(im) }
  W.ground = (x, z) => z > 300 ? .12 : AV.some(a => Math.abs(z - a) < 4.2) || CR.some(c => Math.abs(x - c) < 4.2) ? 0 : .12;
  W.AV = AV; W.CR = CR;

  /* ---- buildings ---- */
  W.solids = []; W.tall = []; W.big = []; W.doors = {}; const solid = (x, z, w, d) => W.solids.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2]);
  const glow = [];
  function facade(w, h, o) {
    const S = 56, cw = Math.round(w * S), ch = Math.round(h * S), lit = [];
    const map = tex(cw, ch, g => {
      g.fillStyle = o.wall; g.fillRect(0, 0, cw, ch);
      if (o.brick) { g.strokeStyle = 'rgba(0,0,0,.16)'; g.lineWidth = 1.5; for (let y = 0, r = 0; y < ch; y += 14, r++) { g.beginPath(); g.moveTo(0, y); g.lineTo(cw, y); g.stroke(); for (let x = (r % 2) * 18; x < cw; x += 36) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 14); g.stroke() } } }
      speck(g, cw, ch, 5000, .1, ['#000', '#fff']);
      const gr = g.createLinearGradient(0, ch, 0, ch - 160); gr.addColorStop(0, 'rgba(40,25,15,.35)'); gr.addColorStop(1, 'rgba(40,25,15,0)'); g.fillStyle = gr; g.fillRect(0, ch - 160, cw, 160);
      const n = Math.max(2, Math.floor(w / 2.4)), step = cw / n;
      for (let fy = 4.6; fy + 2 < h; fy += 3) for (let i = 0; i < n; i++) {
        const ww = step * .56, wh = 1.6 * S, x = i * step + (step - ww) / 2, y = ch - fy * S - wh;
        g.fillStyle = o.trim; g.fillRect(x - 7, y - 7, ww + 14, wh + 18);
        const a = g.createLinearGradient(x, y, x + ww, y + wh); a.addColorStop(0, '#9fc0d2'); a.addColorStop(.5, '#4d6d82'); a.addColorStop(1, '#2f4657'); g.fillStyle = a; g.fillRect(x, y, ww, wh);
        g.fillStyle = 'rgba(245,235,215,.55)'; if (rnd() > .4) g.fillRect(x, y, ww * .24, wh); if (rnd() > .5) g.fillRect(x + ww * .76, y, ww * .24, wh);
        g.fillStyle = o.trim; g.fillRect(x + ww / 2 - 3, y, 6, wh); g.fillRect(x, y + wh * .32, ww, 5);
        if (rnd() > .4) lit.push([x, y, ww, wh]);
      }
      // storefront
      const y0 = ch - 3 * S, m = .5 * S; g.fillStyle = o.shop || '#4a2f22'; g.fillRect(m, y0 - 10, cw - 2 * m, 3 * S + 10);
      const dw = 1.9 * S, dx = cw / 2 - dw / 2, panes = [[m + 12, dx - m - 24], [dx, dw], [dx + dw + 12, cw - m - dx - dw - 24]];
      panes.forEach(([x, ww], i) => {
        const yy = y0 + 6, hh = (i === 1 ? 2.95 : 2.35) * S;
        const a = g.createLinearGradient(x, yy, x + ww * .4, yy + hh); a.addColorStop(0, '#d8c9a6'); a.addColorStop(.45, '#8f7c5c'); a.addColorStop(1, '#4b3c2b'); g.fillStyle = a; g.fillRect(x, yy, ww, hh);
        g.fillStyle = 'rgba(40,25,15,.45)'; if (i !== 1) for (let k = 0; k < 3; k++) { g.fillRect(x, yy + hh * (.38 + k * .24), ww, 5); for (let q = x + 10; q < x + ww - 18; q += 22) { g.fillStyle = ['#a8442f', '#c79a3b', '#4f7a5b', '#e6dcc4'][Math.floor(rnd() * 4)]; const bh = 14 + rnd() * 20; g.fillRect(q, yy + hh * (.38 + k * .24) - bh, 14, bh); g.fillStyle = 'rgba(40,25,15,.45)' } }
        g.fillStyle = 'rgba(255,255,255,.13)'; g.beginPath(); g.moveTo(x + ww * .15, yy); g.lineTo(x + ww * .35, yy); g.lineTo(x + ww * .15, yy + hh); g.lineTo(x, yy + hh); g.lineTo(x, yy + hh * .7); g.fill();
        g.strokeStyle = o.frame || '#2e1d14'; g.lineWidth = 9; g.strokeRect(x, yy, ww, hh); if (i === 1) { g.beginPath(); g.moveTo(x + ww / 2, yy); g.lineTo(x + ww / 2, yy + hh); g.stroke(); g.fillStyle = '#d9b45a'; g.fillRect(x + ww / 2 - 14, yy + hh * .5, 5, 34); g.fillRect(x + ww / 2 + 9, yy + hh * .5, 5, 34) }
        lit.push([x, yy, ww, hh]);
      });
    });
    const em = tex(Math.round(cw / 4), Math.round(ch / 4), g => { g.fillStyle = '#000'; g.fillRect(0, 0, cw, ch); lit.forEach(([x, y, a, b]) => { g.fillStyle = ['#ffcf87', '#ffe0ae', '#ffc070'][Math.floor(rnd() * 3)]; g.fillRect(x / 4, y / 4, a / 4, b / 4) }) });
    const m = new T.MeshStandardMaterial({ map, roughness: .85, emissive: C('#ffffff'), emissiveMap: em, emissiveIntensity: 0 }); glow.push([m, .85]); return m;
  }
  function signTex(zh, sub, bg, fg, w, h) {
    return tex(w * 90, h * 90, (g, cw, ch) => {
      g.fillStyle = bg; g.fillRect(0, 0, cw, ch); g.strokeStyle = fg; g.globalAlpha = .7; g.lineWidth = 5; g.strokeRect(12, 12, cw - 24, ch - 24); g.globalAlpha = 1;
      g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `700 ${ch * .5}px "Noto Serif SC","Songti SC","SimSun",serif`; g.fillText([...zh].join(' '), cw / 2, ch * .42);
      g.font = `600 ${ch * .17}px "Be Vietnam Pro","Segoe UI",sans-serif`; g.fillText(sub, cw / 2, ch * .8);
    });
  }
  function building(x, side, w, h, o, z0 = 0) {
    const d = 9, z = z0 + side * (10.2 + d / 2), wall = M(o.wall), g = new T.Group();
    const f = facade(w, h, o), b = new T.Mesh(box(w, h, d), side < 0 ? [wall, wall, M('#6b625a'), wall, f, wall] : [wall, wall, M('#6b625a'), wall, wall, f]);
    b.position.set(x, h / 2, z); b.castShadow = b.receiveShadow = true; scene.add(b); solid(x, z, w, d); W.big.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2]);
    const fz = z0 + side * 10.2; if (o.id) W.doors[o.id] = { x, z: fz - side * 1.1, side };
    scene.add(mesh(box(w + .5, .35, d + .5), M(o.trim), x, h + .1, z));
    if (o.roof) { // mái ngói cong kiểu Trung Hoa
      const s = new T.Shape(); s.moveTo(-d / 2 - 1.2, 0); s.quadraticCurveTo(-d / 4, .35, 0, 2.5); s.quadraticCurveTo(d / 4, .35, d / 2 + 1.2, 0); s.lineTo(d / 2 + 1.1, -.18); s.lineTo(-d / 2 - 1.1, -.18);
      const r = new T.Mesh(new T.ExtrudeGeometry(s, { depth: w + 1, bevelEnabled: false }), M(o.roof, .7)); r.rotation.y = Math.PI / 2; r.position.set(x - w / 2 - .5, h + .3, z); r.castShadow = true; scene.add(r);
      scene.add(mesh(cyl(.16, .16, w + 1.2), M('#3d4a44'), x, h + 2.8, z)); scene.children[scene.children.length - 1].rotation.z = Math.PI / 2;
    }
    if (o.sign) {
      const sw = Math.min(w - 2, 7.5), t = signTex(o.sign, o.sub, o.sbg || '#a51d1f', o.sfg || '#ffe2a1', sw, 1.35), m = new T.MeshStandardMaterial({ map: t, roughness: .6, emissive: C('#ffffff'), emissiveMap: t, emissiveIntensity: 0 }); glow.push([m, .75]);
      const e = M('#3a2016'), p = new T.Mesh(box(sw, 1.35, .22), side < 0 ? [e, e, e, e, m, e] : [e, e, e, e, e, m]); p.position.set(x, 3.95, fz - side * .16); p.castShadow = true; scene.add(p);
    }
    if (o.awn) {
      const at = tex(512, 64, (c, cw, ch) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#f6efe0' : o.awn; c.fillRect(i * 32, 0, 32, ch) } });
      const a = mesh(box(w - 1, .06, 1.7), new T.MeshStandardMaterial({ map: at, roughness: .9 }), x, 3, fz - side * .9); a.rotation.x = -side * .28; scene.add(a);
    }
    if (o.lantern) for (const lx of [-w / 2 + .8, w / 2 - .8]) lantern(x + lx, 2.75, fz - side * 1);
    return g;
  }
  const lanM = new T.MeshStandardMaterial({ color: C('#d3201f'), roughness: .5, emissive: C('#ff3a1a'), emissiveIntensity: .15 }); glow.push([lanM, 1.1, .12]);
  function lantern(x, y, z) { const b = mesh(sph(.3), lanM, x, y, z); b.scale.y = .85; scene.add(b); for (const s of [-1, 1]) scene.add(mesh(cyl(.14, .14, .07), M('#d9a63a', .4, .4), x, y + s * .26, z)); scene.add(mesh(cyl(.02, .035, .3, 6), M('#e0b040'), x, y - .43, z)) }

  building(-40, -1, 18, 11, { wall: '#b5533c', brick: 1, trim: '#efe4cf', roof: '#54685f', id: 'school', sign: '学校', sub: 'Trường học', shop: '#7a3626' });
  building(-21, -1, 12, 8.6, { wall: '#e3c99a', trim: '#8a5a34', id: 'fruit', sign: '水果店', sub: 'Hoa quả', awn: '#3f8f4a', sbg: '#2f6b36', sfg: '#fff4c9' });
  building(-6, -1, 13, 9, { wall: '#8f2f28', trim: '#d9b36a', roof: '#3f4b48', id: 'food', sign: '饭馆', sub: 'Quán ăn', lantern: 1, shop: '#5a1d18' });
  building(10, -1, 13, 11.6, { wall: '#d8d2c6', trim: '#6d655b', id: 'cloth', sign: '商店', sub: 'Quần áo', awn: '#b83a4b', sbg: '#22324a', sfg: '#ffffff', shop: '#22324a' });
  building(33, -1, 20, 14.6, { wall: '#eef0ee', trim: '#9fb4b8', id: 'doctor', sign: '医院', sub: 'Bệnh viện', sbg: '#ffffff', sfg: '#c4262e', shop: '#cfd8d8', frame: '#7f9498' });
  for (const [x, z, h, c] of [[-108, 0, 26, '#b08a68'], [-106, -22, 34, '#a9b0b4'], [-106, 21, 30, '#c3ab8a'], [-106, 48, 28, '#b98f72'], [-106, -48, 30, '#c3ab8a'], [210, 48, 30, '#a9b0b4'], [210, -48, 27, '#b08a68'], [212, 0, 26, '#a9b0b4'], [210, -22, 32, '#b98f72'], [210, 21, 28, '#c3ab8a']]) { const f = facade(20, h * .6, { wall: c, trim: '#e7ddcb' }), b = new T.Mesh(box(20, h, 20), [f, f, M('#6b625a'), M(c), f, f]); b.position.set(x, h / 2, z); scene.add(b) }
  building(-58, -1, 12, 14, { wall: '#c9b08c', brick: 1, trim: '#7d6247' });
  building(54, -1, 14, 12, { wall: '#a86f4e', brick: 1, trim: '#ecdcc0' });
  building(9, 1, 12, 9, { wall: '#cfb48b', trim: '#6b4a30', id: 'book', sign: '书店', sub: 'Hiệu sách', sbg: '#5b3a22', roof: '#4a5a55' });
  building(24, 1, 13, 11.6, { wall: '#9c5a44', brick: 1, trim: '#eadcc3', id: 'cafe', sign: '咖啡店', sub: 'Cà phê', sbg: '#3b2418', awn: '#7a4a2c' });
  building(40, 1, 14, 14.6, { wall: '#d9c7a6', trim: '#7b6a50', id: 'super', sign: '超市', sub: 'Siêu thị', sbg: '#d2691e', sfg: '#fff' });
  building(-58, 1, 12, 11, { wall: '#b98d62', trim: '#5d4430' }); building(56, 1, 13, 9, { wall: '#c56a4c', brick: 1, trim: '#f0e3cb' });
  building(6, 1, 12, 8.6, { id: 'flower', wall: '#dfe6cf', trim: '#5f7a4c', sign: '花店', sub: 'Cửa hàng hoa', awn: '#d8506f', sbg: '#a8324f', sfg: '#fff' }, -48);
  building(-22, 1, 12, 8.6, { id: 'cake', wall: '#f3d3d6', trim: '#9a4a5a', sign: '蛋糕店', sub: 'Tiệm bánh ngọt', awn: '#e88aa0', sbg: '#7a2f45', sfg: '#ffe9c9' }, 48);
  { // nhà dân, dùng chung 3 kiểu mặt tiền
    const V = [[11, { wall: '#c79a72', trim: '#efe2cb', brick: 1 }], [13.5, { wall: '#d6cdb8', trim: '#7b6a50' }], [9, { wall: '#b06a50', trim: '#eadcc3', brick: 1 }]], put = [[], [], []]; let k = 0;
    const add = (x, z0, s) => { const z = z0 + s * 14.7; put[k++ % 3].push([x, z, s]); solid(x, z, 14, 9); W.big.push([x - 7, z - 4.5, x + 7, z + 4.5]) };
    for (const x of [90, 106]) { add(x, 0, -1); add(x, 0, 1) }
    for (const x of [-58, -42, -26, -10, 6, 22, 38, 54, 90, 106, 122, 138, 154]) { add(x, -48, -1); if (x !== 6) add(x, -48, 1); if (x !== -22 && x !== -26) add(x, 48, 1); if (x > 6) add(x, 48, -1) }
    V.forEach(([h, o], i) => { const f = facade(14, h, o), w = M(o.wall), im = new T.InstancedMesh(new T.BoxGeometry(14, h, 9), [w, w, M('#6b625a'), w, f, w], put[i].length), q = new T.Object3D(); put[i].forEach(([x, z, s], n) => { q.position.set(x, h / 2, z); q.rotation.y = s < 0 ? 0 : Math.PI; q.updateMatrix(); im.setMatrixAt(n, q.matrix) }); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; scene.add(im) })
  }
  // khu nhà Tiểu Tuyết
  building(140, -1, 17, 8.6, { wall: '#f0dcb8', trim: '#8a3324', roof: '#7a3b2c', sign: '小雪家', sub: 'Nhà Tiểu Tuyết', lantern: 1, shop: '#8a3324' });
  building(122, -1, 13, 11.6, { wall: '#b86b50', brick: 1, trim: '#eee0c8' }); building(158, -1, 13, 9, { wall: '#cdb68f', trim: '#6e5237', roof: '#4e5f59' });
  building(125, 1, 14, 9, { wall: '#c9a97c', trim: '#6e4a30', roof: '#4e5f59' }); building(142, 1, 14, 11.6, { wall: '#a65f49', brick: 1, trim: '#ecdcc0' }); building(159, 1, 13, 9, { wall: '#dccaa8', trim: '#7b6a50' });

  // đường chân trời xa
  { const n = 70, im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), M('#a9b2ba'), n), o = new T.Object3D();
    for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, h = 18 + rnd() * 48; o.position.set(-110 + rnd() * 330, h / 2, s * (88 + rnd() * 60)); o.scale.set(9 + rnd() * 12, h, 9 + rnd() * 10); o.updateMatrix(); im.setMatrixAt(i, o.matrix) } scene.add(im) }

  /* ---- trees, lamps ---- */
  { const tr = []; for (const x of [-48, -28, -13.6, 1.2, 18, 45, 112, 131, 150, 166]) tr.push([x, -5.1, 1]); for (const x of [-34, -20, 2, 17, 32, 48, 116, 133, 151]) tr.push([x, 5.1, 1]); for (const z of [-48, 48]) for (let x = -62; x < 165; x += 17) if (Math.abs(x - 74) > 9) for (const s of [-1, 1]) tr.push([x + (s > 0 ? 6 : 0), z + s * 5.1, 1]);
    for (let i = 0; i < 26; i++) tr.push([-50 + rnd() * 50, 15 + rnd() * 22, 1.1 + rnd() * .5]); for (let i = 0; i < 24; i++) tr.push([84 + rnd() * 80, (rnd() > .5 ? 1 : -1) * (22 + rnd() * 4), .8 + rnd() * .3]);
    const per = 9, lm = new T.InstancedMesh(new T.IcosahedronGeometry(1, 2), new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true }), tr.length * per), tm = new T.InstancedMesh(new T.CylinderGeometry(.1, .19, 3.8, 8), M('#5b4030'), tr.length), o = new T.Object3D(), c = new T.Color();
    tr.forEach(([x, z, s], i) => { o.rotation.set(0, 0, 0); o.position.set(x, 1.9 * s, z); o.scale.setScalar(s); o.updateMatrix(); tm.setMatrixAt(i, o.matrix);
      for (let k = 0; k < per; k++) { const a = k * 2.4, r = k ? .85 : 0, y = 4.25 + (k % 3) * .62; o.position.set(x + Math.cos(a) * r * s, y * s, z + Math.sin(a) * r * s); o.scale.setScalar((.62 + rnd() * .42) * s); o.rotation.set(rnd() * 3, rnd() * 3, 0); o.updateMatrix(); lm.setMatrixAt(i * per + k, o.matrix); c.copy(C(['#5f8f3a', '#77a548', '#4f7e35', '#8bb055'][Math.floor(rnd() * 4)])); lm.setColorAt(i * per + k, c) }
      solid(x, z, .5, .5); W.tall.push([x, z]) });
    lm.frustumCulled = tm.frustumCulled = false; lm.castShadow = tm.castShadow = true; lm.receiveShadow = true; scene.add(lm, tm) }
  const bulb = new T.MeshStandardMaterial({ color: C('#fff3d6'), emissive: C('#ffd48a'), emissiveIntensity: 0 }); glow.push([bulb, 2.2]);
  const pools = []; const poolT = tex(128, 128, g => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(255,205,130,.75)'); r.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128) });
  const poolM = new T.MeshBasicMaterial({ map: poolT, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0, fog: false });
  for (const [x, s, Z] of [[-44, -1], [-26, 1], [-14.8, -1], [4, 1], [20, -1], [35, 1], [48, -1], [118, 1], [133, -1], [147, -1], [160, 1], ...[-48, 48].flatMap(z => [-50, -18, 12, 44, 98, 130, 160].map((x, i) => [x + 3, i % 2 ? 1 : -1, z]))].map(q => [q[0], q[1], q[2] || 0])) {
    scene.add(mesh(cyl(.05, .09, 4.4, 8), M('#2f3335', .5, .5), x, 2.2, Z + s * 4.7), mesh(box(.08, .08, 1), M('#2f3335', .5, .5), x, 4.4, Z + s * 4.3), mesh(box(.26, .14, .5), bulb, x, 4.33, Z + s * 3.85, false));
    const p = plane(8, 8, poolM, x, .15, Z + s * 4.6); p.receiveShadow = false; solid(x, Z + s * 4.7, .3, .3); W.tall.push([x, Z + s * 4.7]);
  }

  /* ---- props ---- */
  const at = (x, z, r = 0) => { const g = new T.Group(); g.position.set(x, .12, z); g.rotation.y = r; scene.add(g); return g };
  const wood = M('#8a5a34'), dark = M('#33302e', .6);
  { // sạp hoa quả
    const g = at(-23.4, -8.6); g.add(mesh(box(3.6, .8, 1.3), wood, 0, .4, 0)); solid(-23.4, -8.6, 3.7, 1.4);
    [['#c9221f', 0], ['#f08a1d', 1], ['#e8c62d', 2], ['#6fa83a', 3]].forEach(([c, i]) => { const x = -1.32 + i * .88; g.add(mesh(box(.82, .16, 1.1), M('#b98754'), x, .9, 0)); const im = new T.InstancedMesh(sph(.095, 10), M(c, .35), 34), o = new T.Object3D(); for (let k = 0; k < 34; k++) { const l = k < 20 ? 0 : k < 30 ? 1 : 2, q = l === 0 ? k : l === 1 ? k - 20 : k - 30, n = l === 0 ? 4 : l === 1 ? 3 : 2; o.position.set(x - (n - 1) * .09 + (q % n) * .18, 1.03 + l * .14, -.4 + l * .1 + Math.floor(q / n) * .19); o.updateMatrix(); im.setMatrixAt(k, o.matrix) } im.castShadow = true; g.add(im) });
  }
  const table = (x, z) => { const g = at(x, z); g.add(mesh(cyl(.55, .55, .05, 24), wood, 0, .74, 0), mesh(cyl(.05, .05, .74), dark, 0, .37, 0), mesh(cyl(.3, .3, .04), dark, 0, .02, 0), mesh(cyl(.17, .1, .06, 20), M('#f4f1ea', .3), .1, .8, .1), mesh(cyl(.05, .04, .1), M('#e8f0ee', .3), -.22, .82, .1)); for (let k = 0; k < 5; k++) { const j = mesh(sph(.045, 8), M('#f3e6c8', .5), .1 + Math.cos(k * 1.26) * .08, .85, .1 + Math.sin(k * 1.26) * .08); j.scale.set(1.3, .7, 1); g.add(j) } for (const s of [-1, 1]) g.add(mesh(cyl(.2, .2, .05), M('#a82a22'), s * .85, .45, 0), mesh(cyl(.03, .03, .45), dark, s * .85, .22, 0)); solid(x, z, 1.5, 1) };
  table(-9.6, -8.3); table(-9.6, -6.2);
  { // giá quần áo
    const g = at(6.9, -8.4); g.add(mesh(cyl(.025, .025, 3.2, 8), M('#c9ccd0', .3, .8), 0, 1.6, 0)); g.children[0].rotation.z = Math.PI / 2; for (const s of [-1.55, 1.55]) g.add(mesh(cyl(.03, .03, 1.6, 8), M('#c9ccd0', .3, .8), s, .8, 0), mesh(box(.05, .05, .7), dark, s, .03, 0));
    ['#c81e2a', '#f4f1ea', '#c81e2a', '#2f5d8c', '#2f2f33', '#e0a92e', '#f4f1ea', '#4d8a57'].forEach((c, i) => { const s = mesh(box(.1, .72, .46), M(c), -1.25 + i * .35, 1.16, 0), t = mesh(box(.09, .2, .76), M(c), -1.25 + i * .35, 1.4, 0); s.rotation.y = t.rotation.y = .25; g.add(s, t) }); solid(6.9, -8.4, 3.3, .7);
  }
  function car(x, z, r, c, taxi) { const g = at(x, z, r); g.position.y = 0; const s = new T.Shape(); s.moveTo(-2.1, .35); s.lineTo(-2.1, .85); s.quadraticCurveTo(-2, .95, -1.6, .98); s.quadraticCurveTo(-1.1, 1.48, -.6, 1.5); s.lineTo(.5, 1.5); s.quadraticCurveTo(.9, 1.45, 1.25, 1); s.quadraticCurveTo(2.1, .95, 2.15, .7); s.lineTo(2.15, .35);
    const gg = new T.ExtrudeGeometry(s, { depth: 1.5, bevelSize: .1, bevelThickness: .12, bevelSegments: 3 }); gg.translate(0, 0, -.75); g.add(mesh(gg, M(c, .25, .35)));
    const w = new T.Shape(); w.moveTo(-1.42, 1); w.quadraticCurveTo(-1, 1.4, -.55, 1.42); w.lineTo(.45, 1.42); w.quadraticCurveTo(.8, 1.36, 1.08, 1); const wg = new T.ExtrudeGeometry(w, { depth: 1.77, bevelEnabled: false }); wg.translate(0, 0, -.885); g.add(mesh(wg, M('#1d262c', .12, .5)));
    g.add(mesh(box(2.75, .34, 1.35), M('#1d262c', .12, .5), -.15, 1.24, 0)); g.children[2].scale.set(.98, 1, 1);
    for (const a of [-1.35, 1.35]) for (const b of [-.82, .82]) { const t = mesh(cyl(.34, .34, .22, 20), M('#17181a'), a, .34, b); t.rotation.x = Math.PI / 2; const h = mesh(cyl(.19, .19, .24, 12), M('#b9bdc2', .3, .8), a, .34, b); h.rotation.x = Math.PI / 2; g.add(t, h) }
    for (const b of [-.6, .6]) g.add(mesh(box(.06, .16, .34), bulb, 2.24, .72, b, false), mesh(box(.06, .14, .34), M('#a3151a', .3), -2.2, .74, b, false));
    if (taxi) { const t = signTex('出租', 'TAXI', '#fff3c4', '#1b1b1b', 2, 1), m = new T.MeshStandardMaterial({ map: t, emissive: C('#fff'), emissiveMap: t, emissiveIntensity: .1 }); glow.push([m, .7]); g.add(mesh(box(.3, .34, .85), M('#fff3c4'), 0, 1.72, 0)); for (const s of [-1, 1]) { const p = new T.Mesh(new T.PlaneGeometry(.8, .32), m); p.position.set(s * .16, 1.72, 0); p.rotation.y = s * Math.PI / 2; g.add(p) } g.add(mesh(box(4.1, .16, 1.76), M('#1f6f4a', .4), 0, .56, 0)) } return g }
  car(-4, 3.1, Math.PI, '#e0a51f', 1); solid(-4, 3.1, 4.6, 1.9); car(134, 3.1, Math.PI, '#e0a51f', 1); solid(134, 3.1, 4.6, 1.9);
  car(40, 3.1, Math.PI, '#7d2230'); solid(40, 3.1, 4.6, 1.9); car(-52, -3.1, 0, '#39536b'); solid(-52, -3.1, 4.6, 1.9);
  const bench = (x, z, r) => { const g = at(x, z, r); for (let i = 0; i < 4; i++) g.add(mesh(box(1.7, .04, .1), wood, 0, .46, -.17 + i * .12)); for (let i = 0; i < 3; i++) g.add(mesh(box(1.7, .1, .035), wood, 0, .62 + i * .14, -.25)); for (const s of [-.7, .7]) g.add(mesh(box(.06, .46, .42), dark, s, .23, 0), mesh(box(.05, .5, .05), dark, s, .66, -.28)); solid(x, z, 1.8, .7) };
  W.finds = {};
  bench(-27, 9.2, Math.PI); W.finds.chair = [-27, 8.4]; bench(-37, 9.2, Math.PI);
  // chó mèo
  function pet(x, z, r, c, c2, dog) { const g = at(x, z, r), m = M(c), k = dog ? 1.5 : 1, b = mesh(sph(.16), m, 0, .24, 0); b.scale.set(.75, .8, 1.35); const h = new T.Group(); h.position.set(0, .4, .24); const hd = mesh(sph(.115), m); h.add(hd, mesh(sph(.05), M(c2), 0, -.03, .09), mesh(sph(.017, 8), M('#1a1512', .2), -.045, .03, .1), mesh(sph(.017, 8), M('#1a1512', .2), .045, .03, .1), mesh(sph(.015, 8), M('#2a1a18', .3), 0, -.01, .14)); for (const s of [-1, 1]) { const e = mesh(G('ear' + dog, () => dog ? new T.SphereGeometry(.05, 8, 6) : new T.ConeGeometry(.045, .09, 8)), dog ? M(c2) : m, s * (dog ? .11 : .065), dog ? .02 : .11, 0); if (dog) e.scale.set(.5, 1.5, 1); h.add(e) } const tl = new T.Group(); tl.position.set(0, .3, -.2); const tt = mesh(cyl(.02, .032, .3, 8), m, 0, .13, -.05); tt.rotation.x = -.4; tl.add(tt); g.add(b, h, tl); for (const a of [-.07, .07]) for (const q of [-.12, .13]) g.add(mesh(cyl(.028, .026, .2, 8), m, a, .1, q)); g.scale.setScalar(k); return { g, h, tl } }
  const cat = pet(-35.6, 8.3, 2.6, '#d98a3d', '#fff1dc'), dog = pet(-14.8, 8.1, 3.4, '#c79a62', '#5c3d25', 1); W.finds.cat = [-35.6, 8.3]; W.finds.dog = [-14.8, 8.1];
  { // bồn hoa, vòi nước, bóng rổ, bến xe, sạp sách
    const bed = (x, z, w) => { const g = at(x, z); g.add(mesh(box(w, .4, 1), M('#9c8f80'), 0, .2, 0), mesh(box(w - .2, .06, .8), M('#4a3425'), 0, .4, 0)); const im = new T.InstancedMesh(sph(.08, 8), new T.MeshStandardMaterial({ roughness: .7 }), w * 14), st = new T.InstancedMesh(sph(.12, 8), M('#4f7e35'), w * 14), o = new T.Object3D(); for (let i = 0; i < w * 14; i++) { const X = (rnd() - .5) * (w - .3), Z = (rnd() - .5) * .7, Y = .62 + rnd() * .14; o.position.set(X, Y, Z); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, C(['#d8213b', '#f0c02e', '#f4f0ff', '#e0577f'][i % 4])); o.position.y -= .14; o.updateMatrix(); st.setMatrixAt(i, o.matrix) } im.castShadow = true; g.add(im, st); solid(x, z, w, 1) };
    bed(-20.5, 9.2, 4); W.finds.flower = [-20.5, 8.2]; bed(28, -9.2, 3); bed(38.5, -9.2, 3); bed(133.6, -9.2, 3); bed(146.6, -9.2, 3);
    const f = at(-7, 8.8); f.add(mesh(cyl(1.1, 1.2, .5, 28), M('#a89c8c'), 0, .25, 0), mesh(cyl(.95, .95, .04, 28), M('#5fa9c4', .08, .1), 0, .5, 0), mesh(cyl(.14, .2, 1, 14), M('#a89c8c'), 0, .8, 0), mesh(cyl(.5, .2, .18, 20), M('#a89c8c'), 0, 1.3, 0), mesh(cyl(.42, .42, .03, 20), M('#8fd0e4', .08), 0, 1.4, 0)); solid(-7, 8.8, 2.3, 2.3); W.finds.water = [-7, 7.3];
    const h = at(-46, 8.9); h.add(mesh(cyl(.07, .09, 3.2), dark, 0, 1.6, .5), mesh(box(1.5, 1, .06), M('#f3f1ec'), 0, 3.1, .2), mesh(box(.5, .4, .07), M('#c8352a'), 0, 2.95, .19)); const ring = new T.Mesh(new T.TorusGeometry(.24, .02, 8, 24), M('#e0561f', .4)); ring.rotation.x = Math.PI / 2; ring.position.set(0, 2.72, -.1); h.add(ring, mesh(sph(.13), M('#d9712a', .7), .7, .13, -.6)); solid(-46, 9.4, .4, .4); W.finds.ball = [-45.3, 8];
    const b = at(14.6, 8.4); b.add(mesh(box(3.4, .1, 1.5), M('#2f6f8f'), 0, 2.5, 0), mesh(box(3.2, 2.1, .05), new T.MeshStandardMaterial({ color: C('#bcd8e0'), transparent: true, opacity: .35, roughness: .1 }), 0, 1.3, .65), mesh(box(2.4, .08, .4), wood, 0, .5, .35)); for (const s of [-1.6, 1.6]) b.add(mesh(cyl(.05, .05, 2.5, 8), dark, s, 1.25, .6)); const st = new T.Mesh(new T.PlaneGeometry(1.5, .75), new T.MeshStandardMaterial({ map: signTex('车站', 'Bến xe', '#1f5f86', '#fff', 2, 1), side: T.DoubleSide })); st.position.set(0, 2.05, -.72); st.rotation.y = Math.PI; b.add(st); solid(14.6, 8.9, 3.4, .5); W.finds.bus = [14.6, 7];
    const k = at(5.2, 8.9); k.add(mesh(box(2, .8, .9), wood, 0, .4, 0)); for (let i = 0; i < 14; i++) { const q = mesh(box(.26, .05 + (i % 3) * .03, .34), M(['#b3282d', '#2f5d8c', '#e0a92e', '#4d8a57', '#efe6d2'][i % 5]), -.82 + (i % 7) * .27, .84, i < 7 ? -.2 : .2); q.rotation.y = (rnd() - .5) * .4; k.add(q) } solid(5.2, 8.9, 2.1, 1); W.finds.book = [5.2, 7.7];
  }
  // tiệc sinh nhật
  { const g = at(143.4, -7.6); g.add(mesh(box(2.4, .06, 1.1), M('#f6efe2'), 0, .76, 0), mesh(box(2.3, .5, 1), M('#c7343c'), 0, .5, 0), mesh(cyl(.34, .34, .2, 28), M('#fff4e6', .5), 0, .89, 0), mesh(cyl(.24, .24, .17, 28), M('#f3a7b4', .5), 0, 1.07, 0)); for (let i = 0; i < 6; i++) { const a = i * 1.05; g.add(mesh(cyl(.013, .013, .13, 6), M('#e8c62d'), Math.cos(a) * .16, 1.22, Math.sin(a) * .16), mesh(sph(.022, 8), bulb, Math.cos(a) * .16, 1.31, Math.sin(a) * .16, false)) } solid(143.4, -7.6, 2.5, 1.2);
    const cs = ['#d8213b', '#f0c02e', '#3f8fc4', '#ee7fa0', '#6fb04a']; for (let i = 0; i < 12; i++) { const x = 136 + (i % 6) * .35 + (i > 5 ? 7.4 : 0), y = 2.1 + rnd() * .8; const b = mesh(sph(.2), M(cs[i % 5], .25), x, y, -9 + rnd() * .5); b.scale.y = 1.2; scene.add(b); const l = mesh(cyl(.006, .006, y - .2, 4), M('#ddd'), x, y / 2, b.position.z, false); scene.add(l) } }

  /* ---- characters ---- */
  const limb = (a, b, l, m) => { const g = new T.Group(); g.add(mesh(cyl(b, a, l, 12), m, 0, -l / 2, 0)); g.children[0].rotation.x = Math.PI; g.add(mesh(sph(a, 12), m), mesh(sph(b, 12), m, 0, -l, 0)); return g };
  W.person = function (o) {
    const g = new T.Group(), body = new T.Group(); g.add(body);
    const skin = M(o.skin || '#eebf98', .6), top = M(o.top), pants = M(o.pants), hair = M(o.hair || '#1d1614', .5), shoe = M(o.shoe || '#2a2523', .5);
    const hip = .86; body.position.y = hip;
    const prof = o.f ? [[.001, -.03], [.15, -.025], [.157, .02], [.118, .2], [.15, .36], [.168, .43], [.15, .485], [.09, .53], [.05, .56]] : [[.001, -.04], [.155, -.035], [.155, .05], [.145, .2], [.17, .36], [.196, .43], [.18, .485], [.1, .54], [.055, .57]];
    const to = mesh(G('t' + (o.f ? 1 : 0), () => new T.LatheGeometry(prof.map(p => new T.Vector2(p[0], p[1])), 20)), top); to.scale.z = .72; body.add(to); { const pv = mesh(sph(.145, 20), o.skirt ? M(o.skirt) : pants, 0, -.045, 0); pv.scale.set(1.05, .72, .78); body.add(pv) }
    if (o.coat) { const c = mesh(G('coat', () => new T.CylinderGeometry(.17, .23, .62, 20, 1, true)), new T.MeshStandardMaterial({ color: C(o.coat), roughness: .9, side: T.DoubleSide }), 0, -.16, 0); c.scale.z = .78; body.add(c); body.add(mesh(box(.07, .4, .02), M('#5b8fb0'), 0, .28, .116)) }
    if (o.skirt) { const c = mesh(G('sk', () => new T.CylinderGeometry(.152, .27, .46, 24, 1, true)), new T.MeshStandardMaterial({ color: C(o.skirt), roughness: .9, side: T.DoubleSide }), 0, -.16, 0); c.scale.z = .85; body.add(c) }
    if (o.apron) { const a = mesh(G('ap', () => new T.CylinderGeometry(.16, .21, .62, 20, 1, true, -1.1, 2.2)), new T.MeshStandardMaterial({ color: C(o.apron), roughness: .9, side: T.DoubleSide }), 0, .02, .01); a.scale.z = .8; body.add(a) }
    body.add(mesh(cyl(.045, .052, .12), skin, 0, .6, 0));
    const head = new T.Group(); head.position.y = .76; body.add(head);
    const sk = mesh(sph(.13, 24), skin); sk.scale.set(.9, 1.12, .95); head.add(sk); const jaw = mesh(sph(.088, 16), skin, 0, -.062, .028); jaw.scale.set(.95, .9, .95); head.add(jaw);
    const n = mesh(sph(.017, 10), skin, 0, -.02, .126); n.scale.set(.85, 1.3, 1); head.add(n);
    const eyes = []; for (const s of [-1, 1]) {
      const e = new T.Group(); e.position.set(s * .044, .014, .108); const wh = mesh(sph(.021, 12), M('#fbf8f3', .3), 0, 0, 0, false); wh.scale.set(1.15, .8, .5); const ir = mesh(sph(.0148, 12), M('#2a1a12', .15), 0, 0, .0085, false); ir.scale.z = .5; e.add(wh, ir, mesh(sph(.0035, 6), new T.MeshBasicMaterial({ color: 0xffffff }), .004, .005, .0145, false)); head.add(e); eyes.push(e);
      const br = mesh(box(.04, .0075, .008), hair, s * .045, .05, .116, false); br.rotation.z = -s * .1; head.add(br); const er = mesh(sph(.024, 10), skin, s * .118, -.005, 0); er.scale.set(.5, 1.2, .9); head.add(er)
    }
    const mouth = mesh(sph(.02, 12), M(o.f ? '#c2484a' : '#a8584a', .5), 0, -.072, .113, false); mouth.scale.set(1.15, .28, .4); head.add(mouth);
    const cap = mesh(G('hc', () => new T.SphereGeometry(.14, 24, 16, 0, 6.283, 0, 1.75)), hair, 0, .014, -.012); cap.scale.set(.94, 1.12, .98); cap.rotation.x = -.42; head.add(cap);
    if (o.f) { const fr = mesh(G('fr', () => new T.SphereGeometry(.137, 20, 10, .35, 2.44, .5, .62)), hair, 0, .012, .002); fr.scale.set(.93, 1.12, .98); head.add(fr) }
    if (o.style === 'long') { const h = mesh(G('hl', () => new T.CylinderGeometry(.125, .1, .3, 18, 1, false)), hair, 0, -.11, -.055); h.scale.z = .6; head.add(h); for (const s of [-1, 1]) { const q = mesh(sph(.05, 12), hair, s * .1, -.09, -.01); q.scale.set(.55, 2.7, 1.1); head.add(q) } }
    if (o.style === 'bun') head.add(mesh(sph(.06), hair, 0, .12, -.1));
    if (o.style === 'tails') for (const s of [-1, 1]) { const q = mesh(cyl(.035, .012, .26, 10), hair, s * .15, -.07, -.03); q.rotation.z = s * .3; head.add(q, mesh(sph(.028, 10), M('#d8213b'), s * .125, .05, -.03)) }
    if (o.cap) { head.add(mesh(G('cap', () => new T.SphereGeometry(.147, 20, 10, 0, 6.283, 0, 1.35)), M(o.cap), 0, .035, -.005)); const v = mesh(cyl(.1, .1, .012, 20), M(o.cap), 0, .068, .115); v.scale.z = .8; head.add(v) }
    if (o.glass) for (const s of [-1, 1]) { const r = new T.Mesh(G('gl', () => new T.TorusGeometry(.029, .0035, 6, 20)), M('#22201f', .3)); r.position.set(s * .044, .012, .127); head.add(r) }
    if (o.scarf) { const s = new T.Mesh(G('sc', () => new T.TorusGeometry(.068, .032, 10, 20)), M(o.scarf)); s.rotation.x = Math.PI / 2; s.position.y = .57; s.castShadow = true; body.add(s) }
    if (o.bag) { const b = mesh(box(.27, .36, .13), M(o.bag), 0, .28, -.19); body.add(b, mesh(box(.2, .15, .04), M(o.bag, .6), 0, .22, -.26)); for (const s of [-1, 1]) { const q = new T.Mesh(G('strap', () => new T.TorusGeometry(.13, .013, 6, 24)), M(o.bag)); q.rotation.y = Math.PI / 2; q.scale.set(.86, 1.12, 1.6); q.position.set(s * .095, .33, -.012); q.castShadow = true; body.add(q) } }
    const sl = o.sleeve === 0 ? skin : (o.coat ? M(o.coat) : top), arms = [], legs = [];
    for (const s of [-1, 1]) {
      const a = limb(.05, .038, .27, o.coat ? M(o.coat) : top); a.position.set(s * (o.f ? .158 : .186), .435, 0); a.rotation.z = s * .1; const f = limb(.038, .028, .23, sl); f.position.y = -.27; const hd = mesh(sph(.036, 12), skin, 0, -.27, .005); hd.scale.set(.75, 1.25, 1); f.add(hd); a.add(f); body.add(a); arms.push([a, f]);
      const l = limb(.078, .055, .4, o.skirt ? skin : pants); l.position.set(s * .075, -.03, 0); const c = limb(.055, .04, .38, o.skirt ? skin : pants); c.position.y = -.4; const ft = mesh(sph(.06, 12), shoe, 0, -.405, .045); ft.scale.set(.75, .62, 1.75); c.add(ft); l.add(c); body.add(l); legs.push([l, c])
    }
    g.scale.setScalar(o.k || 1); scene.add(g);
    const P = { g, body, head, mouth, eyes, arms, legs, ph: Math.random() * 6, amt: 0, talk: 0, wave: 0, h: 1.62 * (o.k || 1) };
    P.tick = (dt, speed) => {
      P.amt += ((speed > .1 ? 1 : 0) - P.amt) * Math.min(1, dt * 9); P.ph += dt * (speed > .1 ? 2.6 + speed * 1.65 : 1.5); const t = P.ph, a = P.amt, run = speed > 3.4 ? 1.3 : 1;
      legs.forEach(([l, c], i) => { const q = t + i * Math.PI; l.rotation.x = Math.sin(q) * .52 * a * run; c.rotation.x = Math.max(0, Math.sin(q - 1.3)) * .85 * a * run });
      arms.forEach(([m, f], i) => { const q = t + (1 - i) * Math.PI, id = Math.sin(t + i) * .03 * (1 - a); m.rotation.x = Math.sin(q) * .46 * a * run + id; f.rotation.x = -(.18 + .5 * a * run) });
      if (P.talk > 0) { P.talk -= dt; const b = arms[1]; b[0].rotation.x = -.5 + Math.sin(t * 2.3) * .16; b[1].rotation.x = -1.05 + Math.sin(t * 3.1) * .25; mouth.scale.y = .3 + Math.abs(Math.sin(t * 8) * Math.sin(t * 3.3)) * .75; head.rotation.x = Math.sin(t * 2) * .045 } else { mouth.scale.y += (.28 - mouth.scale.y) * .3; head.rotation.x *= .9 }
      if (P.wave > 0) { P.wave -= dt; const b = arms[0]; b[0].rotation.z = -2.5; b[0].rotation.x = 0; b[1].rotation.x = 0; b[1].rotation.z = Math.sin(t * 7) * .4 } else { arms[0][0].rotation.z = -.1; arms[0][1].rotation.z = 0 }
      body.position.y = hip + Math.abs(Math.sin(t)) * .035 * a - .012 * a + Math.sin(t) * .004 * (1 - a); body.rotation.x = .05 * a * run;
      if (P.sit) { const c = P.sit === 2, w = c ? P.ph * 1.6 : 0; legs.forEach(([l, k], i) => { l.rotation.x = -1.35 + (c ? Math.sin(w + i * Math.PI) * .35 : -.1); k.rotation.x = 1.35 + (c ? Math.cos(w + i * Math.PI) * .35 : 0) }); body.position.y = c ? .98 : .54; body.rotation.x = c ? .22 : 0; if (c) arms.forEach(([m, f]) => { m.rotation.x = -.95; f.rotation.x = -.35 }) }
      const bl = (performance.now() / 1000 + P.h * 7) % 3.7; eyes.forEach(e => e.scale.y = bl < .12 ? .1 : 1)
    }; return P;
  };
  const looks = {
    wang: { f: 1, top: '#2f6f73', pants: '#2c3340', skirt: '#3b3f4d', style: 'bun', scarf: '#e6d3b0', glass: 1 },
    fruit: { top: '#e8e0cf', pants: '#4a4f58', apron: '#3f8f4a', skin: '#dba67c', cap: '#3f8f4a' },
    waiter: { f: 1, top: '#b3242a', pants: '#26242a', apron: '#2a2327', style: 'bun' },
    seller: { f: 1, top: '#f1ece4', pants: '#22324a', skirt: '#22324a', style: 'long' },
    doctor: { top: '#dfeaf0', pants: '#39424c', coat: '#fbfbf8', glass: 1 },
    driver: { top: '#3f6b8f', pants: '#33363c', cap: '#26384a', skin: '#d9a57a' },
    baker: { f: 1, top: '#f7e9ea', pants: '#5a3a44', apron: '#e88aa0', style: 'bun' }, florist: { f: 1, top: '#6fa07a', pants: '#fff', skirt: '#4a5a44', style: 'long' },
    barista: { top: '#efe6d6', pants: '#33302e', apron: '#5b3521' }, bookman: { top: '#7a5a3c', pants: '#3a3a3f', glass: 1, hair: '#8d8a86' }, cashier: { f: 1, top: '#d2691e', pants: '#2f3a4a', style: 'tails' },
    xue: { f: 1, top: '#f2b4c0', pants: '#fff', skirt: '#d8506f', style: 'tails', k: .88 }
  };
  // vị trí đứng của nhân vật: x, z, hướng nhìn
  const spots = { driver: [-4, 5.6, 0], xue: [140, -8, 0] }; W.rooms = {}; Object.keys(SHOPS).forEach((id, i) => { W.rooms[id] = { x: i * 40, z: 500 }; spots[SHOPS[id].npc] = [i * 40, 497.4, 0] });
  W.npc = {}; for (const k in looks) { const p = W.person(looks[k]); const [x, z, r] = spots[k]; p.g.position.set(x, .12, z); p.g.rotation.y = r; p.home = r; W.npc[k] = p }
  W.driver2 = W.person(looks.driver); W.driver2.g.position.set(134, .12, 5.6); W.driver2.g.rotation.y = W.driver2.home = 0;
  { const b = W.bike = new T.Group(), m = M('#1f7a8a', .3, .3), d = M('#1c1c1e'), tube = (x0, y0, x1, y1) => { const l = Math.hypot(x1 - x0, y1 - y0), q = mesh(cyl(.02, .02, l, 8), m, 0, (y0 + y1) / 2, (x0 + x1) / 2); q.rotation.x = Math.atan2(x1 - x0, y1 - y0); b.add(q) };
    W.wheels = [-.52, .54].map(z => { const w = new T.Group(); w.position.set(0, .33, z); const r = new T.Mesh(new T.TorusGeometry(.31, .022, 8, 28), d); r.rotation.y = Math.PI / 2; r.castShadow = true; w.add(r); for (let i = 0; i < 4; i++) { const s = mesh(cyl(.004, .004, .6, 4), M('#c9ccd0', .3, .7), 0, 0, 0, false); s.rotation.x = i * Math.PI / 4; w.add(s) } b.add(w); return w });
    tube(-.52, .33, -.12, .78); tube(-.52, .33, 0, .33); tube(0, .33, -.14, .82); tube(-.1, .74, .4, .8); tube(0, .33, .4, .76); tube(.54, .33, .38, .95); b.add(mesh(box(.14, .05, .26), d, 0, .85, -.15), mesh(box(.5, .03, .03), d, 0, .97, .37), mesh(box(.3, .2, .24), M('#a9793f'), 0, .85, .58)); b.visible = false; scene.add(b) }
  W.guests = [['wang', 137.6, -7.4, .5], ['doctor', 144.9, -6.4, -1.1]].map(([k, x, z, r]) => { const p = W.person(looks[k]); p.g.position.set(x, .12, z); p.g.rotation.y = r; p.g.visible = false; return p });
  W.clients = [{ f: 1, top: '#c79a3b', pants: '#33405a', style: 'long' }, { top: '#5b6e55', pants: '#3a3a3f', skin: '#e2b088' }, { f: 1, top: '#8a4a6b', pants: '#fff', skirt: '#3f3a4d', style: 'bun', glass: 1 }, { top: '#a63a2e', pants: '#2b3a55', cap: '#22324a' }, { f: 1, top: '#4f7f9a', pants: '#ddd3c2', style: 'tails', k: .93 }, { top: '#d9d4ca', pants: '#6b5b48', glass: 1, hair: '#77726c' }].map(l => { const p = W.person(l); p.g.visible = false; p.home = Math.PI; return p });
  /* ---- bên trong cửa hàng ---- */
  const thing = (k, c) => { const g = new T.Group(), m = M(c, .5), a = (...q) => g.add(mesh(...q));
    if (k === 'ball') for (const [x, y, z] of [[-.08, .08, -.06], [.08, .08, -.06], [0, .08, .08], [0, .2, 0]]) a(sph(.085, 12), m, x, y, z);
    else if (k === 'long') for (const x of [-.09, 0, .09]) { const q = mesh(cyl(.035, .035, .26, 10), m, x, .04, 0); q.rotation.x = Math.PI / 2; g.add(q) }
    else if (k === 'big') { a(sph(.15, 16), m, 0, .15, 0) }
    else if (k === 'cup') { a(cyl(.07, .05, .16), M('#f7f3ea', .3), 0, .08, 0); a(cyl(.062, .062, .012), m, 0, .162, 0); a(cyl(.072, .07, .06), m, 0, .09, 0) }
    else if (k === 'cake') { a(cyl(.14, .14, .11, 24), m, 0, .06, 0); a(cyl(.142, .142, .03, 24), M('#fff6ea'), 0, .12, 0); a(sph(.03, 8), M('#c81e2a', .3), 0, .16, 0) }
    else if (k === 'flower') { a(cyl(.07, .05, .14), M('#8fb0b8', .3), 0, .07, 0); for (let i = 0; i < 5; i++) { const x = Math.cos(i * 1.26) * .07, z = Math.sin(i * 1.26) * .07; a(cyl(.006, .006, .2, 4), M('#4f7e35'), x * .7, .2, z * .7); a(sph(.045, 10), m, x, .3, z) } }
    else if (k === 'shirt') { a(box(.3, .06, .3), m, 0, .03, 0); a(box(.28, .06, .28), M('#f1ece4'), 0, .09, 0); a(box(.3, .06, .3), m, 0, .15, 0) }
    else { a(box(.2, .05, .28), m, 0, .03, 0); a(box(.2, .05, .28), M('#efe6d2'), .01, .08, 0); a(box(.2, .05, .28), m, 0, .13, 0) } return g };
  W.goods = {};
  for (const id in SHOPS) { const s = SHOPS[id], { x: X, z: Z } = W.rooms[id], g = new T.Group(); g.position.set(X, .12, Z); scene.add(g); const add = (...a) => { const o = mesh(...a); g.add(o); return o };
    const wm = side => { const q = new T.MeshStandardMaterial({ color: C(s.wall), roughness: .95, side: T.BackSide }); return q }, sh = new T.Mesh(new T.BoxGeometry(11, 3.6, 9), [wm(), wm(), new T.MeshStandardMaterial({ color: C('#f7f3ea'), side: T.BackSide, emissive: C('#6b665c'), emissiveIntensity: .5 }), wm(), wm(), wm()]); sh.position.y = 1.8; g.add(sh);
    const ft = tex(256, 256, (c, w, h) => { c.fillStyle = s.floor; c.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) { c.fillStyle = `rgba(${y % 2 ? '0,0,0' : '255,255,255'},${.03 + rnd() * .07})`; c.fillRect(0, y * 32, w, 32); c.fillStyle = 'rgba(30,15,5,.35)'; c.fillRect(0, y * 32, w, 2); c.fillRect((y * 97) % 256, y * 32, 2, 32) } }, [4, 3]), fl = new T.Mesh(new T.PlaneGeometry(11, 9), new T.MeshStandardMaterial({ map: ft, roughness: .7 })); fl.rotation.x = -Math.PI / 2; fl.position.y = .004; fl.receiveShadow = true; g.add(fl);
    for (const [w, d, x, z] of [[11, .08, 0, -4.44], [.08, 9, -5.44, 0], [.08, 9, 5.44, 0]]) add(box(w, .16, d), M('#5a4030'), x, .08, z, false);
    const face = (w, h, tx, x, y, z, ry, em = .25) => { const m = new T.MeshStandardMaterial({ map: tx, roughness: .7, emissive: C('#fff'), emissiveMap: tx, emissiveIntensity: em }), q = new T.Mesh(new T.PlaneGeometry(w, h), m); q.position.set(x, y, z); q.rotation.y = ry; g.add(q) };
    face(3.6, .9, signTex(s.zh, s.vi, '#8f1d22', '#ffe2a1', 3.6, .9), 0, 2.85, -4.46, 0);
    face(1.9, 2.5, tex(190, 250, (c, w, h) => { c.fillStyle = '#4a2f22'; c.fillRect(0, 0, w, h); const q = c.createLinearGradient(0, 0, w, h); q.addColorStop(0, '#e8f3f7'); q.addColorStop(1, '#a9c6d2'); c.fillStyle = q; c.fillRect(12, 12, 78, h - 24); c.fillRect(100, 12, 78, h - 24); c.fillStyle = '#d9b45a'; c.fillRect(80, 120, 6, 36); c.fillRect(104, 120, 6, 36) }), 0, 1.25, 4.46, Math.PI, .5);
    face(1.4, .5, signTex('出口', 'Lối ra', '#1f7a45', '#fff', 1.4, .5), 0, 2.85, 4.46, Math.PI, .5);
    for (const x of [-3.4, 3.4]) face(2.4, 1.6, tex(240, 160, (c, w, h) => { c.fillStyle = '#6a4a34'; c.fillRect(0, 0, w, h); const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#bfe0f2'); q.addColorStop(1, '#eef3e4'); c.fillStyle = q; c.fillRect(10, 10, 105, h - 20); c.fillRect(125, 10, 105, h - 20) }), x, 1.75, 4.46, Math.PI, .5);
    const sol = (x, z, w, d) => solid(X + x, Z + z, w, d); sol(0, -4.8, 11, .6); sol(-5.75, 0, .6, 9); sol(5.75, 0, .6, 9); sol(0, 4.8, 11, .6);
    add(box(4.6, .92, .66), M('#7a4a2c'), 0, .46, -1.7); add(box(4.8, .06, .8), M('#d9b98a', .5), 0, .95, -1.7); sol(0, -1.7, 4.8, .8); add(box(.34, .2, .26), M('#2b2f33', .4), 1.7, 1.08, -1.75); add(box(.3, .2, .03), M('#7fb7a2', .2), 1.7, 1.27, -1.82);
    if (s.items) { const all = []; s.items.forEach((it, i) => { const o = thing(it[7], it[8]); o.position.set(-1.9 + i * .62, .98, -1.62); g.add(o) });
      for (const sd of [-1, 1]) { add(box(.42, 2.1, 4.2), M('#8a5a34'), sd * 5.2, 1.05, -1); sol(sd * 5.05, -1, .8, 4.3); for (let l = 0; l < 3; l++) { add(box(.6, .05, 4.1), M('#c79a63'), sd * 4.85, .5 + l * .6, -1); const it = (l + (sd > 0 ? 2 : 0)) % s.items.length; for (let k = 0; k < 7; k++) { const o = thing(s.items[it][7], s.items[it][8]); o.position.set(sd * 4.8, .53 + l * .6, -2.75 + k * .58); g.add(o); all.push([it, k, o]) } } }
      W.goods[id] = stock => all.forEach(([it, k, o]) => o.visible = (stock[it] || 0) > k * 2) }
    const seat = (x, z, r, l) => { const p = W.person(l); p.g.position.set(X + x, .12, Z + z); p.g.rotation.y = r; p.sit = 1; p.tick(0, 0); W.sitters.push(p) }; W.sitters = W.sitters || [];
    if (s.tables) for (const x of [-3, 3]) { add(cyl(.6, .6, .05, 24), wood, x, .74, 1.9); add(cyl(.05, .05, .74), dark, x, .37, 1.9); sol(x, 1.9, 2.4, 1.1); for (const q of [-1, 1]) { add(cyl(.21, .21, .05), M('#a82a22'), x + q * .95, .45, 1.9); add(cyl(.03, .03, .45), dark, x + q * .95, .22, 1.9) } const o = thing(s.items[0][7], s.items[0][8]); o.position.set(x, .77, 1.9); g.add(o); seat(x - .95, 1.9, Math.PI / 2, x < 0 ? { f: 1, top: '#5d7fa3', pants: '#3a3d45', style: 'long' } : { top: '#a8703a', pants: '#2f3340' }) }
    if (s.desks) { face(3.4, 1.2, tex(340, 120, (c, w, h) => { c.fillStyle = '#244a3a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4f1e6'; c.font = '700 50px "Noto Serif SC",serif'; c.textAlign = 'center'; c.fillText('你好，中文！', w / 2, 78) }), 0, 1.7, -4.45, 0); for (const x of [-3, 3]) for (const z of [.2, 2.2]) { add(box(1.3, .05, .6), wood, x, .74, z); for (const q of [-.6, .6]) add(box(.05, .74, .5), dark, x + q, .37, z); add(box(.44, .05, .44), wood, x, .45, z + .6); sol(x, z + .3, 1.5, 1.2); if (x * z < 0 || z > 1) seat(x, z + .6, Math.PI, z > 1 ? (x < 0 ? { top: '#4d8a57', pants: '#2f3340' } : { f: 1, top: '#d8506f', pants: '#2f3340', style: 'tails' }) : { f: 1, top: '#e0a92e', pants: '#2f3340', style: 'bun' }) } }
    if (s.bed) { add(box(1.1, .5, 2.2), M('#dfe6e8'), -4.3, .3, .8); add(box(1, .16, 2.1), M('#ffffff'), -4.3, .62, .8); add(box(.8, .12, .4), M('#a9cfe0'), -4.3, .76, -.05); sol(-4.3, .8, 1.3, 2.4); add(box(.5, 1.9, 1.8), M('#f4f7f7', .4), 5.1, .95, .8); sol(5.1, .8, .9, 2); for (let i = 0; i < 6; i++) add(box(.12, .18, .1), M(['#c4262e', '#3f8fc4', '#f0c02e'][i % 3]), 4.95, 1.99, .1 + i * .25); face(1, 1, signTex('药', 'Thuốc', '#fff', '#c4262e', 1, 1), 3.2, 2, -4.45, 0) }
  }
  // người qua đường
  const walkers = [[{ f: 1, top: '#c79a3b', pants: '#33405a', style: 'long' }, 1.15, 6.3], [{ top: '#5b6e55', pants: '#3a3a3f', skin: '#e2b088' }, -1.3, -6], [{ f: 1, top: '#8a4a6b', pants: '#ddd3c2', style: 'bun' }, -1.05, 6.9], [{ top: '#d9d4ca', pants: '#2b3a55', cap: '#a63a2e' }, 1.25, -5.6], [{ top: '#34507a', pants: '#6b5b48', glass: 1 }, 1, 7.4]].map(([l, v, z], i) => { const p = W.person(l); p.v = v; p.z0 = 0; p.g.position.set(-48 + i * 21, .12, z); p.g.rotation.y = v > 0 ? Math.PI / 2 : -Math.PI / 2; return p });
  [[{ top: '#a8703a', pants: '#2f3340' }, 1.1, 6.4, -48], [{ f: 1, top: '#5d7fa3', pants: '#ddd3c2', style: 'long' }, -1.2, -6.2, -48], [{ f: 1, top: '#4d8a57', pants: '#33405a', style: 'bun' }, 1.2, -6.4, 48], [{ top: '#7d2230', pants: '#3a3a3f', cap: '#d9d4ca' }, -1, 6.2, 48]].forEach(([l, v, z, z0], i) => { const p = W.person(l); p.v = v; p.z0 = z0; p.g.position.set(-30 + i * 22, .12, z0 + z); p.g.rotation.y = v > 0 ? Math.PI / 2 : -Math.PI / 2; walkers.push(p) });
  const cars = [['#c9ced3', 7, 1.7, -90], ['#2f4f7a', 8.5, 1.7, 30], ['#8a2f2b', -7.5, -1.7, 80], ['#d8d2c6', 7.5, -46.3, 0], ['#3a5a44', -7, -49.7, 100], ['#b9862f', 8, 49.7, 60], ['#5a5f66', -8, 46.3, 10]].map(([c, v, z, x]) => { const g = car(x, z, v > 0 ? 0 : Math.PI, c); g.v = v; return g });

  /* ---- marker, sky, light ---- */
  const mk = new T.Group(), mkM = new T.MeshStandardMaterial({ color: C('#ffb21f'), emissive: C('#ff9a00'), emissiveIntensity: .7, roughness: .4 }); const cone = new T.Mesh(new T.ConeGeometry(.17, .34, 4), mkM); cone.rotation.x = Math.PI; mk.add(cone); const rg = new T.Mesh(new T.RingGeometry(.55, .68, 40), new T.MeshBasicMaterial({ color: 0xffb21f, transparent: true, opacity: .85, side: T.DoubleSide })); rg.rotation.x = -Math.PI / 2; scene.add(mk, rg);
  W.mark = p => { mk.visible = rg.visible = !!p; if (p) { mk.position.set(p.x, 2.15, p.z); rg.position.set(p.x, .15, p.z) } };
  const sky = new T.Mesh(new T.SphereGeometry(380, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() }, s: { value: new T.Vector3(0, 1, 0) }, sc: { value: new T.Color() }, n: { value: 0 } },
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;uniform vec3 a,b,s,sc;uniform float n;float h(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 d=normalize(p);float t=pow(clamp(d.y*1.5,0.,1.),.6);vec3 c=mix(b,a,t);float g=max(dot(d,s),0.);c+=sc*(pow(g,8.)*.22+pow(g,900.)*2.);if(d.y>.02){vec2 q=d.xz/(d.y+.12)*1.6;float f=ns(q)*.5+ns(q*2.1)*.3+ns(q*4.3)*.2;c=mix(c,mix(b,vec3(1.),.6)*(1.-n*.75),smoothstep(.52,.85,f)*.75*smoothstep(.02,.22,d.y));}
    if(n>.5&&d.y>.05){vec2 q=floor(d.xz/(d.y+.3)*420.);c+=step(.9985,h(q))*n*.8;}gl_FragColor=vec4(c,1.);}` })); scene.add(sky);
  const sun = new T.DirectionalLight(0xffffff, 3), hemi = new T.HemisphereLight(0xffffff, 0x887766, 1); sun.castShadow = true; sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); const sc = sun.shadow.camera; sc.left = sc.bottom = -20; sc.right = sc.top = 20; sc.near = 1; sc.far = 90; sun.shadow.bias = -.0004; sun.shadow.normalBias = .03; scene.add(sun, sun.target, hemi);
  // [đỉnh trời, chân trời, màu nắng, độ nắng, hướng nắng, sáng chung, đêm]
  const PH = [['#4f93d6', '#e9ece6', '#ffeccb', 2.9, [-.7, .62, .75], .85, 0], ['#3f8ad4', '#dcebf2', '#fff0d2', 3.1, [-.45, .9, .7], .9, 0], ['#3a86d2', '#d5e8f3', '#fff8ea', 3.2, [.1, 1, .5], .95, 0], ['#4389cf', '#e6ead9', '#ffeec8', 3.1, [.5, .8, .65], .9, 0], ['#5b86bd', '#f8d8a4', '#ffcf8c', 2.8, [.8, .5, .62], .78, .1], ['#4a4a86', '#f79a5e', '#ff9a58', 2, [.95, .28, .5], .85, .65], ['#0d1636', '#33406b', '#a9bdf2', .85, [-.4, .8, .6], .55, 1], ['#9fc4dc', '#efe9dc', '#fff3dc', 1.5, [.35, 1, .55], 1.05, 0]];
  const cur = { a: new T.Color(), b: new T.Color(), c: new T.Color(), i: 1, d: new T.Vector3(), h: 1, n: 0 }; let tg = 0;
  W.phase = (i, now) => { tg = i; if (now) blend(1) };
  function blend(k) { const p = PH[tg]; cur.a.lerp(C(p[0]), k); cur.b.lerp(C(p[1]), k); cur.c.lerp(C(p[2]), k); cur.i += (p[3] - cur.i) * k; cur.d.lerp(new T.Vector3(...p[4]).normalize(), k); cur.h += (p[5] - cur.h) * k; cur.n += (p[6] - cur.n) * k;
    const u = sky.material.uniforms; u.a.value.copy(cur.a); u.b.value.copy(cur.b); u.s.value.copy(cur.d).normalize(); u.sc.value.copy(cur.c).multiplyScalar(1 - cur.n * .8); u.n.value = cur.n; scene.fog.color.copy(cur.b); sun.color.copy(cur.c); sun.intensity = cur.i; hemi.intensity = cur.h; hemi.color.copy(cur.a).lerp(new T.Color(1, 1, 1), .55); hemi.groundColor.copy(cur.c).multiplyScalar(.45); glow.forEach(([m, v, z]) => m.emissiveIntensity = (z || 0) + v * cur.n); poolM.opacity = cur.n * .55; renderer.toneMappingExposure = .82 + cur.n * .25 }
  blend(1);

  /* ---- fireworks ---- */
  const fw = []; const fg = new T.PlaneGeometry(1, 1); let fwOn = 0;
  W.party = s => fwOn = s;
  function boom() { const n = 110, p = new Float32Array(n * 3), v = [], c = C(['#ff5a4d', '#ffd34d', '#7fd0ff', '#ff8fd0', '#9dff8f'][Math.floor(Math.random() * 5)]), o = new T.Vector3(128 + Math.random() * 26, 22 + Math.random() * 9, -30 - Math.random() * 8); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, z = Math.random() * 2 - 1, r = Math.sqrt(1 - z * z), q = 5 + Math.random() * 1.5; v.push([Math.cos(a) * r * q, z * q, Math.sin(a) * r * q]); p.set([o.x, o.y, o.z], i * 3) } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); const m = new T.Points(g, new T.PointsMaterial({ color: c, size: .32, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); m.frustumCulled = false; scene.add(m); fw.push({ m, v, t: 0 }) }

  W.resize = () => { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 66 : 52; cam.updateProjectionMatrix() };
  W.resize(); addEventListener('resize', W.resize);
  W.tick = (dt, pp) => {
    const t = performance.now() / 1000; blend(Math.min(1, dt * 1.2));
    sun.position.set(pp.x, 0, pp.z).addScaledVector(cur.d.clone().normalize(), 45); sun.target.position.set(pp.x, 0, pp.z); sky.position.set(pp.x, 0, pp.z);
    const inn = pp.z > 300; for (const k in W.npc) if (inn === W.npc[k].g.position.z > 300) W.npc[k].tick(dt, 0); if (inn) { W.clients.forEach(p => p.g.visible && p.tick(dt, p.sp || 0)); W.sitters.forEach(p => p.tick(dt, 0)) } W.driver2.tick(dt, 0); W.guests.forEach(p => p.g.visible && p.tick(dt, 0));
    walkers.forEach(p => { const x = p.g.position; const s = Math.sign(x.z - p.z0), dd = Math.hypot(x.x - pp.x, x.z - pp.z); p.lane = p.lane || x.z; if (dd < 1.5) x.z = p.z0 + s * Math.max(4.9, Math.min(8, Math.abs(x.z - p.z0 + Math.sign(x.z - pp.z || 1) * dt * 2.2))); else x.z += (p.lane - x.z) * dt * .5; x.x += p.v * dt; if (x.x > 62) x.x = -62; if (x.x < -62) x.x = 62; p.tick(dt, Math.abs(p.v)) });
    cars.forEach(c => { const near = Math.abs(pp.z - c.position.z) < 3.4 && (pp.x - c.position.x) * Math.sign(c.v) > 0 && Math.abs(pp.x - c.position.x) < 8, block = cars.some(q => q !== c && Math.abs(q.position.z - c.position.z) < 2 && (q.position.x - c.position.x) * Math.sign(c.v) > 0 && Math.abs(q.position.x - c.position.x) < 6); c.sp = (c.sp || 0) + ((near || block ? 0 : 1) - (c.sp || 0)) * Math.min(1, dt * 5); c.position.x += c.v * c.sp * dt; if (c.position.x > 196) c.position.x = -96; if (c.position.x < -96) c.position.x = 196 });
    cat.tl.rotation.z = Math.sin(t * 2) * .5; cat.h.rotation.y = Math.sin(t * .7) * .5; dog.tl.rotation.z = Math.sin(t * 11) * .6; dog.h.rotation.z = Math.sin(t * .9) * .15;
    cone.position.y = Math.sin(t * 3) * .08; mk.rotation.y = t * 1.6; rg.scale.setScalar(1 + Math.sin(t * 3) * .06);
    if (fwOn && Math.random() < dt * 1.5) boom();
    for (let i = fw.length - 1; i >= 0; i--) { const f = fw[i], a = f.m.geometry.attributes.position; f.t += dt; f.v.forEach((v, k) => { v[1] -= 3 * dt; a.array[k * 3] += v[0] * dt; a.array[k * 3 + 1] += v[1] * dt; a.array[k * 3 + 2] += v[2] * dt; v[0] *= .985; v[2] *= .985 }); a.needsUpdate = true; f.m.material.opacity = Math.max(0, 1 - f.t / 2.1); if (f.t > 2.1) { scene.remove(f.m); f.m.geometry.dispose(); f.m.material.dispose(); fw.splice(i, 1) } }
    const far = (g, d) => Math.hypot(g.position.x - pp.x, g.position.z - pp.z) < d; walkers.forEach(p => p.g.visible = far(p.g, 48)); cars.forEach(c => c.visible = far(c, 95)); for (const k in W.npc) W.npc[k].g.visible = far(W.npc[k].g, 48); W.driver2.g.visible = far(W.driver2.g, 48); W.sitters.forEach(p => p.g.visible = far(p.g, 20)); cat.g.visible = far(cat.g, 40); dog.g.visible = far(dog.g, 40);
    renderer.render(scene, cam);
  };
  W.collide = (x, z, r = .32) => { for (const [a, b, c, d] of W.solids) if (x > a - r && x < c + r && z > b - r && z < d + r) return true; return false };
  return W;
};
