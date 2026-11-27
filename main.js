(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const L = () => window.__lenis;

/* menu */
const nav = $('#nav'), burger = $('#burger');
burger.onclick = () => { const o = nav.classList.toggle('open'); o ? L() && L().stop() : L() && L().start() };
$$('#menu a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); L() && L().start() }));

/* badge typewriter */
$$('.tw').forEach(el => { if (reduce) return; const t = el.dataset.tw; el.textContent = ''; let i = 0; const s = () => { el.textContent = t.slice(0, ++i); if (i < t.length) setTimeout(s, 28) }; setTimeout(s, 350) });

/* odometer */
function buildOd(el) {
 const v = el.dataset.od; el.innerHTML = '';
 [...v].forEach(ch => {
  if (/\d/.test(ch)) { const w = document.createElement('span'); w.className = 'od'; const c = document.createElement('span'); c.className = 'col'; c.innerHTML = Array.from({ length: 20 }, (_, i) => `<i>${i % 10}</i>`).join(''); c.dataset.t = 10 + +ch; w.appendChild(c); el.appendChild(w) }
  else { const s = document.createElement('span'); s.textContent = ch; el.appendChild(s) }
 });
}
const runOd = el => $$('.col', el).forEach((c, i) => { c.style.transitionDelay = i * 90 + 'ms'; c.style.transform = `translateY(-${c.dataset.t}em)` });
$$('[data-od]').forEach(buildOd);
const odIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { runOd(e.target); odIO.unobserve(e.target) } }), { threshold: .5 });
$$('[data-od]').forEach(el => odIO.observe(el));

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .1, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach(el => { const sib = [...el.parentElement.children].filter(c => c.classList.contains('reveal')); el.style.transitionDelay = Math.min(sib.indexOf(el), 4) * 80 + 'ms'; io.observe(el) });

/* headings resolve letter by letter as you scroll, like the reference */
const heads = $$('.cr');
heads.forEach(h => {
 const walk = n => [...n.childNodes].forEach(c => {
  if (c.nodeType === 3) { const f = document.createDocumentFragment(); [...c.textContent].forEach(ch => { if (ch === ' ') f.appendChild(document.createTextNode(' ')); else { const s = document.createElement('span'); s.className = 'ch off'; s.textContent = ch; f.appendChild(s) } }); c.replaceWith(f) }
  else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
 });
 walk(h); h._ch = $$('.ch', h);
});
let hq = 0;
function heads_() {
 hq = 0;
 heads.forEach(h => {
  const r = h.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < -100) return;
  const p = Math.min(1, Math.max(0, (innerHeight * .95 - r.top) / (innerHeight * .5)));
  const n = Math.round(p * h._ch.length * 1.05);
  h._ch.forEach((c, i) => c.classList.toggle('off', i >= n));
 });
}
if (reduce) heads.forEach(h => h._ch.forEach(c => c.classList.remove('off')));
else { addEventListener('scroll', () => { if (!hq) hq = requestAnimationFrame(heads_) }, { passive: true }); heads_() }

/* donut */
const donut = $('#donut');
if (donut) {
 const svg = $('svg', donut), C = 2 * Math.PI * 46; let acc = 0;
 $$('.rows .pc').forEach(b => { const p = +b.dataset.pct, c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('cx', 60); c.setAttribute('cy', 60); c.setAttribute('r', 46); c.style.stroke = b.dataset.col; c.dataset.len = C * p / 100 - 1.4; c.style.strokeDasharray = `0 ${C}`; c.style.strokeDashoffset = -acc; acc += C * p / 100; svg.appendChild(c) });
 new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect(); $$('circle:not(.track)', svg).forEach((c, i) => setTimeout(() => c.style.strokeDasharray = `${c.dataset.len} ${C}`, i * 200)) }), { threshold: .35 }).observe(donut);
}

/* contact form */
$$('#topics button').forEach(b => b.onclick = () => $$('#topics button').forEach(x => x.classList.toggle('on', x === b)));
const cf = $('#cbox form');
if (cf) cf.onsubmit = e => {
 e.preventDefault(); const f = new FormData(cf), err = $('.err', cf);
 if (!f.get('n').trim()) return err.textContent = 'Please tell us your name.';
 if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.get('e').trim())) return err.textContent = 'Please use a valid email address.';
 if (!f.get('m').trim()) return err.textContent = 'Please write a short message.';
 err.textContent = ''; $('#cbox').classList.add('sent'); L() && L().resize();
};
})();
