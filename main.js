(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* nav + menu */
const nav = $('#nav'), ns = () => nav.classList.toggle('solid', scrollY > 30); ns(); addEventListener('scroll', ns, { passive: true });
const burger = $('#burger'); burger.onclick = () => { const o = nav.classList.toggle('open'); o ? window.__lenis && window.__lenis.stop() : window.__lenis && window.__lenis.start() };
$$('#menu a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); window.__lenis && window.__lenis.start() }));

/* marquee */
const mqItems = ['MONET', 'Money, minus the noise', 'MONET', 'Zero monthly fees', 'MONET', 'Money, minus the noise', 'MONET', 'Zero monthly fees'];
$('#mq').innerHTML = [...mqItems, ...mqItems].map(t => `<span>${t}</span>`).join('');

/* odometer */
function buildOd(el) {
 const v = el.dataset.od; el.innerHTML = '';
 [...v].forEach(ch => {
  if (/\d/.test(ch)) { const w = document.createElement('span'); w.className = 'od'; const c = document.createElement('span'); c.className = 'col'; c.innerHTML = Array.from({ length: 20 }, (_, i) => `<i>${i % 10}</i>`).join(''); c.dataset.t = 10 + +ch; w.appendChild(c); el.appendChild(w) }
  else { const s = document.createElement('span'); s.textContent = ch; el.appendChild(s) }
 });
}
function runOd(el) { $$('.col', el).forEach((c, i) => { c.style.transitionDelay = i * 90 + 'ms'; c.style.transform = `translateY(-${c.dataset.t}em)` }) }
$$('[data-od]').forEach(buildOd);
const odIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { runOd(e.target); odIO.unobserve(e.target) } }), { threshold: .5 });
$$('[data-od]').forEach(el => odIO.observe(el));

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach(el => { const sib = [...el.parentElement.children].filter(c => c.classList.contains('reveal')); el.style.transitionDelay = Math.min(sib.indexOf(el), 4) * 90 + 'ms'; io.observe(el) });
const gi = $('#giant'); $$('span', gi).forEach((s, i) => s.style.transitionDelay = i * 80 + 'ms');
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { gi.classList.add('in'); o.disconnect() } }), { threshold: .3 }).observe(gi);

/* headings fill on scroll */
$$('.fx').forEach(h => { h.innerHTML = h.innerHTML.split(/(<br>)/).map(part => part === '<br>' ? part : part.split(' ').filter(Boolean).map(w => `<span>${w}</span>`).join(' ')).join('') });
const fxs = $$('.fx');
function fill() { fxs.forEach(h => { const r = h.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .9 - r.top) / (innerHeight * .45))); const ws = $$('span', h), n = Math.round(p * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n)) }) }
let fQ = 0; addEventListener('scroll', () => { if (!fQ) fQ = requestAnimationFrame(() => { fQ = 0; fill() }) }, { passive: true }); fill();

/* donut + rows */
const parts = [['Bills and rent', '$1,733 · PAID AUTOMATICALLY ON TIME', 45, '#36ECDE'], ['Savings pots', '$1,155 · LISBON, RAINY DAY, NEW LAPTOP', 30, '#E6E9EC'], ['Everyday spending', '$770 · COFFEE, GROCERIES, NIGHTS OUT', 20, '#9fe3ff'], ['Investing', '$192 · ROUND UPS, SET AND FORGET', 5, '#5a7a99']];
$('#rows').innerHTML = parts.map(p => `<div class="r reveal"><i style="background:${p[3]}"></i><div><h4>${p[0]}</h4><small>${p[1]}</small></div><b class="pc" style="color:${p[3]}" data-od="${String(p[2]).padStart(2, '0')}%"></b></div>`).join('');
$$('#rows [data-od]').forEach(el => { buildOd(el); odIO.observe(el) }); $$('#rows .reveal').forEach(el => io.observe(el));
const svg = $('#donut svg'), C = 2 * Math.PI * 48; let acc = 0;
parts.forEach(p => { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('cx', 60); c.setAttribute('cy', 60); c.setAttribute('r', 48); c.style.stroke = p[3]; const len = C * p[2] / 100 - 1.6; c.dataset.len = len; c.style.strokeDasharray = `0 ${C}`; c.style.strokeDashoffset = -acc; acc += C * p[2] / 100; svg.appendChild(c) });
new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect(); $$('circle', svg).slice(1).forEach((c, i) => setTimeout(() => c.style.strokeDasharray = `${c.dataset.len} ${C}`, i * 180)) }), { threshold: .4 }).observe($('#donut'));

/* phone */
new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect(); $$('.pot .bar i').forEach(b => b.style.width = b.dataset.w + '%');
 const el = $('#bal'), s = performance.now(), from = 7820, to = 8240; const f = n => { const p = Math.min(1, (n - s) / 1800), v = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 4))); el.textContent = v.toLocaleString('en-US'); if (p < 1) requestAnimationFrame(f) }; reduce ? 0 : requestAnimationFrame(f) }), { threshold: .4 }).observe($('#scr'));

/* contact form */
$$('#topics button').forEach(b => b.onclick = () => $$('#topics button').forEach(x => x.classList.toggle('on', x === b)));
const cf = $('#cbox form');
if (cf) cf.onsubmit = e => { e.preventDefault(); const f = new FormData(cf), err = $('.err', cf);
 if (!f.get('n').trim()) return err.textContent = 'Please tell us your name.';
 if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.get('e').trim())) return err.textContent = 'Please use a valid email address.';
 if (!f.get('m').trim()) return err.textContent = 'Please write a short message.';
 err.textContent = ''; $('#cbox').classList.add('sent'); window.__lenis && window.__lenis.resize() };
})();
