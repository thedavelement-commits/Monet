(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

  // intro loader
  const intro = $('#intro');
  const done = () => { if (window.__monetIntro) return; window.__monetIntro = true; dispatchEvent(new Event('monet:intro')); };
  if (intro) {
    if (RM) { intro.classList.add('skip'); done(); }
    else {
      const n = $('.inum b', intro), t0 = performance.now();
      const tick = t => { const k = Math.min(1, Math.max(0, (t - t0 - 150) / 1750)); n.textContent = Math.round(ease(k) * 100); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
      setTimeout(done, 2080);
      setTimeout(() => intro.remove(), 3400);
    }
  } else done();

  // nav menu
  const nav = $('#nav'), mb = $('#menuBtn');
  if (mb) {
    const set = o => { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); };
    mb.addEventListener('click', () => set(!nav.classList.contains('open')));
    $$('.menu a').forEach(a => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', e => e.key === 'Escape' && set(false));
    document.addEventListener('click', e => { if (nav.classList.contains('open') && !nav.contains(e.target)) set(false); });
    matchMedia('(min-width:810px)').addEventListener('change', () => set(false));
  }

  // appear on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('.ap').forEach(el => { if (el.dataset.d) el.style.setProperty('--d', el.dataset.d + 's'); if (el.dataset.y) el.style.setProperty('--y', el.dataset.y + 'px'); io.observe(el); });

  // hero photo placement (shared with the shader)
  const hero = $('.hero');
  if (hero) {
    const img = $('.hb2', hero);
    const place = () => {
      const W = hero.clientWidth, H = hero.clientHeight, r = window.__heroRect(W, H);
      Object.assign(img.style, { width: r.w + 'px', height: r.h + 'px', top: r.y + 'px' });
    };
    window.__heroRect = (W, H) => {
      const a = W / H; let h, y;
      const HF = .776;
      if (a < .9) { h = Math.max(W * 1.75, H * .62); y = H * .74 - h * HF; }
      else { h = Math.max(H * 1.02, W / 1.5); y = H * .8 - h * HF; }
      if (y + h < H) y = H - h;
      const w = h * 1.5; return { x: (W - w) / 2, y, w, h };
    };
    place(); new ResizeObserver(place).observe(hero);
    const dock = $('#dock');
    const showDock = () => dock && dock.classList.add('on');
    addEventListener('monet:intro', showDock); if (window.__monetIntro) showDock();
    dock && dock.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; window.__heroShape && window.__heroShape(+b.dataset.s, true); });
    window.__heroPressed = s => dock && $$('button', dock).forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === s));
  }

  // faq
  $$('.q').forEach(q => {
    const b = $('.qb', q), a = $('.qa', q);
    b.addEventListener('click', () => {
      const o = !q.classList.contains('open');
      $$('.q.open', q.parentElement).forEach(x => { if (x !== q) { x.classList.remove('open'); $('.qb', x).setAttribute('aria-expanded', false); const xa = $('.qa', x); xa.style.height = xa.scrollHeight + 'px'; requestAnimationFrame(() => xa.style.height = '0px'); } });
      q.classList.toggle('open', o); b.setAttribute('aria-expanded', o);
      if (o) { a.style.height = a.scrollHeight + 'px'; a.addEventListener('transitionend', function f() { if (q.classList.contains('open')) a.style.height = 'auto'; a.removeEventListener('transitionend', f); }); }
      else { a.style.height = a.scrollHeight + 'px'; requestAnimationFrame(() => a.style.height = '0px'); }
    });
  });

  // receipt printer
  const rc = $('#receipt');
  if (rc) {
    const lines = $$('.rl', rc), wrap = $('.paper-wrap', rc), tot = $('[data-total]', rc), N = lines.length;
    const H = i => { const l = lines[i]; return l.offsetTop + l.offsetHeight + 14; };
    const fmt = v => '$' + v.toFixed(2);
    const show = i => { lines[i].classList.add('on'); wrap.style.height = (i === N - 1 ? $('.paper', rc).scrollHeight : H(i)) + 'px'; };
    const count = () => { const T = +tot.dataset.total, t0 = performance.now(); const f = t => { const k = Math.min(1, (t - t0) / 1100); tot.textContent = fmt(T * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    if (RM) { lines.forEach(l => l.classList.add('on')); wrap.style.height = 'auto'; tot.textContent = fmt(+tot.dataset.total); }
    else {
      const ro = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting || e.intersectionRatio < .35) return; ro.disconnect(); rc.classList.add('printing');
        lines.forEach((l, i) => setTimeout(() => { show(i); if (i === N - 2) count(); if (i === N - 1) { rc.classList.remove('printing'); setTimeout(() => wrap.style.height = 'auto', 500); } }, (.5 + i * .55 + (i ? Math.random() * .12 : 0)) * 1000));
      }, { threshold: [0, .35, .6] });
      ro.observe(rc);
      rc.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = rc.getBoundingClientRect(); rc.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * 7).toFixed(2) + 'deg'); rc.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 9).toFixed(2) + 'deg'); });
      rc.addEventListener('pointerleave', () => { rc.style.setProperty('--rx', '0deg'); rc.style.setProperty('--ry', '0deg'); });
    }
  }

  // contact form
  const form = $('#form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault(); let ok = true;
      $$('[required]', form).forEach(f => { const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value)); f.classList.toggle('bad', bad); if (bad) ok = false; });
      if (ok) { form.classList.add('sent'); form.reset(); }
    });
    $$('input,textarea', form).forEach(f => f.addEventListener('input', () => f.classList.remove('bad')));
    $('#again').addEventListener('click', () => form.classList.remove('sent'));
  }
})();
