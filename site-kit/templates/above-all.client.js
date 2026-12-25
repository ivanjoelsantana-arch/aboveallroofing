/* Above All Roofing & Exteriors: page behaviour. No libraries needed beyond the kit engine (Lenis is optional). */
(() => {
  const D = document, root = D.documentElement;
  root.classList.add('js');
  const $ = (s, e = D) => e.querySelector(s), $$ = (s, e = D) => [...e.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const out = t => 1 - Math.pow(1 - clamp(t), 4);
  const ease = t => t * t * (3 - 2 * t);
  const lenis = () => window.__lenis;
  const DPR = Math.min(devicePixelRatio || 1, 2);
  const fit = (cv, ctx) => { const r = cv.getBoundingClientRect(); cv.width = Math.round(r.width * DPR); cv.height = Math.round(r.height * DPR); ctx.setTransform(DPR, 0, 0, DPR, 0, 0); return [r.width, r.height]; };
  // runs fn every frame, only while el is on screen
  const whileSeen = (el, fn, margin = '0px') => {
    let on = false, id = 0;
    const loop = t => { if (!on) return; fn(t); id = requestAnimationFrame(loop); };
    new IntersectionObserver(e => { const v = e[e.length - 1].isIntersecting; if (v && !on) { on = true; id = requestAnimationFrame(loop); } else if (!v) { on = false; cancelAnimationFrame(id); } }, { rootMargin: margin }).observe(el);
  };

  /* ------------------------------------------------------------------ loader
     Two chalk lines are pulled tight along the slopes of the logo and snapped. The mark is
     shingled from the eave up, then the camera flies through its doorway into daylight. */
  const ld = $('#ld');
  (function loader() {
    const finish = () => { root.classList.remove('loading'); root.classList.add('go'); lenis() && lenis().start(); };
    if (!ld) return finish();
    const ready = Promise.race([
      Promise.all([D.fonts ? D.fonts.ready : 0, ...$$('.hero-box img').map(i => i.decode ? i.decode().catch(() => 0) : 0)]),
      new Promise(r => setTimeout(r, 4500)),
    ]);
    let done = false;
    const end = () => { if (done) return; done = true; finish(); ld.remove(); };
    const NS = 'http://www.w3.org/2000/svg';
    const svg = $('.ld-svg'), cam = $('#ldCam'), L = $('#ldL'), R = $('#ldR'), line = $('#ldLine'), solid = $('#ldSolid'), tiles = $('#ldTiles'), door = $('#ldDoor');
    const word = $('.ld-word'), wImg = $('.ld-w img'), tag = $('.ld-t');
    let vw, vh, s, ox, oy;
    const size = () => {
      vw = innerWidth; vh = innerHeight; s = Math.min(vw * .56, vh * .37, 330) / 421;
      ox = vw / 2 - 210.5 * s; oy = vh * .43 - 216 * s;
      word.style.top = (oy + 432 * s + Math.min(44, vh * .045)) + 'px';
      place(1);
    };
    const place = z => { const cx = 210.5, cy = 238; cam.setAttribute('transform', `translate(${ox + cx * s} ${oy + cy * s}) scale(${s * z}) translate(${-cx} ${-cy})`); };
    size();
    if (reduce) {
      solid.style.opacity = 1; line.style.display = 'none'; wImg.style.transform = 'none'; tag.style.clipPath = 'none';
      return void ready.then(() => setTimeout(() => { ld.style.opacity = 0; end(); }, 500));
    }
    // shingle courses, eave (bottom) to ridge (top)
    const cells = [], rowH = 36, tw = 46;
    for (let r = 0; r < 12; r++) for (let c = -1; c < 10; c++) {
      const e = D.createElementNS(NS, 'rect'), x = c * tw + (r % 2 ? tw / 2 : 0), y = 432 - (r + 1) * rowH;
      const n = Math.abs(Math.sin(r * 12.9898 + c * 78.233) * 43758.5453) % 1;
      e.setAttribute('x', x); e.setAttribute('y', y); e.setAttribute('width', tw - 1.6); e.setAttribute('height', rowH - 1.6);
      e.setAttribute('fill', `oklch(${(.6 + n * .13).toFixed(3)} .137 ${(233 + n * 6).toFixed(0)})`); e.style.opacity = 0;
      tiles.appendChild(e); cells.push({ e, at: r * 72 + (c + 1) * 13 + n * 40 });
    }
    // slopes run off screen: y = m(x) through the outer edges of the mark
    const slope = 333 / 162, far = 2600;
    const lineL = [162 + far / slope, -far, -far / slope, 333 + far - 0], lineR = [259 - far / slope, -far, 421 + far / slope, 333 + far];
    const at = (P, t) => [lerp(P[0], P[2], t), lerp(P[1], P[3], t)];
    const chalk = (el, P, grow, bend) => {
      const a = at(P, 1), b = at(P, 1 - grow), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = P[2] - P[0], dy = P[3] - P[1], l = Math.hypot(dx, dy);
      el.setAttribute('d', `M${a[0]} ${a[1]}Q${mx + dy / l * bend * 2} ${my - dx / l * bend * 2} ${b[0]} ${b[1]}`);
    };
    const cv = $('.ld-dust'), cx = cv.getContext('2d'); fit(cv, cx);
    const dust = [];
    const puff = P => { for (let i = 0; i < 230; i++) { const [x, y] = at(P, .3 + Math.random() * .4), px = ox + x * s, py = oy + y * s, sp = Math.random(); if (px < -20 || px > vw + 20 || py < -20 || py > vh + 20) continue;
      dust.push({ x: px, y: py, vx: (Math.random() - .5) * 2.6, vy: (Math.random() - .6) * 2.1, r: .5 + sp * 1.7, a: .35 + Math.random() * .6, d: .008 + Math.random() * .014 }); } };
    addEventListener('resize', () => { if (!done) { size(); fit(cv, cx); } });

    const T = { snapL: 720, snapR: 960, tile: 1080, word: 2050, tag: 2380, hold: 3150 };
    let t0 = 0, pL = false, pR = false, isReady = false, exit = 0, quick = false;
    ready.then(() => { isReady = true; });
    const skip = () => { quick = true; };
    $('.ld-skip').addEventListener('click', skip); addEventListener('keydown', skip, { once: true });
    addEventListener('pointerdown', skip, { once: true }); addEventListener('wheel', skip, { once: true, passive: true });
    const pull = (t, snap) => { const d = t - snap; if (d < -260) return 0; if (d < 0) return 30 * out((d + 260) / 260); return 30 * Math.exp(-d / 150) * Math.cos(d / 15); };

    function frame(now) {
      if (done) return;
      t0 = t0 || now; const t = now - t0;
      chalk(L, lineL, out(t / 620), pull(t, T.snapL)); chalk(R, lineR, out((t - 170) / 620), -pull(t, T.snapR));
      const fade = 1 - clamp((t - 1500) / 700); L.style.opacity = R.style.opacity = fade;
      if (!pL && t > T.snapL) { pL = true; puff(lineL); } if (!pR && t > T.snapR) { pR = true; puff(lineR); }
      line.style.strokeDashoffset = 1 - out((t - T.snapL) / 1300);
      for (const c of cells) { const k = out((t - T.tile - c.at) / 300); if (c.k === 1) continue; c.k = k; c.e.style.opacity = k; c.e.setAttribute('transform', `translate(0 ${(1 - k) * -26})`); }
      solid.style.opacity = clamp((t - 2350) / 600);
      wImg.style.transform = `translateY(${105 * (1 - out((t - T.word) / 700))}%)`;
      tag.style.clipPath = `inset(-10% ${100 * (1 - clamp((t - T.tag) / 620))}% -10% 0)`;
      cx.clearRect(0, 0, vw, vh); cx.fillStyle = 'oklch(.8 .1 232)';
      for (const p of dust) { if (p.a <= 0) continue; p.x += p.vx; p.y += p.vy; p.vx *= .965; p.vy = p.vy * .965 + .018; p.a -= p.d; cx.globalAlpha = Math.max(0, p.a); cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); }
      if (!exit && (quick || (t > T.hold && isReady))) { exit = now; tiles.remove(); solid.style.opacity = 1; line.remove(); setTimeout(finish, 560); }
      if (exit) {
        const e = clamp((now - exit) / 1250), k = Math.pow(e, 2.3), o = out(e / .42);
        door.setAttribute('transform', `translate(0 99) scale(1 ${1 - o}) translate(0 -99)`);   // the doorway opens from the sill up
        place(Math.exp(k * Math.log(Math.max(46, 12000 / (61 * s * 2)))));
        word.style.opacity = 1 - clamp(e / .3); word.style.transform = `translateY(${e * 60}px)`;
        cv.style.opacity = 1 - e; $('.ld-skip').style.opacity = 0;
        if (e >= 1) return end();
      }
      requestAnimationFrame(frame);
    }
    lenis() && lenis().stop();
    requestAnimationFrame(frame);
    setTimeout(end, 8500);   // never trap anyone behind the loader (background tabs, slow phones)
  })();

  /* ------------------------------------------------------------------ scroll progress -> --p */
  const tracked = $$('[data-p]').map(el => ({ el, mode: el.dataset.p, last: -1 }));
  const climb = $('#climb'), climbPin = $('.climb-pin'), stack = $('#stack3'), layers = $$('.ly'), names = $$('.stack-l li');
  const bar = $('#bar'), mbar = $('#mbar'), lits = $$('.lit'), form = $('#form');
  function measure() {
    const vh = innerHeight;
    for (const k of tracked) {
      const r = k.el.getBoundingClientRect(); let p;
      if (k.mode === 'pin') p = clamp(-r.top / Math.max(1, r.height - vh));
      else if (k.mode === 'pin0') p = clamp(-r.top / r.height);
      else if (k.mode === 'in') p = r.top > vh * 1.2 ? 0 : clamp((vh * .94 - r.top) / Math.max(vh * .62, Math.min(r.height, vh * .9) * .82));
      else p = clamp((vh - r.top) / (vh + r.height));
      if (reduce && k.mode !== 'through') p = k.mode === 'pin0' ? 0 : 1;
      if (Math.abs(p - k.last) < .0004) continue;
      k.last = p; k.el.style.setProperty('--p', p.toFixed(4));
      if (k.el === climb) {
        const a = clamp((p - .16) / .26), b = clamp((p - .56) / .26);
        climbPin.style.setProperty('--p2', reduce ? 1 : a.toFixed(4)); climbPin.style.setProperty('--p3', reduce ? 1 : b.toFixed(4));
        climbPin.dataset.s = b > .55 ? 3 : a > .55 ? 2 : 1;
      }
      if (k.el === stack) {
        // each layer is laid from the eave up; the one beneath sinks back a little as it is covered
        const n = layers.length, step = 1 / (n - .35); let now = 0;
        const v = layers.map((l, i) => reduce ? 1 : i ? ease(clamp((p - i * step + step * .34) / (step * .62))) : 1);
        layers.forEach((l, i) => { l.style.setProperty('--l', v[i].toFixed(4)); l.style.setProperty('--c', reduce ? 0 : (v[i + 1] || 0).toFixed(3)); if (v[i] > .45) now = i; });
        names.forEach((e, i) => { e.classList.toggle('on', i <= now); e.classList.toggle('now', i === now); });
        if (!reduce) { const near = r.top < vh * 1.4 && r.bottom > 0; layers.forEach((l, i) => { const f = $('video', l), on = near && (i === now || i === now + 1 || (v[i] > 0 && !(v[i + 1] >= 1))); if (on && f.paused) { f.muted = true; const q = f.play(); q && q.catch(() => 0); } else if (!on && !f.paused) f.pause(); }); }
      }
    }
    const y = scrollY;
    bar.classList.toggle('solid', y > vh * .72);
    if (mbar) { const f = form.getBoundingClientRect(); mbar.classList.toggle('show', y > vh * .7 && !(f.top < vh * .8 && f.bottom > 60)); }
    for (const l of lits) l.classList.toggle('on', l.getBoundingClientRect().top < vh * .74);
  }
  let queued = false;
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; measure(); }); } };
  addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue); addEventListener('load', queue); measure();

  /* ------------------------------------------------------------------ anchors */
  D.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const t = $(a.getAttribute('href')); if (!t) return;
    e.preventDefault();
    if (a.dataset.pick) $('#f-need').value = a.dataset.pick;
    const off = t.id === 'top' ? 0 : t.id === 'photos' ? 0 : -70;
    if (lenis()) lenis().scrollTo(t, { offset: off, duration: 1.5 }); else scrollTo({ top: t.getBoundingClientRect().top + scrollY + off, behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', a.getAttribute('href'));
  });

  /* ------------------------------------------------------------------ videos: play only when seen */
  const vio = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => {
    if (reduce) return;
    if (on && !(v.hasAttribute('data-once') && v.ended)) { v.muted = true; const p = v.play(); p && p.catch(() => 0); } else if (!on) v.pause();
  }), { threshold: .35 });
  $$('video:not([data-manual])').forEach(v => vio.observe(v));

  /* ------------------------------------------------------------------ map: scrolling past it never triggers
     Google's "use ⌘ + scroll" notice. The map lets go while the page scrolls and is live again once the mouse moves. */
  (function map() {
    const f = $('#map iframe'); if (!f || !fine) return;
    let x = -1, y = -1;
    addEventListener('scroll', () => { f.style.pointerEvents = 'none'; }, { passive: true });
    addEventListener('mousemove', e => { if (e.clientX !== x || e.clientY !== y) { x = e.clientX; y = e.clientY; f.style.pointerEvents = ''; } }, { passive: true });
  })();

  /* ------------------------------------------------------------------ worry 8: snow */
  (function snow() {
    const cv = $('.snow'); if (!cv || reduce) return;
    const g = cv.getContext('2d'); let w, h, f;
    const set = () => { [w, h] = fit(cv, g); f = Array.from({ length: Math.round(clamp(w / 14, 34, 100)) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: .7 + Math.random() * 2, s: .35 + Math.random() * 1.1, d: Math.random() * 6 })); };
    set(); addEventListener('resize', set);
    whileSeen(cv.parentElement, t => {
      g.clearRect(0, 0, w, h); g.fillStyle = 'oklch(.95 .012 235)';
      const gust = 1.1 + Math.sin(t / 2600) * .9;
      for (const p of f) { p.y += p.s; p.x += gust * p.s + Math.sin(t / 900 + p.d) * .3; if (p.y > h + 4) p.y = -4; if (p.x > w + 4) p.x = -4; g.globalAlpha = .16 + p.r * .16; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
    });
  })();

  /* ------------------------------------------------------------------ worry 7: copy the questions */
  const copy = $('#askCopy');
  copy && copy.addEventListener('click', async () => {
    const txt = 'Ask every roofer who quotes you:\n' + $$('.ask li b').map((b, i) => `${i + 1}. ${b.textContent}`).join('\n');
    try { await navigator.clipboard.writeText(txt); copy.textContent = 'Copied'; } catch { copy.textContent = 'Your browser blocked copying'; }
    setTimeout(() => { copy.textContent = 'Copy the questions'; }, 2400);
  });

  /* ------------------------------------------------------------------ services: the gable window */
  (function services() {
    const pics = $$('.svc-v img'); let cur = 0;
    const show = i => { if (i === cur) return; pics.forEach(p => p.classList.remove('was')); pics[cur].classList.replace('on', 'was'); pics[i].classList.add('on'); cur = i; };
    $$('.svc-l a').forEach((a, i) => { a.addEventListener('pointerenter', () => show(i)); a.addEventListener('focus', () => show(i)); });
  })();

  /* ------------------------------------------------------------------ review reel: one row, moves itself, drag it anywhere */
  (function reel() {
    const box = $('#reel'), track = $('.reel-t'), btn = $('#reelP'); if (!box) return;
    const n = track.children.length;
    [...track.children].forEach(c => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); track.appendChild(k); });
    let half = 0, x = 0, v = 0, drag = false, last = 0, lt = 0, hover = false, paused = reduce, speed = 0, axis = 0, sx = 0, sy = 0;
    const size = () => { half = track.children[n].offsetLeft - track.children[0].offsetLeft; };
    size(); addEventListener('resize', size); D.fonts && D.fonts.ready.then(size);
    const label = () => { btn.textContent = paused ? 'Play' : 'Pause'; btn.setAttribute('aria-pressed', paused); }; label();
    btn.addEventListener('click', () => { paused = !paused; label(); });
    box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; }); box.addEventListener('pointerleave', () => { hover = false; });
    box.addEventListener('pointerdown', e => { if (e.button) return; drag = true; last = sx = e.clientX; sy = e.clientY; lt = performance.now(); v = 0; box.setPointerCapture(e.pointerId); box.classList.add('drag'); });
    box.addEventListener('pointermove', e => { if (!drag) return; const d = e.clientX - last, t = performance.now(); x += d; v = lerp(v, d / Math.max(8, t - lt) * 1000, .45); last = e.clientX; lt = t; });
    const up = () => { if (!drag) return; drag = false; if (performance.now() - lt > 90) v = 0; box.classList.remove('drag'); };
    box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up); box.addEventListener('dragstart', e => e.preventDefault());
    box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') v = 1300; else if (e.key === 'ArrowRight') v = -1300; else return; e.preventDefault(); });
    let prev = 0;
    whileSeen(box, t => {
      const dt = Math.min(.05, (t - prev) / 1000 || .016); prev = t;
      speed = lerp(speed, paused || hover || box.matches(':focus-visible') ? 0 : -46, .05);
      if (!drag) { v *= Math.pow(.045, dt); if (Math.abs(v) < 4) v = 0; x += (v + speed) * dt; }
      if (half) x = ((x % half) - half) % half;
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    }, '120px');
  })();

  /* ------------------------------------------------------------------ quote form */
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const o = $('#fOut'), bad = $$('[required]', form).filter(f => { const no = !f.value.trim(); f.setAttribute('aria-invalid', no); return no; });
    const mail = $('#f-mail'), mb = mail.value && !/^\S+@\S+\.\S+$/.test(mail.value); mail.setAttribute('aria-invalid', !!mb); if (mb) bad.push(mail);
    o.className = 'f-out';
    if (bad.length) { o.classList.add('err'); o.textContent = mb && bad.length === 1 ? 'That email address doesn’t look right. Can you check it?' : 'We need your name, phone and address to book the visit.'; bad[0].focus(); return; }
    const url = form.dataset.endpoint;
    if (!url) { o.innerHTML = 'Online requests aren’t switched on yet, so this was not sent. Please call <a href="tel:+12049994674">204-999-4674</a> and we’ll book you in.'; return; }
    const b = $('button[type=submit]', form); b.disabled = true; o.textContent = 'Sending…';
    try { const r = await fetch(url, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) }); if (!r.ok) throw 0; form.reset(); o.textContent = 'Got it. We’ll call you to book your visit. We answer Monday to Friday, 8 to 4.'; }
    catch { o.classList.add('err'); o.innerHTML = 'That didn’t go through. Please try again, or call <a href="tel:+12049994674">204-999-4674</a>.'; }
    b.disabled = false;
  });
  $$('[required],#f-mail', form).forEach(f => f.addEventListener('input', () => f.removeAttribute('aria-invalid')));

  /* ------------------------------------------------------------------ footer: aurora curtains + particles (on top of the engine's glow and dots) */
  (function aurora() {
    const cv = $('#aur'); if (!cv) return;
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return cv.remove();   // the engine's CSS aurora is still there
    const vs = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
    const fs = `precision mediump float;uniform vec2 r;uniform float t;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){return n(p)*.6+n(p*2.1+3.)*.28+n(p*4.3+9.)*.12;}
      void main(){vec2 u=gl_FragCoord.xy/r;float asp=r.x/r.y;vec3 c=vec3(0.);float al=0.;
        for(int i=0;i<3;i++){float k=float(i);float x=u.x*asp*(.8+k*.22)+k*4.7;
          float base=.40+k*.12+(fb(vec2(x*.85+t*.03*(1.+k*.4),t*.045+k))-.5)*.52;
          float ray=.38+.62*pow(fb(vec2(x*6.5+t*.10,k*7.+t*.05)),1.5)*1.9;
          float d=u.y-base;float a=d>0.?exp(-d*(3.1+k*.5)):exp(d*24.);
          a*=ray*(.62-k*.13);vec3 lo=vec3(.10,.80,.78),hi=vec3(.0,.38,.86);
          c+=mix(lo,hi,clamp(d*2.3+.18+k*.16,0.,1.))*a;al+=a;}
        float star=step(.9972,h(floor(gl_FragCoord.xy/2.6)))*smoothstep(.35,.95,u.y)*(.35+.3*sin(t*1.4+h(floor(gl_FragCoord.xy/2.6)+3.)*40.));
        c+=vec3(.8,.92,1.)*star;al=clamp(max(al,star),0.,1.);
        float edge=smoothstep(1.,.72,u.y);gl_FragColor=vec4(c*edge,al*edge*.9);}`;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return cv.remove();
    gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const ur = gl.getUniformLocation(p, 'r'), ut = gl.getUniformLocation(p, 't');
    const size = () => { const r = cv.getBoundingClientRect(), k = Math.min(1, 1100 / r.width); cv.width = r.width * k; cv.height = r.height * k; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(ur, cv.width, cv.height); };
    size(); addEventListener('resize', size);
    const paint = t => { gl.uniform1f(ut, t / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    if (reduce) paint(20000); else whileSeen(cv, paint);
  })();

  // a few more, slower particles so the drift fills the whole footer
  const fx = $('.footfx');
  if (fx && !reduce) for (let i = 0; i < 26; i++) { const d = D.createElement('div'); d.className = 'dot'; d.style.cssText = `left:${2 + Math.random() * 96}%;animation-duration:${(11 + Math.random() * 12).toFixed(1)}s;animation-delay:${(-Math.random() * 22).toFixed(1)}s`; fx.appendChild(d); }
})();
