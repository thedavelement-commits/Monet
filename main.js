(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* nav + menu */
const nav = $('#nav'), ns = () => nav.classList.toggle('solid', scrollY > 30); ns(); addEventListener('scroll', ns, { passive: true });
const menu = $('#menu'); $('#burger').onclick = () => menu.classList.add('open'); $('#close').onclick = () => menu.classList.remove('open');
$$('#menu a').forEach(a => a.onclick = () => menu.classList.remove('open'));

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

/* modals */
const ov = $('#ov'), mod = $('#mod');
function open(html) { mod.innerHTML = `<button class="x" aria-label="Close">✕</button>` + html; ov.classList.add('open'); document.body.style.overflow = 'hidden'; window.__lenis&&window.__lenis.stop(); $('.x', mod).onclick = close; const go = $('[data-go]', mod); if (go) go.onclick = () => { close(); menu.classList.remove('open'); document.querySelector(go.dataset.go).scrollIntoView({ behavior: 'smooth' }) } }
function close() { ov.classList.remove('open'); document.body.style.overflow = ''; window.__lenis&&window.__lenis.start(); }
ov.onclick = e => { if (e.target === ov) close() }; addEventListener('keydown', e => e.key === 'Escape' && close());
document.addEventListener('click', e => {
 if (e.target.closest('[data-app]')) { menu.classList.remove('open'); open(`<span class="eb">Get Monet</span><h3>Download Monet.</h3><p>Available on iPhone and Android.</p><div class="stores"><span class="store"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM13.9 4.9c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"/></svg><span><small>Download on the</small>App Store</span><em>Coming soon</em></span><span class="store"><svg viewBox="0 0 24 24"><path fill="#36ECDE" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z"/><path fill="#E6E9EC" d="m16.8 8.6-3.4 3.4-9.8-9.7c.2-.1.5-.1.8 0z"/><path fill="#9fe3ff" d="m16.8 15.4-12.4 7c-.3.1-.6.1-.8 0l9.8-9.7z"/><path fill="#5a7a99" d="m20.6 10.7-3.8-2.1-3.4 3.4 3.4 3.4 3.8-2.1c1-.6 1-2 0-2.6z"/></svg><span><small>Get it on</small>Google Play</span><em>Coming soon</em></span></div>`) }
 if (e.target.closest('[data-story]')) { menu.classList.remove('open'); open(`<span class="eb">Our story</span><h3>Money should feel calm.</h3><p>Monet started with a simple frustration: money apps that shout. Red badges, upsells, offers you never asked for.</p><p>We wanted the opposite. An account that tells you exactly what happened, sorts your pay the moment it lands, and stays quiet the rest of the time.</p><button class="btn btn-k" data-go="#money">See how it sorts your money</button>`) }
});
})();
