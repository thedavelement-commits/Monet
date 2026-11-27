import os
B = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(B)
NE = '<svg class="ne"><use href="#ne"/></svg>'

def mascot(cls='', var=''):
    return f'<svg class="mascot {cls}" viewBox="0 0 270 200" style="{var}" aria-hidden="true"><use href="#bill"/></svg>'

SPRITE = '''<svg width="0" height="0" style="position:absolute" aria-hidden="true">
 <defs><linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></linearGradient></defs>
 <symbol id="bill" viewBox="0 0 270 200"><g transform="rotate(-9 135 100)">
  <path d="M44 58 Q44 44 58 43 C108 37 153 56 203 43 C218 39 236 41 239 55 L246 140 Q247 157 232 159 C184 165 139 148 89 162 C72 167 54 164 51 150 Z" transform="translate(12 12)" style="fill:var(--b3,#1CC4B7)" stroke="#06213B" stroke-width="5.5" stroke-linejoin="round"/>
  <path d="M30 48 Q30 34 44 33 C94 27 139 46 189 33 C204 29 222 31 225 45 L232 130 Q233 147 218 149 C170 155 125 138 75 152 C58 157 40 154 37 140 Z" style="fill:var(--b2,#36ECDE)"/><path d="M30 48 Q30 34 44 33 C94 27 139 46 189 33 C204 29 222 31 225 45 L232 130 Q233 147 218 149 C170 155 125 138 75 152 C58 157 40 154 37 140 Z" fill="url(#bg1)" stroke="#06213B" stroke-width="5.5" stroke-linejoin="round"/>
  <path d="M45 56 Q46 47 55 46 C100 41 140 58 186 46 C197 43 209 45 211 55 L216 124 Q217 135 206 136 C164 141 124 126 80 139 C68 142 56 140 54 130 Z" fill="none" stroke="#06213B" stroke-opacity=".28" stroke-width="2.5" stroke-dasharray="2 6" stroke-linecap="round"/>
  <circle cx="60" cy="66" r="11" style="fill:var(--b1,#B9FFF7)" stroke="#06213B" stroke-width="3"/><circle cx="202" cy="118" r="11" style="fill:var(--b1,#B9FFF7)" stroke="#06213B" stroke-width="3"/>
  <path d="M55 70v-7l5 4 5-4v7M197 122v-7l5 4 5-4v7" fill="none" stroke="#06213B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <ellipse cx="131" cy="92" rx="47" ry="41" fill="#F6FFFE" stroke="#06213B" stroke-width="4"/>
  <g class="eyes"><ellipse cx="115" cy="86" rx="6.5" ry="9.5" fill="#06213B"/><ellipse cx="147" cy="86" rx="6.5" ry="9.5" fill="#06213B"/><circle cx="117.5" cy="82" r="2.4" fill="#fff"/><circle cx="149.5" cy="82" r="2.4" fill="#fff"/></g>
  <path d="M117 104 Q131 117 145 104" fill="none" stroke="#06213B" stroke-width="4.5" stroke-linecap="round"/>
  <ellipse cx="102" cy="101" rx="8" ry="5" fill="#FF7A6B"/><ellipse cx="160" cy="101" rx="8" ry="5" fill="#FF7A6B"/>
  <path d="M44 50 C60 42 84 40 98 42 C88 47 70 52 52 64 C46 66 40 58 44 50Z" fill="#fff" opacity=".85"/><circle cx="106" cy="44" r="3.5" fill="#fff" opacity=".85"/>
  <path class="spk" d="M196 64 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#fff"/><path class="spk s2" d="M70 120 l2 5.5 5.5 2 -5.5 2 -2 5.5 -2 -5.5 -5.5 -2 5.5 -2z" fill="#fff"/>
 </g></symbol>
 <symbol id="ne" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></symbol>
 <symbol id="xi" viewBox="0 0 24 24" fill="currentColor"><path d="M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L1.8 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.5 4.7H5.7z"/></symbol>
 <symbol id="tg" viewBox="0 0 24 24" fill="currentColor"><path d="M21.5 3.5 2.8 10.8c-1 .4-1 1.5 0 1.8l4.7 1.5 1.8 5.6c.3.8 1.3 1 1.9.4l2.6-2.5 4.8 3.6c.8.6 1.9.1 2.1-.9L23 4.9c.2-1.1-.6-1.8-1.5-1.4zM9.6 14.6l8.5-7.7-6.7 9.2-.5 3.1z"/></symbol>
 <symbol id="ig" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></symbol>
 <symbol id="apple" viewBox="0 0 24 24"><path fill="currentColor" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM13.9 4.9c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"/></symbol>
 <symbol id="gplay" viewBox="0 0 24 24"><path fill="#36ECDE" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z"/><path fill="#FFCB47" d="m16.8 8.6-3.4 3.4-9.8-9.7c.2-.1.5-.1.8 0z"/><path fill="#FF7A6B" d="m16.8 15.4-12.4 7c-.3.1-.6.1-.8 0l9.8-9.7z"/><path fill="#E6E9EC" d="m20.6 10.7-3.8-2.1-3.4 3.4 3.4 3.4 3.8-2.1c1-.6 1-2 0-2.6z"/></symbol>
</svg>'''

def head(title, desc):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#00203F">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/geist-mono.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
</head>
<body>
{SPRITE}
'''

STORES = '''<div class="stores"><a class="store" href="/contact"><svg><use href="#apple"/></svg><span><small>Coming soon on the</small>App Store</span></a><a class="store" href="/contact"><svg><use href="#gplay"/></svg><span><small>Coming soon on</small>Google Play</span></a></div>'''
LINKS = [('ABOUT', '/#about'), ('YOUR MONEY', '/#money'), ('START', '/#start'), ('ROADMAP', '/#roadmap'), ('COMMUNITY', '/#community')]
NAV = f'''<header class="nav" id="nav">
 <div class="wrap">
  <a href="/" class="logo" aria-label="Monet home">{mascot('lm')}MONET</a>
  <nav class="links">{''.join(f'<a href="{u}">{t}</a>' for t,u in LINKS)}</nav>
  <a class="btn btn-m nb" href="/contact">Get Monet {NE}</a>
  <button class="burger" id="burger" aria-label="Menu"><i></i><i></i><i></i></button>
 </div>
 <div class="menu" id="menu">{''.join(f'<a class="ml" href="{u}">{t}</a>' for t,u in LINKS)}<a href="/contact" class="btn btn-m">Get Monet {NE}</a>{STORES}</div>
</header>
'''

def marquee(a, b):
    items = ''.join(f'<span>{a}</span><i>✦</i><span>{b}</span><i>✦</i>' for _ in range(4))
    return f'<div class="mq" aria-hidden="true"><div class="row">{items}{items}</div></div>'

ABOUT = f'''<section class="cream sec" id="about">
 <div class="wrap two">
  <div>
   <span class="eb reveal">About Monet</span>
   <h2 class="h2 cr reveal">Not a bank.<br>A wallet with<br>a smile.</h2>
   <p class="lead reveal">Monet gives you a spending account, savings pots and a card that tells you the truth. Every fee is zero or written in plain words, and every alert lands the second money moves.</p>
   <div class="chips reveal"><span>NO MONTHLY FEE</span><span>INSTANT ALERTS</span><span>FREEZE IN ONE TAP</span><span>SAVINGS POTS</span></div>
   <a class="btn btn-k reveal" href="/#money">See how it works {NE}</a>
  </div>
  <div class="dotcard reveal"><span class="pill">MEET MONI · CHIEF CALM OFFICER</span>{mascot('float', '--b1:#FFFFFF;--b2:#F3F6F8;--b3:#CDD6DD')}</div>
 </div>
</section>
'''
PARTS = [('Bills and rent', '$1,733 · PAID AUTOMATICALLY ON TIME', 45, '#36ECDE'), ('Savings pots', '$1,155 · LISBON, RAINY DAY, NEW LAPTOP', 30, '#FFCB47'), ('Everyday spending', '$770 · COFFEE, GROCERIES, NIGHTS OUT', 20, '#FF7A6B'), ('Investing', '$192 · ROUND UPS, SET AND FORGET', 5, '#8FA8C2')]
MONEY = f'''<section class="dark sec" id="money">
 <div class="wrap">
  <span class="eb reveal">Your money</span>
  <div class="shead"><h2 class="h2 cr reveal">Simple math.<br>Calm numbers.</h2><p class="reveal">Monet sorts your pay the moment it lands, so every dollar has a home. Here is a typical member's month.</p></div>
  <div class="split">
   <div class="donut reveal" id="donut"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="46" class="track"/></svg><div class="c"><b>$3,850</b><span>MONTHLY PAY</span></div>{mascot('peek float')}</div>
   <div>
    <div class="rows">{''.join(f'<div class="r reveal"><i style="background:{c}"></i><div><h4>{n}</h4><small>{d}</small></div><b class="pc" style="color:{c}" data-od="{str(p).zfill(2)}%" data-pct="{p}" data-col="{c}"></b></div>' for n,d,p,c in PARTS)}</div>
    <div class="tags reveal"><span>0% FX FEE</span><span>FREE TRANSFERS</span><span>ROUND UPS</span><span>CARD FREEZE</span></div>
   </div>
  </div>
 </div>
</section>
'''
START = '''<section class="cream sec" id="start">
 <div class="wrap">
  <div class="rule"></div>
  <span class="eb reveal">How to start</span>
  <div class="shead"><h2 class="h2 cr reveal">Get Monet in<br>four easy steps.</h2><p class="reveal">No branch visits and no paperwork. Grab your phone, verify who you are and you are officially part of Monet.</p></div>
  <div class="steps">
   <div class="st reveal"><span class="n">01</span><h3>Get the app</h3><p>Download Monet on your phone and open it. It takes under a minute.</p></div>
   <div class="st reveal"><span class="n">02</span><h3>Verify in minutes</h3><p>Snap your ID and a quick selfie. Most members are approved the same day.</p></div>
   <div class="st reveal"><span class="n">03</span><h3>Add some money</h3><p>Move money in from any bank, or share your new details with your employer.</p></div>
   <div class="st hot reveal"><span class="n">04</span><h3>Spend and save</h3><p>Use your card anywhere, set up pots and watch your habits get calmer.</p></div>
  </div>
 </div>
</section>
'''
SAFE = '''<section class="dark sec">
 <div class="wrap">
  <span class="eb reveal">Stay safe</span>
  <div class="shead"><h2 class="h2 reveal">We never<br><span class="gold">call first.</span></h2><p class="reveal">If someone contacts you out of the blue claiming to be Monet, it is not us. Here is how to tell the real thing from a fake.</p></div>
  <div class="cards3">
   <div class="c3 reveal"><span class="n">01</span><h3>No calls, ever</h3><p>Our team never calls or messages first, and never asks you to move money to keep it safe.</p></div>
   <div class="c3 reveal"><span class="n">02</span><h3>No shared codes</h3><p>Monet will never ask for your PIN, password or a code we texted you. Not even to help.</p></div>
   <div class="c3 reveal"><span class="n">03</span><h3>One app only</h3><p>Only use the official Monet app. If in doubt, freeze your card in one tap and talk to us.</p></div>
  </div>
 </div>
</section>
'''
ROAD = '''<section class="mint sec" id="roadmap">
 <div class="wrap">
  <span class="eb reveal">Roadmap</span>
  <div class="shead"><h2 class="h2 cr reveal">The plan is<br>to go further.</h2><p class="reveal">No big promises, just steady progress. Three phases from launch to the everyday money app for everyone.</p></div>
  <div class="phases">
   <div class="ph reveal"><small>PHASE 01 · DONE</small><h3>Launch</h3><ul><li><b>✓</b>Free spending account</li><li><b>✓</b>Card with instant alerts</li><li><b>✓</b>100,000 members</li><li><b>✓</b>Savings pots</li></ul></div>
   <div class="ph now reveal"><small>PHASE 02 · NOW</small><h3>Grow</h3><ul><li><b>→</b>500,000 members</li><li><b>→</b>Shared pots for couples</li><li><b>→</b>Bill splitting with friends</li><li><b>→</b>Round ups into savings</li></ul></div>
   <div class="ph reveal"><small>PHASE 03 · NEXT</small><h3>Everywhere</h3><ul><li><b>○</b>One million members</li><li><b>○</b>Simple investing</li><li><b>○</b>Business accounts</li><li><b>○</b>50 countries</li></ul></div>
  </div>
 </div>
</section>
'''
COMM = '''<section class="dark sec" id="community">
 <div class="wrap">
  <div class="center"><span class="eb reveal">Community</span><h2 class="h2 cr reveal">The crowd is<br>getting bigger.</h2></div>
  <div class="soc3">
   <a class="sc reveal" href="https://x.com" target="_blank" rel="noopener"><div class="top"><span class="ic"><svg><use href="#xi"/></svg></span><svg class="ne"><use href="#ne"/></svg></div><b style="color:#36ECDE" data-od="86K"></b><small>X · @MONETMONEY</small></a>
   <a class="sc reveal" href="https://instagram.com" target="_blank" rel="noopener"><div class="top"><span class="ic"><svg><use href="#ig"/></svg></span><svg class="ne"><use href="#ne"/></svg></div><b style="color:#FFCB47" data-od="124K"></b><small>INSTAGRAM · @MONET.APP</small></a>
   <a class="sc reveal" href="https://t.me" target="_blank" rel="noopener"><div class="top"><span class="ic"><svg><use href="#tg"/></svg></span><svg class="ne"><use href="#ne"/></svg></div><b style="color:#FF7A6B" data-od="32K"></b><small>TELEGRAM · MONET CIRCLE</small></a>
  </div>
  <div class="soc3 rvs">
   <div class="rv reveal"><div class="who"><i style="background:#8FA8C2"></i><div><b>amara.saves</b><small>@AMARASAVES</small></div></div><p>Opened it for the card, stayed for the pots. I finally have a holiday fund that I do not touch.</p></div>
   <div class="rv reveal"><div class="who"><i style="background:#36ECDE"></i><div><b>jonahpays</b><small>@JONAHPAYS</small></div></div><p>Every other app wants to sell me something. Monet just shows me my money and gets out of the way.</p></div>
   <div class="rv reveal"><div class="who"><i style="background:#FFCB47"></i><div><b>lenakay</b><small>@LENAKAY</small></div></div><p>Used my card in four countries last month and paid zero in fees. The alerts are instant too.</p></div>
  </div>
 </div>
</section>
'''
FOOT = f'''<section class="gold ctaw">
 <div class="wrap">
  <div class="ctab dotcard reveal">
   <div class="in">
    <span class="eb dk">JOIN MONET</span>
    <h2>Get<br>Monet.</h2>
    <div class="ctas"><a class="btn btn-k" href="/contact">Get Monet now {NE}</a><a class="btn btn-l" href="/contact">Contact us {NE}</a></div>
   </div>
   {mascot('float big', '--b1:#FFF1C4;--b2:#FFCB47;--b3:#F2A93B')}
  </div>
  <div class="ft"><a href="/" class="logo">{mascot('lm')}MONET</a><p>SPENDING, SAVING AND SENDING IN ONE CALM APP. DESIGNED BY <a href="https://elementa-studio.vercel.app" target="_blank" rel="noopener">ELEMENTA STUDIO</a>.</p><span>© 2026 MONET</span></div>
  {STORES}
  <div class="giant" id="giant" aria-hidden="true">MONET</div>
 </div>
</section>
</main>
<script src="/lenis.min.js"></script>
<script src="/smooth.js"></script>
<script src="/main.js"></script>
</body>
</html>
'''

HERO = f'''<section class="hero">
 <div class="glow"></div>
 <div class="wrap">
  <span class="badge"><i></i><span class="tw" data-tw="LIVE IN 31 COUNTRIES · NO MONTHLY FEE · 0% FX">LIVE IN 31 COUNTRIES · NO MONTHLY FEE · 0% FX</span></span>
  <div class="stage">
   <h1 class="word" aria-label="MONET"><span>M</span><span>O</span><span>N</span><span>E</span><span>T</span></h1>
   <div class="sticker"><b>0%</b><span>FX FEES</span></div>
   <div class="hm">{mascot('float cyc')}</div>
  </div>
  <p class="tag">The calmest money app you will ever open. No hidden fees, no upsells, just your money doing exactly what you tell it to.</p>
  <div class="ctas"><a class="btn btn-m" href="/contact">Get the app {NE}</a><a class="btn btn-c" href="/#money">See how it works {NE}</a></div>
  <div class="tiles">
   <div class="tile"><b data-od="$2.4B"></b><span>MOVED BY MEMBERS</span></div>
   <div class="tile"><b data-od="410K"></b><span>MEMBERS</span></div>
   <div class="tile"><b data-od="4.9"></b><span>APP STORE RATING</span></div>
   <div class="tile"><b data-od="0/0"></b><span>MONTHLY / FX FEES</span></div>
  </div>
 </div>
</section>
'''

home = head('Monet · Money, minus the noise', 'The calmest money app you will ever open. No monthly fee, no hidden charges, just your money doing what you tell it to.') + NAV + '<main id="top">\n' + HERO + marquee('MONET', 'Money, minus the noise') + ABOUT + MONEY + START + SAFE + ROAD + COMM + FOOT
open(os.path.join(ROOT, 'index.html'), 'w').write(home)

CHERO = f'''<section class="hero chero">
 <div class="glow"></div>
 <div class="wrap">
  <span class="badge"><i></i><span class="tw" data-tw="CONTACT · WE READ EVERY MESSAGE">CONTACT · WE READ EVERY MESSAGE</span></span>
  <h1 class="hello" aria-label="HELLO"><span>H</span><span>E</span><span>L</span><span>L</span><span class="o">{mascot('float')}</span></h1>
  <h2 class="say">Say hi to <em>Monet.</em></h2>
  <p class="tag">Account questions, partnerships, press or just a hello. Pick a topic, write two lines, and a real person writes back.</p>
  <div class="fast"><span>FASTEST ON</span><a href="https://t.me" target="_blank" rel="noopener">TELEGRAM</a><a href="https://x.com" target="_blank" rel="noopener">X / TWITTER</a><a href="https://instagram.com" target="_blank" rel="noopener">INSTAGRAM</a></div>
 </div>
</section>
'''
FORM = f'''<section class="cream sec">
 <div class="wrap">
  <span class="eb reveal">Contact</span>
  <div class="shead"><h2 class="h2 cr reveal">Slide into<br>our inbox.</h2><p class="reveal">Account questions go in the form. Quick chats go on Telegram. We reply to both, usually within a day.</p></div>
  <div class="cgrid">
   <div class="cbox reveal" id="cbox">
    <form novalidate>
     <h3>Send a message</h3><p class="sub">Fields marked * are required.</p>
     <div class="two2"><label class="fld"><span>NAME *</span><input name="n" placeholder="Your name" autocomplete="name"></label><label class="fld"><span>EMAIL *</span><input name="e" type="email" placeholder="you@email.com" autocomplete="email"></label></div>
     <div class="fld"><span>TOPIC *</span><div class="topics" id="topics"><button type="button" class="on">MY ACCOUNT</button><button type="button">CARD</button><button type="button">PARTNERSHIP</button><button type="button">PRESS</button><button type="button">JUST HI</button></div></div>
     <label class="fld"><span>MEMBER EMAIL OR HANDLE</span><input name="h" placeholder="@yourhandle (optional)"></label>
     <label class="fld"><span>MESSAGE *</span><textarea name="m" placeholder="What should Monet know?"></textarea></label>
     <div class="err"></div>
     <div class="fb"><small>We will never ask for your PIN or passcode.</small><button class="btn btn-m">Send to Monet {NE}</button></div>
    </form>
    <div class="done">{mascot('float')}<h3>Message sent.</h3><p>Thanks for reaching out. A real person will reply within one working day.</p></div>
   </div>
   <div class="cside">
    <div class="sbox m reveal"><div class="t"><span class="pl">TELEGRAM</span><span>~ 5 MIN</span></div><b>t.me/monetcircle</b><p>Fastest replies. The team is online around the clock.</p><a class="btn btn-k" href="https://t.me" target="_blank" rel="noopener">Join Telegram {NE}</a></div>
    <div class="sbox reveal"><div class="t"><span class="pl">X / TWITTER</span><span>DAILY</span></div><b>@monetmoney</b><p>Product news, tips and the occasional Moni.</p></div>
    <div class="sbox g reveal"><div class="t"><span class="pl">EMAIL</span><span>~ 24 H</span></div><b>hello@monet.money</b><p>Partnerships, press and anything else.</p></div>
   </div>
  </div>
 </div>
</section>
'''
contact = head('Contact · Monet', 'Say hi to Monet. A real person reads every message.') + NAV + '<main id="top">\n' + CHERO + marquee('hi', 'Say hi to Monet') + FORM + SAFE + ABOUT + START + MONEY + FOOT
open(os.path.join(ROOT, 'contact.html'), 'w').write(contact)
print('built')
