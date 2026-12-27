// ===== DATA =====
const projectsData = [
  {
    id: 1,
    title: 'EasySheba',
    description: 'Medical service provider platform – find doctors, book beds & tests across Bangladesh.',
    tech: ['ASP.NET C#', 'MVC', 'EF Core', 'MS SQL', 'Bootstrap', 'jQuery', 'Identity Core', 'Google Maps API'],
    link: 'https://github.com/asm-hanif/EasySheba',
    imgPlaceholder: 'media/easysheba.png'
  },
  {
    id: 2,
    title: 'University Network',
    description: 'Complete university network built in Cisco – VLAN, ACL, MCU, email, IoT, routers, serial chain, cloud.',
    tech: ['Cisco', 'VLAN', 'ACL', 'IoT', 'Cloud'],
    link: 'https://github.com/asm-hanif/University_Network',
    imgPlaceholder: 'media/unicersity_network.png'
  },
  {
    id: 3,
    title: 'NagarFix',
    description: 'City problem‑fixing app – citizens report issues, city corporation tracks and resolves them.',
    tech: ['Kotlin', 'Firebase'],
    link: 'https://github.com/asm-hanif/NagarFix',
    imgPlaceholder: 'media/nagarfix.jpeg'
  },
  {
    id: 4,
    title: 'KajLagbe',
    description: 'Local marketplace job finder – connects job providers with seekers.',
    tech: ['Kotlin', 'Firebase'],
    link: 'https://github.com/asm-hanif/KajLagbe',
    imgPlaceholder: 'media/kajlagbe.jpeg'
  },
  {
    id: 5,
    title: 'Smart Home System (ESP32)',
    description: 'Microcontroller‑based smart home with IR sensors, servo motors, rain sensor, controlled via Blink app.',
    tech: ['ESP32', 'C++', 'IoT', 'Sensors'],
    link: 'https://github.com/asm-hanif/Smart_Home_System_-ESP32-',
    imgPlaceholder: 'media/smart_home.jpeg'
  },
  {
    id: 6,
    title: 'FlatMate',
    description: 'A full-stack property rental and selling platform where users can explore flats, contact owners, send rental or purchase requests, chat with property owners, and manage their property listings.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'SQL Server'],
    link: 'https://github.com/asm-hanif/FlatMate',
    imgPlaceholder: 'media/flatmate.png'
  },
  {
    id: 7,
    title: 'BachelorBill',
    description: 'Offline-first mess manager for shared flats – track meals, market cost, deposits and fixed bills with exact billing, a notice board, QR group join and encrypted sync over Bluetooth and Firebase.',
    tech: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Nearby Connections', 'AES-256', 'Material 3'],
    link: 'https://github.com/asm-hanif/BachelorBill',
    imgPlaceholder: 'media/bachelorbill.jpeg'
  }
];

const certificatesData = [
  {
    id: 1,
    name: 'Exploring Artificial Intelligence Use Cases and Applications',
    issuer: 'AWS',
    date: '2026',
    imgPlaceholder: 'media/Exploring Artificial Intelligence.png'
  },
  {
    id: 2,
    name: 'Fundamentals of Machine Learning and Artificial Intelligence',
    issuer: 'AWS',
    date: '2026',
    imgPlaceholder: 'media/Fundamentals of Machine.png'
  },
  {
    id: 3,
    name: 'Responsible Artificial Intelligence Practices',
    issuer: 'AWS',
    date: '2026',
    imgPlaceholder: 'media/Responsible Artificial.png'
  },
  {
    id: 4,
    name: 'Developing Machine Learning Solutions',
    issuer: 'AWS',
    date: '2026',
    imgPlaceholder: 'media/Developing Machine.png'
  },
  {
    id: 5,
    name: 'Developing Generative Artificial Intelligence Solutions',
    issuer: 'AWS',
    date: '2026',
    imgPlaceholder: 'media/Developing Generative.png'
  },
  {
    id: 6,
    name: 'Security, Compliance, and Governance for AI Solutions',
    issuer: 'AWS',
    date: 'Dec 2026',
    note: 'Certificate of completion',
    label: 'Verified',
    icon: 'fa-certificate',
    imgPlaceholder: 'media/Security Compliance Governance.png'
  },
  {
    id: 7,
    name: 'Data Analytics Certificate – Course One: Introduction to Data Analytics in Google Cloud',
    issuer: 'Google Cloud',
    date: 'Dec 2026',
    note: 'Completion badge',
    label: 'Badge Earned',
    icon: 'fa-award',
    imgPlaceholder: 'media/Google Cloud Data Analytics Badge.png'
  }
];

// ===== RENDER GALLERIES =====
function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  grid.innerHTML = projectsData.map(p => `
    <div class="gallery-card">
      <div class="card-img">
        <img src="${p.imgPlaceholder}" alt="${p.title}" loading="lazy" />
      </div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="tech-stack">
          ${p.tech.map(t => `<span>${t}</span>`).join('')}
        </div>
        <a href="${p.link}" target="_blank" class="card-link">
          <i class="fab fa-github"></i> View on GitHub
        </a>
      </div>
    </div>
  `).join('');
}

function renderCertificates() {
  const grid = document.getElementById('certificatesGrid');
  if (!grid) return;
  grid.innerHTML = certificatesData.map(c => `
    <div class="gallery-card">
      <div class="card-img">
        <img src="${c.imgPlaceholder}" alt="${c.name}" loading="lazy" />
      </div>
      <div class="card-body">
        <h3>${c.name}</h3>
        <div class="card-meta"><i class="fas fa-building"></i> ${c.issuer} · ${c.date}</div>
        <p class="cert-note">${c.note || 'Certificate of completion'}</p>
        <span class="verified-badge"><i class="fas ${c.icon || 'fa-certificate'}"></i> ${c.label || 'Verified'}</span>
      </div>
    </div>
  `).join('');
}

// ===== HAMBURGER MENU =====
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu on link click (mobile)
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}

// ===== NAV SCROLL EFFECT =====
function initNavScroll() {
  const header = document.getElementById('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// ===== DOWNLOAD CV PLACEHOLDER =====
function initDownloadCV() {
  const btn = document.getElementById('downloadCVBtn');
  if (!btn) return;
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    // Simulate CV download – replace with actual PDF URL when ready
     window.location.href = 'media/My Resume.pdf';
  });
}

// ===== AMBIENT 3D BACKGROUND (drifting shaded sage / pearl cubes) =====
function initAmbientBackground() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w, h, cubes = [];

  // base colours [r,g,b] per cube; faces are shaded by their normal
  const TINTS = [[169,189,164],[209,221,201],[134,160,138],[247,245,238],[95,125,102]];
  const V = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
  const F = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];
  const N = [[0,0,-1],[0,0,1],[0,-1,0],[0,1,0],[1,0,0],[-1,0,0]];
  const LIGHT = [-0.4, -0.7, -0.6];

  function spawn() {
    return {
      x: Math.random() * w, y: Math.random() * h,
      z: 0.5 + Math.random() * 1.2,
      size: 7 + Math.random() * 15,
      rx: Math.random() * 6.28, ry: Math.random() * 6.28,
      vx: (Math.random() - 0.5) * 0.12, vy: -0.04 - Math.random() * 0.1,
      sx: (Math.random() - 0.5) * 0.008, sy: (Math.random() - 0.5) * 0.008,
      tint: TINTS[Math.floor(Math.random() * TINTS.length)]
    };
  }

  function resize() {
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(8, Math.min(18, Math.floor((w * h) / 90000)));
    cubes = Array.from({ length: n }, spawn);
  }

  function rot(p, rx, ry) {
    let [x, y, z] = p;
    let c = Math.cos(ry), s = Math.sin(ry);
    [x, z] = [x * c + z * s, -x * s + z * c];
    c = Math.cos(rx); s = Math.sin(rx);
    [y, z] = [y * c - z * s, y * s + z * c];
    return [x, y, z];
  }

  function drawCube(c) {
    const pts = V.map(v => { const r = rot(v, c.rx, c.ry); return [c.x + r[0] * c.size * c.z, c.y + r[1] * c.size * c.z, r[2]]; });
    const faces = F.map((f, i) => {
      const n = rot(N[i], c.rx, c.ry);
      const depth = f.reduce((a, k) => a + pts[k][2], 0) / 4;
      return { f, n, depth };
    }).filter(o => o.n[2] < 0.05).sort((a, b) => b.depth - a.depth);
    faces.forEach(o => {
      const l = Math.max(0, -(o.n[0] * LIGHT[0] + o.n[1] * LIGHT[1] + o.n[2] * LIGHT[2]));
      const k = 0.72 + 0.35 * l;
      const col = c.tint.map(v => Math.min(255, Math.round(v * k)));
      ctx.beginPath();
      o.f.forEach((idx, j) => j ? ctx.lineTo(pts[idx][0], pts[idx][1]) : ctx.moveTo(pts[idx][0], pts[idx][1]));
      ctx.closePath();
      ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},0.22)`;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });
  }

  function step() {
    ctx.clearRect(0, 0, w, h);
    const sy = window.scrollY * 0.06;
    cubes.forEach(c => {
      if (!reduceMotion) {
        c.x += c.vx; c.y += c.vy; c.rx += c.sx; c.ry += c.sy;
        const m = c.size * 2;
        if (c.y < -m) { c.y = h + m; c.x = Math.random() * w; }
        if (c.x < -m) c.x = w + m; else if (c.x > w + m) c.x = -m;
      }
      ctx.save(); ctx.translate(0, -sy * c.z); drawCube(c); ctx.restore();
    });
    if (!reduceMotion) requestAnimationFrame(step);
  }

  resize();
  step();
  window.addEventListener('resize', resize);
}

// ===== 3D TILT (cards react to the pointer) =====
function initTilt() {
  if (window.matchMedia('(hover: none)').matches) return;
  const els = document.querySelectorAll('[data-tilt], .gallery-card');
  els.forEach(el => {
    const max = parseFloat(el.dataset.tiltMax || 9);
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.classList.add('is-tilting'); el.classList.remove('is-resting');
      el.style.setProperty('--ry', ((px - 0.5) * 2 * max).toFixed(2) + 'deg');
      el.style.setProperty('--rx', ((0.5 - py) * 2 * max).toFixed(2) + 'deg');
      el.style.setProperty('--lift', '-6px');
      el.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
      el.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    });
    el.addEventListener('pointerleave', () => {
      el.classList.remove('is-tilting'); el.classList.add('is-resting');
      el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--lift', '0px');
    });
  });
}

// ===== SCROLL REVEAL ANIMATIONS =====
function initScrollReveal() {
  const selectors = [
    '.section-title-center', '.skill-tag', '.contact-item', '.map-card', '.game-wrap'
  ];
  const els = document.querySelectorAll(selectors.join(','));
  if (!els.length) return;

  const groups = {};
  els.forEach(el => {
    el.classList.add('reveal', 'reveal-stagger');
    const key = el.parentElement;
    groups[key] = groups[key] || 0;
    el.style.setProperty('--reveal-delay', Math.min(groups[key] * 70, 420) + 'ms');
    groups[key]++;
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => io.observe(el));
}

// ===== MINI GAME: ORANGE CAT RUNNER =====
// An endless runner starring an orange cat, inspired by the classic offline-browser runner.
function initRunnerGame() {
  const canvas = document.getElementById('gameCanvas');
  const stage = document.getElementById('gameStage');
  const overlay = document.getElementById('gameOverlay');
  const overlayTitle = document.getElementById('gameOverlayTitle');
  const overlaySubtitle = document.getElementById('gameOverlaySubtitle');
  const startBtn = document.getElementById('gameStartBtn');
  const scoreEl = document.getElementById('gameScore');
  const bestEl = document.getElementById('gameBest');
  const soundBtn = document.getElementById('gameSoundBtn');
  const soundLabel = document.getElementById('gameSoundLabel');
  if (!canvas || !stage) return;

  const ctx = canvas.getContext('2d');
  const BEST_KEY = 'redOpsRunnerBest';
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0, GROUND_Y = 0;
  let soundOn = false;
  let audioCtx = null;

  // ----- Audio (tiny WebAudio beeps, no external assets) -----
  function beep(freq, duration, type = 'square', vol = 0.05) {
    if (!soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.value = vol;
      osc.connect(gain).connect(audioCtx.destination);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) { /* audio unsupported, fail silently */ }
  }

  soundBtn && soundBtn.addEventListener('click', () => {
    soundOn = !soundOn;
    soundBtn.setAttribute('aria-pressed', String(soundOn));
    soundLabel.textContent = soundOn ? 'Sound On' : 'Sound Off';
    soundBtn.querySelector('i').className = soundOn ? 'fas fa-volume-up' : 'fas fa-volume-mute';
    if (soundOn) beep(440, 0.08);
  });

  // ----- State -----
  // Jump tuning: derived per-resize from stage height so the arc feels the
  // same relative to obstacle size whether the stage is a wide desktop strip
  // or a squarer mobile box.
  const APEX_FRACTION = 0.42; // jump apex height as a fraction of stage height
  const APEX_TIME = 420;      // ms from takeoff to apex — floatier, more forgiving arc
  let GRAVITY = 0.0022;
  let JUMP_VELOCITY = -0.78;
  const DUCK_SCALE = 0.55;
  const BASE_SPEED_FACTOR = 0.2;   // slower start
  const MAX_SPEED_FACTOR = 0.46;   // lower ceiling
  const RAMP_DURATION = 48000;     // ms of continuous play to reach max speed — much gentler ramp
  let state = 'idle'; // idle | running | over
  let player, obstacles, speed, distance, score, best, spawnTimer, spawnGap, elapsed, groundOffset;
  let particles = [];
  let shake = 0;

  function tunePhysics() {
    const apexHeight = H * APEX_FRACTION;
    GRAVITY = (2 * apexHeight) / (APEX_TIME * APEX_TIME);
    JUMP_VELOCITY = -GRAVITY * APEX_TIME;
  }

  function resetState() {
    player = {
      x: W * 0.12,
      y: GROUND_Y,
      vy: 0,
      w: H * 0.11,
      h: H * 0.2,
      ducking: false,
      onGround: true,
      legPhase: 0
    };
    obstacles = [];
    speed = W * BASE_SPEED_FACTOR;
    distance = 0;
    score = 0;
    elapsed = 0;
    spawnTimer = 0;
    spawnGap = 1100;
    groundOffset = 0;
    particles = [];
    shake = 0;
    best = Number(localStorage.getItem(BEST_KEY) || 0);
    bestEl.textContent = best;
    scoreEl.textContent = '0';
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    GROUND_Y = H * 0.78;
    tunePhysics();
    if (!player) resetState();
    else {
      player.y = Math.min(player.y, GROUND_Y);
      player.w = H * 0.11;
      player.h = H * 0.2;
    }
  }

  function spawnObstacle() {
    const roll = Math.random();
    if (roll < 0.72) {
      // Single ground crate. Sized (as a fraction of H) so it's comfortably
      // clearable from the takeoff physics above, even on a squarer mobile
      // aspect ratio where horizontal runway per jump is tightest. Two
      // narrower crates used to spawn as a *pair* here — that combined
      // footprint could exceed what a single jump can cross, so obstacles
      // are single-hitbox only now; a wider "big crate" tier still gives
      // visual variety without that risk.
      const isBig = Math.random() < 0.3;
      const size = isBig ? H * (0.1 + Math.random() * 0.02) : H * (0.07 + Math.random() * 0.02);
      obstacles.push({ type: 'ground', x: W + size, y: GROUND_Y, w: size, h: size, big: isBig, passed: false });
    } else {
      // low flying drone - clears standing player's head, must duck under it.
      // Positioned so it overlaps a standing player's torso zone but sits
      // below a ducking player's (shorter) hitbox — verified against
      // player.h (0.2H) and the duck scale (0.55) used in playerBox().
      const size = H * 0.14;
      obstacles.push({ type: 'air', x: W + size, y: GROUND_Y - H * 0.17, w: size, h: H * 0.1, passed: false });
    }
  }

  // ----- Drawing helpers -----
  function skyColor(t) {
    // t: 0..1 day/night cycle driven by score
    const day = { top: '#4f6e57', bottom: '#a9c0a8' };
    const night = { top: '#1c2a21', bottom: '#33493b' };
    const mix = (a, b, k) => Math.round(a + (b - a) * k);
    const hexToRgb = hex => [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16));
    const [tr, tg, tb] = hexToRgb(day.top), [nr, ng, nb] = hexToRgb(night.top);
    const [br, bg, bb] = hexToRgb(day.bottom), [nbr, nbg, nbb] = hexToRgb(night.bottom);
    const top = `rgb(${mix(tr, nr, t)},${mix(tg, ng, t)},${mix(tb, nb, t)})`;
    const bottom = `rgb(${mix(br, nbr, t)},${mix(bg, nbg, t)},${mix(bb, nbb, t)})`;
    return { top, bottom };
  }

  function draw() {
    ctx.save();
    if (shake > 0) {
      ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    }
    const cyclePos = (Math.sin(elapsed / 9000) + 1) / 2; // slow day/night breathing
    const { top, bottom } = skyColor(cyclePos);
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, top);
    grad.addColorStop(1, bottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // parallax skyline
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    const buildingW = H * 0.14;
    const skylineOffset = (groundOffset * 0.3) % (buildingW * 2);
    for (let x = -buildingW * 2 + -skylineOffset; x < W + buildingW * 2; x += buildingW * 1.6) {
      const bh = H * (0.18 + (Math.sin(x) + 1) * 0.06);
      ctx.fillRect(x, GROUND_Y - bh, buildingW, bh);
    }

    // ground line
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y + player.h * 0.02);
    ctx.lineTo(W, GROUND_Y + player.h * 0.02);
    ctx.stroke();

    // ground tick marks (scrolling)
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    const tick = H * 0.05;
    const tickGap = H * 0.09;
    const offset = groundOffset % tickGap;
    for (let x = -offset; x < W; x += tickGap) {
      ctx.beginPath();
      ctx.moveTo(x, GROUND_Y + 6);
      ctx.lineTo(x + tick * 0.6, GROUND_Y + 6);
      ctx.stroke();
    }

    if (state !== 'over' || deathTimer < 120) drawPlayer();
    obstacles.forEach(drawObstacle);
    drawParticles();
    ctx.restore();
  }

  function drawParticles() {
    particles.forEach(p => {
      const a = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color.replace('ALPHA', a.toFixed(2));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawPlayer() {
    const duckH = player.ducking ? player.h * DUCK_SCALE : player.h;
    const topY = player.y - duckH;
    const cx = player.x + player.w / 2;
    const airborne = !player.onGround;
    const W = player.w, H = duckH;
    const ORANGE = '#f28c28', ORANGE_D = '#c96a12', CREAM = '#fff1dc';

    // speed lines while airborne
    if (airborne) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = Math.max(1.5, W * 0.05);
      ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        const ly = topY + H * (0.3 + i * 0.2);
        ctx.beginPath();
        ctx.moveTo(cx - W * 0.5, ly);
        ctx.lineTo(cx - W * (0.8 + i * 0.12), ly);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.save();
    ctx.translate(cx, 0);
    ctx.rotate(airborne ? -0.04 : 0);

    const phase = player.legPhase;
    const bodyY = topY + H * (player.ducking ? 0.52 : 0.56);
    const bodyRX = W * 0.5, bodyRY = H * (player.ducking ? 0.26 : 0.22);
    const legW = Math.max(5, W * 0.16);

    // ----- tail (wags, rises in the air) -----
    const wag = Math.sin(elapsed / 120) * H * 0.06;
    ctx.strokeStyle = ORANGE;
    ctx.lineWidth = Math.max(4, W * 0.14);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-bodyRX * 0.85, bodyY - bodyRY * 0.1);
    ctx.quadraticCurveTo(-W * 0.85, bodyY - H * (airborne ? 0.25 : 0.1) + wag, -W * 0.7, bodyY - H * (airborne ? 0.55 : 0.4) + wag);
    ctx.stroke();
    ctx.strokeStyle = ORANGE_D;
    ctx.lineWidth = Math.max(4, W * 0.14);
    ctx.beginPath();
    ctx.moveTo(-W * 0.74, bodyY - H * (airborne ? 0.46 : 0.33) + wag);
    ctx.lineTo(-W * 0.7, bodyY - H * (airborne ? 0.55 : 0.4) + wag);
    ctx.stroke();

    // ----- legs: far pair then near pair, paws are cream -----
    function leg(x, ph, far) {
      const hipY = bodyY + bodyRY * 0.5;
      const swing = airborne ? (x > 0 ? W * 0.18 : -W * 0.18) : Math.sin(ph) * W * 0.2;
      const lift = airborne ? H * 0.1 : Math.max(0, Math.cos(ph)) * H * 0.07;
      const fx = x + swing, fy = player.y - lift;
      ctx.strokeStyle = far ? ORANGE_D : ORANGE;
      ctx.lineWidth = legW;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, hipY);
      ctx.lineTo(fx, fy - legW * 0.3);
      ctx.stroke();
      ctx.fillStyle = CREAM;
      ctx.beginPath();
      ctx.ellipse(fx + legW * 0.15, fy - legW * 0.2, legW * 0.75, legW * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    leg(W * 0.22, phase + Math.PI, true);
    leg(-W * 0.3, phase, true);
    leg(W * 0.28, phase, false);
    leg(-W * 0.24, phase + Math.PI, false);

    // ----- body with stripes -----
    const bodyGrad = ctx.createLinearGradient(0, bodyY - bodyRY, 0, bodyY + bodyRY);
    bodyGrad.addColorStop(0, '#ffa94d');
    bodyGrad.addColorStop(1, ORANGE);
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.ellipse(0, bodyY, bodyRX, bodyRY, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ORANGE_D;
    ctx.lineWidth = Math.max(2, W * 0.05);
    ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * W * 0.2 - W * 0.04, bodyY - bodyRY * 0.95);
      ctx.lineTo(i * W * 0.2, bodyY - bodyRY * 0.35);
      ctx.stroke();
    }
    // cream belly
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    ctx.ellipse(W * 0.04, bodyY + bodyRY * 0.55, bodyRX * 0.55, bodyRY * 0.38, 0, 0, Math.PI * 2);
    ctx.fill();

    // ----- head -----
    const headR = W * 0.36;
    const hx = W * 0.4;
    const hy = topY + H * (player.ducking ? 0.5 : 0.4);
    // ears
    ctx.fillStyle = ORANGE_D;
    [-1, 1].forEach(sg => {
      ctx.beginPath();
      ctx.moveTo(hx + sg * headR * 0.85, hy - headR * 0.3);
      ctx.lineTo(hx + sg * headR * 0.62, hy - headR * 1.35);
      ctx.lineTo(hx + sg * headR * 0.08, hy - headR * 0.85);
      ctx.closePath();
      ctx.fill();
    });
    ctx.fillStyle = '#ffb7a1';
    [-1, 1].forEach(sg => {
      ctx.beginPath();
      ctx.moveTo(hx + sg * headR * 0.7, hy - headR * 0.5);
      ctx.lineTo(hx + sg * headR * 0.58, hy - headR * 1.08);
      ctx.lineTo(hx + sg * headR * 0.24, hy - headR * 0.78);
      ctx.closePath();
      ctx.fill();
    });
    const headGrad = ctx.createRadialGradient(hx - headR * 0.3, hy - headR * 0.3, 1, hx, hy, headR);
    headGrad.addColorStop(0, '#ffb560');
    headGrad.addColorStop(1, ORANGE);
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.arc(hx, hy, headR, 0, Math.PI * 2);
    ctx.fill();
    // forehead stripes
    ctx.strokeStyle = ORANGE_D;
    ctx.lineWidth = Math.max(1.5, W * 0.035);
    [-0.25, 0, 0.25].forEach(k => {
      ctx.beginPath();
      ctx.moveTo(hx + headR * k, hy - headR * 0.98);
      ctx.lineTo(hx + headR * k * 0.8, hy - headR * 0.55);
      ctx.stroke();
    });
    // muzzle
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    ctx.ellipse(hx + headR * 0.28, hy + headR * 0.35, headR * 0.5, headR * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();
    // eyes (blink now and then)
    const blink = (elapsed % 3200) < 120;
    [-0.3, 0.45].forEach(k => {
      const ex = hx + headR * k, ey = hy - headR * 0.08;
      if (blink) {
        ctx.strokeStyle = '#3b2412';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(ex - headR * 0.14, ey);
        ctx.lineTo(ex + headR * 0.14, ey);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.ellipse(ex, ey, headR * 0.17, headR * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2d6a3e';
        ctx.beginPath();
        ctx.ellipse(ex + headR * 0.03, ey, headR * 0.1, headR * 0.16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#111';
        ctx.beginPath();
        ctx.ellipse(ex + headR * 0.03, ey, headR * 0.045, headR * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    // nose + mouth
    ctx.fillStyle = '#f08a8a';
    ctx.beginPath();
    ctx.moveTo(hx + headR * 0.2, hy + headR * 0.2);
    ctx.lineTo(hx + headR * 0.4, hy + headR * 0.2);
    ctx.lineTo(hx + headR * 0.3, hy + headR * 0.34);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#7a4a2a';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(hx + headR * 0.3, hy + headR * 0.34);
    ctx.lineTo(hx + headR * 0.3, hy + headR * 0.46);
    ctx.moveTo(hx + headR * 0.3, hy + headR * 0.46);
    ctx.quadraticCurveTo(hx + headR * 0.2, hy + headR * 0.56, hx + headR * 0.1, hy + headR * 0.46);
    ctx.moveTo(hx + headR * 0.3, hy + headR * 0.46);
    ctx.quadraticCurveTo(hx + headR * 0.42, hy + headR * 0.56, hx + headR * 0.52, hy + headR * 0.46);
    ctx.stroke();
    // whiskers
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1;
    [-1, 1].forEach(sg => {
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(hx + headR * (0.3 + sg * 0.3), hy + headR * (0.36 + i * 0.07));
        ctx.lineTo(hx + headR * (0.3 + sg * 0.95), hy + headR * (0.3 + i * 0.2));
        ctx.stroke();
      }
    });

    ctx.restore();
  }

  function drawObstacle(o) {
    if (o.type === 'ground') {
      const grad = ctx.createLinearGradient(o.x, o.y - o.h, o.x, o.y);
      grad.addColorStop(0, '#334155');
      grad.addColorStop(1, '#0f172a');
      ctx.fillStyle = grad;
      roundRectAt(o.x - o.w / 2, o.y - o.h, o.w, o.h, o.w * 0.15);
      ctx.fill();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.strokeRect(o.x - o.w / 2 + 3, o.y - o.h + 3, o.w - 6, o.h - 6);
    } else {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.ellipse(o.x, o.y, o.w / 2, o.h / 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.stroke();
      // spinning rotor blur
      const blade = 3 + Math.sin(elapsed / 30) * 2;
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath();
      ctx.moveTo(o.x - o.w * 0.6, o.y - o.h * 0.6 - blade);
      ctx.lineTo(o.x - o.w * 0.6, o.y - o.h * 0.6 + blade);
      ctx.moveTo(o.x + o.w * 0.6, o.y - o.h * 0.6 - blade);
      ctx.lineTo(o.x + o.w * 0.6, o.y - o.h * 0.6 + blade);
      ctx.stroke();
    }
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function roundRectAt(x, y, w, h, r) { roundRect(x, y, w, h, r); }

  // ----- Physics / update -----
  function playerBox() {
    const duckH = player.ducking ? player.h * DUCK_SCALE : player.h;
    const padX = player.w * 0.22;
    return {
      left: player.x + padX,
      right: player.x + player.w - padX,
      top: player.y - duckH + duckH * 0.15,
      bottom: player.y
    };
  }
  function obstacleBox(o) {
    if (o.type === 'ground') {
      return { left: o.x - o.w / 2 + 4, right: o.x + o.w / 2 - 4, top: o.y - o.h + 4, bottom: o.y - 2 };
    }
    return { left: o.x - o.w / 2, right: o.x + o.w / 2, top: o.y - o.h / 2, bottom: o.y + o.h / 2 };
  }
  function intersects(a, b) {
    return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  }

  let rafId = null;
  let lastTs = null;
  let deathTimer = 0;

  function update(dt) {
    elapsed += dt;
    distance += speed * dt * 0.001;
    score = Math.floor(distance / 10);
    scoreEl.textContent = String(score);
    groundOffset += speed * dt * 0.001;
    // Smooth, slow linear ramp from base to max speed over RAMP_DURATION —
    // replaces the old score-driven ramp, which climbed too fast because
    // score itself grows faster as speed grows (a feedback loop).
    const rampT = Math.min(1, elapsed / RAMP_DURATION);
    speed = W * BASE_SPEED_FACTOR + W * (MAX_SPEED_FACTOR - BASE_SPEED_FACTOR) * rampT;

    // player physics
    const wasOnGround = player.onGround;
    player.vy += GRAVITY * dt;
    player.y += player.vy * dt;
    if (player.y >= GROUND_Y) {
      player.y = GROUND_Y;
      player.vy = 0;
      player.onGround = true;
    } else {
      player.onGround = false;
    }
    if (!wasOnGround && player.onGround) spawnDust(player.x + player.w / 2, GROUND_Y, 10);
    if (player.onGround) player.legPhase += dt * 0.02;

    // spawn obstacles
    spawnTimer += dt;
    if (spawnTimer > spawnGap) {
      spawnTimer = 0;
      spawnGap = Math.max(700, 1300 - score * 4) + Math.random() * 500;
      spawnObstacle();
    }

    // move obstacles
    obstacles.forEach(o => { o.x -= speed * dt * 0.001; });
    obstacles = obstacles.filter(o => o.x > -o.w * 2);

    // particles
    updateParticles(dt);

    if (shake > 0) shake = Math.max(0, shake - dt * 0.08);

    // scoring beep every 100 pts
    if (score > 0 && score % 100 === 0 && !window.__ropsBeeped) {
      window.__ropsBeeped = true;
      beep(880, 0.08, 'triangle', 0.04);
    } else if (score % 100 !== 0) {
      window.__ropsBeeped = false;
    }

    // collisions
    const pBox = playerBox();
    for (const o of obstacles) {
      if (intersects(pBox, obstacleBox(o))) {
        gameOver();
        return;
      }
    }
  }

  function updateParticles(dt) {
    particles.forEach(p => {
      p.x += p.vx * dt * 0.06;
      p.y += p.vy * dt * 0.06;
      p.vy += 0.0015 * dt;
      p.life -= dt;
    });
    particles = particles.filter(p => p.life > 0);
  }

  function spawnDust(x, y, count) {
    for (let i = 0; i < count; i++) {
      particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 3.2,
        vy: -Math.random() * 1.6,
        r: 1.5 + Math.random() * 2.5,
        life: 260 + Math.random() * 200,
        maxLife: 460,
        color: 'rgba(226,232,240,ALPHA)'
      });
    }
  }

  function spawnBurst(x, y) {
    for (let i = 0; i < 26; i++) {
      const angle = Math.random() * Math.PI * 2;
      const force = 1 + Math.random() * 4;
      particles.push({
        x, y,
        vx: Math.cos(angle) * force,
        vy: Math.sin(angle) * force,
        r: 2 + Math.random() * 3.5,
        life: 400 + Math.random() * 400,
        maxLife: 800,
        color: Math.random() > 0.5 ? 'rgba(239,68,68,ALPHA)' : 'rgba(248,250,252,ALPHA)'
      });
    }
    shake = 14;
  }

  function loop(ts) {
    if (state !== 'running' && state !== 'over') return;
    if (lastTs == null) lastTs = ts;
    const dt = Math.min(40, ts - lastTs);
    lastTs = ts;

    if (state === 'running') {
      update(dt);
    } else {
      deathTimer += dt;
      updateParticles(dt);
      if (shake > 0) shake = Math.max(0, shake - dt * 0.08);
      if (deathTimer > 700) {
        draw();
        return; // final settled frame
      }
    }
    draw();
    rafId = requestAnimationFrame(loop);
  }

  function jump() {
    if (state !== 'running') return;
    if (player.onGround) {
      player.vy = JUMP_VELOCITY;
      player.onGround = false;
      beep(520, 0.08, 'square', 0.05);
    }
  }
  function setDuck(v) {
    if (state !== 'running') return;
    player.ducking = v;
  }

  function startGame() {
    resize();
    resetState();
    state = 'running';
    lastTs = null;
    overlay.classList.add('hidden');
    rafId = requestAnimationFrame(loop);
  }

  function gameOver() {
    state = 'over';
    deathTimer = 0;
    spawnBurst(player.x + player.w / 2, player.y - player.h / 2);
    best = Math.max(best, score);
    localStorage.setItem(BEST_KEY, String(best));
    bestEl.textContent = String(best);
    beep(160, 0.3, 'sawtooth', 0.06);

    overlayTitle.textContent = 'Oh no! Game Over';
    overlaySubtitle.innerHTML = `You scored <strong style="color:#f8fafc">${score}</strong>. Best: <strong style="color:#f59e0b">${best}</strong>. Press <kbd>Space</kbd> or tap to retry.`;
    startBtn.innerHTML = '<i class="fas fa-redo"></i> Retry';
    overlay.classList.remove('hidden');
  }

  // ----- Input -----
  function handlePrimaryAction(e) {
    if (e) e.preventDefault();
    if (state === 'idle' || state === 'over') {
      startGame();
    } else {
      jump();
    }
  }

  startBtn && startBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    handlePrimaryAction(e);
  });

  window.addEventListener('keydown', (e) => {
    if (!isGameVisible()) return;
    if (e.code === 'Space' || e.code === 'ArrowUp') {
      handlePrimaryAction(e);
    } else if (e.code === 'ArrowDown') {
      e.preventDefault();
      setDuck(true);
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowDown') setDuck(false);
  });

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('#gameStartBtn')) return;
    if (state === 'idle' || state === 'over') {
      handlePrimaryAction(e);
      return;
    }
    const rect = stage.getBoundingClientRect();
    const relY = (e.clientY - rect.top) / rect.height;
    if (relY > 0.6) setDuck(true);
    else jump();
  });
  stage.addEventListener('pointerup', () => setDuck(false));
  stage.addEventListener('pointerleave', () => setDuck(false));

  function isGameVisible() {
    const rect = stage.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state === 'running') {
      cancelAnimationFrame(rafId);
      state = 'paused-hidden';
    } else if (!document.hidden && state === 'paused-hidden') {
      state = 'running';
      lastTs = null;
      rafId = requestAnimationFrame(loop);
    }
  });

  window.addEventListener('resize', () => {
    const wasRunning = state === 'running';
    resize();
    if (wasRunning) draw();
  });

  resize();
  draw();
}

// ===== INIT ALL =====
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  renderCertificates();
  initHamburger();
  initNavScroll();
  initDownloadCV();
  initAmbientBackground();
  initScrollReveal();
  initTilt();
  initRunnerGame();
});