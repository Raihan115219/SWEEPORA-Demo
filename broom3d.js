/* =====================================================================
   SWEEPORA — draggable 3D broom viewer (Three.js, procedural geometry)
   window.Sweepora3D.mount(element, { type, tilt }) -> { setType, reset, nudge } | null
   Returns null when WebGL or Three.js is unavailable, so the still image stays.
   ===================================================================== */
(function () {
  "use strict";
  const THREE = window.THREE;

  const PALETTES = {
    straw: [0xb69856, 0xcbaf6c, 0x968246, 0xdbc284, 0x827a40, 0xa88648],
    gold: [0xc89e52, 0xe2bd6c, 0xab803c, 0xeed28e, 0x948040, 0xb98c46],
    coco: [0x94663a, 0xb58752, 0x704c2d, 0xcaa068, 0x825a34],
    khajur: [0x9e945c, 0xb8aa70, 0x7e7a46, 0xccbc84, 0x927e4c]
  };
  const FOREST = 0x2c5c43, FOREST_DEEP = 0x1f4733, SAND = 0xdda96a, COCOA = 0x453528, WOOD = 0xb0804e;
  const TOTAL_HEIGHT = 10;

  /* Seeded random numbers, so every visit shows the same broom */
  function random(seed) {
    let s = seed >>> 0;
    const next = () => {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    next.between = (a, b) => a + (b - a) * next();
    next.pick = (list) => list[Math.floor(next() * list.length)];
    return next;
  }

  const linear = (hex, f = 1) => new THREE.Color(hex).convertSRGBToLinear().multiplyScalar(f);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  /* ---------- Geometry builder: many strands merged into one mesh ---------- */
  function Builder() {
    const pos = [], col = [], idx = [];
    const vertex = (p, c) => { pos.push(p.x, p.y, p.z); col.push(c.r, c.g, c.b); return pos.length / 3 - 1; };
    return {
      /** Tapered three-sided tube following a list of points. */
      tube(points, r0, r1, color, shadeAt) {
        const rings = [];
        const n = points.length - 1;
        points.forEach((p, i) => {
          const t = i / n;
          const dir = points[Math.min(n, i + 1)].clone().sub(points[Math.max(0, i - 1)]).normalize();
          const side = V(1, 0, 0).cross(dir);
          if (side.lengthSq() < 1e-4) side.set(0, 0, 1).cross(dir);
          side.normalize();
          const up = dir.clone().cross(side).normalize();
          const radius = r0 + (r1 - r0) * t;
          const c = shadeAt ? color.clone().multiplyScalar(shadeAt(t)) : color;
          rings.push([0, 1, 2].map((k) => {
            const a = (k / 3) * Math.PI * 2;
            return vertex(p.clone().addScaledVector(side, Math.cos(a) * radius).addScaledVector(up, Math.sin(a) * radius), c);
          }));
        });
        for (let i = 0; i < n; i++) {
          for (let k = 0; k < 3; k++) {
            const a = rings[i][k], b = rings[i][(k + 1) % 3], c = rings[i + 1][k], d = rings[i + 1][(k + 1) % 3];
            idx.push(a, c, b, b, c, d);
          }
        }
      },
      /** Single thin triangle, used for the feathery flower tips. */
      blade(base, tip, width, color) {
        const side = tip.clone().sub(base).cross(V(0.3, 0.1, 1)).normalize().multiplyScalar(width);
        idx.push(vertex(base.clone().add(side), color), vertex(base.clone().sub(side), color), vertex(tip, color));
      },
      /** Flat folded leaf with a bulging width profile. */
      leaf(points, width, face, color) {
        const n = points.length - 1;
        const rows = points.map((p, i) => {
          const t = i / n;
          const w = width * (0.35 + 1.1 * Math.pow(Math.sin(Math.min(1, t * 0.95) * Math.PI), 0.8)) * 0.5 * (1 - Math.pow(t, 6));
          const side = V(Math.cos(face), 0, Math.sin(face)).multiplyScalar(w);
          const fold = V(-Math.sin(face), 0, Math.cos(face)).multiplyScalar(w * 0.35);
          return [
            vertex(p.clone().sub(side), color.clone().multiplyScalar(1.08)),
            vertex(p.clone().add(fold), color.clone().multiplyScalar(1.22)),
            vertex(p.clone().add(side), color.clone().multiplyScalar(0.82))
          ];
        });
        for (let i = 0; i < n; i++) {
          for (let k = 0; k < 2; k++) {
            idx.push(rows[i][k], rows[i + 1][k], rows[i][k + 1], rows[i][k + 1], rows[i + 1][k], rows[i + 1][k + 1]);
          }
        }
      },
      geometry() {
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
        g.setIndex(idx);
        g.computeVertexNormals();
        return g;
      }
    };
  }

  const bezier = (a, b, c, n) => new THREE.QuadraticBezierCurve3(a, b, c).getPoints(n);

  /* ---------- Shared parts ---------- */
  function woodTexture(base) {
    const canvas = document.createElement("canvas");
    canvas.width = 256; canvas.height = 256;
    const g = canvas.getContext("2d");
    g.fillStyle = "#" + base.toString(16).padStart(6, "0");
    g.fillRect(0, 0, 256, 256);
    const rng = random(base);
    for (let i = 0; i < 420; i++) {
      g.strokeStyle = rng() > 0.5 ? `rgba(60,35,15,${rng.between(0.05, 0.28)})` : `rgba(255,235,190,${rng.between(0.05, 0.22)})`;
      g.lineWidth = rng.between(0.5, 2.6);
      const x = rng() * 256;
      g.beginPath(); g.moveTo(x, -4); g.bezierCurveTo(x + rng.between(-5, 5), 80, x + rng.between(-5, 5), 170, x + rng.between(-4, 4), 260); g.stroke();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    return texture;
  }

  function shadowed(mesh) { mesh.castShadow = true; mesh.receiveShadow = true; return mesh; }

  function rod(group, y0, y1, r0, r1, color) {
    const mesh = shadowed(new THREE.Mesh(
      new THREE.CylinderGeometry(r1, r0, y1 - y0, 40),
      new THREE.MeshStandardMaterial({ map: woodTexture(color), roughness: 0.62 })
    ));
    mesh.position.y = (y0 + y1) / 2;
    group.add(mesh);
  }

  /** Tightly wound cord: a stack of thin rings. */
  function wrap(group, y, height, radius, color, flat = 1, cord = 0.045) {
    const turns = Math.max(2, Math.round(height / (cord * 1.7)));
    const geometry = new THREE.TorusGeometry(radius, cord, 8, 56);
    const material = new THREE.MeshStandardMaterial({ color: linear(color), roughness: 0.55 });
    for (let i = 0; i < turns; i++) {
      const ring = shadowed(new THREE.Mesh(geometry, material));
      ring.rotation.x = Math.PI / 2;
      ring.rotation.y = (i % 2 ? 1 : -1) * 0.012;
      ring.position.y = y - height / 2 + (i + 0.5) * (height / turns);
      ring.scale.set(i % 2 ? 0.992 : 1, flat, 1);
      group.add(ring);
    }
    const core = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 40), material));
    core.position.y = y;
    core.scale.z = flat;
    group.add(core);
  }

  /** Material whose lower vertices lag behind when the broom is swung. */
  function fibreMaterial(sway, neck, length) {
    const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.74, side: THREE.DoubleSide });
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uSway = sway;
      shader.uniforms.uNeck = { value: neck };
      shader.uniforms.uLen = { value: length };
      shader.vertexShader = "uniform float uSway;\nuniform float uNeck;\nuniform float uLen;\n" +
        shader.vertexShader.replace("#include <begin_vertex>",
          "#include <begin_vertex>\nfloat k = clamp((uNeck - position.y) / uLen, 0.0, 1.0);\ntransformed.x += uSway * k * k;\ntransformed.y += abs(uSway) * k * k * 0.18;");
    };
    return material;
  }

  function fibres(group, builder, sway, neck, length) {
    group.add(shadowed(new THREE.Mesh(builder.geometry(), fibreMaterial(sway, neck, length))));
  }

  function grassHead(group, rng, sway, o) {
    const b = Builder();
    const palette = PALETTES[o.palette].map((c) => linear(c));
    const length = o.neck - o.bottom;
    for (let i = 0; i < o.count; i++) {
      const a = rng() * Math.PI * 2;
      const r = Math.sqrt(rng());
      const ux = Math.cos(a) * r, uz = Math.sin(a) * r;
      const start = V(ux * o.neckRadius, o.neck + rng.between(-0.12, 0.2), uz * o.neckRadius * 0.62);
      const end = V(
        ux * o.spread * rng.between(0.85, 1.1),
        o.bottom + r * r * length * 0.13 + rng.between(-0.22, 0.28),
        uz * o.spread * 0.64 * rng.between(0.8, 1.15)
      );
      const ctrl = V(
        start.x + (end.x - start.x) * rng.between(0.08, 0.36),
        o.neck - length * rng.between(0.4, 0.62),
        start.z + (end.z - start.z) * rng.between(0.15, 0.45)
      );
      const points = bezier(start, ctrl, end, 13);
      const color = rng.pick(palette).clone().multiplyScalar(0.55 + 0.62 * r);
      b.tube(points, rng.between(0.018, 0.03), 0.004, color, (t) => 0.62 + 0.55 * Math.min(1, t * 1.6));
      if (rng() < 0.82) {
        for (let k = rng.between(4, 9); k > 0; k--) {
          const j = Math.floor(rng.between(7, 12.9));
          const base = points[j].clone();
          const dir = points[j + 1].clone().sub(base).normalize()
            .add(V(rng.between(-0.55, 0.55), rng.between(-0.2, 0.2), rng.between(-0.45, 0.45))).normalize();
          b.blade(base, base.clone().addScaledVector(dir, rng.between(0.18, 0.62)), 0.009, color.clone().multiplyScalar(1.25));
        }
      }
    }
    fibres(group, b, sway, o.neck, length);
  }

  /* ---------- Broom models ---------- */
  function grassBroom(sway, o) {
    const group = new THREE.Group();
    const rng = random(o.seed);
    const radius = o.handleRadius;
    const top = 4.7, neck = 0.75;
    if (o.corded) wrap(group, (neck + top) / 2 - 0.15, top - neck + 0.3, radius * 0.94, o.handle, 1, 0.032);
    else rod(group, neck - 0.3, top, radius * 1.02, radius * 0.9, o.handle);
    const stems = Builder();
    const palette = PALETTES[o.palette].map((c) => linear(c));
    for (let i = 0; i < 110; i++) {
      const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * radius * 0.9;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      stems.tube([V(x, top - 0.2, z), V(x * 1.12 + rng.between(-0.03, 0.03), top + rng.between(0.08, 0.42), z * 1.12)], 0.03, 0.018, rng.pick(palette));
    }
    group.add(shadowed(new THREE.Mesh(stems.geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }))));
    grassHead(group, rng, sway, { palette: o.palette, count: o.count, neck: neck - 0.1, bottom: -4.9, neckRadius: radius * 1.45, spread: o.spread });
    wrap(group, top - 0.38, 0.46, radius + 0.025, o.band);
    wrap(group, top - 0.78, 0.12, radius + 0.045, SAND);
    wrap(group, neck + 1.0, 0.42, radius * 1.1, o.band);
    wrap(group, neck + 0.67, 0.14, radius * 1.18, SAND);
    wrap(group, neck + 0.2, 0.66, radius * 1.45, o.band, 0.74);
    if (o.reinforced) {
      wrap(group, neck + 2.0, 0.5, radius * 1.1, o.band);
      wrap(group, neck - 0.55, 0.24, radius * 1.85, 0x5c422a, 0.66, 0.06);
    }
    return group;
  }

  function longBroom(sway) {
    const group = new THREE.Group();
    const rng = random(31);
    rod(group, -0.9, 6.4, 0.14, 0.14, WOOD);
    const cap = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.145, 24, 16), new THREE.MeshStandardMaterial({ color: linear(SAND), roughness: 0.5 })));
    cap.position.y = 6.4;
    group.add(cap);
    grassHead(group, rng, sway, { palette: "straw", count: 760, neck: -0.9, bottom: -5, neckRadius: 0.4, spread: 1.75 });
    wrap(group, 5.55, 1.35, 0.185, FOREST);
    wrap(group, 4.78, 0.1, 0.19, SAND);
    wrap(group, -0.25, 0.24, 0.27, SAND);
    wrap(group, -0.72, 0.68, 0.38, FOREST, 0.74);
    return group;
  }

  function coconutBroom(sway) {
    const group = new THREE.Group();
    const rng = random(7);
    const b = Builder();
    const palette = PALETTES.coco.map((c) => linear(c));
    const tie = 1.6, bottom = -4.8;
    for (let i = 0; i < 560; i++) {
      const a = rng() * Math.PI * 2, r = Math.sqrt(rng());
      const ux = Math.cos(a) * r, uz = Math.sin(a) * r;
      const top = V(ux * 0.7, rng.between(3.5, 4.9), uz * 0.42);
      const mid = V(ux * 0.36, tie, uz * 0.28);
      const end = V(ux * 1.75 * rng.between(0.85, 1.1), bottom + rng.between(-0.35, 0.5), uz * 1.15);
      const ctrl = mid.clone().lerp(end, 0.5);
      ctrl.x = mid.x + (end.x - mid.x) * 0.32;
      const color = rng.pick(palette).clone().multiplyScalar(0.62 + 0.55 * r);
      b.tube(bezier(top, V(mid.x, tie + 0.9, mid.z), mid, 6), 0.012, 0.028, color);
      b.tube(bezier(mid, ctrl, end, 9), 0.028, 0.006, color);
    }
    fibres(group, b, sway, tie, tie - bottom);
    wrap(group, tie + 0.15, 0.62, 0.44, COCOA, 0.74, 0.055);
    wrap(group, tie - 0.28, 0.12, 0.41, SAND, 0.76);
    wrap(group, 3.1, 0.22, 0.52, COCOA, 0.68, 0.055);
    return group;
  }

  function khajurBroom(sway) {
    const group = new THREE.Group();
    const rng = random(17);
    const b = Builder();
    const palette = PALETTES.khajur.map((c) => linear(c));
    const neck = 0.8;
    for (let i = 0; i < 170; i++) {
      const a = rng() * Math.PI * 2, r = Math.sqrt(rng());
      const ux = Math.cos(a) * r, uz = Math.sin(a) * r;
      const start = V(ux * 0.36, neck, uz * 0.28);
      const end = V(ux * 2.4 * rng.between(0.82, 1.08), -4.9 + r * 0.7 + rng.between(-0.2, 0.6), uz * 1.5);
      const ctrl = V(ux * 0.65 + rng.between(-0.15, 0.15), rng.between(-2.2, -1.1), uz * 0.45);
      b.leaf(bezier(start, ctrl, end, 16), rng.between(0.1, 0.22), a * 0.35 + rng.between(-0.5, 0.5),
        rng.pick(palette).clone().multiplyScalar(0.55 + 0.55 * r));
    }
    fibres(group, b, sway, neck, neck + 4.9);
    rod(group, neck - 0.2, 4.2, 0.4, 0.28, 0x96764a);
    /* plaited grip: two families of crossing helices */
    const plait = Builder();
    [1, -1].forEach((direction, d) => {
      for (let s = 0; s < 7; s++) {
        const points = [];
        for (let i = 0; i <= 80; i++) {
          const t = i / 80;
          const radius = 0.425 - 0.12 * t;
          const angle = direction * t * Math.PI * 4 + (s / 7) * Math.PI * 2;
          points.push(V(Math.cos(angle) * radius, neck + 0.15 + t * 3.1, Math.sin(angle) * radius));
        }
        plait.tube(points, 0.055, 0.048, linear(d ? 0xa88a56 : 0xc6a86e));
      }
    });
    for (let i = 0; i < 90; i++) {
      const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * 0.22;
      const base = V(Math.cos(a) * r, 4.1, Math.sin(a) * r);
      plait.tube(bezier(base, base.clone().setY(4.65), V(base.x * 2.6 + rng.between(-0.2, 0.2), rng.between(4.6, 5.25), base.z * 2.6), 5),
        0.025, 0.004, rng.pick(palette));
    }
    group.add(shadowed(new THREE.Mesh(plait.geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide }))));
    wrap(group, 4.05, 0.3, 0.35, FOREST);
    wrap(group, neck + 0.18, 0.55, 0.47, FOREST, 0.82, 0.055);
    wrap(group, neck - 0.22, 0.12, 0.45, SAND, 0.8);
    return group;
  }

  const MAKERS = {
    classic: (s) => grassBroom(s, { seed: 4, palette: "straw", count: 820, spread: 2.1, handle: WOOD, band: FOREST, handleRadius: 0.29 }),
    premium: (s) => grassBroom(s, { seed: 11, palette: "gold", count: 1100, spread: 2.35, handle: 0x376249, band: FOREST_DEEP, handleRadius: 0.31, corded: true }),
    heavy: (s) => grassBroom(s, { seed: 23, palette: "straw", count: 1200, spread: 2.55, handle: 0x7c5834, band: COCOA, handleRadius: 0.37, reinforced: true }),
    long: longBroom,
    coconut: coconutBroom,
    khajur: khajurBroom
  };

  /** One broom, or a small arrangement for the packs. */
  const SETS = {
    classic: [["classic"]], premium: [["premium"]], heavy: [["heavy"]], coconut: [["coconut"]], long: [["long"]], khajur: [["khajur"]],
    pack2: [["classic", -1.35, 0.14, -0.2], ["classic", 1.35, -0.14, 0.2]],
    family: [["coconut", -2.7, 0.18, -0.5], ["premium", 0, 0, 0.6], ["khajur", 2.7, -0.18, -0.5]]
  };

  function softShadowTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const g = canvas.getContext("2d");
    const gradient = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    gradient.addColorStop(0, "rgba(60,38,18,.42)");
    gradient.addColorStop(1, "rgba(60,38,18,0)");
    g.fillStyle = gradient;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(canvas);
  }

  function dispose(object) {
    object.traverse((node) => {
      if (!node.isMesh) return;
      node.geometry.dispose();
      if (node.material.map) node.material.map.dispose();
      node.material.dispose();
    });
  }

  /* ---------- Viewer ---------- */
  function mount(host, options = {}) {
    if (!THREE || !host) return null;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }); }
    catch (e) { return null; }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.className = "viewer__canvas";
    canvas.tabIndex = 0;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "Interactive 3D broom. Drag, or use the arrow keys, to rotate it. Press Home to reset.");
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 200);
    scene.add(new THREE.HemisphereLight(0xfff4e0, 0x8a6a48, 0.82));
    const key = new THREE.DirectionalLight(0xffe9c4, 1.75);
    key.position.set(-7, 9, 11);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 });
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.03;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xfff6e8, 0.85);
    rim.position.set(8, 3, -7);
    scene.add(rim);

    const pitchGroup = new THREE.Group();
    const leanGroup = new THREE.Group();
    const spinGroup = new THREE.Group();
    pitchGroup.add(leanGroup);
    leanGroup.add(spinGroup);
    scene.add(pitchGroup);

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: softShadowTexture(), transparent: true, depthWrite: false }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -TOTAL_HEIGHT / 2 - 0.35;
    scene.add(ground);

    const sway = { value: 0 };
    const home = { yaw: 0.35, pitch: 0.05 };
    const baseLean = options.tilt === undefined ? -0.24 : options.tilt;
    const state = { yaw: home.yaw, pitch: home.pitch, spin: 0, swayVelocity: 0, dragging: false, lastTouch: -1e9, appear: 1 };
    let model = null, currentType = null, radius = 3, frame = 0, visible = true, last = 0;

    function fit() {
      const width = host.clientWidth, height = host.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const half = Math.tan((camera.fov * Math.PI) / 360);
      const lean = Math.abs(baseLean);
      const needHeight = TOTAL_HEIGHT * Math.cos(lean) + radius * Math.sin(lean) + 0.9;
      const needWidth = TOTAL_HEIGHT * Math.sin(lean) + radius * 2 * Math.cos(lean) * 0.96 + 0.4;
      const distance = Math.max(needHeight / 2 / half, needWidth / 2 / (half * camera.aspect));
      camera.position.set(0, 0.5, distance * 1.02 + 0.8);
      camera.lookAt(0, -0.1, 0);
      camera.updateProjectionMatrix();
      draw();
    }

    function draw() {
      const ease = 1 - Math.pow(1 - state.appear, 3);
      pitchGroup.rotation.x = state.pitch;
      leanGroup.rotation.z = baseLean;
      spinGroup.rotation.y = state.yaw - (1 - ease) * 1.9;
      pitchGroup.scale.setScalar(0.9 + 0.1 * ease);
      renderer.render(scene, camera);
    }

    function setType(type) {
      const set = SETS[type] || SETS.premium;
      if (type === currentType) return;
      currentType = type;
      if (model) { spinGroup.remove(model); dispose(model); }
      model = new THREE.Group();
      set.forEach(([name, x = 0, lean = 0, z = 0]) => {
        const broom = MAKERS[name](sway);
        broom.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(broom);
        const scale = TOTAL_HEIGHT / (box.max.y - box.min.y);
        const holder = new THREE.Group();
        broom.scale.setScalar(scale);
        broom.position.y = -((box.max.y + box.min.y) / 2) * scale;
        holder.add(broom);
        holder.position.set(x, 0, z);
        holder.rotation.z = lean;
        model.add(holder);
      });
      const box = new THREE.Box3().setFromObject(model);
      radius = Math.max(box.max.x, -box.min.x, 1.2);
      ground.scale.set(Math.min(radius * 2.5, 9.5), Math.min(radius * 1.2, 3.6), 1);
      spinGroup.add(model);
      state.appear = reduceMotion ? 1 : 0.001;
      fit();
      wake();
    }

    /* Animation loop: runs only while on screen and something is moving */
    function tick(now) {
      frame = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const idle = !state.dragging && now - state.lastTouch > 3500;
      if (state.appear < 1) state.appear = Math.min(1, state.appear + dt * 1.1);
      if (!state.dragging) {
        state.yaw += state.spin * dt;
        state.spin *= Math.pow(0.05, dt);
        if (idle && !reduceMotion) state.yaw += 0.28 * dt;
      }
      // damped spring for the bristles
      state.swayVelocity += (-sway.value * 38 - state.swayVelocity * 5.5) * dt;
      sway.value += state.swayVelocity * dt;
      draw();
      const moving = state.appear < 1 || state.dragging || Math.abs(state.spin) > 0.01 ||
        Math.abs(sway.value) > 0.002 || Math.abs(state.swayVelocity) > 0.01 || !reduceMotion;
      if (moving) wake();
    }
    function wake() {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick);
    }

    /* Drag to rotate (mouse, pen and touch) */
    let px = 0, py = 0, pt = 0;
    canvas.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      state.dragging = true;
      state.spin = 0;
      px = e.clientX; py = e.clientY; pt = e.timeStamp;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* synthetic events */ }
      host.classList.add("is-dragging", "is-touched");
      wake();
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!state.dragging) return;
      const dx = e.clientX - px, dy = e.clientY - py;
      const dt = Math.max(8, e.timeStamp - pt) / 1000;
      px = e.clientX; py = e.clientY; pt = e.timeStamp;
      const turn = dx * 0.011;
      state.yaw += turn;
      state.pitch = Math.max(-0.45, Math.min(0.55, state.pitch + dy * 0.005));
      state.spin = Math.max(-7, Math.min(7, turn / dt));
      if (!reduceMotion) state.swayVelocity -= Math.max(-1.6, Math.min(1.6, dx * 0.045));
      state.lastTouch = performance.now();
      draw();
    });
    const release = () => {
      if (!state.dragging) return;
      state.dragging = false;
      state.lastTouch = performance.now();
      if (reduceMotion) state.spin = 0;
      host.classList.remove("is-dragging");
      wake();
    };
    canvas.addEventListener("pointerup", release);
    canvas.addEventListener("pointercancel", release);
    canvas.addEventListener("lostpointercapture", release);

    function nudge(direction) {
      state.lastTouch = performance.now();
      host.classList.add("is-touched");
      if (reduceMotion) state.yaw += direction * 0.45;
      else { state.spin += direction * 2.2; state.swayVelocity -= direction * 1.1; }
      draw();
      wake();
    }
    function reset() {
      Object.assign(state, { yaw: home.yaw, pitch: home.pitch, spin: 0, swayVelocity: 0, lastTouch: performance.now() });
      sway.value = 0;
      draw();
      wake();
    }
    canvas.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") nudge(-1);
      else if (e.key === "ArrowRight") nudge(1);
      else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        state.pitch = Math.max(-0.45, Math.min(0.55, state.pitch + (e.key === "ArrowUp" ? -0.1 : 0.1)));
        state.lastTouch = performance.now();
        draw();
      } else if (e.key === "Home") reset();
      else return;
      e.preventDefault();
    });

    canvas.addEventListener("webglcontextlost", () => host.classList.remove("is-3d"));
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host);
    else window.addEventListener("resize", fit);
    if (window.IntersectionObserver) {
      new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; wake(); }).observe(host);
    }
    document.addEventListener("visibilitychange", wake);

    host.classList.add("is-3d");
    setType(options.type || "premium");
    return { setType, reset, nudge };
  }

  window.Sweepora3D = { supported: Boolean(THREE && window.WebGLRenderingContext), mount };
})();
