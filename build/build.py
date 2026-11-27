import os, json, html
from data import *

B = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(B)
E = html.escape

MARK = '''<svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><defs><mask id="mk" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/><circle cx="50" cy="37" r="21.4" fill="#000"/></mask></defs><path class="mstroke" mask="url(#mk)" d="M13 88 V36 L50 73 L87 36 V88" fill="none" stroke="currentColor" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/><circle class="coin" cx="50" cy="37" r="16" fill="#36ECDE"/></svg>'''

ICONS = {
    'ig': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    'x': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L1.8 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.5 4.7H5.7z"/></svg>',
    'in': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z"/></svg>',
}

LINKS = [('Card', '/#cards'), ('Save', '/#pots'), ('Grow', '/#shapes'), ('Pricing', '/pricing'), ('Journal', '/journal')]


def head(title, desc, extra=''):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta name="theme-color" content="#00203F">
<meta property="og:title" content="{E(title)}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
{extra}</head>
'''


def nav(active=''):
    links = ''.join(f'<a href="{u}"{" class=on" if t == active else ""}>{t}</a>' for t, u in LINKS)
    mlinks = ''.join(f'<a href="{u}">{t}</a>' for t, u in LINKS)
    return f'''<header class="nav" id="nav">
 <a class="pill logo" href="/" aria-label="Monet home">{MARK}<span>monet</span></a>
 <nav class="pill links" aria-label="Main">{links}</nav>
 <a class="btn white nb" href="/contact">Get Monet</a>
 <button class="pill menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menu"><span class="t1">Menu</span><span class="t2">Close</span></button>
 <div class="menu" id="menu"><nav>{mlinks}</nav><a class="btn white wide" href="/contact">Get Monet</a></div>
</header>
'''


FOOTER = f'''<footer class="foot" id="footer">
 <div class="liquid" data-liquid='{json.dumps(dict(shape="cycle", deep="#00203F", light="#3354FF", left="#36ECDE", right="#FF8CC6", zoom=1.0, ox=1.25, oy=0.25, mox=0.35, moy=-0.55, mzoom=1.75))}'></div>
 <div class="foot-top">
  <h2 class="h2 ap">Let your money<br>take shape.</h2>
  <div class="acts ap" data-d=".1"><a class="btn white" href="/contact">Get Monet</a><a class="btn glass" href="/contact">Download the app</a></div>
 </div>
 <div class="foot-bot">
  <div class="cols">
   <div><span>Product</span><a href="/#cards">Card</a><a href="/#pots">Pots</a><a href="/#shapes">Grow</a><a href="/pricing">Pricing</a></div>
   <div><span>Company</span><a href="/about">About</a><a href="/journal">Journal</a><a href="/about#careers">Careers</a></div>
   <div><span>Help</span><a href="/#faq">Questions</a><a href="/about#security">Security</a><a href="/contact">Contact</a></div>
  </div>
  <div class="legal"><span>&copy; 2026 Monet. Capital at risk when investing.</span><div class="soc"><a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram">{ICONS['ig']}</a><a href="https://x.com/" target="_blank" rel="noopener" aria-label="X">{ICONS['x']}</a><a href="https://www.linkedin.com/" target="_blank" rel="noopener" aria-label="LinkedIn">{ICONS['in']}</a></div></div>
 </div>
</footer>
'''


def page(title, desc, body, active='', scripts='', cls=''):
    return head(title, desc) + f'<body class="{cls}">\n' + nav(active) + f'<main id="main">\n{body}\n</main>\n' + ('' if cls == 'home' else FOOTER) + \
        f'<script src="/main.js" defer></script>\n<script src="/gl.js" defer></script>\n{scripts}</body>\n</html>\n'


def sec_head(h, p, extra='', cls=''):
    return f'''<div class="shead {cls}"><h2 class="h2 ap">{h}</h2><div class="sside ap" data-d=".15"><p>{p}</p>{extra}</div></div>'''


def faq_block():
    qs = ''.join(f'''<div class="q"><button class="qb" aria-expanded="false"><span>{E(q)}</span><i class="pl"></i></button><div class="qa"><p>{E(a)}</p></div></div>''' for q, a in FAQ)
    return f'''<section class="sec light faq" id="faq">
 <div class="faq-in">
  <div class="aside"><h2 class="h2 sm ap">Questions,<br>answered.</h2>
   <a class="help ap" data-d=".1" href="/contact"><img src="/img/face-2.jpg" alt="" width="44" height="44"><span><b>Still curious?</b><small>A real human replies in under 2 minutes.</small></span></a></div>
  <div class="qs ap" data-d=".1">{qs}</div>
 </div>
</section>'''


def plan_cards():
    out = ''
    for i, p in enumerate(PLANS):
        tag = f'<span class="tag">{p["tag"]}</span>' if p.get('tag') else ''
        feats = ''.join(f'<li>{E(f)}</li>' for f in p['feats'])
        out += f'''<div class="plan {p['key']} ap" data-d="{.1 + i * .12:.2f}">
   <div class="pv"><div class="pc"></div></div>
   <div class="pb"><div class="pt"><h3>{p['name']}</h3>{tag}</div><div class="price">{p['price']}<small>/month</small></div><p>{E(p['blurb'])}</p>
   <ul>{feats}</ul><a class="btn {'white' if p['key'] == 'metal' else 'dim'} wide" href="/contact">{p['btn']}</a></div>
  </div>'''
    return f'<div class="plans">{out}</div>'


def story(p, i, h='h3'):
    return f'''<a class="story ap" data-d="{.05 + (i % 3) * .1:.2f}" href="/journal/{p['slug']}"><div class="cover"><img src="{p['img']}" alt="" loading="lazy" width="900" height="900"></div><small>{p['mins']} min read</small><{h}>{E(p['title'])}</{h}><p>{E(p['excerpt'])}</p></a>'''


# ---------- HOME ----------
def home():
    tiles = ''.join(f'''<div class="tile ap" data-d="{.1 + i * .15:.2f}" data-y="80"><div class="liquid" data-liquid='{json.dumps(dict(shape=s, zoom=1.45, ox=0, oy=-0.25, **c))}'></div>
   <div class="tt"><div><h3>{n}</h3><p>{E(d)}</p></div><span>{k}</span></div></div>''' for i, (k, n, d, s, c) in enumerate(TILES))

    rec_items = ''.join(f'<div class="rl" data-amt="{a}"><div><b>{E(m)}</b><span>${a:.2f}</span></div><div><small>{E(w)}</small><em><svg viewBox="0 0 10 10"><path d="M5 8.5V1.5M2 4.5l3-3 3 3"/></svg>${(int(a) + 1 - a) % 1 or 1:.2f}</em></div></div>' for m, w, a in RECEIPT)
    total = sum(round((int(a) + 1 - a) % 1 or 1, 2) for _, _, a in RECEIPT)
    bars = ''.join(f'<i style="width:{3 if k * 7 % 3 == 0 else 2 if k * 5 % 4 == 0 else 1}px"></i>' for k in range(44))
    receipt = f'''<div class="receipt" id="receipt"><div class="rtilt">
    <div class="printer"><i class="slot"></i><i class="led"></i></div>
    <div class="paper-wrap"><div class="paper">
     <div class="rl rh"><b>monet</b><small>Round ups, week 47</small><hr></div>
     {rec_items}
     <div class="rl rt"><hr><div><small>Tucked into Japan trip</small><strong data-total="{total:.2f}">$0.00</strong></div></div>
     <div class="rl rf"><div class="bars">{bars}</div><small>Small change. Big plans.</small></div>
    </div></div></div></div>'''

    reviews = ''.join(f'''<div class="review" style="--c:{r['color']};--k:{r['ink']}"><div class="rph"><img src="{r['photo']}" alt="{E(r['name'])}" loading="lazy" width="960" height="1280"></div>
   <div class="rc"><h3>{r['figure']}</h3><p>{E(r['quote'])}</p><div class="who"><b>{r['name']}</b><span>{r['place']}</span></div></div></div>''' for r in REVIEWS)

    body = f'''<div class="intro" id="intro" aria-hidden="true">
 <div class="il back"></div>
 <div class="il front"><div class="stage">{MARK.replace('class="mark"', 'class="imark"').replace('id="mk"', 'id="imk"').replace('url(#mk)', 'url(#imk)')}<span class="iw">{''.join(f'<span style="animation-delay:{.3 + k * .055:.3f}s">{ch}</span>' for k, ch in enumerate('monet'))}</span></div>
  <span class="icap">Money, held with care.</span><span class="inum"><b>0</b><i>%</i></span><span class="iline"><i></i></span></div>
</div>

<section class="hero" id="top">
 <div class="hero-bg"><img class="hb1" src="/img/hero.jpg" alt=""><img class="hb2" src="/img/hero.jpg" alt=""></div>
 <canvas class="hero-gl" id="heroGL" aria-hidden="true"></canvas>
 <div class="hero-copy">
  <h1 class="h1 hi" style="--hd:2.9s">Money,<br>held with<br>care.</h1>
  <div class="hero-side"><p class="hi" style="--hd:3.15s">One account that takes the shape of your day: a glass card to spend, coins that save, and money that keeps on growing.</p>
   <div class="acts hi" style="--hd:3.4s"><a class="btn glass" href="#shapes">How it works</a><a class="btn white" href="/contact">Get Monet</a></div></div>
 </div>
 <div class="trust hi" style="--hd:3.65s"><div class="faces"><img src="/img/face-1.jpg" alt=""><img src="/img/face-2.jpg" alt=""><img src="/img/face-3.jpg" alt=""></div><span><b>4.9 rating in the app</b><small>from 21,400 members</small></span></div>
 <a class="btn white hero-mcta hi" style="--hd:3.4s" href="/contact">Get Monet</a>
 <div class="dock" id="dock" role="group" aria-label="Shape"><button data-s="1" aria-pressed="true">Card</button><button data-s="0" aria-pressed="false">Coin</button><button data-s="2" aria-pressed="false">Drop</button></div>
</section>

<section class="sec light shapes" id="shapes">
 {sec_head('One account.<br>Three shapes.', 'Spend on glass, save in coins, let the rest flow. Your money takes whatever shape the day needs.')}
 <div class="tiles">{tiles}</div>
</section>

<section class="cards" id="cards">
 <div class="toss" id="toss" data-cards='{json.dumps(CARDS)}' data-holder="{HOLDER}"><div class="toss-h">Pick a card,<br>any card.</div></div>
 <div class="cards-foot"><p>Eight finishes, one account. Pick the card that feels like you, then toss it around a little. Swap it any time, free.</p><a class="btn white" href="/contact">Get your card</a></div>
 <button class="btn glass shuffle" id="shuffle">Shuffle the deck</button>
</section>

<section class="sec pots" id="pots">
 {sec_head('Saving you<br>can watch.', 'Give every goal its own pot and watch it fill. Tap one to top it up, scroll fast and see it slosh.', '<div class="acts"><a class="btn dark" href="/contact">Start a pot</a><a class="btn line" href="/journal/the-jar-method">How pots work</a></div>')}
 <div class="potrow ap" data-d=".1" id="pots-row" data-pots='{json.dumps(POTS)}'></div>
</section>

<section class="sec cobalt roundups">
 <div class="ru-in">
  <div class="ru-copy"><h2 class="h2 ap">Spend $4.70.<br>Keep $0.30.</h2>
   <p class="ap" data-d=".1">Every card payment rounds up to the next dollar, and the change slides into a pot. You will not notice it. Your trip will.</p>
   <div class="stats ap" data-d=".2"><div><b>$268</b><span>saved in a year by the average member, without trying</span></div><div><b>41&cent;</b><span>the average round up, small enough to forget</span></div></div></div>
  <div class="ru-rec ap" data-d=".15">{receipt}</div>
 </div>
</section>

<section class="sec light reviews">
 {sec_head('Kind words,<br>fuller pockets.', '21,400 members and counting. Here is what changed when their money started taking shape.')}
 <div class="rstack">{reviews}</div>
</section>

<section class="sec dark pricing-sec" id="pricing">
 {sec_head('Simple plans.<br>No small print.', 'Start free, upgrade when your money wants more room. Cancel in two taps, no calls, no forms.')}
 {plan_cards()}
</section>

<section class="sec light journal-sec">
 {sec_head('Notes on<br>slow money.', '', '<a class="btn line" href="/journal">Read the journal</a>', 'nop')}
 <div class="stories">{''.join(story(p, i) for i, p in enumerate(POSTS[:3]))}</div>
</section>

{faq_block()}
<div class="endspace" aria-hidden="true"></div>
'''
    return page('Monet: Money, held with care', 'One account with a glass card to spend, pots to save and funds to grow.', body, cls='home',
                scripts='<script src="/toss.js" defer></script>\n<script src="/pots.js" defer></script>\n')


def pricing():
    rows = ''
    for g, items in COMPARE:
        rows += f'<div class="cg ap"><h3>{g}</h3>' + ''.join(f'<div class="cr"><span>{a}</span><span>{b}</span><span>{c}</span><span>{d}</span></div>' for a, b, c, d in items) + '</div>'
    body = f'''<section class="sec dark pricing-sec first">
 <div class="shead"><h1 class="h2 ap">Simple plans.<br>No small print.</h1><div class="sside ap" data-d=".15"><p>Start free, upgrade when your money wants more room. Cancel in two taps, no calls, no forms.</p></div></div>
 {plan_cards()}
</section>
<section class="sec light compare">
 {sec_head('Every plan,<br>side by side.', 'Switch plans whenever you like. Your pots, cards and history come with you.')}
 <div class="ctable"><div class="ch ap"><span>Monthly</span><span>Glass &middot; $0</span><span>Metal &middot; $8</span><span>Duo &middot; $14</span></div>{rows}</div>
</section>
{faq_block()}'''
    return page('Pricing: Monet', 'Glass, Metal and Duo plans compared.', body, 'Pricing')


def journal():
    body = f'''<section class="sec light first jpage">
 <div class="shead"><h1 class="h2 ap">Notes on<br>slow money.</h1><div class="sside ap" data-d=".15"><p>Plain language notes on spending, saving and letting money grow at its own pace.</p></div></div>
 <div class="stories">{''.join(story(p, i, 'h2') for i, p in enumerate(POSTS))}</div>
</section>'''
    return page('Journal: Monet', 'Plain language notes on spending, saving and growing money.', body, 'Journal')


def post(p):
    others = [q for q in POSTS if q is not p][:3]
    paras = ''.join(f'<p>{E(t)}</p>' for t in p['body'])
    body = f'''<article class="sec light first post">
 <div class="post-head"><a class="back ap" href="/journal">&larr; Journal</a><h1 class="h2 ap" data-d=".05">{E(p['title'])}</h1><div class="meta ap" data-d=".1"><span>{p['date']}</span><span>{p['mins']} min read</span></div></div>
 <div class="post-cover ap" data-d=".15" data-y="64"><img src="{p['img']}" alt="" width="900" height="900"></div>
 <div class="post-body ap"><p class="lead">{E(p['excerpt'])}</p>{paras}<a class="btn dark" href="/contact">Get Monet</a></div>
</article>
<section class="sec light more">
 {sec_head('More notes.', '', '<a class="btn line" href="/journal">Read the journal</a>', 'nop')}
 <div class="stories">{''.join(story(q, i) for i, q in enumerate(others))}</div>
</section>'''
    return page(f'{p["title"]}: Monet', p['excerpt'], body, 'Journal')


def about():
    body = '''<section class="sec dark first about-hero">
 <h1 class="h1 big ap">Money, at a human pace.</h1>
 <p class="lede ap" data-d=".15">Monet started with a simple idea: banking should feel calm. We build a card, pots and investing that move at the speed of your life, not the market's.</p>
</section>
<section class="sec light about-calm">
 <div class="split"><h2 class="h2 ap">We would rather<br>you checked less.</h2><div class="sside ap" data-d=".15"><p>No streaks, no red badges, no nudges to trade. Just a clear picture of your money and the quiet confidence that it is growing.</p><div class="acts"><a class="btn dark" href="/journal">Read the journal</a></div></div></div>
</section>
<section class="sec dark security" id="security">
 <div class="split"><div><h2 class="h2 ap">Safe by design.</h2><p class="lede ap" data-d=".1">Your money is held with our partner banks and protected up to $250,000. Cards freeze in one tap, and every sign in asks for your face or fingerprint.</p></div>
 <div class="protect ap" data-d=".15"><div class="pt"><h3>Protection</h3><span class="tag">Always on</span></div><div class="price">$250k<small>protected</small></div><p>Per person, through our partner banks' deposit protection.</p>
  <ul><li>Freeze or unfreeze your card in one tap</li><li>Face or fingerprint on every sign in</li><li>Real humans, seven days a week</li></ul><a class="btn white wide" href="/contact">Contact support</a></div></div>
</section>
<section class="sec cobalt team">
 <h2 class="h2 ap">Small team.<br>Big pockets.</h2>
 <div class="stats ap" data-d=".1"><div><b>21,400</b><span>members who check their money less</span></div><div><b>$5.1m</b><span>tucked into pots, one round up at a time</span></div></div>
 <a class="btn dark ap" data-d=".2" href="/pricing">See plans</a>
</section>
<section class="sec light careers" id="careers">
 <h2 class="h2 ap">Join a small,<br>calm team.</h2>
 <p class="lede ap" data-d=".1">We are 26 people across Lagos, London and Lisbon. We hire slowly, write more than we meet, and go home on time.</p>
 <a class="btn dark ap" data-d=".2" href="/contact">Write to us</a>
</section>'''
    return page('About: Monet', 'Money, at a human pace.', body)


def contact():
    topics = ''.join(f'<option>{t}</option>' for t in ['My account', 'Cards', 'Pots and saving', 'Investing', 'Press', 'Something else'])
    body = f'''<section class="sec dark first about-hero">
 <h1 class="h1 big ap">Talk to a real human.</h1>
 <p class="lede ap" data-d=".15">Most questions are answered in the app in under two minutes. For everything else, write to us here and we will reply within one working day.</p>
</section>
<section class="sec light contact">
 <div class="ct-in">
  <form class="form ap" id="form" novalidate>
   <div class="fin">
   <label>Name<input name="name" placeholder="Zara Bello" required autocomplete="name"></label>
   <label>Email<input name="email" type="email" placeholder="zara@example.com" required autocomplete="email"></label>
   <label>Topic<span class="sel"><select name="topic">{topics}</select></span></label>
   <label>Message<textarea name="msg" rows="5" placeholder="How can we help?" required></textarea></label>
   <button class="btn dark" type="submit">Send message</button>
   </div>
   <div class="done" aria-live="polite"><h3>Thanks, message sent.</h3><p>A real human will reply within one working day.</p><button class="btn line" type="button" id="again">Send another</button></div>
  </form>
  <div class="ways ap" data-d=".1">
   <div><h3>In the app</h3><p>Tap Help, any hour. A real human replies in under two minutes, seven days a week.</p></div>
   <div><h3>Email</h3><p>hello@monet.money for anything about your account, card or pots.</p></div>
   <div><h3>Press</h3><p>press@monet.money for interviews, images and the story so far.</p></div>
   <div><h3>Careers</h3><p>careers@monet.money. We hire slowly and keep meetings rare.</p></div>
  </div>
 </div>
</section>'''
    return page('Contact: Monet', 'Talk to a real human.', body)


def notfound():
    body = '''<section class="sec dark first nf">
 <h1 class="h1 big ap">Lost the thread.</h1>
 <p class="lede ap" data-d=".1">This page has moved or never existed. Your money is exactly where you left it.</p>
 <div class="acts ap" data-d=".2"><a class="btn white" href="/">Back to home</a><a class="btn glass" href="/journal">Read the journal</a></div>
</section>'''
    return page('Page not found: Monet', 'This page has moved or never existed.', body)


def w(path, s):
    p = os.path.join(ROOT, path); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w').write(s)


w('index.html', home())
w('pricing.html', pricing())
w('journal.html', journal())
for p in POSTS:
    w(f'journal/{p["slug"]}.html', post(p))
w('about.html', about())
w('contact.html', contact())
w('404.html', notfound())
w('favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="#00203F"/><g transform="translate(14 13) scale(.72)">' + MARK.split('aria-hidden="true">')[1].replace('</svg>', '').replace('currentColor', '#fff') + '</g></svg>')
print('built')
