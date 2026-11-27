HOLDER = 'Zara Bello'

TILES = [
    ('01', 'Spend', 'A glass card that works in 180 countries, with an alert the second you tap.', 'card',
     dict(deep='#1A2BB8', light='#CFC8FF', left='#36ECDE', right='#FF8CC6')),
    ('02', 'Save', 'Round ups slip into pots that fill themselves while you sleep.', 'coin',
     dict(deep='#B8362A', light='#FFD2C9', left='#FFCB47', right='#36ECDE')),
    ('03', 'Grow', 'Spare change flows into funds that move with you, from $1.', 'drop',
     dict(deep='#0A7F78', light='#C8FFF9', left='#FF7A6B', right='#FFCB47')),
]

CARDS = [
    dict(finish='photo', image='/img/member-3.jpg', digits='4410'),
    dict(finish='chrome', digits='0127'),
    dict(finish='photo', image='/img/member-1.jpg', digits='8834'),
    dict(finish='mint', digits='5521'),
    dict(finish='photo', image='/img/member-2.jpg', digits='3096'),
    dict(finish='pink', digits='7712'),
    dict(finish='photo', image='/img/note-5.jpg', digits='2640'),
    dict(finish='cobalt', digits='9158'),
]

POTS = [
    dict(name='Japan trip', note='Cherry blossom, by April', saved=1240, goal=3000, color='#FF7A6B'),
    dict(name='New laptop', note='For the studio, not games', saved=620, goal=1800, color='#36ECDE'),
    dict(name='Rainy day', note='Six months, untouched', saved=4150, goal=6000, color='#2B4CFF'),
]

RECEIPT = [
    ('Iced latte', 'Corner Cafe', 4.70),
    ('Metro ride', 'City Transit', 2.75),
    ('Paperbacks', 'Shelf Life Books', 18.40),
    ('Groceries', 'Fresh Market', 46.15),
    ('Lunch', 'Noodle Bar', 12.80),
]

REVIEWS = [
    dict(name='Femi Adebayo', place='Lagos', figure='+$1,920 saved', color='#36ECDE', ink='#00203F', photo='/img/member-1.jpg',
         quote='Paid for a whole trip home from one pot. The navy card gets a compliment every single time.'),
    dict(name='Adaeze Cole', place='London', figure='+7.1% this year', color='#FF8CC6', ink='#00203F', photo='/img/member-2.jpg',
         quote='Moved my index fund over for the lower fees and finally stopped checking it every morning.'),
    dict(name='Amara Okoye', place='Accra', figure='+$2,640 saved', color='#FFCB47', ink='#00203F', photo='/img/member-3.jpg',
         quote='Pots that fill themselves. I set three goals in January and hit two of them by June.'),
]

PLANS = [
    dict(key='glass', name='Glass', price='$0', blurb='Everything you need to spend, save and send.', btn='Start free',
         feats=['Glass card, free delivery', 'Unlimited pots and round ups', 'Free spending abroad up to $500', 'Instant alerts']),
    dict(key='metal', name='Metal', price='$8', blurb='A heavier card and a lighter feeling about money.', btn='Go Metal', tag='Most chosen',
         feats=['Chrome metal card', '4.2% APY on instant savings', 'Unlimited free spending abroad', 'Investing from $1, no platform fee', 'Priority human support']),
    dict(key='duo', name='Duo', price='$14', blurb='Two cards, one shared account, zero awkward maths.', btn='Share an account',
         feats=['Two Metal cards, mint and coral', 'Shared pots with split rules', 'Joint budgets and bill splitting', 'Everything in Metal, twice']),
]

COMPARE = [
    ('Spending', [
        ('Your card', 'Glass card', 'Chrome metal card', 'Two metal cards'),
        ('Free spending abroad', 'Up to $500 a month', 'Unlimited', 'Unlimited'),
        ('Free cash withdrawals', '$250 a month', '$1,000 a month', '$1,000 each'),
        ('Virtual cards', '1', '5', '10'),
    ]),
    ('Saving', [
        ('Pots and round ups', 'Unlimited', 'Unlimited', 'Unlimited, shared'),
        ('Interest on savings', '2.8% APY', '4.2% APY', '4.2% APY'),
        ('Split rules for shared pots', 'No', 'No', 'Included'),
    ]),
    ('Investing', [
        ('Invest from $1', 'Included', 'Included', 'Included'),
        ('Platform fee', '0.25% a year', 'None', 'None'),
    ]),
    ('Support', [
        ('Human support', 'In the app', 'Priority', 'Priority'),
        ('Card replacement', 'Once a year', 'Unlimited', 'Unlimited'),
    ]),
]

FAQ = [
    ('Is my money protected?', 'Yes. Your money sits with our partner banks and is covered by their deposit protection up to $250,000 per person. Investments are held separately in your name.'),
    ('Does the card really cost nothing?', 'The Glass plan is free for as long as you like, card delivery included. You only pay if you choose Metal or Duo.'),
    ('How do round ups work?', 'Every card payment rounds up to the next dollar. The change moves into the pot you pick, the moment the payment settles.'),
    ('Can I invest small amounts?', 'You can start with $1. Choose a fund, set a weekly amount or let your round ups flow in, and change it any time.'),
    ('What happens if I lose my card?', 'Freeze it in one tap from the app, then order a new one. Your virtual card keeps working while the new card is on its way.'),
    ('Can I switch plans later?', 'Any time, in two taps. Your pots, cards and history come with you, and there is no fee to move up or down.'),
]

POSTS = [
    dict(slug='spending-abroad', title='Spending abroad without the guesswork', mins=6, img='/img/note-1.jpg', date='Nov 18, 2026',
         excerpt='What really happens to your money at a foreign till, and how Monet keeps the rate clear.',
         body=[
             'You tap your card in a cafe in Tokyo and the screen asks a question you did not expect: pay in yen or in dollars? It looks like a kindness. It is usually the most expensive choice on the screen.',
             'When a shop converts the price for you, it picks its own rate and adds a margin on top. Paying in the local currency lets your card do the conversion instead, at a rate you can actually see.',
             'Monet uses the real exchange rate for every card payment, with no added margin on Metal and Duo, and up to $500 a month on Glass. The rate shows in the app before the payment even settles.',
             'Three habits help on any trip. Always pay in the local currency. Take out cash in one larger amount rather than many small ones. And keep a pot for the trip, so you can see how much is left without opening a spreadsheet.',
         ]),
    dict(slug='the-jar-method', title='The jar method, explained', mins=4, img='/img/note-2.jpg', date='Nov 11, 2026',
         excerpt='Three jars, three heights, one habit. A gentle system for saving without spreadsheets.',
         body=[
             'Long before banking apps, people kept money in jars on a shelf. One for rent, one for treats, one for later. It worked because you could see each jar fill up and you knew exactly what each one was for.',
             'Pots bring that idea back. Give every goal its own pot, name it after the thing you want, and watch the level rise as you save. A trip, a laptop, a rainy day fund. Each one fills at its own pace.',
             'Start with three. One for something soon, one for something big, and one you promise never to touch. Set a small weekly amount for each and let round ups top them up in between.',
             'The trick is not the amount. It is the habit of seeing your money as separate, finite things. When a pot is full you will know, because you will have watched it fill.',
         ]),
    dict(slug='why-slow-money-wins', title='Why slow money wins', mins=5, img='/img/note-3.jpg', date='Nov 4, 2026',
         excerpt='Compound growth is boring in a month and astonishing in a decade. Here is how to let time do the work.',
         body=[
             'Most money advice is loud. Buy this, sell that, check every hour. The quiet truth is that the people who do well tend to do very little, very consistently, for a very long time.',
             'Compound growth means your returns start earning returns of their own. In the first year it barely shows. By year ten it does most of the lifting, and you did not have to do anything clever.',
             'That is why Monet lets you invest from $1 and set a weekly amount you will not miss. Small and steady beats large and nervous, because steady is the version you will actually keep doing.',
             'Check in once a month, not once a minute. The best thing you can do for slow money is give it time and leave it alone.',
         ]),
    dict(slug='a-card-you-can-see-through', title='A card you can see through', mins=4, img='/img/note-4.jpg', date='Oct 28, 2026',
         excerpt='Why we made the card out of glass, and what it taught us about money you can actually read.',
         body=[
             'Most bank cards are designed to disappear into a wallet. We wanted one you would notice, so we made it clear. Literally.',
             'The glass card started as a joke in a design review and stayed because it said what we wanted the whole product to say: nothing hidden, nothing in the small print, nothing behind the curtain.',
             'It also changed how we wrote the app. Every fee is shown before you pay it. Every rate is the real one. Every number on screen means one thing and only one thing.',
             'A card is a small object. But it is the part of a bank you hold most often, so it should feel like the rest of the promise.',
         ]),
    dict(slug='splitting-bills', title='Splitting bills without the awkward maths', mins=5, img='/img/note-5.jpg', date='Oct 21, 2026',
         excerpt='Shared pots, fair rules and the one setting that ends the who paid last conversation.',
         body=[
             'Every shared home has the same quiet argument. Who paid for groceries last week? Did anyone cover the internet? It is never about the money. It is about keeping score.',
             'Shared pots on Duo fix the score. Both of you add to the same pot, and you choose how it splits: half and half, by income, or a custom ratio that suits you.',
             'Bills come straight out of the pot, so nobody fronts the cost. If the pot runs low, Monet nudges whoever is behind on their share, politely, so you do not have to.',
             'The setting that changes everything is auto top up. Pick a day, pick an amount, and the pot refills itself every month. The conversation simply stops happening.',
         ]),
    dict(slug='what-4-2-really-means', title='What 4.2% really means', mins=6, img='/img/note-6.jpg', date='Oct 14, 2026',
         excerpt='APY, compounding and the gap between a headline rate and the money that lands in your pot.',
         body=[
             'A savings rate is one of the few numbers in finance that looks simple and is not. The figure on a billboard and the money in your account can be two different things.',
             'APY stands for annual percentage yield. It includes compounding, which means interest paid on your interest. A 4.2% APY on $1,000 gives you about $42 after a year if you leave it alone.',
             'Watch for rates that only apply to a small balance, last a few months, or need you to lock money away. Monet pays the same rate on every dollar in instant savings, and you can move it whenever you like.',
             'Interest is paid daily and shown in the app as it lands, so you can see the number grow in real time. It is small each day. It is not small each year.',
         ]),
]
