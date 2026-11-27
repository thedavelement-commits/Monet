import os, re
B = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(B)
s = open(os.path.join(B, 'home_src.html')).read()
NE = '<svg><use href="#ne"/></svg>'
STORES = '''<div class="stores-row"><a class="store" href="/contact" aria-label="App Store, coming soon"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM13.9 4.9c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"/></svg><span><small>Coming soon on the</small>App Store</span></a><a class="store" href="/contact" aria-label="Google Play, coming soon"><svg viewBox="0 0 24 24"><path fill="#36ECDE" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z"/><path fill="#E6E9EC" d="m16.8 8.6-3.4 3.4-9.8-9.7c.2-.1.5-.1.8 0z"/><path fill="#9fe3ff" d="m16.8 15.4-12.4 7c-.3.1-.6.1-.8 0l9.8-9.7z"/><path fill="#5a7a99" d="m20.6 10.7-3.8-2.1-3.4 3.4 3.4 3.4 3.8-2.1c1-.6 1-2 0-2.6z"/></svg><span><small>Coming soon on</small>Google Play</span></a></div>'''

head = s[:s.index('<header class="nav"')]

head = head.replace('<link rel="stylesheet" href="/style.css">', '<link rel="stylesheet" href="/style.css">\n<link rel="stylesheet" href="/pages.css">')
LINKS = [('ABOUT', '/#about'), ('YOUR MONEY', '/#money'), ('START', '/#start'), ('ROADMAP', '/#roadmap'), ('COMMUNITY', '/#community')]
NAV = f'''<header class="nav" id="nav">
 <div class="wrap">
  <a href="/" class="logo" aria-label="Monet home"><svg><use href="#mark"/></svg>MONET</a>
  <nav class="links">{''.join(f'<a href="{u}">{t}</a>' for t,u in LINKS)}</nav>
  <a class="btn btn-m" href="/contact">Get Monet {NE}</a>
  <button class="burger" id="burger" aria-label="Menu"><i></i><i></i><i></i></button>
 </div>
 <div class="menu" id="menu">{''.join(f'<a href="{u}">{t}</a>' for t,u in LINKS)}<a href="/contact" class="btn btn-m">Get Monet {NE}</a>{STORES.replace('stores-row','stores-row mstores')}</div>
</header>
'''
main = s[s.index('<main id="top">'):s.index('</main>') + 7]
main = main.replace(f'<div class="ctas"><button class="btn btn-m" data-app>Get the app {NE}</button><a class="btn btn-o" href="#money">See how it works</a></div>', f'<div class="ctas"><a class="btn btn-m" href="/contact">Get the app {NE}</a><a class="btn btn-o" href="/#money">See how it works</a></div>')
main = main.replace('<div class="giant" id="giant"', STORES.replace('stores-row','stores-row fstores') + '\n  <div class="giant" id="giant"')
main = main.replace(f'<button class="btn btn-k reveal" data-story>Read our story {NE}</button>', f'<a class="btn btn-k reveal" href="/contact">Talk to us {NE}</a>')
main = main.replace(f'<div class="ctas"><button class="btn btn-m" data-app>Get the app now {NE}</button><button class="btn btn-l" data-story>Read our story {NE}</button></div>', f'<div class="ctas"><a class="btn btn-m" href="/contact">Get Monet now {NE}</a><a class="btn btn-l" href="/contact">Contact us {NE}</a></div>')
for h, u in [('X · @MONETMONEY', 'https://x.com'), ('INSTAGRAM · @MONET.APP', 'https://instagram.com'), ('MEMBER CLUB · MONET CIRCLE', 'https://t.me')]:
    pass
main = main.replace('<div class="sc reveal">', '<a class="sc reveal" href="URL" target="_blank" rel="noopener">')
for u in ['https://x.com', 'https://instagram.com', 'https://t.me']:
    main = main.replace('href="URL"', f'href="{u}"', 1)
main = re.sub(r'(<a class="sc reveal"[^>]*>.*?</small>)</div>', r'\1</a>', main)
assert 'data-app' not in main and 'data-story' not in main
TAIL = '\n<script src="/lenis.min.js"></script>\n<script src="/smooth.js"></script>\n<script src="/main.js"></script>\n</body>\n</html>\n'
open(os.path.join(ROOT, 'index.html'), 'w').write(head + NAV + main + TAIL)

# contact page: hero, marquee, form, then the home story sections
after = main[main.index('<section class="light sec" id="about">'):]
after = after.replace('id="about"', '').replace('id="money"', '').replace('id="start"', '').replace('id="roadmap"', '').replace('id="community"', '').replace('id="donut"', 'id="donut"').replace('</main>', '')
contact = f'''<main id="top">
<section class="hero chero">
 <div class="glow"></div>
 <div class="wrap">
  <span class="badge"><i></i>WE REPLY WITHIN ONE WORKING DAY</span>
  <div class="hello" aria-label="HELLO"><span>H</span><span>E</span><span>L</span><span>L</span><span class="o"><svg><use href="#mark"/></svg></span></div>
  <p class="tag">Questions, feedback or just want to say hi? The Monet team reads every message.</p>
 </div>
</section>
<div class="mq" aria-hidden="true"><div class="row" id="mq"></div></div>
<section class="light sec cform-sec"><div class="wrap">
 <span class="eb reveal">Get in touch</span>
 <h2 class="h2 fx reveal" style="margin-top:22px">Slide into<br>our inbox.</h2>
 <div class="cgrid">
  <div class="cbox reveal" id="cbox">
   <form novalidate>
    <label class="fld"><span>YOUR NAME</span><input name="n" placeholder="What should we call you?" autocomplete="name"></label>
    <label class="fld"><span>EMAIL</span><input name="e" type="email" placeholder="you@email.com" autocomplete="email"></label>
    <div class="fld"><span>WHAT IS IT ABOUT?</span><div class="topics" id="topics"><button type="button" class="on">General</button><button type="button">My account</button><button type="button">Card</button><button type="button">Partnerships</button><button type="button">Press</button></div></div>
    <label class="fld"><span>MESSAGE</span><textarea name="m" placeholder="Tell us everything"></textarea></label>
    <div class="err"></div>
    <button class="btn btn-k">Send message {NE}</button>
   </form>
   <div class="done"><div class="ck">✓</div><h3>Message sent.</h3><p>Thanks for reaching out. We will get back to you within one working day.</p></div>
  </div>
  <div class="cside">
   <div class="sbox reveal"><span class="eb">EMAIL US</span><a href="mailto:hello@monet.money">hello@monet.money</a><p>For anything at all. A real person reads every message.</p></div>
   <div class="sbox dk reveal"><span class="eb">OTHER CHANNELS</span><a href="https://x.com" target="_blank" rel="noopener">X · @monetmoney {NE}</a><a href="https://instagram.com" target="_blank" rel="noopener">Instagram · @monet.app {NE}</a><a href="https://t.me" target="_blank" rel="noopener">Monet Circle {NE}</a></div>
   <div class="sbox reveal"><span class="eb">IN THE APP</span><p>Members can chat with us any time from the help tab, day or night.</p></div>
  </div>
 </div>
</div></section>
{after}
</main>'''
open(os.path.join(ROOT, 'contact.html'), 'w').write(head.replace('<title>Monet · Money, minus the noise</title>', '<title>Contact · Monet</title>') + NAV + contact + TAIL)
print('built')
