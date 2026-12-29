META = dict(name='Atlas Gym', theme='#0B0B0C', map='Avenue Imam Malik, Souissi, Rabat',
  desc='Atlas Gym, salle de sport à Souissi, Rabat. Planning des cours, tarifs clairs et séance d’essai offerte.',
  fonts='family=Archivo:wdth,wght@62..125,400..900',
  logo='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 27 13 5l5.5 11L21 11l9 16h-7l-3-6-2 4L13 15 8 27z" fill="currentColor"/></svg>',
  icon='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0B0B0C"/><path d="M4 25 13 7l5 9 2-4 8 13h-6l-3-5-2 3-4-8-4 10z" fill="#FF3B30"/></svg>',
  nav=[('cours', 'nav.classes'), ('planning', 'nav.plan'), ('tarifs', 'nav.price'), ('essai', 'nav.trial')])
T = {
 'meta.title': ['Atlas Gym · Salle de sport à Souissi, Rabat', 'أطلس جيم · قاعة رياضة في السويسي، الرباط', 'Atlas Gym · Gym in Souissi, Rabat'],
 'nav.classes': ['Les cours', 'الحصص', 'Classes'], 'nav.plan': ['Planning', 'البرنامج', 'Timetable'], 'nav.price': ['Tarifs', 'الأسعار', 'Prices'], 'nav.trial': ['Séance d’essai', 'حصة تجريبية', 'Free trial'],
 'h1': ['Plus fort chaque semaine.', 'أقوى كل أسبوع.', 'Stronger every week.'],
 'h.sub': ['Musculation, boxe, cycling et yoga à Souissi. Des coachs qui connaissent votre prénom, de 6 h à minuit.', 'كمال أجسام وملاكمة ودراجات ويوغا في السويسي. مدربون يعرفون اسمك، من السادسة صباحاً إلى منتصف الليل.', 'Weights, boxing, cycling and yoga in Souissi. Coaches who know your name, from 6 am to midnight.'],
 'h.cta': ['Essayer gratuitement', 'جرّب مجاناً', 'Try for free'], 'h.cta2': ['Voir le planning', 'شاهد البرنامج', 'See the timetable'],
 'h.next': ['Prochain cours', 'الحصة القادمة', 'Next class'],
 'c.title': ['Six façons de transpirer', 'ست طرق للتعرق', 'Six ways to sweat'], 'c.lead': ['Choisissez un cours pour voir quand il a lieu.', 'اختر حصة لترى مواعيدها.', 'Pick a class to see when it runs.'],
 'p.title': ['Le planning de la semaine', 'برنامج الأسبوع', 'This week’s timetable'], 'p.lead': ['Réservez votre place en un message. Annulation libre jusqu’à 2 h avant.', 'احجز مكانك برسالة واحدة. الإلغاء مجاني حتى ساعتين قبل الحصة.', 'Book your spot with one message. Cancel freely up to 2 hours before.'],
 'p.all': ['Tous les cours', 'كل الحصص', 'All classes'], 'p.book': ['Réserver', 'احجز', 'Book'], 'p.none': ['Pas de cours de ce type ce jour-là. Essayez un autre jour.', 'لا توجد هذه الحصة في هذا اليوم. جرّب يوماً آخر.', 'This class doesn’t run that day. Try another day.'],
 'p.past': ['Terminé', 'انتهت', 'Finished'], 'p.live': ['En cours', 'جارية الآن', 'Running now'], 'p.with': ['avec', 'مع', 'with'], 'p.today': ['Aujourd’hui', 'اليوم', 'Today'],
 't.title': ['Des prix clairs. Sans engagement.', 'أسعار واضحة. بدون التزام.', 'Clear prices. No commitment.'],
 't.m': ['Au mois', 'شهري', 'Monthly'], 't.y': ['À l’année, 2 mois offerts', 'سنوي، شهران مجاناً', 'Yearly, 2 months free'],
 't.per': ['par mois', 'في الشهر', 'per month'], 't.choose': ['Choisir', 'اختر', 'Choose'],
 'e.title': ['Venez essayer. C’est offert.', 'تعال وجرّب. الحصة مجانية.', 'Come and try. It’s on us.'],
 'e.lead': ['Une séance avec un coach, une visite de la salle, aucune carte bancaire. Apportez une serviette et des baskets propres.', 'حصة مع مدرب وجولة في القاعة، بدون بطاقة بنكية. أحضر منشفة وحذاءً رياضياً نظيفاً.', 'One session with a coach and a tour of the gym, no bank card. Bring a towel and clean trainers.'],
 'e.goal': ['Votre objectif', 'هدفك', 'Your goal'], 'g.fit': ['Me remettre en forme', 'استعادة اللياقة', 'Get back in shape'], 'g.str': ['Prendre du muscle', 'بناء العضلات', 'Build muscle'], 'g.lose': ['Perdre du poids', 'إنقاص الوزن', 'Lose weight'], 'g.calm': ['Déstresser', 'التخلص من التوتر', 'Unwind'],
 'e.when': ['Quand venez-vous ?', 'متى ستأتي؟', 'When will you come?'], 'e.morn': ['Matin', 'صباحاً', 'Morning'], 'e.noon': ['Midi', 'ظهراً', 'Lunchtime'], 'e.eve': ['Soir', 'مساءً', 'Evening'],
 'm.trial': ['Bonjour Atlas Gym, je voudrais une séance d’essai.', 'السلام عليكم أطلس جيم، أريد حصة تجريبية.', 'Hello Atlas Gym, I’d like a free trial session.'], 'm.goal': ['Objectif', 'الهدف', 'Goal'], 'm.when': ['Moment', 'الوقت', 'Time of day'],
 'm.class': ['Bonjour Atlas Gym, je réserve une place : {c}, {d} à {h}.', 'السلام عليكم أطلس جيم، أريد حجز مكان: {c}، {d} على {h}.', 'Hello Atlas Gym, I’d like to book: {c}, {d} at {h}.'],
 'm.plan': ['Bonjour Atlas Gym, la formule {p} m’intéresse ({b}).', 'السلام عليكم أطلس جيم، تهمني صيغة {p} ({b}).', 'Hello Atlas Gym, I’m interested in the {p} plan ({b}).'],
 'wa.hello': ['Bonjour Atlas Gym, j’ai une question.', 'السلام عليكم أطلس جيم، عندي سؤال.', 'Hello Atlas Gym, I have a question.'],
 'info.title': ['Au cœur de Souissi, parking gratuit', 'في قلب السويسي، موقف مجاني', 'In the heart of Souissi, free parking'], 'info.addrv': ['Avenue Imam Malik, Souissi, Rabat', 'شارع الإمام مالك، السويسي، الرباط', 'Avenue Imam Malik, Souissi, Rabat'],
 'info.h1': ['Lundi au samedi : 6 h – minuit', 'الاثنين إلى السبت: 6:00 – 24:00', 'Monday to Saturday: 6 am – midnight'], 'info.h2': ['Dimanche : 8 h – 20 h', 'الأحد: 8:00 – 20:00', 'Sunday: 8 am – 8 pm'],
 'foot': ['Salle de sport à Souissi, Rabat', 'قاعة رياضة في السويسي، الرباط', 'Gym in Souissi, Rabat'],
 'alt.hero': ['Un sportif soulève une barre dans la salle', 'رياضي يرفع الأثقال في القاعة', 'A man lifting a barbell in the gym'],
}
BODY = '''
  <section class="hero" id="top"><div class="hf-m"><img class="hero-img" src="img/hero.jpg" width="1536" height="1024" alt="{{alt.hero}}" fetchpriority="high"></div><span class="laser" data-loop aria-hidden="true"></span><div class="motes" data-n="22" aria-hidden="true"></div>
    <div class="wrap hero-in"><h1 data-split="words">{{h1}}</h1>
      <p class="hero-sub">{{h.sub}}</p>
      <div class="cta"><a class="btn btn-primary" href="#essai">{{h.cta}}</a><a class="btn btn-ghost" href="#planning">{{h.cta2}}</a></div></div>
    <div class="next"><div class="wrap next-in"><span class="pulse" aria-hidden="true"></span><span>{{h.next}}</span><b data-next></b></div></div>
  </section>
  <section class="section" id="cours"><div class="wrap"><div class="head"><h2>{{c.title}}</h2><p class="lead">{{c.lead}}</p></div><div class="classes" data-classes data-stagger></div></div></section>
  <section class="section plan" id="planning"><div class="wrap"><div class="head"><h2>{{p.title}}</h2><p class="lead">{{p.lead}}</p></div>
    <div class="days" data-days role="group" aria-label="{{nav.plan}}"></div><div class="chips slide" data-filter></div><ol class="slots" data-slots aria-live="polite"></ol></div></section>
  <section class="section" id="tarifs"><div class="wrap"><div class="head"><h2>{{t.title}}</h2><div class="chips" data-bill><button class="chip" type="button" data-v="m">{{t.m}}</button><button class="chip" type="button" data-v="y">{{t.y}}</button></div></div><div class="plans" data-plans></div></div></section>
  <section class="section trial" id="essai"><div class="wrap split2"><div class="reveal"><h2 class="t2">{{e.title}}</h2><p class="lead">{{e.lead}}</p></div>
    <form class="form" data-form novalidate><div class="field"><label for="n">{{f.name}}</label><input id="n" name="name" autocomplete="name"></div>
      <div class="field"><span class="label">{{e.goal}}</span><div class="chips" data-goal><button class="chip" type="button" data-v="fit">{{g.fit}}</button><button class="chip" type="button" data-v="str">{{g.str}}</button><button class="chip" type="button" data-v="lose">{{g.lose}}</button><button class="chip" type="button" data-v="calm">{{g.calm}}</button></div></div>
      <div class="field"><span class="label">{{e.when}}</span><div class="chips" data-when><button class="chip" type="button" data-v="morn">{{e.morn}}</button><button class="chip" type="button" data-v="noon">{{e.noon}}</button><button class="chip" type="button" data-v="eve">{{e.eve}}</button></div></div>
      <p class="form-error" role="alert"></p><button class="btn btn-wa btn-full" type="submit">{I:wa}{{f.send}}</button></form></div></section>'''
CSS = '''
:root{--bg:#0B0B0C;--bg2:#141416;--card:#17171A;--ink:#FFFFFF;--muted:#A9A9B0;--line:rgba(255,255,255,.14);--accent:#FF3B30;--accent-ink:#0B0B0C;--gold:#FF3B30;--err:#FF8A82;--r:6px;--ri:4px;--rb:4px;
  --font-head:Archivo,Impact,sans-serif;--font-body:Archivo,system-ui,sans-serif}
h1,h2,h3,.brand{font-stretch:118%;font-weight:850;letter-spacing:-.025em;line-height:.98}
.brand{font-size:1.15rem}
.btn{border-radius:4px;font-weight:750}
.hero{position:relative;isolation:isolate;min-height:min(calc(100svh - 64px),820px);display:flex;flex-direction:column;overflow:hidden}
.hero .hero-img{position:absolute;inset:0;z-index:-1;width:100%;height:100%;object-fit:cover;object-position:78% 40%;animation:push 9s var(--ease) both}
@keyframes push{from{transform:scale(1.12)}}
.hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(11,11,12,.86),rgba(11,11,12,.25) 62%,transparent),linear-gradient(0deg,#0B0B0C 2%,transparent 34%)}
[dir=rtl] .hero-img{transform:scaleX(-1);animation:none;object-position:22% 40%}
[dir=rtl] .hero::before{background:linear-gradient(270deg,rgba(11,11,12,.86),rgba(11,11,12,.25) 62%,transparent),linear-gradient(0deg,#0B0B0C 2%,transparent 34%)}
.hero-in{flex:1;display:flex;flex-direction:column;justify-content:center;padding-block:56px 40px}
h1{font-size:clamp(3.1rem,9.2vw,7.4rem);max-width:8.5ch;text-wrap:initial}
[dir=rtl] h1{font-size:clamp(2.6rem,7vw,5.4rem);line-height:1.25}
.hero-sub{max-width:44ch;margin-top:22px;font-size:1.12rem;color:#E3E3E6}
.laser{position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(70% 38% at 40% 8%,rgba(255,59,48,.42),transparent);mix-blend-mode:screen;animation:breathe 4s ease-in-out infinite alternate}
.motes{z-index:-1;--mo:.5}.hf-m{inset:-14px}.hf-m>img{animation:push 9s var(--ease) both}
.cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.next{background:var(--accent);color:#0B0B0C;font-weight:650}
.next-in{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;padding-block:13px}
.pulse{width:10px;height:10px;border-radius:50%;background:#0B0B0C;animation:blink 1.4s infinite}@keyframes blink{50%{opacity:.25}}
.classes{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cls{position:relative;aspect-ratio:1;border:0;padding:0;overflow:hidden;border-radius:6px;background:#141416;cursor:pointer;text-align:start;isolation:isolate}
.cls>img{position:absolute;inset:0;width:100%;height:100%!important;object-fit:cover;transition:transform .7s var(--ease),filter .4s}
.cls::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(11,11,12,.92),transparent 60%)}
.cls span{position:absolute;z-index:1;inset:auto 16px 14px;display:grid;gap:3px;color:#fff}
.cls b{font-stretch:118%;font-weight:850;font-size:clamp(1.15rem,3vw,1.9rem);line-height:1.05;letter-spacing:-.02em}
.cls small{color:#D0D0D4;font-size:.88rem}
@media (hover:hover){.cls:hover img{transform:scale(1.07)}.cls:hover b{color:var(--accent)}}
@media (min-width:800px){.classes{grid-template-columns:repeat(3,1fr);gap:14px}.cls{aspect-ratio:4/3.3}.cls span{inset:auto 22px 20px}}
.plan{background:var(--bg2)}
.days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-bottom:14px}
.day{min-height:64px;padding:8px 2px;border:1px solid var(--line);border-radius:4px;background:none;cursor:pointer;display:grid;place-content:center;justify-items:center;gap:2px;font-size:.82rem;color:var(--muted);transition:background .2s,color .2s}
@media (max-width:420px){.day{font-size:.72rem}[dir=rtl] .day{font-size:.62rem}}
.day b{font-stretch:118%;font-weight:850;font-size:1.25rem;line-height:1;color:var(--ink)}
.day[aria-pressed=true]{background:var(--accent);border-color:var(--accent)}.day[aria-pressed=true],.day[aria-pressed=true] b{color:#0B0B0C}
.slots{list-style:none;margin:18px 0 0;padding:0}
.slot{display:grid;grid-template-columns:74px 1fr auto;gap:14px;align-items:center;padding:16px 0;border-bottom:1px solid var(--line);animation:rise .5s var(--ease) backwards}
.slot time{font-stretch:118%;font-weight:850;font-size:1.2rem;white-space:nowrap}
.slot h3{font-size:1.15rem;line-height:1.2}.slot p{color:var(--muted);font-size:.92rem;margin-top:2px}
.slot .btn{min-height:44px;padding:8px 18px}
.slot.off{opacity:.42}.slot em{font-style:normal;font-weight:650;font-size:.92rem}.slot.on em{color:var(--accent)}
@media (min-width:800px){.slot{grid-template-columns:130px 1fr auto;padding:20px 0}.slot time{font-size:1.6rem}.slot h3{font-size:1.5rem}}
.plans{display:grid;gap:14px}
@media (min-width:1080px){.plans{grid-template-columns:1fr 1.15fr 1fr;align-items:end}}
.pl{padding:28px;border-radius:6px;background:var(--card);border:1px solid var(--line);display:grid;gap:18px}
.pl.hot{background:var(--accent);color:#0B0B0C;border-color:var(--accent);padding-block:42px}
.pl h3{font-size:1.5rem}.pl .amt{font-stretch:118%;font-weight:850;font-size:clamp(2.6rem,5vw,3.6rem);line-height:1;letter-spacing:-.04em}
.pl .amt+small{font-weight:500;opacity:.8;margin-top:-12px}
.pl ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}.pl li{display:flex;gap:10px}.pl li svg{width:20px;height:20px;flex:none;margin-top:2px;color:var(--accent)}.pl.hot li svg{color:#0B0B0C}
.pl.hot .btn{background:#0B0B0C;color:#fff}
.trial .lead{margin-top:18px}
'''
JS = r'''
(function () {
  var D = window.DEMO, K = window.KIT, $ = K.$, esc = K.esc, L = K.L, now = K.now();
  var C = { // the six classes
    box: { n: ['Boxe', 'ملاكمة', 'Boxing'], s: ['Cardio et technique, gants prêtés', 'لياقة وتقنية، القفازات متوفرة', 'Cardio and technique, gloves provided'], m: 60 },
    cyc: { n: ['Cycling', 'دراجات', 'Cycling'], s: ['45 minutes en musique', '45 دقيقة على الموسيقى', '45 minutes to music'], m: 45 },
    yog: { n: ['Yoga', 'يوغا', 'Yoga'], s: ['Souplesse et respiration', 'مرونة وتنفس', 'Flexibility and breathing'], m: 60 },
    mus: { n: ['Musculation', 'كمال أجسام', 'Strength'], s: ['Petit groupe, coach dédié', 'مجموعة صغيرة مع مدرب', 'Small group with a coach'], m: 60 },
    kb: { n: ['Kettlebell', 'كيتلبل', 'Kettlebell'], s: ['Force et explosivité', 'قوة وانفجارية', 'Strength and power'], m: 45 },
    hiit: { n: ['HIIT', 'تمارين مكثفة', 'HIIT'], s: ['Court, intense, efficace', 'قصير ومكثف وفعّال', 'Short, intense, effective'], m: 30 }
  };
  var A = [[390, 'cyc', 'Salma'], [450, 'yog', 'Inès'], [745, 'hiit', 'Yassine'], [1080, 'mus', 'Karim'], [1140, 'box', 'Yassine'], [1215, 'cyc', 'Salma']],
      B = [[390, 'hiit', 'Yassine'], [465, 'mus', 'Karim'], [745, 'kb', 'Karim'], [1065, 'yog', 'Inès'], [1140, 'cyc', 'Salma'], [1230, 'box', 'Yassine']],
      W = { 1: A, 2: B, 3: A, 4: B, 5: [[390, 'cyc', 'Salma'], [745, 'mus', 'Karim'], [1080, 'box', 'Yassine'], [1155, 'yog', 'Inès']], 6: [[540, 'box', 'Yassine'], [615, 'kb', 'Karim'], [690, 'cyc', 'Salma'], [1020, 'hiit', 'Yassine']], 0: [[570, 'yog', 'Inès'], [660, 'cyc', 'Salma']] };
  var off = 0, kind = 'all', bill = 'm', goal = 'fit', when = 'eve';
  function mins() { var n = K.now(); return n.getHours() * 60 + n.getMinutes(); }
  function next() {
    for (var k = 0; k < 8; k++) { var d = K.plus(k), l = W[d.getDay()].filter(function (s) { return k || s[0] > mins(); }); if (l.length) return $('[data-next]').textContent = L(C[l[0][1]].n) + ', ' + (k ? K.day(d, { weekday: 'long' }) : D.t('p.today').toLowerCase()) + ' ' + K.hm(l[0][0]); }
  }
  function classes() {
    $('[data-classes]').innerHTML = Object.keys(C).map(function (k) { return '<button type="button" class="cls" data-c="' + k + '"><img src="img/' + k + '.jpg" alt="" loading="lazy" width="512" height="512"><span><b>' + esc(L(C[k].n)) + '</b><small>' + esc(L(C[k].s)) + '</small></span></button>'; }).join('');
  }
  function days() {
    var h = ''; for (var i = 0; i < 7; i++) { var d = K.plus(i); h += '<button type="button" class="day" data-d="' + i + '" aria-pressed="' + (i === off) + '" aria-label="' + esc(K.day(d)) + '"><span>' + esc(K.day(d, { weekday: 'short' }).replace('.', '')) + '</span><b>' + d.getDate() + '</b></button>'; }
    $('[data-days]').innerHTML = h;
  }
  function filter() {
    $('[data-filter]').innerHTML = ['all'].concat(Object.keys(C)).map(function (k) { return '<button type="button" class="chip" data-k="' + k + '" aria-pressed="' + (k === kind) + '">' + esc(k === 'all' ? D.t('p.all') : L(C[k].n)) + '</button>'; }).join('');
  }
  function slots() {
    var d = K.plus(off), m = mins(), l = W[d.getDay()].filter(function (s) { return kind === 'all' || s[1] === kind; });
    $('[data-slots]').innerHTML = l.length ? l.map(function (s, i) {
      var c = C[s[1]], past = !off && s[0] + c.m <= m, live = !off && !past && s[0] <= m;
      return '<li class="slot' + (past ? ' off' : live ? ' on' : '') + '" style="animation-delay:' + i * 45 + 'ms"><time>' + K.hm(s[0]) + '</time><div><h3>' + esc(L(c.n)) + '</h3><p>' + c.m + ' min, ' + esc(D.t('p.with')) + ' ' + s[2] + '</p></div>' +
        (past || live ? '<em>' + esc(D.t(past ? 'p.past' : 'p.live')) + '</em>' : '<button type="button" class="btn btn-primary" data-b="' + s[1] + '|' + s[0] + '">' + esc(D.t('p.book')) + '</button>') + '</li>';
    }).join('') : '<li class="slot" style="display:block">' + esc(D.t('p.none')) + '</li>';
  }
  var P = [
    { n: ['Matin', 'الصباح', 'Morning'], p: 290, l: [['Accès de 6 h à 15 h', 'الدخول من 6:00 إلى 15:00', 'Access from 6 am to 3 pm'], ['Plateau musculation', 'قاعة الأثقال', 'Weights floor'], ['Vestiaires et douches', 'غرف الملابس والحمامات', 'Lockers and showers']] },
    { n: ['Atlas illimité', 'أطلس غير محدود', 'Atlas Unlimited'], p: 450, hot: 1, l: [['Accès toute la journée', 'الدخول طوال اليوم', 'Access all day'], ['Tous les cours collectifs', 'كل الحصص الجماعية', 'All group classes'], ['Programme personnel chaque mois', 'برنامج شخصي كل شهر', 'A personal programme every month'], ['Un invité le samedi', 'ضيف واحد يوم السبت', 'Bring a guest on Saturdays']] },
    { n: ['Duo', 'ثنائي', 'Duo'], p: 790, l: [['Deux personnes, un abonnement', 'شخصان باشتراك واحد', 'Two people, one membership'], ['Tous les cours collectifs', 'كل الحصص الجماعية', 'All group classes'], ['Accès toute la journée', 'الدخول طوال اليوم', 'Access all day']] }];
  function plans() {
    $('[data-plans]').innerHTML = P.map(function (p, i) {
      return '<article class="pl' + (p.hot ? ' hot' : '') + '"><h3>' + esc(L(p.n)) + '</h3><div class="amt">' + K.mad(bill === 'y' ? p.p * 10 / 12 : p.p) + '</div><small>' + esc(D.t('t.per')) + '</small><ul>' + p.l.map(function (x) { return '<li><svg aria-hidden="true"><use href="#check"/></svg>' + esc(L(x)) + '</li>'; }).join('') + '</ul><button type="button" class="btn ' + (p.hot ? '' : 'btn-ghost') + '" data-p="' + i + '">' + esc(D.t('t.choose')) + '</button></article>';
    }).join('');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-c],[data-d],[data-k],[data-b],[data-p]'); if (!b) return; var s = b.dataset;
    if (s.c) { kind = s.c; for (var i = 0; i < 7; i++) if (W[K.plus(i).getDay()].some(function (x) { return x[1] === kind && (i || x[0] > mins()); })) { off = i; break; } days(); filter(); slots(); $('#planning').scrollIntoView(); }
    if (s.d) { off = +s.d; days(); slots(); $('[data-d="' + off + '"]').focus(); }
    if (s.k) { kind = s.k; filter(); slots(); $('[data-k="' + kind + '"]').focus(); }
    if (s.b) { var q = s.b.split('|'); K.send([K.fill(D.t('m.class'), { c: L(C[q[0]].n), d: K.day(K.plus(off)), h: K.hm(+q[1]) })]); }
    if (s.p) K.send([K.fill(D.t('m.plan'), { p: L(P[s.p].n), b: D.t('t.' + bill) })]);
  });
  K.pick($('[data-bill]'), bill, function (v) { bill = v; plans(); });
  K.pick($('[data-goal]'), goal, function (v) { goal = v; }); K.pick($('[data-when]'), when, function (v) { when = v; });
  var f = $('[data-form]'), er = $('.form-error', f);
  f.addEventListener('submit', function (e) {
    e.preventDefault(); var n = f.elements.name.value.trim(); er.textContent = n ? '' : D.t('err.name'); if (!n) return f.elements.name.focus();
    K.send([D.t('m.trial'), '', D.t('m.name') + ' : ' + n, D.t('m.goal') + ' : ' + D.t('g.' + goal), D.t('m.when') + ' : ' + D.t('e.' + when)]);
  });
  if (!W[now.getDay()].some(function (s) { return s[0] > mins(); })) off = 1; // today's classes are over: open on tomorrow
  D.onLang = function () { next(); classes(); days(); filter(); slots(); plans(); };
})();
'''
