(() => {
  const row = document.getElementById('pots-row'); if (!row) return;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cl = (v, a, b) => Math.min(b, Math.max(a, v));
  const N = 48, ADD = 25;
  const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const css = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  const lum = c => (.2126 * c[0] + .7152 * c[1] + .0722 * c[2]) / 255;
  const money = v => '$' + Math.round(v).toLocaleString('en-US');
  const pots = JSON.parse(row.dataset.pots).map(p => {
    const base = rgb(p.color);
    const el = document.createElement('div'); el.className = 'pot';
    el.innerHTML = `<div class="well"><canvas aria-hidden="true"></canvas></div><div class="shine"></div>
      <div class="ph"><div><b>${p.name}</b><small>${p.note}</small></div><span class="pct">0%</span></div>
      <div class="pf" style="color:${lum(base) > .6 ? '#00203F' : '#fff'}"><b>$0</b><small>of ${money(p.goal)}</small></div>`;
    el.setAttribute('role', 'button'); el.setAttribute('aria-label', `Top up ${p.name} by $${ADD}`);
    row.appendChild(el);
    return { el, cv: el.querySelector('canvas'), pct: el.querySelector('.pct'), amt: el.querySelector('.pf b'), base, top: mix(base, [255, 255, 255], .28), deep: mix(base, [0, 0, 0], .2), light: mix(base, [255, 255, 255], .55),
      goal: p.goal, saved: p.saved, shown: 0, level: 0, target: 0, th: 0, thV: 0, thT: 0, ps: 0, psV: 0, h: new Float32Array(N), v: new Float32Array(N), bubbles: [], drops: [], W: 1, H: 1, d: 1 };
  });
  const size = () => pots.forEach(p => { p.d = Math.min(2, devicePixelRatio || 1); p.W = Math.max(1, p.cv.clientWidth); p.H = Math.max(1, p.cv.clientHeight); p.cv.width = Math.round(p.W * p.d); p.cv.height = Math.round(p.H * p.d); });
  const surf = (p, x) => { const f = cl(x / p.W * (N - 1), 0, N - 1), i = Math.floor(f), r = f - i; const w = p.h[i] * (1 - r) + p.h[Math.min(N - 1, i + 1)] * r; return p.H - p.level * p.H + (x - p.W / 2) * Math.tan(p.ps - p.th) + w; };
  const draw = p => {
    const x = p.cv.getContext('2d'), { W, H } = p; x.setTransform(p.d, 0, 0, p.d, 0, 0); x.clearRect(0, 0, W, H);
    if (p.level <= 5e-4 && !p.drops.length) return;
    const pts = []; for (let i = 0; i <= 64; i++) { const X = i / 64 * W; pts.push([X, surf(p, X)]); }
    const mn = Math.min(...pts.map(q => q[1]));
    x.beginPath(); x.moveTo(0, H + 2); pts.forEach(([a, b]) => x.lineTo(a, b)); x.lineTo(W, H + 2); x.closePath();
    let g = x.createLinearGradient(0, mn, 0, H); g.addColorStop(0, css(p.top)); g.addColorStop(.35, css(p.base)); g.addColorStop(1, css(p.deep)); x.fillStyle = g; x.fill();
    g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(0,0,0,.16)'); g.addColorStop(.18, 'rgba(0,0,0,0)'); g.addColorStop(.82, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.2)'); x.fillStyle = g; x.fill();
    x.save(); x.clip();
    g = x.createLinearGradient(0, mn, 0, mn + 70); g.addColorStop(0, 'rgba(255,255,255,.28)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, mn - 4, W, 80);
    p.bubbles.forEach(b => { x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1; x.beginPath(); x.arc(b.x, b.y, b.r, 0, 6.283); x.stroke(); x.fillStyle = 'rgba(255,255,255,.18)'; x.fill(); });
    x.restore();
    x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b - 7) : x.moveTo(a, b - 7)); for (let i = pts.length - 1; i >= 0; i--) x.lineTo(pts[i][0], pts[i][1]); x.closePath(); x.fillStyle = css(p.light, .75); x.fill();
    x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 1.4; x.stroke();
    p.drops.forEach(d => { x.fillStyle = css(p.base); x.beginPath(); x.moveTo(d.x, d.y - 13); x.quadraticCurveTo(d.x + 6, d.y - 2.4, d.x, d.y + 6); x.quadraticCurveTo(d.x - 6, d.y - 2.4, d.x, d.y - 13); x.fill(); x.fillStyle = 'rgba(255,255,255,.6)'; x.beginPath(); x.arc(d.x - 1.8, d.y - 1.8, 1.5, 0, 6.283); x.fill(); });
  };
  const label = p => { p.pct.textContent = Math.round(cl(p.shown / p.goal, 0, 9.99) * 100) + '%'; p.amt.textContent = money(p.shown); };
  const sim = (p, dt) => {
    const f = 70 * (p.thT - p.th) - 11 * p.thV; p.thV += f * dt; p.th += p.thV * dt;
    p.psV += (-38 * p.ps - 2.6 * p.psV - f * .55) * dt; p.ps = cl(p.ps + p.psV * dt, -.5, .5);
    for (let i = 0; i < N; i++) { const a = p.h[Math.max(0, i - 1)], b = p.h[Math.min(N - 1, i + 1)]; p.v[i] += (520 * (a + b - 2 * p.h[i]) - 2.2 * p.v[i] - 8 * p.h[i]) * dt; }
    for (let i = 0; i < N; i++) p.h[i] += p.v[i] * dt;
    const was = p.level; p.level += (p.target - p.level) * (1 - Math.exp(-dt * 1.6)); if (Math.abs(p.target - p.level) < 4e-4) p.level = p.target;
    p.shown += (p.saved - p.shown) * (1 - Math.exp(-dt * 2.2)); if (Math.abs(p.saved - p.shown) < .5) p.shown = p.saved;
    if (p.level - was > 6e-4 && p.bubbles.length < 26 && Math.random() < .6) p.bubbles.push({ x: 14 + Math.random() * (p.W - 28), y: p.H - 6, r: 1.2 + Math.random() * 3, vy: 40 + Math.random() * 70, w: Math.random() * 6.28 });
    p.bubbles.forEach(b => { b.y -= b.vy * dt; b.w += dt * 5; b.x += Math.sin(b.w) * .3; });
    p.bubbles = p.bubbles.filter(b => b.y > surf(p, b.x) + b.r + 2);
    p.drops.forEach(d => { d.vy += 1600 * dt; d.y += d.vy * dt; });
    p.drops = p.drops.filter(d => {
      if (d.y < surf(p, d.x)) return true;
      const c = Math.round(cl(d.x / p.W, 0, 1) * (N - 1)); for (let k = -3; k <= 3; k++) { const j = c + k; if (j >= 0 && j < N) p.v[j] += 70 * (1 - Math.abs(k) / 4); }
      p.psV += (d.x / p.W - .5) * .25;
      for (let k = 0; k < 6; k++) p.bubbles.push({ x: d.x + (Math.random() - .5) * 20, y: surf(p, d.x) + 10 + Math.random() * 30, r: 1 + Math.random() * 2.5, vy: 30 + Math.random() * 40, w: Math.random() * 6 });
      p.saved += ADD; p.target = cl(p.saved / p.goal, 0, .94); return false;
    });
  };
  const moving = p => { if (Math.abs(p.thT - p.th) > 8e-4 || Math.abs(p.thV) > .002 || Math.abs(p.ps) > 8e-4 || Math.abs(p.psV) > .002 || p.level !== p.target || p.shown !== p.saved || p.bubbles.length || p.drops.length) return true; for (let i = 0; i < N; i++) if (Math.abs(p.h[i]) > .05 || Math.abs(p.v[i]) > .3) return true; return false; };
  let raf = 0, last = 0, vis = false, page = true, started = false;
  const loop = t => {
    raf = 0; if (!vis || !page) return; const dt = Math.min(1 / 30, (t - last) / 1000); last = t; let any = false;
    pots.forEach(p => { sim(p, dt / 2); sim(p, dt / 2); p.el.style.transform = `rotate(${p.th * 180 / Math.PI}deg)`; draw(p); label(p); if (moving(p)) any = true; });
    if (any) raf = requestAnimationFrame(loop);
  };
  const go = () => { if (vis && page && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  pots.forEach(p => {
    let px = -1;
    p.el.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || RM) return; const r = p.el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; p.thT = (x - .5) * .12; if (px >= 0) p.psV += cl((x - px) * 2.2, -.12, .12); px = x; go(); });
    p.el.addEventListener('pointerleave', () => { p.thT = 0; px = -1; go(); });
    p.el.addEventListener('click', e => { const r = p.cv.getBoundingClientRect(), x = cl(e.clientX - r.left, 24, p.W - 24); p.drops.push({ x, y: Math.max(-10, Math.min(e.clientY - r.top, surf(p, x) - 60)), vy: 120 }); go(); });
  });
  let sy = scrollY, st = performance.now(), sv = 0;
  addEventListener('scroll', () => {
    if (RM || !vis || !started) return; const now = performance.now(), y = scrollY, v = (y - sy) / Math.max(8, now - st), a = cl(v - sv, -3, 3); sy = y; st = now; sv = v;
    pots.forEach((p, i) => { p.psV += a * .09 * (i % 2 ? 1 : -1); p.v[Math.floor(Math.random() * N)] += cl(Math.abs(v) * 9, 0, 40); }); go();
  }, { passive: true });
  new ResizeObserver(() => { size(); pots.forEach(draw); }).observe(row); size(); pots.forEach(p => { draw(p); label(p); });
  new IntersectionObserver(([e]) => {
    vis = e.isIntersecting;
    if (vis && !started && e.intersectionRatio > .35) { started = true; pots.forEach((p, i) => { if (RM) { p.level = p.target = cl(p.saved / p.goal, 0, .94); p.shown = p.saved; draw(p); label(p); } else setTimeout(() => { p.target = cl(p.saved / p.goal, 0, .94); p.psV += .18 * (i % 2 ? 1 : -1); go(); }, 250 + i * 220); }); }
    go();
  }, { threshold: [0, .35, .6] }).observe(row);
  document.addEventListener('visibilitychange', () => { page = document.visibilityState !== 'hidden'; go(); });
})();
