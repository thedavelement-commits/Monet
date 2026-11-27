(() => {
  const host = document.getElementById('toss'); if (!host) return;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cl = (v, a, b) => Math.min(b, Math.max(a, v));
  const cards = JSON.parse(host.dataset.cards), holder = host.dataset.holder, N = cards.length;
  const FIN = {
    chrome: { bg: 'repeating-linear-gradient(90deg,rgba(255,255,255,.06) 0 1px,rgba(0,0,0,.04) 1px 3px),linear-gradient(120deg,#9aa3ad,#f4f6f8 28%,#b9c0c8 45%,#eef1f3 62%,#8d959e)', ink: '#1a1f26' },
    mint: { bg: '#36ECDE', ink: '#00203F' },
    frost: { bg: 'rgba(255,255,255,.2)', ink: '#fff', frost: 1 },
    navy: { bg: 'linear-gradient(135deg,#0b3a66,#00203F 60%,#00152a)', ink: '#fff' },
    pink: { bg: 'linear-gradient(135deg,#FFA8D6,#FF8CC6 55%,#F06BB0)', ink: '#00203F' },
    cobalt: { bg: 'linear-gradient(135deg,#5C79FF,#2B4CFF 55%,#1A2BB8)', ink: '#fff' },
    photo: { bg: '#222', ink: '#fff' },
  };
  const CL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8.5 7.5a6 6 0 0 1 0 9"/><path d="M12 5a9.5 9.5 0 0 1 0 14"/><path d="M15.5 2.8a13 13 0 0 1 0 18.4"/></svg>';
  const els = cards.map((c, i) => {
    const f = FIN[c.finish] || FIN.photo, el = document.createElement('div');
    el.className = 'tcard'; el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Monet card');
    el.innerHTML = `<div class="face" style="background:${c.image ? `url(${c.image}) center/cover` : f.bg};${f.frost ? '-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4)' : ''}"></div>
      <div class="info" style="color:${f.ink};${c.image ? 'text-shadow:0 1px 10px rgba(0,0,0,.2)' : ''}"><div class="top"><span>monet</span>${CL}</div><div class="chip"></div><div class="bot"><span>${holder}</span><span>•••• ${c.digits}</span></div></div>`;
    host.appendChild(el); return el;
  });
  let W = host.clientWidth, H = host.clientHeight, cw = 0, ch = 0;
  const dims = () => {
    cw = cl(W * .2, 150, 320); if (W < 760) cw = cl(W * .44, 140, 200); ch = cw / 1.586;
    els.forEach(el => { el.style.width = cw + 'px'; el.style.height = ch + 'px'; el.style.borderRadius = Math.round(cw * .055) + 'px';
      el.querySelector('.top').style.fontSize = Math.round(cw * .066) + 'px'; el.querySelector('.top svg').style.width = el.querySelector('.top svg').style.height = Math.round(cw * .06) + 'px';
      el.querySelector('.bot').style.fontSize = Math.max(9, Math.round(cw * .038)) + 'px'; });
  };
  dims();
  const layout = rand => cards.map((_, i) => {
    const per = W < 760 ? 2 : Math.min(4, N), rows = Math.ceil(N / per), r = Math.floor(i / per), c = i % per;
    const j = s => rand ? (Math.random() - .5) * s : ((i * 7919) % 13 / 13 - .5) * s;
    return { x: W / (per + 1) * (c + 1) + j(W * .07), y: H * (.5 + (r - (rows - 1) / 2) * (W < 760 ? .16 : .3)) + j(H * .08), a: j(40) };
  });
  const S = cards.map((_, i) => ({ x: W / 2, y: -400, vx: 0, vy: 0, a: 0, va: 0, lift: 0, z: i, drag: false, gx: 0, gy: 0, tw: null }));
  let top = 20, dealt = false;
  const deal = from => {
    const L = layout(true), now = performance.now();
    S.forEach((s, i) => {
      const f = from || { x: W / 2 + (Math.random() - .5) * 80, y: -ch * 1.4, a: (Math.random() - .5) * 80 };
      s.tw = { t0: now + i * 110 + (from ? 260 : 0), d: RM ? 1 : 1300, fx: f.x, fy: f.y, fa: f.a, tx: L[i].x, ty: L[i].y, ta: L[i].a + (from || RM ? 0 : Math.random() < .5 ? -360 : 360) };
      s.vx = s.vy = s.va = 0;
    });
    els.forEach(e => e.style.opacity = 1);
  };
  document.getElementById('shuffle').addEventListener('click', () => {
    const now = performance.now();
    S.forEach((s, i) => s.tw = { t0: now + i * 40, d: 700, fx: s.x, fy: s.y, fa: s.a, tx: W / 2, ty: H * .5, ta: (i - (N - 1) / 2) * 3 });
    setTimeout(() => deal({ x: W / 2, y: H * .5, a: 0 }), 900); go();
  });
  let held = null, lx = 0, ly = 0, lt = 0, vx = 0, vy = 0;
  els.forEach((el, i) => {
    const s = S[i];
    el.addEventListener('pointerdown', e => { e.preventDefault(); el.setPointerCapture(e.pointerId); const r = host.getBoundingClientRect(); held = s; s.drag = true; s.tw = null; s.z = ++top; s.gx = e.clientX - r.left - s.x; s.gy = e.clientY - r.top - s.y; lx = e.clientX; ly = e.clientY; lt = performance.now(); vx = vy = 0; el.style.cursor = 'grabbing'; go(); });
    el.addEventListener('pointermove', e => { if (held !== s) return; const r = host.getBoundingClientRect(), now = performance.now(), dt = Math.max(8, now - lt) / 1000, dx = e.clientX - lx, dy = e.clientY - ly;
      vx = vx * .6 + dx / dt * .4; vy = vy * .6 + dy / dt * .4; s.va += (s.gx * dy - s.gy * dx) * 9e-4; s.x = e.clientX - r.left - s.gx; s.y = e.clientY - r.top - s.gy; lx = e.clientX; ly = e.clientY; lt = now; });
    const up = () => { if (held !== s) return; s.drag = false; el.style.cursor = 'grab'; s.vx = cl(vx, -4000, 4000); s.vy = cl(vy, -4000, 4000); held = null; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
  let raf = 0, last = 0, vis = false, page = true;
  const step = now => {
    raf = 0; if (!vis || !page) return;
    const dt = Math.min(.033, (now - last) / 1000); last = now; let busy = !!held;
    S.forEach((s, i) => {
      const el = els[i];
      if (s.tw) {
        busy = true; const k = cl((now - s.tw.t0) / s.tw.d, 0, 1), e = 1 - (1 - k) ** 4;
        if (now >= s.tw.t0) { s.x = s.tw.fx + (s.tw.tx - s.tw.fx) * e; s.y = s.tw.fy + (s.tw.ty - s.tw.fy) * e - Math.sin(k * Math.PI) * 60; s.a = s.tw.fa + (s.tw.ta - s.tw.fa) * e; s.lift = Math.sin(k * Math.PI); }
        else { s.x = s.tw.fx; s.y = s.tw.fy; s.a = s.tw.fa; }
        if (k >= 1) { s.tw = null; s.a = (s.a % 360 + 540) % 360 - 180; }
      } else if (s.drag) { s.lift += (1 - s.lift) * .2; s.va *= .9; s.a += s.va * dt * 60; }
      else {
        s.x += s.vx * dt; s.y += s.vy * dt; s.a += s.va * dt * 60;
        const f = .12 ** dt; s.vx *= f; s.vy *= f; s.va *= .08 ** dt;
        const bx = cw * .45, by = ch * .45;
        if (s.x < bx) { s.x = bx; s.vx = Math.abs(s.vx) * .5; s.va += s.vy * 4e-4; }
        if (s.x > W - bx) { s.x = W - bx; s.vx = -Math.abs(s.vx) * .5; s.va -= s.vy * 4e-4; }
        if (s.y < by) { s.y = by; s.vy = Math.abs(s.vy) * .5; }
        if (s.y > H - by) { s.y = H - by; s.vy = -Math.abs(s.vy) * .5; }
        s.lift += -s.lift * .12;
        if (Math.abs(s.vx) + Math.abs(s.vy) > 2 || Math.abs(s.va) > .01 || s.lift > .002) busy = true;
      }
      const sp = Math.hypot(s.vx, s.vy), k = s.drag ? 1 : cl(sp / 600, 0, 1);
      const tX = cl(-s.vy * .006, -18, 18) * k, tY = cl(s.vx * .006, -18, 18) * k, h = s.lift;
      el.style.transform = `translate3d(${s.x - cw / 2}px,${s.y - ch / 2}px,0) rotate(${s.a}deg) perspective(900px) rotateX(${tX}deg) rotateY(${tY}deg) scale(${1 + h * .07})`;
      el.style.boxShadow = `${4 + h * 14}px ${8 + h * 34}px ${18 + h * 50}px rgba(120,25,10,${.32 + h * .1}),0 1px 2px rgba(120,25,10,.25)`;
      el.style.zIndex = s.z + 2;
    });
    if (busy) raf = requestAnimationFrame(step);
  };
  const go = () => { if (vis && page && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !dealt && e.intersectionRatio > .25) { dealt = true; deal(); } go(); }, { threshold: [0, .25, .5] }).observe(host);
  document.addEventListener('visibilitychange', () => { page = document.visibilityState !== 'hidden'; go(); });
  new ResizeObserver(() => { const w = host.clientWidth, h = host.clientHeight; const big = Math.abs(w - W) > 40 || Math.abs(h - H) > 80; W = w; H = h; dims(); if (big && dealt) { deal(); go(); } }).observe(host);
})();
