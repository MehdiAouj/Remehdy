META = dict(name='Rent Car Rabat', theme='#FF7A00', map='Rabat Salé Airport', icons='<symbol id="seat" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="3.500"/><path d="M5 20c.6-4 3.400-6 7-6s6.400 2 7 6"/></g></symbol><symbol id="gear" viewBox="0 0 24 24"><path d="M6 5v14M12 5v14M18 5v7H6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></symbol><symbol id="bag" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="5" y="8" width="14" height="12" rx="2"/><path d="M9 8V4h6v4"/></g></symbol>',
  desc='Location de voitures à Rabat, livraison à l’aéroport Rabat-Salé. Prix clair, sans caution cachée, réservation sur WhatsApp.',
  fonts='family=Red+Hat+Display:wght@500;700;900&family=Red+Hat+Text:wght@400;500;600',
  logo='<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="11" cy="16" r="6.5" fill="none" stroke="currentColor" stroke-width="4"/><path d="M17.500 16H30M25 16v6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',
  icon='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#FF7A00"/><circle cx="11" cy="16" r="5" fill="none" stroke="#141414" stroke-width="3.500"/><path d="M16 16h11M23 16v5" stroke="#141414" stroke-width="3.500" stroke-linecap="round"/></svg>',
  nav=[('voitures', 'nav.cars'), ('conditions', 'nav.terms'), ('infos', 'nav.where')])
T = {
 'meta.title': ['Rent Car Rabat · Location de voitures à l’aéroport', 'رنت كار الرباط · كراء السيارات في المطار', 'Rent Car Rabat · Car rental at the airport'],
 'nav.cars': ['Nos voitures', 'سياراتنا', 'Our cars'], 'nav.terms': ['Conditions', 'الشروط', 'Terms'], 'nav.where': ['Où nous trouver', 'أين نحن', 'Find us'],
 'h1': ['Vos clés vous attendent à l’aéroport.', 'مفاتيحك في انتظارك بالمطار.', 'Your keys are waiting at the airport.'],
 'h.sub': ['Choisissez vos dates, voyez le prix total, réservez sur WhatsApp. Pas de mauvaise surprise au comptoir.', 'اختر التواريخ، شاهد السعر الكامل، واحجز عبر واتساب. بدون مفاجآت عند الاستلام.', 'Choose your dates, see the full price, book on WhatsApp. No surprises at the desk.'],
 's.place': ['Où prendre la voiture ?', 'أين تستلم السيارة؟', 'Where do you pick it up?'], 's.from': ['Départ', 'الاستلام', 'Pick-up'], 's.to': ['Retour', 'الإرجاع', 'Return'], 's.go': ['Voir les voitures', 'شاهد السيارات', 'See the cars'],
 'pl.rba': ['Aéroport Rabat-Salé', 'مطار الرباط سلا', 'Rabat-Salé Airport'], 'pl.agdal': ['Gare Rabat-Agdal', 'محطة الرباط أكدال', 'Rabat-Agdal station'], 'pl.cmn': ['Aéroport Casablanca (+200 MAD)', 'مطار الدار البيضاء (+200 درهم)', 'Casablanca Airport (+MAD 200)'], 'pl.home': ['Livraison à votre adresse (+80 MAD)', 'التوصيل إلى عنوانك (+80 درهم)', 'Delivery to your address (+MAD 80)'],
 'c.title': ['Le prix total, tout de suite', 'السعر الكامل، فوراً', 'The full price, right away'], 'c.all': ['Toutes', 'الكل', 'All'], 'c.auto': ['Automatique', 'أوتوماتيك', 'Automatic'], 'c.city': ['Pour la ville', 'للمدينة', 'City'], 'c.fam': ['En famille', 'للعائلة', 'Family'], 'c.trip': ['Pour l’aventure', 'للمغامرة', 'Road trip'],
 'c.man': ['Manuelle', 'يدوي', 'Manual'], 'c.seats': ['places', 'مقاعد', 'seats'], 'c.bags': ['valises', 'حقائب', 'bags'], 'c.bag1': ['valise', 'حقيبة', 'bag'], 'c.day': ['par jour', 'في اليوم', 'per day'], 'c.pick': ['Choisir', 'اختر', 'Choose'], 'c.on': ['Choisie', 'تم اختيارها', 'Chosen'],
 'c.days': ['{n} jours', '{n} أيام', '{n} days'], 'c.day1': ['1 jour', 'يوم واحد', '1 day'], 'c.save': ['-10 % dès 7 jours, déjà compté', '-10% ابتداءً من 7 أيام، محسوبة', '10% off from 7 days, already counted'],
 'o.title': ['Ajoutez ce qu’il vous faut', 'أضف ما تحتاجه', 'Add what you need'], 'o.seat': ['Siège enfant, 40 MAD par jour', 'مقعد أطفال، 40 درهم في اليوم', 'Child seat, MAD 40 per day'], 'o.drv': ['Deuxième conducteur, 50 MAD par jour', 'سائق ثانٍ، 50 درهم في اليوم', 'Second driver, MAD 50 per day'], 'o.zero': ['Assurance zéro franchise, 90 MAD par jour', 'تأمين بدون اقتطاع، 90 درهم في اليوم', 'Zero-excess insurance, MAD 90 per day'],
 'q.title': ['Ce que vous devez savoir', 'ما يجب أن تعرفه', 'What you need to know'],
 'q1': ['Quels papiers faut-il ?', 'ما الوثائق المطلوبة؟', 'Which papers do I need?'], 'a1': ['Votre permis (2 ans minimum) et votre carte nationale ou passeport. C’est tout.', 'رخصة السياقة (سنتان على الأقل) والبطاقة الوطنية أو جواز السفر. هذا كل شيء.', 'Your licence (held for 2 years or more) and your ID card or passport. That’s all.'],
 'q2': ['Y a-t-il une caution ?', 'هل هناك ضمان؟', 'Is there a deposit?'], 'a2': ['Oui, 3 000 MAD, par carte ou en espèces. Elle est rendue au retour de la voiture. Avec l’assurance zéro franchise, elle descend à 1 000 MAD.', 'نعم، 3000 درهم بالبطاقة أو نقداً، تُرجع عند إعادة السيارة. مع تأمين بدون اقتطاع تنخفض إلى 1000 درهم.', 'Yes, MAD 3,000 by card or cash, returned when you bring the car back. With zero-excess insurance it drops to MAD 1,000.'],
 'q3': ['Et si mon vol a du retard ?', 'وإذا تأخرت رحلتي؟', 'What if my flight is late?'], 'a3': ['Nous suivons votre vol et nous attendons, sans supplément, même la nuit.', 'نتابع رحلتك وننتظرك بدون أي زيادة، حتى في الليل.', 'We follow your flight and wait for you at no extra cost, even at night.'],
 'q4': ['Puis-je annuler ?', 'هل يمكنني الإلغاء؟', 'Can I cancel?'], 'a4': ['Oui, gratuitement jusqu’à 24 h avant le départ.', 'نعم، مجاناً حتى 24 ساعة قبل الاستلام.', 'Yes, free of charge up to 24 hours before pick-up.'],
 'b.send': ['Réserver', 'احجز', 'Book'],
 'm.intro': ['Bonjour Rent Car Rabat, je voudrais réserver une voiture.', 'السلام عليكم رنت كار الرباط، أريد حجز سيارة.', 'Hello Rent Car Rabat, I’d like to book a car.'], 'm.car': ['Voiture', 'السيارة', 'Car'], 'm.place': ['Lieu', 'المكان', 'Place'], 'm.opt': ['Options', 'الإضافات', 'Extras'], 'm.total': ['Total affiché', 'المجموع المعروض', 'Total shown'],
 'wa.hello': ['Bonjour Rent Car Rabat, j’ai une question.', 'السلام عليكم رنت كار الرباط، عندي سؤال.', 'Hello Rent Car Rabat, I have a question.'],
 'info.title': ['À 3 minutes du terminal', 'على بعد 3 دقائق من المطار', '3 minutes from the terminal'], 'info.addrv': ['Aéroport Rabat-Salé, zone de stationnement P1', 'مطار الرباط سلا، موقف P1', 'Rabat-Salé Airport, car park P1'],
 'info.h1': ['Tous les jours : 7 h – 23 h', 'كل الأيام: 7:00 – 23:00', 'Every day: 7 am – 11 pm'], 'info.h2': ['La nuit sur réservation', 'ليلاً بالحجز المسبق', 'At night by reservation'],
 'foot': ['Location de voitures à Rabat et Salé', 'كراء السيارات في الرباط وسلا', 'Car rental in Rabat and Salé'],
 'alt.hero': ['SUV blanc au bord de l’océan au coucher du soleil', 'سيارة بيضاء أمام المحيط عند الغروب', 'White SUV by the ocean at sunset'],
}
BODY = '''
  <section class="hero" id="top"><div class="wrap"><h1 data-split="words">{{h1}}</h1><p class="hero-sub">{{h.sub}}</p></div>
    <div class="wrap stage"><img src="img/hero.jpg" width="1536" height="1024" alt="{{alt.hero}}" fetchpriority="high"><i class="fx glow lamp" data-at=".69,.59,.17" aria-hidden="true"></i><i class="fx glow lamp" data-at=".44,.59,.12" aria-hidden="true"></i>
      <form class="search" data-search><div class="field pl"><label for="pl">{{s.place}}</label><select id="pl"><option value="rba">{{pl.rba}}</option><option value="agdal">{{pl.agdal}}</option><option value="cmn">{{pl.cmn}}</option><option value="home">{{pl.home}}</option></select></div>
        <div class="field"><label for="d1">{{s.from}}</label><input id="d1" type="date"></div><div class="field"><label for="d2">{{s.to}}</label><input id="d2" type="date"></div>
        <button class="btn btn-primary" type="submit">{{s.go}}</button></form></div></section>
  <section class="section" id="voitures"><div class="wrap"><div class="head"><h2>{{c.title}}</h2><p class="lead" data-len></p></div>
    <div class="chips slide" data-filter><button class="chip" type="button" data-v="all">{{c.all}}</button><button class="chip" type="button" data-v="city">{{c.city}}</button><button class="chip" type="button" data-v="fam">{{c.fam}}</button><button class="chip" type="button" data-v="trip">{{c.trip}}</button><button class="chip" type="button" data-v="auto">{{c.auto}}</button></div>
    <div class="cars" data-cars aria-live="polite"></div>
    <fieldset class="opts"><legend>{{o.title}}</legend><label><input type="checkbox" value="seat">{{o.seat}}</label><label><input type="checkbox" value="drv">{{o.drv}}</label><label><input type="checkbox" value="zero">{{o.zero}}</label></fieldset></div></section>
  <section class="section terms" id="conditions"><div class="wrap split2"><h2 class="t2">{{q.title}}</h2><div class="qa"><details open><summary>{{q1}}</summary><p>{{a1}}</p></details><details><summary>{{q2}}</summary><p>{{a2}}</p></details><details><summary>{{q3}}</summary><p>{{a3}}</p></details><details><summary>{{q4}}</summary><p>{{a4}}</p></details></div></div></section>'''
AFTER = '<div class="bar" data-bar><div class="bar-in"><div><small data-bar-t></small><b data-bar-p></b></div><button class="btn btn-wa" type="button" data-book>{I:wa}{{b.send}}</button></div></div>'
CSS = '''
:root{--bg:#F3F1EE;--bg2:#E9E6E1;--card:#FFFFFF;--ink:#141414;--muted:#5E5A55;--line:rgba(20,20,20,.14);--accent:#141414;--accent-ink:#FF8A1F;--gold:#D45F00;--r:26px;--ri:14px;
  --font-head:"Red Hat Display",system-ui,sans-serif;--font-body:"Red Hat Text",system-ui,sans-serif}
h1,h2,h3{font-weight:900;letter-spacing:-.035em;line-height:1.02}
.brand{font-weight:900;font-size:1.15rem;letter-spacing:-.02em}
.site-header{--bg:#FF7A00;--line:rgba(20,20,20,.18);--gold:#141414;--muted:#2A2119;background:#FF7A00}
.site-header .langs button[aria-pressed=true]{color:#FF7A00}
.hero{overflow-x:clip;background:linear-gradient(#FF7A00 0 calc(100% - 170px),var(--bg) 0);padding-top:clamp(28px,5vw,60px)}
h1{font-size:clamp(2.6rem,7.4vw,6rem);max-width:12ch}
[dir=rtl] h1{font-size:clamp(2.2rem,5.4vw,4.4rem);line-height:1.3;max-width:16ch}
.hero-sub{max-width:46ch;margin-top:18px;font-size:1.12rem;color:#2A1A08;font-weight:500}
.stage{margin-top:clamp(24px,4vw,44px);position:relative}
.lamp{--fx:#FFF1D0;--t:3.4s;z-index:1;animation:lampOn 1.1s 1.5s backwards!important}@keyframes lampOn{0%,24%,40%{opacity:0}12%,32%{opacity:1}}
.stage>img{display:block;width:100%;aspect-ratio:16/11;object-fit:cover;object-position:80% 65%;border-radius:var(--r);animation:slideCar 1.3s var(--ease) .2s backwards}
@keyframes slideCar{from{transform:translateX(calc(var(--dir)*14%));opacity:0}}
.search{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:-46px 12px 0;padding:18px;border-radius:22px;background:var(--card);box-shadow:0 24px 50px -28px rgba(20,20,20,.5)}
.search>*{min-width:0}.search .pl,.search .btn{grid-column:1/-1}
.field input,.field select{background:var(--bg);border-color:transparent;font-weight:600;text-overflow:ellipsis}
.search .btn{border-radius:14px;color:#fff}
@media (min-width:860px){.hero{display:grid;padding-top:0;background:linear-gradient(#FF7A00 0 60%,var(--bg) 0)}.hero>.wrap{grid-area:1/1}.hero>.wrap:first-child{position:relative;z-index:2;padding:clamp(40px,6vw,84px) clamp(32px,4vw,64px) 0;align-self:start}
.stage{margin-top:0;position:relative}.stage>img{aspect-ratio:auto;height:min(calc(100svh - 150px),680px);object-position:100% 72%}
.stage::before{content:"";position:absolute;inset:0 0 auto;height:min(calc(100svh - 150px),680px);border-radius:var(--r);background:linear-gradient(100deg,#FF7A00 12%,rgba(255,122,0,.55) 44%,transparent 66%);z-index:1}
[dir=rtl] .stage>img{transform:scaleX(-1);animation:none}[dir=rtl] .stage::before{background:linear-gradient(-100deg,#FF7A00 12%,rgba(255,122,0,.55) 44%,transparent 66%)}
h1{font-size:clamp(2.8rem,5.6vw,5.2rem);max-width:9.5ch}[dir=rtl] h1{font-size:clamp(2.4rem,4.4vw,4rem);max-width:11ch}.hero-sub{max-width:34ch}.search{z-index:3}
.search{grid-template-columns:1.6fr 1fr 1fr auto;align-items:end;margin:-54px auto 0;width:min(1000px,94%);padding:22px}.search .pl,.search .btn{grid-column:auto}}
.chip[aria-pressed=true]{color:#fff}
.cars{display:grid;gap:16px;margin-top:22px}
@media (min-width:640px){.cars{grid-template-columns:1fr 1fr}}@media (min-width:980px){.cars{grid-template-columns:repeat(3,1fr)}}
.car{position:relative;display:grid;grid-template-rows:auto 1fr;border-radius:var(--r);background:var(--card);overflow:hidden;box-shadow:0 0 0 1px var(--line);transition:box-shadow .3s;animation:rise .55s var(--ease) backwards}
.car.is-on{box-shadow:0 0 0 3px #FF7A00}
.car figure{margin:0;overflow:hidden;background:#EFEFEF}
.car img{width:100%;aspect-ratio:16/11;object-fit:cover;transition:transform .7s var(--ease)}
@media (hover:hover){.car:hover img{transform:translateX(calc(var(--dir)*-2.5%)) scale(1.03)}}
.car>div{padding:18px 20px 20px;display:grid;gap:14px;align-content:space-between}
.car h3{font-size:1.4rem}
.car ul{display:flex;flex-wrap:wrap;gap:6px 14px;list-style:none;margin:8px 0 0;padding:0;font-size:.92rem;color:var(--muted)}
.car li{display:flex;align-items:center;gap:5px}.car li svg{width:17px;height:17px}
.buy{display:flex;align-items:end;justify-content:space-between;gap:12px}
.buy b{display:block;font:900 1.75rem/1 var(--font-head);letter-spacing:-.03em;white-space:nowrap}.buy small{color:var(--muted)}
.buy .btn{padding-inline:20px;color:#fff}.car.is-on .btn{background:#FF7A00;color:#141414}
.opts{border:0;margin:26px 0 0;padding:0;display:grid;gap:10px}.opts legend{font:900 1.3rem/1.2 var(--font-head);margin-bottom:12px}
.opts label{display:flex;align-items:center;gap:12px;min-height:52px;padding:10px 18px;border-radius:14px;background:var(--card);cursor:pointer}
.opts label:has(:checked){box-shadow:0 0 0 2px #FF7A00}.opts input{width:20px;height:20px;accent-color:#D45F00;flex:none}
@media (min-width:860px){.opts{grid-template-columns:repeat(3,1fr)}.opts legend{grid-column:1/-1}}
.terms{background:#141414;color:#fff;--muted:#C9C4BD;--line:rgba(255,255,255,.18)}
.terms .split2{align-items:start}
.qa details{border-bottom:1px solid var(--line)}.qa summary{padding:20px 0;font:700 1.2rem/1.3 var(--font-head);cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px}
.qa summary::-webkit-details-marker{display:none}.qa summary::after{content:"+";color:#FF7A00;font-size:1.6rem;line-height:1;transition:transform .3s}.qa details[open] summary::after{transform:rotate(45deg)}
.qa p{color:var(--muted);padding-bottom:22px;max-width:56ch}
'''
JS = r'''
(function () {
  var D = window.DEMO, K = window.KIT, $ = K.$, esc = K.esc, L = K.L;
  var CARS = [
    { i: 1, n: ['La citadine', 'سيارة المدينة', 'The city car'], p: 250, s: 5, b: 1, g: ['city'] },
    { i: 2, n: ['La berline', 'السيدان', 'The sedan'], p: 320, s: 5, b: 2, g: ['city', 'fam'] },
    { i: 3, n: ['Le SUV compact', 'رباعية مدمجة', 'The compact SUV'], p: 450, s: 5, b: 3, a: 1, g: ['fam', 'trip'] },
    { i: 4, n: ['Le grand 4x4', 'الدفع الرباعي', 'The big 4x4'], p: 900, s: 5, b: 4, a: 1, g: ['trip'] },
    { i: 5, n: ['Le van 7 places', 'فان 7 مقاعد', 'The 7-seat van'], p: 650, s: 7, b: 4, g: ['fam', 'trip'] },
    { i: 6, n: ['La berline de luxe', 'سيدان فاخرة', 'The luxury sedan'], p: 1100, s: 5, b: 3, a: 1, g: ['city'] }];
  var FEE = { rba: 0, agdal: 0, cmn: 200, home: 80 }, OPT = { seat: 40, drv: 50, zero: 90 };
  var show = 'all', car = null, d1 = $('#d1'), d2 = $('#d2'), pl = $('#pl');
  d1.min = K.iso(K.plus(0)); d1.value = K.iso(K.plus(1)); d2.value = K.iso(K.plus(4));
  function days() { return Math.max(1, Math.round((new Date(d2.value) - new Date(d1.value)) / 864e5) || 1); }
  function opts() { return K.$all('.opts :checked').map(function (x) { return x.value; }); }
  function base(c) { var n = days(); return c.p * n * (n >= 7 ? .9 : 1); }
  function total(c) { return base(c) + FEE[pl.value] + opts().reduce(function (a, o) { return a + OPT[o] * days(); }, 0); }
  function len() { var n = days(); return n === 1 ? D.t('c.day1') : K.fill(D.t('c.days'), { n: n }); }
  function li(ic, t) { return '<li><svg aria-hidden="true"><use href="#' + ic + '"/></svg>' + esc(t) + '</li>'; }
  function draw(still) {
    var n = days(), o = { day: 'numeric', month: 'long' };
    $('[data-len]').textContent = K.day(d1.value, o) + ' – ' + K.day(d2.value, o) + ' (' + len() + ')' + (n >= 7 ? '. ' + D.t('c.save') : '');
    $('[data-cars]').innerHTML = CARS.filter(function (c) { return show === 'all' || (show === 'auto' ? c.a : c.g.indexOf(show) > -1); }).map(function (c, i) {
      var on = car === c.i;
      return '<article class="car' + (on ? ' is-on' : '') + '" style="' + (still ? 'animation:none' : 'animation-delay:' + i * 60 + 'ms') + '"><figure><img src="img/car' + c.i + '.jpg" alt="' + esc(L(c.n)) + '" loading="lazy" width="512" height="352"></figure><div><div><h3>' + esc(L(c.n)) + '</h3><ul>' +
        li('seat', c.s + ' ' + D.t('c.seats')) + li('bag', c.b + ' ' + D.t(c.b > 1 ? 'c.bags' : 'c.bag1')) + li('gear', D.t(c.a ? 'c.auto' : 'c.man')) + '</ul></div><div class="buy"><div><b>' + K.mad(base(c)) + '</b><small>' + esc(len()) + ', ' + K.mad(c.p) + ' ' + esc(D.t('c.day')) + '</small></div><button type="button" class="btn btn-primary" data-car="' + c.i + '" aria-pressed="' + on + '">' + esc(D.t(on ? 'c.on' : 'c.pick')) + '</button></div></div></article>';
    }).join(''); bar();
  }
  function cur() { return CARS.filter(function (c) { return c.i === car; })[0]; }
  function bar() { var c = cur(); $('[data-bar]').classList.toggle('is-on', !!c); if (!c) return; $('[data-bar-t]').textContent = L(c.n) + ', ' + len(); K.roll($('[data-bar-p]'), total(c)); }
  $('[data-cars]').addEventListener('click', function (e) { var b = e.target.closest('[data-car]'); if (!b) return; car = car === +b.dataset.car ? null : +b.dataset.car; draw(1); $('[data-car="' + b.dataset.car + '"]').focus(); });
  K.pick($('[data-filter]'), show, function (v) { show = v; draw(); });
  function dates() { if (!d1.value) d1.value = K.iso(K.plus(1)); var m = new Date(d1.value + 'T12:00'); m.setDate(m.getDate() + 1); d2.min = K.iso(m); if (!d2.value || d2.value < d2.min) d2.value = d2.min; draw(1); }
  d1.addEventListener('change', dates); d2.addEventListener('change', dates); pl.addEventListener('change', bar); $('.opts').addEventListener('change', bar);
  $('[data-search]').addEventListener('submit', function (e) { e.preventDefault(); $('#voitures').scrollIntoView(); });
  $('[data-book]').addEventListener('click', function () {
    var c = cur(), o = opts();
    K.send([D.t('m.intro'), '', D.t('m.car') + ' : ' + L(c.n), D.t('m.place') + ' : ' + D.t('pl.' + pl.value), D.t('s.from') + ' : ' + K.day(d1.value), D.t('s.to') + ' : ' + K.day(d2.value), o.length ? D.t('m.opt') + ' : ' + o.map(function (x) { return D.t('o.' + x).split(/[,،]/)[0]; }).join(', ') : null, D.t('m.total') + ' : ' + K.mad(total(c))]);
  });
  D.onLang = function () { draw(1); };
})();
'''
