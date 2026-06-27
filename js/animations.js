/* ═══════════════════════════════════════════════
   HELLENA HOSPITAL — Stunning 3-D Animation System
   ─────────────────────────────────────────────────
   Hero   : DNA helix (TubeGeometry) + glow sprites
            + morphing icosahedron + mouse parallax
   Site   : magnetic CTAs · particle burst on click
            holographic card shimmer · char-by-char
            3D heading reveal · scroll depth parallax
            staggered 3D section entries
═══════════════════════════════════════════════ */
(function () {
  'use strict';

  var W0       = window.innerWidth;
  var isMobile = W0 < 768;
  var isLowEnd = (navigator.hardwareConcurrency || 4) <= 2;
  var noHover  = window.matchMedia('(hover: none)').matches;
  var noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ─────────────────────────────────────────
     UTIL: canvas-based glow sprite texture
  ───────────────────────────────────────── */
  function makeGlow(r, g, b) {
    var c = document.createElement('canvas');
    c.width = c.height = 64;
    var ctx = c.getContext('2d');
    var grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0,    'rgba(' + r + ',' + g + ',' + b + ',1)');
    grad.addColorStop(0.25, 'rgba(' + r + ',' + g + ',' + b + ',0.7)');
    grad.addColorStop(0.6,  'rgba(' + r + ',' + g + ',' + b + ',0.15)');
    grad.addColorStop(1,    'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  /* ═══════════════════════════════════════════
     1.  THREE.JS HERO SCENE
         DNA helix + glow particles + icosahedron
  ═══════════════════════════════════════════ */
  function initHeroScene() {
    var canvas = document.getElementById('hero-canvas');
    if (!canvas || typeof THREE === 'undefined') return;
    if (noMotion) return;   /* respect reduced-motion: leave the hero static */

    var hero = canvas.parentElement;
    var W = hero.clientWidth  || window.innerWidth;
    var H = hero.clientHeight || window.innerHeight;

    /* scene / camera / renderer */
    var scene    = new THREE.Scene();
    var camera   = new THREE.PerspectiveCamera(52, W / H, 0.1, 1000);
    camera.position.set(0, 0, 80);

    var renderer = new THREE.WebGLRenderer({
      canvas: canvas, alpha: true, antialias: !isMobile,
    });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    /* glow texture */
    var glowWarm = makeGlow(255, 230, 160);

    /* ─── DNA DOUBLE HELIX (the single signature element) ─── */
    var TURNS  = isMobile ? 2.5 : 3.5;
    var HEIGHT = isMobile ? 65  : 88;
    var RADIUS = isMobile ? 8   : 11;
    var STEPS  = isMobile ? 80  : 180;

    var helixGroup = new THREE.Group();

    var s1 = [], s2 = [];
    for (var i = 0; i <= STEPS; i++) {
      var t = (i / STEPS) * Math.PI * 2 * TURNS;
      var y = (i / STEPS - 0.5) * HEIGHT;
      s1.push(new THREE.Vector3(Math.cos(t) * RADIUS, y, Math.sin(t) * RADIUS));
      s2.push(new THREE.Vector3(Math.cos(t + Math.PI) * RADIUS, y, Math.sin(t + Math.PI) * RADIUS));
    }

    /* tubes on desktop, lines on mobile */
    function addStrand(pts, color) {
      if (!isMobile) {
        var tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 200, 0.2, 8, false);
        helixGroup.add(new THREE.Mesh(tube, new THREE.MeshBasicMaterial({
          color: color, transparent: true, opacity: 0.55,
        })));
      } else {
        var geo = new THREE.BufferGeometry().setFromPoints(pts);
        helixGroup.add(new THREE.Line(geo, new THREE.LineBasicMaterial({
          color: color, transparent: true, opacity: 0.5,
        })));
      }
    }
    addStrand(s1, 0xB22222);
    addStrand(s2, 0xC8922A);

    /* rung lines */
    var RUNG_STEP = isMobile ? 10 : 6;
    for (var ri = 0; ri < s1.length; ri += RUNG_STEP) {
      var rg = new THREE.BufferGeometry().setFromPoints([s1[ri], s2[ri]]);
      helixGroup.add(new THREE.Line(rg, new THREE.LineBasicMaterial({
        color: 0xfff4cc, transparent: true, opacity: 0.18,
      })));
    }

    /* glowing nodes on strands */
    var nodePos = [], nodeCol = [];
    for (var ni = 0; ni < s1.length; ni += 5) {
      nodePos.push(s1[ni].x, s1[ni].y, s1[ni].z);
      nodeCol.push(1, 0.5, 0.5);
      nodePos.push(s2[ni].x, s2[ni].y, s2[ni].z);
      nodeCol.push(1, 0.82, 0.25);
    }
    var nGeo = new THREE.BufferGeometry();
    nGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nodePos), 3));
    nGeo.setAttribute('color',    new THREE.BufferAttribute(new Float32Array(nodeCol), 3));
    helixGroup.add(new THREE.Points(nGeo, new THREE.PointsMaterial({
      size: 2.6, vertexColors: true, map: glowWarm,
      transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
    })));

    helixGroup.position.set(isMobile ? 0 : 22, 0, -8);
    scene.add(helixGroup);

    /* ─── SPARSE AMBIENT PARTICLE DRIFT (calm, low count) ─── */
    var PC = isMobile ? (isLowEnd ? 14 : 24) : (isLowEnd ? 28 : 48);
    var pPos = new Float32Array(PC * 3);
    var pCol = new Float32Array(PC * 3);
    var pVel = [];
    var pal  = [
      [1.0, 0.58, 0.22],  // amber gold
      [1.0, 0.88, 0.50],  // pale gold
      [1.0, 0.96, 0.86],  // warm white
    ];
    for (var pi = 0; pi < PC; pi++) {
      pPos[pi*3]   = (Math.random() - 0.5) * 155;
      pPos[pi*3+1] = (Math.random() - 0.5) * 90;
      pPos[pi*3+2] = (Math.random() - 0.5) * 65;
      pVel.push({
        x: (Math.random() - 0.5) * 0.008,
        y: Math.random() * 0.014 + 0.003,
        z: (Math.random() - 0.5) * 0.004,
      });
      var pc = pal[Math.floor(Math.random() * pal.length)];
      pCol[pi*3] = pc[0]; pCol[pi*3+1] = pc[1]; pCol[pi*3+2] = pc[2];
    }
    var ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    ptGeo.setAttribute('color',    new THREE.BufferAttribute(pCol, 3));
    var ptMesh = new THREE.Points(ptGeo, new THREE.PointsMaterial({
      size: isMobile ? 1.8 : 2.6, vertexColors: true, map: glowWarm,
      transparent: true, opacity: 0.55,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
    }));
    scene.add(ptMesh);

    /* ─── ANIMATION LOOP ─── */
    var frame  = 0;
    var homeEl = null;

    function tick() {
      requestAnimationFrame(tick);
      if (!homeEl) homeEl = document.getElementById('page-home');
      if (!homeEl || !homeEl.classList.contains('active')) return;
      frame++;

      /* gentle particle drift */
      var p = ptMesh.geometry.attributes.position.array;
      for (var j = 0; j < PC; j++) {
        p[j*3]   += pVel[j].x;
        p[j*3+1] += pVel[j].y;
        p[j*3+2] += pVel[j].z;
        if (p[j*3+1] >  46) p[j*3+1] = -46;
        if (p[j*3]   >  78) p[j*3]   = -78;
        if (p[j*3]   < -78) p[j*3]   =  78;
      }
      ptMesh.geometry.attributes.position.needsUpdate = true;

      /* slow, single-axis helix rotation */
      helixGroup.rotation.y += 0.003;

      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    }
    tick();

    window.addEventListener('resize', function () {
      var w = hero.clientWidth || window.innerWidth;
      var h = hero.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
  }

  /* ═══════════════════════════════════════════
     2.  MAGNETIC BUTTONS
  ═══════════════════════════════════════════ */
  function initMagneticButtons() {
    if (noHover || noMotion) return;
    document.querySelectorAll('.nav-cta, .btn-gold').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r  = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width  / 2)) * 0.32;
        var dy = (e.clientY - (r.top  + r.height / 2)) * 0.32;
        btn.style.transition = 'transform .1s ease';
        btn.style.transform  = 'translate(' + dx + 'px,' + dy + 'px) scale(1.05)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transition = 'transform .55s cubic-bezier(.34,1.56,.64,1)';
        btn.style.transform  = '';
      });
    });
  }

  /* ═══════════════════════════════════════════
     3.  PARTICLE BURST  (click effect)
  ═══════════════════════════════════════════ */
  function initParticleBurst() {
    if (noMotion) return;
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.btn-gold,.nav-cta,.btn-ol,.nav-emg,.emg-call-btn')) return;
      spawnBurst(e.clientX, e.clientY);
    });

    function spawnBurst(x, y) {
      var N = 20;
      for (var i = 0; i < N; i++) {
        (function (i) {
          var dot  = document.createElement('div');
          var gold = i % 2 === 0;
          var sz   = 4 + Math.random() * 7;
          var col  = gold ? '200,146,42' : '178,34,34';
          dot.style.cssText = [
            'position:fixed', 'pointer-events:none', 'z-index:99999', 'border-radius:50%',
            'left:' + x + 'px', 'top:' + y + 'px',
            'width:' + sz + 'px', 'height:' + sz + 'px',
            'background:rgba(' + col + ',0.95)',
            'box-shadow:0 0 ' + (sz * 2.5) + 'px rgba(' + col + ',0.8)',
            'transform:translate(-50%,-50%)',
          ].join(';');
          document.body.appendChild(dot);
          var angle = (i / N) * Math.PI * 2;
          var spd   = 55 + Math.random() * 100;
          var anim  = dot.animate([
            { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
            { transform: 'translate(calc(-50% + ' + (Math.cos(angle)*spd) + 'px),calc(-50% + ' + (Math.sin(angle)*spd) + 'px)) scale(0)', opacity: 0 },
          ], { duration: 500 + Math.random() * 300, easing: 'cubic-bezier(0,.9,.57,1)' });
          anim.finished.then(function () { dot.remove(); });
        })(i);
      }
    }
  }

  /* ═══════════════════════════════════════════
     4.  MOUSE-TRACKING 3-D CARD TILT
  ═══════════════════════════════════════════ */
  function initCardTilt3D() {
    if (noHover || noMotion) return;
    var SEL = [
      '.srv-card','.value-card','.test-card','.team-card',
      '.equip-card','.blog-card','.fa-card','.quick-card',
      '.right-card','.dark-card','.why-point','.emg-call-btn',
    ].join(',');
    document.querySelectorAll(SEL).forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r  = card.getBoundingClientRect();
        var rx = ((e.clientY - (r.top  + r.height/2)) / (r.height/2)) * -7;
        var ry = ((e.clientX - (r.left + r.width /2)) / (r.width /2)) *  7;
        var px = ((e.clientX - r.left) / r.width  * 100).toFixed(1);
        var py = ((e.clientY - r.top)  / r.height * 100).toFixed(1);
        card.style.transition      = 'transform .07s ease';
        card.style.transform       = 'perspective(700px) rotateX('+rx+'deg) rotateY('+ry+'deg) translateZ(10px)';
        card.style.backgroundImage = 'radial-gradient(circle at '+px+'% '+py+'%, rgba(255,255,255,.1) 0%, transparent 60%)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transition      = 'transform .5s ease, background-image .3s ease';
        card.style.transform       = '';
        card.style.backgroundImage = '';
      });
    });
  }

  /* ═══════════════════════════════════════════
     5.  3-D CHARACTER-BY-CHARACTER HEADING REVEAL
  ═══════════════════════════════════════════ */
  function initHeadingReveal() {
    if (noMotion) return;
    if (!('IntersectionObserver' in window)) return;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        if (el.dataset.animated) return;
        el.dataset.animated = '1';

        /* walk text nodes, wrap each visible char */
        var html = '';
        el.childNodes.forEach(function (node) {
          if (node.nodeType === 3) {           /* text node */
            node.textContent.split('').forEach(function (ch, i) {
              if (ch.trim() === '') { html += ch === ' ' ? '&nbsp;' : ch; return; }
              html += '<span class="c3d" style="animation-delay:' + (i * 0.03).toFixed(2) + 's">' + ch + '</span>';
            });
          } else {                             /* element node (e.g. <span>) */
            var inner = node.textContent.split('').map(function (ch, i) {
              if (ch.trim() === '') return ch === ' ' ? '&nbsp;' : ch;
              return '<span class="c3d" style="color:inherit;animation-delay:' + (i * 0.03).toFixed(2) + 's">' + ch + '</span>';
            }).join('');
            var tag   = node.tagName || 'span';
            var style = node.getAttribute('style') || '';
            var cls   = node.getAttribute('class') || '';
            html += '<' + tag + (style?' style="'+style+'"':'') + (cls?' class="'+cls+'"':'') + '>' + inner + '</' + tag + '>';
          }
        });
        el.innerHTML = html;
        obs.unobserve(el);
      });
    }, { threshold: 0.55 });

    document.querySelectorAll('h2.section-title, .page-banner h1').forEach(function (h) {
      obs.observe(h);
    });
  }

  /* ═══════════════════════════════════════════
     6.  SCROLL DEPTH PARALLAX
  ═══════════════════════════════════════════ */
  function initScrollParallax() {
    if (noHover || noMotion) return;
    var imgs = document.querySelectorAll('.why-img img, .story-imgs img, .alt-row__img-wrap img, .fac-item img');
    window.addEventListener('scroll', function () {
      imgs.forEach(function (img) {
        var r = img.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        var d = (r.top / window.innerHeight - 0.5) * 26;
        img.style.transform = 'translateY(' + d + 'px) scale(1.06)';
      });
    }, { passive: true });
  }

  /* ═══════════════════════════════════════════
     7.  3-D SCROLL REVEAL
  ═══════════════════════════════════════════ */
  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('revealed'); });
      return;
    }
    var CARDS = [
      '.srv-card','.value-card','.test-card','.team-card','.equip-card',
      '.blog-card','.fac-item','.fa-card','.quick-card','.why-point',
      '.adm-step','.right-card','.dark-card','.qs-card','.stat-cell','.alt-row','.emg-num',
    ].join(',');
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('revealed');
        el.querySelectorAll(CARDS).forEach(function (c, i) { c.style.transitionDelay = (i * 0.07) + 's'; });
        obs.unobserve(el);
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -44px 0px' });
    ['section','.cta-banner','.stats-strip','.crimson-strip','.emg-alert','.emg-cols','.blog-featured']
      .join(',').split(',').forEach(function (s) {
        document.querySelectorAll(s.trim()).forEach(function (el) {
          if (el.classList.contains('hero')) return;
          el.classList.add('reveal'); obs.observe(el);
        });
      });
  }

  /* ═══════════════════════════════════════════
     8.  COUNTER ANIMATION
  ═══════════════════════════════════════════ */
  function initCounters() {
    if (!('IntersectionObserver' in window)) return;
    function run(el) {
      var target = parseFloat(el.dataset.target);
      var suffix = el.dataset.suffix || '';
      var isInt  = Number.isInteger(target);
      var dur = 1800, t0 = performance.now();
      (function step(now) {
        var prog = Math.min((now - t0) / dur, 1);
        var ease = 1 - Math.pow(1 - prog, 3);
        el.textContent = (isInt ? Math.floor(target * ease) : (target * ease).toFixed(1)) + suffix;
        if (prog < 1) requestAnimationFrame(step); else el.textContent = target + suffix;
      }(t0));
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { run(e.target); obs.unobserve(e.target); } });
    }, { threshold: 0.8 });
    document.querySelectorAll('[data-counter]').forEach(function (el) { obs.observe(el); });
  }

  /* ═══════════════════════════════════════════
     9.  HERO MEDICAL CROSS DECORATIONS
  ═══════════════════════════════════════════ */
  function initHeroDecorations() {
    if (noMotion) return;
    var hero = document.querySelector('.hero');
    if (!hero) return;
    [
      { s: '✚', t: '24%', r: '8%',  fs: 1.8, op: 0.05, dur: 13, del: 0.6 },
      { s: '+',  t: '70%', r: '5%',  fs: 2.2, op: 0.04, dur: 16, del: 1.4 },
      { s: '+',  t: '40%', l: '5%',  fs: 1.4, op: 0.04, dur: 15, del: 2.2 },
    ].forEach(function (d) {
      var el = document.createElement('span');
      el.textContent = d.s;
      var css = [
        'position:absolute', 'z-index:1', 'pointer-events:none', 'user-select:none', 'font-weight:900',
        'color:rgba(200,146,42,' + d.op + ')', 'font-size:' + d.fs + 'rem', 'top:' + d.t,
        'animation:deco-float ' + d.dur + 's ease-in-out ' + d.del + 's infinite',
        'text-shadow:0 0 12px rgba(200,146,42,' + (d.op * 2) + ')',
      ];
      if (d.r) css.push('right:' + d.r);
      if (d.l) css.push('left:' + d.l);
      el.style.cssText = css.join(';');
      hero.appendChild(el);
    });
  }

  /* ═══════════════════════════════════════════
     10. QUICK STRIP 3-D STAGGERED ENTRANCE
  ═══════════════════════════════════════════ */
  function initQsEntrance() {
    if (noMotion) return;
    document.querySelectorAll('.qs-card').forEach(function (card, i) {
      card.style.opacity   = '0';
      card.style.transform = 'perspective(500px) translateZ(-40px) translateY(24px) rotateX(8deg)';
      card.style.transition= 'opacity .55s ease, transform .55s cubic-bezier(.34,1.56,.64,1)';
      setTimeout(function () {
        card.style.opacity   = '1';
        card.style.transform = '';
      }, 680 + i * 100);
    });
  }

  /* ═══════════════════════════════════════════
     11. 3-D BUILDING SHOWCASE (scroll-driven)
         Building tilts/turns and stands upright
         as it scrolls through the viewport.
  ═══════════════════════════════════════════ */
  function initBuilding3D() {
    var wrap = document.getElementById('building3d');
    if (!wrap) return;
    var stage = wrap.querySelector('.building3d__stage');
    if (!stage || noMotion) return;

    var ticking = false;

    function update() {
      ticking = false;
      var rect = wrap.getBoundingClientRect();
      var vh   = window.innerHeight || document.documentElement.clientHeight;
      if (rect.bottom < -80 || rect.top > vh + 80) return;   /* off-screen */

      /* p: +1 when below centre, 0 at centre, -1 when above */
      var elemC = rect.top + rect.height / 2;
      var p = (elemC - vh / 2) / (vh / 2 + rect.height / 2);
      p = Math.max(-1, Math.min(1, p));

      var rx = (2 + Math.abs(p) * 9).toFixed(2);
      var ry = (p * 18).toFixed(2);
      var sc = (1 - Math.abs(p) * 0.07).toFixed(3);
      var sh = (50 + p * 45).toFixed(0);

      stage.style.setProperty('--rx', rx + 'deg');
      stage.style.setProperty('--ry', ry + 'deg');
      stage.style.setProperty('--sc', sc);
      var shine = stage.querySelector('.building3d__shine') ||
                  wrap.querySelector('.building3d__shine');
      if (shine) shine.style.setProperty('--shine', sh + '%');
    }

    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  /* ═══════════════════════════════════════════
     PUBLIC  INIT
  ═══════════════════════════════════════════ */
  window.initAnimations = function () {
    requestAnimationFrame(function () {
      initHeroDecorations();
      initHeroScene();
      initScrollReveal();
      initCounters();
      initCardTilt3D();
      initScrollParallax();
      initMagneticButtons();
      initParticleBurst();
      initHeadingReveal();
      initBuilding3D();
    });
  };

}());
