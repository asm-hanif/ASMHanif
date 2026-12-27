/* =====================================================================
   Hero 3D portrait  —  three.js (r128)
   The transparent cut-out is wrapped onto a depth-displaced mesh so it has
   real relief, is surrounded by floating
   sage / pearl 3D shapes. Reacts to mouse / touch. Falls back to a CSS-3D
   tilted image when WebGL (or the assets) are unavailable.
   ===================================================================== */
(function () {
  'use strict';

  var stage = document.getElementById('heroStage');
  var canvas = document.getElementById('heroCanvas');
  if (!stage || !canvas) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- CSS-3D fallback (also used when WebGL fails) ---------- */
  function enableFallback() {
    stage.classList.add('no-webgl');
    var target = { x: 0, y: 0 };
    function move(clientX, clientY) {
      var r = stage.getBoundingClientRect();
      var nx = (clientX - r.left) / r.width - 0.5;
      var ny = (clientY - r.top) / r.height - 0.5;
      stage.style.setProperty('--ry', (nx * 16).toFixed(2));
      stage.style.setProperty('--rx', (-ny * 10).toFixed(2));
    }
    stage.addEventListener('pointermove', function (e) { move(e.clientX, e.clientY); });
    stage.addEventListener('pointerleave', function () {
      stage.style.setProperty('--ry', 0);
      stage.style.setProperty('--rx', 0);
    });
  }

  var hasWebGL = (function () {
    try {
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { return false; }
  })();

  if (!window.THREE || !window.HERO_ASSETS || !hasWebGL) { enableFallback(); return; }

  var THREE = window.THREE;
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (err) { enableFallback(); return; }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputEncoding = THREE.sRGBEncoding;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);

  /* ---------- Palette ---------- */
  var COL = {
    pearl: 0xf7f5ee, mist: 0xd5e0cf, sage: 0xa3b99f, sageDeep: 0x6f8f76, moss: 0x3f5846
  };

  /* ---------- Lights ---------- */
  scene.add(new THREE.HemisphereLight(0xffffff, 0xcfdcc8, 0.8));
  var key = new THREE.DirectionalLight(0xffffff, 0.7);
  key.position.set(3.5, 6, 7);
  scene.add(key);
  var rim = new THREE.PointLight(0xbcd2b6, 0.8, 30);
  rim.position.set(-6, 2, 4);
  scene.add(rim);

  /* ---------- Root group (tilts with the pointer) ---------- */
  var world = new THREE.Group();
  scene.add(world);

  /* ---------- Portrait mesh ---------- */
  var ASPECT = window.HERO_ASSETS.aspect || 1.04;
  var PH = 5.9;                // plane height in world units
  var PW = PH * ASPECT;
  var PLANE_Y = -0.1;          // vertical centre of the portrait
  
  var portrait = null;
  var loader = new THREE.TextureLoader();
  var texReady = 0, mapTex, depthTex;

  function build() {
    var geo = new THREE.PlaneBufferGeometry(PW, PH, 180, 220);
    var mat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.DoubleSide,
      uniforms: {
        uMap:   { value: mapTex },
        uDepth: { value: depthTex },
        uAmp:   { value: 0.7 },
        uTexel: { value: new THREE.Vector2(1 / 210, 1 / 257) },
        uLight: { value: new THREE.Vector3(0.45, 0.6, 0.9) }
      },
      vertexShader: [
        'uniform sampler2D uDepth;',
        'uniform float uAmp;',
        'varying vec2 vUv;',
        'void main(){',
        '  vUv = uv;',
        '  float d = texture2D(uDepth, uv).r;',
        '  vec3 p = position;',
        '  p.z += d * uAmp;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform sampler2D uMap;',
        'uniform sampler2D uDepth;',
        'uniform vec2 uTexel;',
        'uniform vec3 uLight;',
        'varying vec2 vUv;',
        'void main(){',
        '  vec4 c = texture2D(uMap, vUv);',
        '  if (c.a < 0.01) discard;',
        '  float dx = texture2D(uDepth, vUv + vec2(uTexel.x * 2.0, 0.0)).r - texture2D(uDepth, vUv - vec2(uTexel.x * 2.0, 0.0)).r;',
        '  float dy = texture2D(uDepth, vUv + vec2(0.0, uTexel.y * 2.0)).r - texture2D(uDepth, vUv - vec2(0.0, uTexel.y * 2.0)).r;',
        '  vec3 n = normalize(vec3(-dx * 5.0, -dy * 5.0, 1.0));',
        '  float l = dot(n, normalize(uLight));',
        '  vec3 col = c.rgb * (0.9 + 0.2 * l);',
        '  gl_FragColor = vec4(col, c.a);',
        '}'
      ].join('\n')
    });
    portrait = new THREE.Mesh(geo, mat);
    portrait.position.set(0, PLANE_Y, 0);
    world.add(portrait);
    resize();
    stage.classList.add('is-3d-ready');
    start();
  }

  function onTex() { if (++texReady === 2) build(); }

  loader.load(window.HERO_ASSETS.image, function (t) {
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    t.minFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
    mapTex = t; onTex();
  }, undefined, enableFallback);

  loader.load(window.HERO_ASSETS.depth, function (t) {
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
    depthTex = t; onTex();
  }, undefined, enableFallback);

  /* ---------- Floating 3D shapes ---------- */
  function glossy(color, rough) {
    return new THREE.MeshPhysicalMaterial({ color: color, roughness: rough == null ? 0.22 : rough, metalness: 0.05, clearcoat: 0.9, clearcoatRoughness: 0.15 });
  }

  var shapes = [];
  function addShape(geo, mat, pos, scale, speed, rotSpeed) {
    var m = new THREE.Mesh(geo, mat);
    m.position.set(pos[0], pos[1], pos[2]);
    m.scale.setScalar(scale);
    m.userData = { base: m.position.clone(), speed: speed, ph: Math.random() * 6.28, rot: rotSpeed };
    world.add(m);
    shapes.push(m);
    return m;
  }

  addShape(new THREE.SphereGeometry(0.5, 48, 48),    glossy(COL.pearl, 0.15),   [-2.5, 1.9, 1.0], 1.0,  0.9, [0.002, 0.004, 0]);
  addShape(new THREE.TorusGeometry(0.42, 0.16, 32, 72), glossy(COL.sage, 0.25), [2.5, -1.7, 1.2],  1.0,  1.1, [0.012, 0.008, 0]);
  addShape(new THREE.IcosahedronGeometry(0.5, 0),    glossy(COL.mist, 0.2),     [2.3, 2.2, -0.3],  1.0,  0.8, [0.006, 0.01, 0.003]);
  addShape(new THREE.OctahedronGeometry(0.34, 0),    glossy(COL.sageDeep, 0.3), [-2.6, -0.6, 1.3], 1.0, 1.2, [0.01, 0.014, 0]);
  addShape(new THREE.BoxGeometry(0.46, 0.46, 0.46),  glossy(COL.moss, 0.35),    [-1.0, 3.0, 0.2],  1.0,  1.0, [0.008, 0.012, 0.006]);
  addShape(new THREE.SphereGeometry(0.22, 32, 32),   glossy(COL.sage, 0.2),     [2.6, 0.3, 0.9],  1.0,  1.3, [0, 0.01, 0]);
  addShape(new THREE.TetrahedronGeometry(0.28, 0),   glossy(COL.pearl, 0.2),    [-2.0, -2.2, 0.8],  1.0,  1.4, [0.012, 0.01, 0.008]);

  /* ---------- Pointer interaction ---------- */
  var mouse = { x: 0, y: 0 }, smooth = { x: 0, y: 0 }, hovering = false;

  function setPointer(clientX, clientY) {
    var r = stage.getBoundingClientRect();
    mouse.x = ((clientX - r.left) / r.width - 0.5) * 2;
    mouse.y = ((clientY - r.top) / r.height - 0.5) * 2;
    mouse.x = Math.max(-1.2, Math.min(1.2, mouse.x));
    mouse.y = Math.max(-1.2, Math.min(1.2, mouse.y));
  }
  stage.addEventListener('pointermove', function (e) { hovering = true; setPointer(e.clientX, e.clientY); });
  stage.addEventListener('pointerdown', function (e) { hovering = true; setPointer(e.clientX, e.clientY); });
  stage.addEventListener('pointerleave', function () { hovering = false; });
  window.addEventListener('deviceorientation', function (e) {
    if (hovering || e.gamma == null) return;
    mouse.x = Math.max(-1, Math.min(1, e.gamma / 30));
    mouse.y = Math.max(-1, Math.min(1, ((e.beta || 45) - 45) / 30));
  });

  /* ---------- Sizing ---------- */
  function resize() {
    var w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // fit everything: keep the portrait + shapes inside the frame for any aspect
    var halfV = THREE.MathUtils.degToRad(camera.fov / 2);
    var needH = 7.4;                 // world height to frame
    var needW = 6.6;                 // world width to frame
    var distH = (needH / 2) / Math.tan(halfV);
    var distW = (needW / 2) / (Math.tan(halfV) * camera.aspect);
    var dist = Math.max(distH, distW);
    camera.position.set(0, 0.2, dist);
    camera.lookAt(0, -0.1, 0);
    camera.updateProjectionMatrix();
  }
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  window.addEventListener('resize', resize);

  /* ---------- Render loop ---------- */
  var running = false, visible = true, raf = 0, t0 = performance.now();

  function frame(now) {
    raf = 0;
    if (!visible) { running = false; return; }
    var t = (now - t0) / 1000;

    // idle sway when the pointer is away
    var tx = hovering ? mouse.x : Math.sin(t * 0.6) * 0.45;
    var ty = hovering ? mouse.y : Math.cos(t * 0.45) * 0.2;
    smooth.x += (tx - smooth.x) * 0.06;
    smooth.y += (ty - smooth.y) * 0.06;

    world.rotation.y = smooth.x * 0.42;
    world.rotation.x = smooth.y * 0.14;

    if (portrait) portrait.position.y = PLANE_Y + Math.sin(t * 1.1) * 0.035;

    for (var i = 0; i < shapes.length; i++) {
      var s = shapes[i], u = s.userData;
      s.position.y = u.base.y + Math.sin(t * u.speed + u.ph) * 0.22;
      s.position.x = u.base.x + Math.cos(t * u.speed * 0.7 + u.ph) * 0.08;
      s.rotation.x += u.rot[0];
      s.rotation.y += u.rot[1];
      s.rotation.z += u.rot[2];
    }

    renderer.render(scene, camera);
    if (!reduceMotion) { raf = requestAnimationFrame(frame); running = true; } else { running = false; }
  }

  function start() {
    if (running) return;
    raf = requestAnimationFrame(frame);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible && !running) start();
    }, { threshold: 0.05 }).observe(stage);
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && !running && visible) start();
  });
  if (reduceMotion) {
    stage.addEventListener('pointermove', function () { if (!running) raf = requestAnimationFrame(frame); });
  }

  canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); enableFallback(); });
})();
