META = dict(name='Al Wafa', theme='#FFE9A8', map='Rue Oued Fes, Agdal, Rabat',
  desc='Al Wafa, boulangerie et pâtisserie à Agdal, Rabat. Commandez votre pain et vos viennoiseries sur WhatsApp, retirez-les chauds.',
  fonts='family=Young+Serif&family=Figtree:wght@400;500;600;700',
  logo='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 20C4 11 10 7 16 7s12 4 12 13c0 3-2 4-4 4H8c-2 0-4-1-4-4z" fill="currentColor"/><path d="m11 12 2.500 5M16 11l1.500 6M21 12.500l.5 4.500" stroke="#FFE9A8" stroke-width="1.800" stroke-linecap="round"/></svg>',
  icon='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#FFE9A8"/><path d="M5 20c0-8 5-12 11-12s11 4 11 12c0 3-2 4-4 4H9c-2 0-4-1-4-4z" fill="#A34E12"/></svg>',
  nav=[('commander', 'nav.shop'), ('fournees', 'nav.oven'), ('fetes', 'nav.party'), ('infos', 'nav.where')])
T = {
 'meta.title': ['Al Wafa · Boulangerie à Agdal, Rabat', 'الوفاء · مخبزة في أكدال، الرباط', 'Al Wafa · Bakery in Agdal, Rabat'],
 'nav.shop': ['Commander', 'اطلب', 'Order'], 'nav.oven': ['Les fournées', 'مواعيد الخبز', 'Baking times'], 'nav.party': ['Fêtes', 'المناسبات', 'Events'], 'nav.where': ['La boutique', 'المحل', 'The shop'],
 'h1': ['Pain chaud dès 6 h.', 'خبز ساخن منذ السادسة.', 'Warm bread from 6 am.'],
 'h.sub': ['Msemen, croissants et pain de campagne, pétris ici chaque nuit. Commandez sur WhatsApp, passez les prendre encore chauds.', 'مسمن وكرواسون وخبز بلدي، نعجنه هنا كل ليلة. اطلب عبر واتساب وخذه وهو ساخن.', 'Msemen, croissants and country bread, kneaded here every night. Order on WhatsApp and collect it still warm.'],
 'h.cta': ['Remplir mon panier', 'املأ سلتي', 'Fill my basket'],
 'n.next': ['Prochaine fournée', 'الخبزة القادمة', 'Next out of the oven'], 'n.in': ['dans {t}', 'بعد {t}', 'in {t}'], 'n.tom': ['demain', 'غداً', 'tomorrow'], 'n.min': ['{n} min', '{n} دقيقة', '{n} min'],
 's.title': ['Qu’est-ce qui vous ferait plaisir ?', 'ماذا تشتهي اليوم؟', 'What would you like today?'], 's.lead': ['Ajoutez, puis envoyez. Vous payez sur place, en retirant.', 'أضف ثم أرسل. الأداء عند الاستلام في المحل.', 'Add, then send. You pay in the shop when you collect.'],
 's.add': ['Ajouter', 'أضف', 'Add'], 's.less': ['Retirer un', 'أنقص واحداً', 'Remove one'], 's.more': ['Ajouter un', 'أضف واحداً', 'Add one'],
 'p.when': ['Je passe à', 'سأمر على الساعة', 'I’ll come at'], 'p.send': ['Commander', 'اطلب', 'Order'], 'p.item': ['1 article', 'منتج واحد', '1 item'], 'p.items': ['{n} articles', '{n} منتجات', '{n} items'],
 'o.title': ['Le four ne dort presque jamais', 'الفرن لا ينام تقريباً', 'The oven hardly ever sleeps'], 'o.lead': ['Venez à ces heures-là : tout sort à l’instant.', 'تعال في هذه الأوقات: كل شيء يخرج للتو.', 'Come at these times: everything is just out.'],
 'o1': ['Pain de campagne et baguettes', 'الخبز البلدي والباغيت', 'Country bread and baguettes'], 'o2': ['Croissants, msemen et baghrir', 'كرواسون ومسمن وبغرير', 'Croissants, msemen and baghrir'], 'o3': ['Baguettes pour le déjeuner', 'باغيت للغداء', 'Baguettes for lunch'], 'o4': ['Goûter : croissants et msemen', 'لمجة العصر: كرواسون ومسمن', 'Afternoon croissants and msemen'], 'o5': ['Dernière fournée de pain', 'آخر خبزة في اليوم', 'Last bread of the day'],
 'f.title': ['Mariage, aqiqah, réunion ? On s’en occupe.', 'عرس أو عقيقة أو اجتماع؟ نتكلف بكل شيء.', 'Wedding, aqiqah, meeting? We’ll handle it.'], 'f.lead': ['Plateaux de gâteaux marocains, viennoiseries et pains, livrés à Rabat, Salé et Témara. Dites-nous la date et le nombre d’invités.', 'أطباق الحلويات المغربية والمعجنات والخبز، مع التوصيل إلى الرباط وسلا وتمارة. أخبرنا بالتاريخ وعدد الضيوف.', 'Platters of Moroccan pastries, viennoiseries and breads, delivered in Rabat, Salé and Témara. Tell us the date and number of guests.'],
 'f.date': ['Date de la fête', 'تاريخ المناسبة', 'Event date'], 'f.guests': ['Invités', 'عدد الضيوف', 'Guests'], 'f.quote': ['Il faut compter environ', 'التكلفة التقريبية', 'Expect around'], 'f.err': ['Choisissez une date.', 'اختر تاريخاً.', 'Please choose a date.'], 'f.ask': ['Demander un devis', 'اطلب عرض سعر', 'Ask for a quote'],
 'm.order': ['Bonjour Al Wafa, voici ma commande :', 'السلام عليكم الوفاء، هذه طلبيتي:', 'Hello Al Wafa, here is my order:'], 'm.total': ['Total', 'المجموع', 'Total'], 'm.party': ['Bonjour Al Wafa, je voudrais un devis pour une fête.', 'السلام عليكم الوفاء، أريد عرض سعر لمناسبة.', 'Hello Al Wafa, I’d like a quote for an event.'],
 'wa.hello': ['Bonjour Al Wafa, j’ai une question.', 'السلام عليكم الوفاء، عندي سؤال.', 'Hello Al Wafa, I have a question.'],
 'info.title': ['Suivez l’odeur du pain', 'اتبع رائحة الخبز', 'Follow the smell of bread'], 'info.addrv': ['Rue Oued Fès, Agdal, Rabat', 'زنقة واد فاس، أكدال، الرباط', 'Rue Oued Fès, Agdal, Rabat'], 'info.h1': ['Tous les jours : 6 h – 21 h', 'كل الأيام: 6:00 – 21:00', 'Every day: 6 am – 9 pm'], 'info.h2': ['Vendredi : pause de 12 h 30 à 14 h 30', 'الجمعة: توقف من 12:30 إلى 14:30', 'Friday: closed 12:30 to 2:30 pm'],
 'foot': ['Boulangerie et pâtisserie à Agdal, Rabat', 'مخبزة وحلويات في أكدال، الرباط', 'Bakery and pastry shop in Agdal, Rabat'],
 'alt.hero': ['Pain de campagne, croissants, msemen et baghrir sur une table farinée', 'خبز بلدي وكرواسون ومسمن وبغرير على طاولة', 'Country loaf, croissants, msemen and baghrir on a floured table'],
}
BODY = '''
  <section class="hero" id="top"><div class="wrap hero-in"><div class="hero-t"><h1 data-split="words">{{h1}}</h1><p class="hero-sub">{{h.sub}}</p><a class="btn btn-primary" href="#commander">{{h.cta}}</a></div>
    <figure class="loaf"><img src="img/hero.jpg" width="1536" height="1024" alt="{{alt.hero}}" fetchpriority="high"><span class="steam" data-loop aria-hidden="true"><i></i><i></i><i></i></span><figcaption class="oven"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20"/><circle class="oven-p" cx="24" cy="24" r="20" pathLength="100"/></svg><span>{{n.next}}<b data-next></b><small data-in></small></span></figcaption></figure></div></section>
  <section class="section" id="commander"><div class="wrap"><div class="head"><h2>{{s.title}}</h2><p class="lead">{{s.lead}}</p></div><div class="goods" data-goods></div></div></section>
  <section class="section ovens" id="fournees"><div class="wrap split2"><div><h2 class="t2">{{o.title}}</h2><p class="lead">{{o.lead}}</p></div>
    <ol class="times" data-stagger data-times><li data-m="360"><time></time>{{o1}}</li><li data-m="450"><time></time>{{o2}}</li><li data-m="690"><time></time>{{o3}}</li><li data-m="960"><time></time>{{o4}}</li><li data-m="1110"><time></time>{{o5}}</li></ol></div></section>
  <section class="section" id="fetes"><div class="wrap split2"><div class="reveal"><img class="tray" src="img/corne.jpg" width="504" height="504" loading="lazy" alt=""></div>
    <div><h2 class="t2">{{f.title}}</h2><p class="lead">{{f.lead}}</p><form class="form" data-form novalidate><div class="field"><label for="fd">{{f.date}}</label><input id="fd" type="date"></div><div class="field"><label for="fg"><span data-i18n="f.guests">Invités</span> : <b data-g>50</b></label><input id="fg" type="range" min="10" max="300" step="10" value="50"></div><p class="quote">{{f.quote}} <b data-q></b></p><p class="form-error" role="alert"></p><button class="btn btn-wa" type="submit">{I:wa}{{f.ask}}</button></form></div></div></section>'''
AFTER = '<div class="bar" data-bar><div class="bar-in"><div><small data-bar-t></small><b data-bar-p></b></div><label class="when">{{p.when}}<select data-time></select></label><button class="btn btn-wa" type="button" data-send>{I:wa}{{p.send}}</button></div></div>'
CSS = '''
:root{--bg:#FFF9EA;--bg2:#FFE9A8;--card:#FFFFFF;--ink:#3B1D0A;--muted:#7A5A41;--line:rgba(59,29,10,.15);--accent:#A34E12;--accent-ink:#FFF9EA;--gold:#A34E12;--r:28px;--ri:14px;
  --font-head:"Young Serif",Georgia,serif;--font-body:Figtree,system-ui,sans-serif}
h1,h2,h3,.brand{font-weight:400;letter-spacing:-.02em}
.site-header{background:color-mix(in srgb,#FFE9A8 88%,transparent)}
.hero{background:#FFE9A8;overflow:hidden;padding-bottom:0}
.hero-in{display:grid;gap:34px;padding-top:clamp(26px,5vw,64px)}
.hero-in>*{min-width:0}
h1{font-size:clamp(3.4rem,11vw,7.2rem);line-height:.96}
[dir=rtl] h1{font-size:clamp(2.6rem,7vw,5rem);line-height:1.35}
.hero-sub{max-width:42ch;margin:20px 0 26px;font-size:1.12rem;color:#5E3A1F}
.loaf{position:relative;margin:0 calc(50% - 50vw) 0}
.loaf img{width:100%;aspect-ratio:4/3;object-fit:cover;object-position:72% 50%;border-radius:50% 50% 0 0/22% 22% 0 0}
.steam{position:absolute;left:44%;top:4%;width:34%;height:52%;pointer-events:none}.steam i{position:absolute;bottom:0;left:calc(18% + var(--n,0)*26%);width:30%;height:78%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.8),transparent);filter:blur(10px);animation:steam 6.5s ease-in-out infinite}.steam i:nth-child(2){--n:1;animation-delay:-2.2s}.steam i:nth-child(3){--n:2;animation-delay:-4.4s}@keyframes steam{0%{opacity:0;transform:translateY(26%) scaleX(.6)}40%{opacity:.95}100%{opacity:0;transform:translateY(-34%) translateX(12%) scaleX(1.3)}}
.oven{position:absolute;inset-inline-start:20px;bottom:20px;display:flex;align-items:center;gap:14px;padding:12px 20px 12px 12px;border-radius:999px;background:#FFF9EA;box-shadow:0 18px 40px -18px rgba(59,29,10,.6);animation:popIn .7s var(--ease-spring) 1s backwards}
[dir=rtl] .oven{padding:12px 12px 12px 20px}
.oven svg{width:54px;height:54px;flex:none;transform:rotate(-90deg)}.oven circle{fill:none;stroke:#FFE9A8;stroke-width:7}.oven .oven-p{stroke:#E2701A;stroke-linecap:round;stroke-dasharray:var(--done,60) 100;transition:stroke-dasharray 1.2s var(--ease)}
.oven span{display:grid;line-height:1.3;font-size:.88rem;color:var(--muted)}.oven b{color:var(--ink);font-size:1.05rem}.oven small{font-size:.88rem}
@media (min-width:900px){.hero-in{grid-template-columns:1fr 1.12fr;align-items:center;gap:50px;padding-top:0}.hero-t{padding-block:70px}.loaf{margin:0 calc((100vw - min(1120px,100vw - 40px))/-2) 0 0}[dir=rtl] .loaf{margin:0 0 0 calc((100vw - min(1120px,100vw - 40px))/-2)}.loaf img{aspect-ratio:auto;height:min(calc(100svh - 64px),760px);border-radius:0;border-start-start-radius:46% 50%;border-end-start-radius:46% 50%}.oven{inset-inline-start:12%;bottom:36px}}
.goods{display:grid;grid-template-columns:1fr 1fr;gap:26px 14px}
@media (min-width:860px){.goods{grid-template-columns:repeat(3,1fr);gap:44px 28px}}
.good{display:grid;gap:12px;align-content:start}
.good figure{position:relative;margin:0;border-radius:24px;overflow:hidden}
.good img{width:100%;aspect-ratio:1;object-fit:cover;transition:transform .7s var(--ease)}@media (hover:hover){.good:hover img{transform:scale(1.05) rotate(-1deg)}}
.good h3{font-size:clamp(1.12rem,2.6vw,1.6rem);line-height:1.15}.good p{color:var(--muted);font-size:.95rem;margin-top:3px}
.good .b{font-weight:700;font-size:1.05rem;white-space:nowrap}
.qty{position:absolute;inset:auto 10px 10px;display:flex;justify-content:flex-end}
.qty>button,.qty>div{min-height:46px;border-radius:999px;border:0;background:#FFF9EA;color:var(--ink);font-weight:700;box-shadow:0 10px 24px -12px rgba(59,29,10,.7)}
.qty>button{padding:8px 20px;cursor:pointer;transition:background .2s,color .2s}.qty>button:hover{background:var(--accent);color:#fff}
.qty>div{display:flex;align-items:center;background:var(--accent);color:#fff}.qty>div button{width:44px;height:46px;border:0;background:none;color:#fff;font-size:1.35rem;cursor:pointer}.qty output{min-width:24px;text-align:center}
.ovens{background:#3B1D0A;color:#FFF9EA;--muted:#DDBE9F;--line:rgba(255,233,168,.2);--gold:#FFC44D}.ovens .lead{margin-top:14px}
.times{list-style:none;margin:0;padding:0}.times li{display:flex;align-items:baseline;gap:22px;padding:18px 0;border-bottom:1px solid var(--line);font-size:1.08rem}
.times time{font:400 1.7rem/1 var(--font-head);min-width:5.200ch;color:#FFC44D;white-space:nowrap}
.times li.past{color:var(--muted)}.times li.past time{color:inherit;opacity:.65}.times li.soon{background:linear-gradient(90deg,transparent,rgba(255,196,77,.14),transparent)}
.tray{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:50%;max-width:460px;margin-inline:auto}
#fetes .form{margin-top:24px}#fetes .lead{margin-top:14px}
.field input[type=range]{padding:0;border:0;min-height:34px;background:none;accent-color:var(--accent);box-shadow:none}
.quote b{font:400 1.6rem/1.2 var(--font-head);white-space:nowrap}
.when{display:grid;font-size:.82rem;color:var(--muted)}.when select{border:0;background:none;font-weight:700;color:var(--ink);font-size:16px;padding:0;min-height:28px}
@media (max-width:520px){.bar-in{gap:10px}.bar .btn{padding-inline:16px}}
'''
JS = r'''
(function () {
  var D = window.DEMO, K = window.KIT, $ = K.$, esc = K.esc, L = K.L;
  var G = [
    { k: 'pain', n: ['Pain de campagne', 'خبز بلدي', 'Country loaf'], d: ['Au levain, cuit sur pierre, 800 g', 'بالخميرة البلدية، 800 غ', 'Sourdough, stone-baked, 800 g'], p: 18 },
    { k: 'croissant', n: ['Croissant au beurre', 'كرواسون بالزبدة', 'Butter croissant'], d: ['Feuilleté pendant trois jours', 'مورق على ثلاثة أيام', 'Folded over three days'], p: 7 },
    { k: 'msemen', n: ['Msemen', 'مسمن', 'Msemen'], d: ['Croustillant, à la plancha', 'مقرمش على الصاج', 'Crisp, off the griddle'], p: 5 },
    { k: 'baguette', n: ['Baguette', 'باغيت', 'Baguette'], d: ['Croûte fine, mie légère', 'قشرة رقيقة ولب خفيف', 'Thin crust, light crumb'], p: 4 },
    { k: 'baghrir', n: ['Baghrir au miel', 'بغرير بالعسل', 'Baghrir with honey'], d: ['Les 4, miel d’oranger', '4 قطع مع عسل الليمون', 'Set of 4, orange-blossom honey'], p: 20 },
    { k: 'corne', n: ['Cornes de gazelle', 'كعب الغزال', 'Gazelle horns'], d: ['Amande et fleur d’oranger, 250 g', 'لوز وماء الزهر، 250 غ', 'Almond and orange blossom, 250 g'], p: 60 }];
  var OV = [[360, 'o1'], [450, 'o2'], [690, 'o3'], [960, 'o4'], [1110, 'o5']], cart = {}, sel = $('[data-time]');
  function mins() { var n = K.now(); return n.getHours() * 60 + n.getMinutes(); }
  function oven() {
    var m = mins(), nx = OV.filter(function (o) { return o[0] > m; })[0], left = nx ? nx[0] - m : 1440 - m + 360, prev = nx ? (OV[OV.indexOf(nx) - 1] || [-330])[0] : 1110;
    $('[data-next]').textContent = K.hm((nx || OV[0])[0]) + (nx ? '' : ', ' + D.t('n.tom'));
    $('[data-in]').textContent = K.fill(D.t('n.in'), { t: left < 60 ? K.fill(D.t('n.min'), { n: left }) : K.hm(left) });
    $('.oven').style.setProperty('--done', Math.max(4, 100 * (1 - left / (left + (nx ? m : m + 0) - prev))));
    K.$all('[data-times] li').forEach(function (li) { var v = +li.dataset.m; $('time', li).textContent = K.hm(v); li.classList.toggle('past', v <= m); li.classList.toggle('soon', !!nx && nx[0] === v); });
  }
  function qty(g) { var n = cart[g.k] || 0; return n ? '<div><button type="button" data-q="-1" aria-label="' + esc(D.t('s.less')) + '">−</button><output>' + n + '</output><button type="button" data-q="1" aria-label="' + esc(D.t('s.more')) + '">+</button></div>' : '<button type="button" data-q="1" aria-label="' + esc(D.t('s.add') + ' ' + L(g.n)) + '">' + esc(D.t('s.add')) + '</button>'; }
  function goods() { $('[data-goods]').innerHTML = G.map(function (g) { return '<article class="good" data-g="' + g.k + '"><figure><img src="img/' + g.k + '.jpg" alt="" loading="lazy" width="504" height="504"><div class="qty">' + qty(g) + '</div></figure><div><h3>' + esc(L(g.n)) + '</h3><p>' + esc(L(g.d)) + '</p></div><span class="b">' + K.mad(g.p) + '</span></article>'; }).join(''); }
  function sum() { return G.reduce(function (a, g) { return a + (cart[g.k] || 0) * g.p; }, 0); }
  function bar() { var n = G.reduce(function (a, g) { return a + (cart[g.k] || 0); }, 0); $('[data-bar]').classList.toggle('is-on', n > 0); if (!n) return; $('[data-bar-t]').textContent = n === 1 ? D.t('p.item') : K.fill(D.t('p.items'), { n: n }); K.roll($('[data-bar-p]'), sum()); }
  function times() { // every half hour, at least 30 minutes from now, until closing; then tomorrow morning
    var m = Math.max(390, Math.ceil((mins() + 30) / 30) * 30), tom = m > 1230, h = '', v = sel.value; if (tom) m = 390;
    for (; m <= 1230; m += 30) h += '<option value="' + (tom ? 't' : 'd') + m + '">' + K.hm(m) + (tom ? ' (' + esc(D.t('n.tom')) + ')' : '') + '</option>';
    sel.innerHTML = h; if (v && $('option[value="' + v + '"]', sel)) sel.value = v;
  }
  $('[data-goods]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-q]'); if (!b) return; var a = b.closest('[data-g]'), g = G.filter(function (x) { return x.k === a.dataset.g; })[0];
    cart[g.k] = Math.max(0, Math.min(99, (cart[g.k] || 0) + +b.dataset.q)); $('.qty', a).innerHTML = qty(g); D.bump($('output', a)); bar(); var f = K.$all('.qty button', a); f[f.length - 1].focus({ preventScroll: true });
  });
  $('[data-send]').addEventListener('click', function () { K.send([D.t('m.order'), ''].concat(G.filter(function (g) { return cart[g.k]; }).map(function (g) { return cart[g.k] + ' × ' + L(g.n) + ' (' + K.mad(cart[g.k] * g.p) + ')'; }), ['', D.t('m.total') + ' : ' + K.mad(sum()), D.t('p.when') + ' ' + sel.options[sel.selectedIndex].text])); });
  var fg = $('#fg'), fd = $('#fd'), er = $('.form-error'); fd.min = K.iso(K.plus(2));
  function party() { $('[data-g=""], label [data-g]').textContent = fg.value; $('[data-q=""], .quote [data-q]').textContent = K.mad(fg.value * 35); }
  fg.addEventListener('input', party);
  $('[data-form]').addEventListener('submit', function (e) { e.preventDefault(); er.textContent = fd.value ? '' : D.t('f.err'); if (!fd.value) return fd.focus(); K.send([D.t('m.party'), '', D.t('m.date') + ' : ' + K.day(fd.value), D.t('f.guests') + ' : ' + fg.value]); });
  setInterval(oven, 30000);
  D.onLang = function () { oven(); goods(); times(); bar(); party(); };
})();
'''
