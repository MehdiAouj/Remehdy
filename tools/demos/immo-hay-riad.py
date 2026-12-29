META = dict(name='Immo Hay Riad', theme='#16181D', map='Avenue Annakhil, Hay Riad, Rabat', icons='<symbol id="bed" viewBox="0 0 24 24"><path d="M3 18v-6h18v6M3 15h18M5 12V7h14v5M12 7v5" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round"/></symbol><symbol id="area" viewBox="0 0 24 24"><path d="M4 9V4h5M20 15v5h-5M4 4l16 16" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/></symbol>',
  desc='Immo Hay Riad, agence immobilière à Rabat. Appartements et villas à vendre ou à louer, calcul du crédit et visite sur WhatsApp.',
  fonts='family=Marcellus&family=Manrope:wght@400;500;600;700',
  logo='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 28V12L16 4l12 8v16M12 28V18h8v10" fill="none" stroke="currentColor" stroke-width="2.200"/></svg>',
  icon='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#16181D"/><path d="M7 26V13l9-6 9 6v13M13 26v-8h6v8" fill="none" stroke="#D2B273" stroke-width="2.200"/></svg>',
  nav=[('biens', 'nav.homes'), ('credit', 'nav.loan'), ('vendre', 'nav.sell'), ('infos', 'nav.where')])
T = {
 'meta.title': ['Immo Hay Riad · Agence immobilière à Rabat', 'إيمو حي الرياض · وكالة عقارية بالرباط', 'Immo Hay Riad · Estate agency in Rabat'],
 'nav.homes': ['Nos biens', 'عقاراتنا', 'Homes'], 'nav.loan': ['Mon crédit', 'قرضي', 'My loan'], 'nav.sell': ['Vendre', 'بيع', 'Sell'], 'nav.where': ['L’agence', 'الوكالة', 'The agency'],
 'h1': ['Trouvez le bon logement.', 'اعثر على البيت المناسب.', 'Find the right home.'],
 'k.buy': ['Acheter', 'شراء', 'Buy'], 'k.rent': ['Louer', 'كراء', 'Rent'], 'k.type': ['Type', 'النوع', 'Type'], 'k.any': ['Tous les biens', 'كل العقارات', 'Any home'], 'k.apt': ['Appartement', 'شقة', 'Apartment'], 'k.villa': ['Villa', 'فيلا', 'Villa'], 'k.studio': ['Studio', 'استوديو', 'Studio'],
 'k.zone': ['Quartier', 'الحي', 'Area'], 'k.all': ['Tout Rabat', 'كل الرباط', 'All of Rabat'], 'k.max': ['Budget maximum', 'الميزانية القصوى', 'Maximum budget'],
 'r.0': ['Aucun bien avec ces critères. Élargissez le budget ou le quartier.', 'لا يوجد عقار بهذه المعايير. وسّع الميزانية أو الحي.', 'No home matches. Try a bigger budget or another area.'], 'r.1': ['1 bien pour vous', 'عقار واحد لك', '1 home for you'], 'r.n': ['{n} biens pour vous', '{n} عقارات لك', '{n} homes for you'],
 'r.mo': ['par mois', 'في الشهر', 'per month'], 'r.m2': ['m²', 'م²', 'm²'], 'r.bed': ['ch.', 'غرف', 'bed'], 'r.see': ['Voir le bien', 'شاهد العقار', 'See the home'],
 'd.close': ['Fermer', 'إغلاق', 'Close'], 'd.visit': ['Demander une visite', 'اطلب زيارة', 'Request a visit'], 'd.loan': ['Calculer mon crédit', 'احسب قرضي', 'Work out my loan'],
 'l.title': ['Combien par mois ?', 'كم في الشهر؟', 'How much a month?'], 'l.lead': ['Une estimation pour vous faire une idée. Votre banque fixe le taux définitif.', 'تقدير لتأخذ فكرة. البنك هو من يحدد النسبة النهائية.', 'An estimate to give you an idea. Your bank sets the final rate.'], 'l.price': ['Prix du bien', 'ثمن العقار', 'Home price'], 'l.down': ['Apport', 'التسبيق', 'Deposit'], 'l.years': ['Durée', 'المدة', 'Term'], 'l.y': ['{n} ans', '{n} سنة', '{n} years'], 'l.rate': ['Taux indicatif', 'نسبة تقريبية', 'Indicative rate'], 'l.per': ['par mois', 'في الشهر', 'per month'], 'l.total': ['Montant emprunté', 'المبلغ المقترض', 'Amount borrowed'],
 'v.title': ['Vous vendez ? Commençons par le vrai prix.', 'تريد البيع؟ لنبدأ بالثمن الحقيقي.', 'Selling? Let’s start with the real price.'], 'v.lead': ['Nous visitons, nous comparons avec les ventes du quartier, et vous recevez une estimation écrite sous 48 h. Gratuit, sans engagement.', 'نزور العقار ونقارنه بمبيعات الحي، وتتوصل بتقدير مكتوب خلال 48 ساعة. مجاناً وبدون التزام.', 'We visit, compare with local sales, and send a written valuation within 48 hours. Free, no commitment.'], 'v.size': ['Surface (m²)', 'المساحة (م²)', 'Size (m²)'], 'v.err': ['Indiquez la surface.', 'أدخل المساحة.', 'Please enter the size.'], 'v.send': ['Faire estimer mon bien', 'قدّر ثمن عقاري', 'Value my home'],
 'm.visit': ['Bonjour Immo Hay Riad, je voudrais visiter : {n}, {z} ({p}).', 'السلام عليكم إيمو حي الرياض، أريد زيارة: {n}، {z} ({p}).', 'Hello Immo Hay Riad, I’d like to visit: {n}, {z} ({p}).'], 'm.sell': ['Bonjour Immo Hay Riad, je voudrais faire estimer mon bien.', 'السلام عليكم إيمو حي الرياض، أريد تقدير ثمن عقاري.', 'Hello Immo Hay Riad, I’d like my home valued.'],
 'wa.hello': ['Bonjour Immo Hay Riad, j’ai une question.', 'السلام عليكم إيمو حي الرياض، عندي سؤال.', 'Hello Immo Hay Riad, I have a question.'],
 'info.title': ['Passez prendre un café', 'تفضل عندنا لشرب قهوة', 'Come by for a coffee'], 'info.addrv': ['Avenue Annakhil, Hay Riad, Rabat', 'شارع النخيل، حي الرياض، الرباط', 'Avenue Annakhil, Hay Riad, Rabat'], 'info.h1': ['Lundi au samedi : 9 h – 19 h', 'الاثنين إلى السبت: 9:00 – 19:00', 'Monday to Saturday: 9 am – 7 pm'], 'info.h2': ['Visites le dimanche sur rendez-vous', 'زيارات الأحد بالموعد', 'Sunday visits by appointment'],
 'foot': ['Agence immobilière à Hay Riad, Rabat', 'وكالة عقارية بحي الرياض، الرباط', 'Estate agency in Hay Riad, Rabat'], 'alt.hero': ['Villa moderne avec piscine à la tombée du jour', 'فيلا حديثة مع مسبح عند الغروب', 'Modern villa with a pool at dusk'],
}
BODY = '''
  <section class="hero" id="top"><div class="hf-m"><img class="hero-img" src="img/hero.jpg" width="1536" height="1024" alt="{{alt.hero}}" fetchpriority="high"><i class="fx glow" data-at=".134,.6,.11" aria-hidden="true"></i><i class="fx glow" data-at=".181,.6,.11" style="--t:5.5s" aria-hidden="true"></i><i class="fx glow" data-at=".737,.585,.09" style="--t:6s" aria-hidden="true"></i><i class="fx glow" data-at=".345,.625,.07" aria-hidden="true"></i></div><div class="wrap hero-in"><h1 data-split="words">{{h1}}</h1></div></section>
  <div class="wrap"><form class="find" data-find><div class="mode" data-mode><button type="button" data-v="buy">{{k.buy}}</button><button type="button" data-v="rent">{{k.rent}}</button></div>
    <div class="field"><label for="ty">{{k.type}}</label><select id="ty"><option value="">{{k.any}}</option><option value="apt">{{k.apt}}</option><option value="villa">{{k.villa}}</option><option value="studio">{{k.studio}}</option></select></div>
    <div class="field"><label for="zo">{{k.zone}}</label><select id="zo"></select></div>
    <div class="field"><label for="mx"><span data-i18n="k.max">Budget maximum</span></label><output class="mx" data-mx></output><input id="mx" type="range"></div></form></div>
  <section class="section" id="biens"><div class="wrap"><h2 class="t2" data-n aria-live="polite"></h2><div class="homes" data-homes></div></div></section>
  <section class="section loan" id="credit"><div class="wrap split2"><div><h2 class="t2">{{l.title}}</h2><p class="lead">{{l.lead}}</p><p class="pay"><b data-pay></b><span>{{l.per}}</span></p><p class="lead"><span data-i18n="l.total">Montant emprunté</span> : <b data-sum></b></p></div>
    <div class="form"><div class="field"><label for="lp">{{l.price}}<output data-lp></output></label><input id="lp" type="range" min="400000" max="8000000" step="50000" value="1850000"></div><div class="field"><label for="ld">{{l.down}}<output data-ld></output></label><input id="ld" type="range" min="0" max="80" step="5" value="20"></div><div class="field"><label for="ly">{{l.years}}<output data-ly></output></label><input id="ly" type="range" min="5" max="25" value="20"></div><div class="field"><label for="lr">{{l.rate}}<output data-lr></output></label><input id="lr" type="range" min="3" max="7" step="0.1" value="4.8"></div></div></div></section>
  <section class="section" id="vendre"><div class="wrap split2"><div class="reveal"><h2 class="t2">{{v.title}}</h2><p class="lead">{{v.lead}}</p></div><form class="form" data-form novalidate><div class="two"><div class="field"><label for="vt">{{k.type}}</label><select id="vt"><option value="apt">{{k.apt}}</option><option value="villa">{{k.villa}}</option><option value="studio">{{k.studio}}</option></select></div><div class="field"><label for="vs">{{v.size}}</label><input id="vs" type="number" inputmode="numeric" min="10"></div></div><div class="field"><label for="vz">{{k.zone}}</label><select id="vz"></select></div><div class="field"><label for="vn">{{f.name}}</label><input id="vn" autocomplete="name"></div><p class="form-error" role="alert"></p><button class="btn btn-wa btn-full" type="submit">{I:wa}{{v.send}}</button></form></div></section>'''
AFTER = '<dialog class="home-d" data-dialog></dialog>'
CSS = '''
:root{--bg:#16181D;--bg2:#1E2128;--card:#21242C;--ink:#F3F1EC;--muted:#A9ACB5;--line:rgba(243,241,236,.15);--accent:#D2B273;--accent-ink:#16181D;--gold:#D2B273;--err:#FFA79E;--r:14px;--ri:8px;
  --font-head:Marcellus,Georgia,serif;--font-body:Manrope,system-ui,sans-serif}
h1,h2,h3,.brand{font-weight:400;letter-spacing:-.012em}
.hero{position:relative;isolation:isolate;overflow:hidden;height:min(calc(100svh - 190px),720px);min-height:430px}
.hero .hero-img{position:absolute;inset:0;z-index:-1;width:100%;height:100%;object-fit:cover;object-position:60% 60%;animation:push 10s var(--ease) both}@keyframes push{from{transform:scale(1.14)}}
.hero::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(rgba(22,24,29,.6),transparent 55%,#16181D 99%)}
.hero-in{padding-top:clamp(36px,6vw,72px);text-align:center}
h1{font-size:clamp(2.9rem,8.600vw,7rem);text-shadow:0 4px 40px rgba(10,12,20,.5)}[dir=rtl] h1{font-size:clamp(2.3rem,6vw,4.800rem);line-height:1.4}
.find{position:relative;z-index:3;display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:-84px;padding:18px;border-radius:18px;background:var(--card);border:1px solid var(--line);box-shadow:0 30px 60px -30px #000}
.find>*{min-width:0}.mode,.find .field:last-child{grid-column:1/-1}
.mode{display:grid;grid-template-columns:1fr 1fr;padding:4px;border-radius:10px;background:var(--bg)}.mode button{min-height:46px;border:0;border-radius:8px;background:none;font-weight:700;color:var(--muted);cursor:pointer;transition:background .25s,color .25s}.mode button[aria-pressed=true]{background:var(--gold);color:#16181D}
.find .field:last-child{grid-template-columns:1fr auto;align-items:center}.find input[type=range]{grid-column:1/-1}.mx{font-weight:700}
input[type=range]{padding:0!important;border:0!important;background:none!important;min-height:30px!important;box-shadow:none!important;accent-color:var(--gold)}
.field select{background-color:var(--bg)}
@media (min-width:900px){.find{grid-template-columns:220px 1fr 1fr 1.5fr;gap:22px;padding:24px;align-items:end;margin-top:-64px}.mode,.find .field:last-child{grid-column:auto}}
.homes{display:grid;gap:26px 20px;margin-top:32px}@media (min-width:640px){.homes{grid-template-columns:1fr 1fr}}@media (min-width:1000px){.homes{grid-template-columns:repeat(3,1fr)}}
.home{border:0;padding:0;background:none;text-align:start;cursor:pointer;display:grid;gap:14px;align-content:start;animation:rise .55s var(--ease) backwards}
.home span.im{display:block;overflow:hidden;border-radius:var(--r);position:relative}.home img{width:100%;aspect-ratio:4/3.3;object-fit:cover;transition:transform .8s var(--ease)}
@media (hover:hover){.home:hover img{transform:scale(1.05)}.home:hover h3{color:var(--gold)}}
.home h3{font-size:1.45rem;transition:color .25s}.home .z{color:var(--muted);margin-top:3px;display:block}
.home .p{font-weight:700;font-size:1.15rem;color:var(--gold)}.home .p small{font-weight:500;color:var(--muted)}
.facts{display:flex;gap:18px;color:var(--muted);font-size:.95rem;margin-top:6px}.facts span{display:flex;align-items:center;gap:6px}.facts svg{width:18px;height:18px}
.loan{background:#ECE7DC;color:#16181D;--bg:#ECE7DC;--card:#F8F5EE;--ink:#16181D;--muted:#5C5A55;--line:rgba(22,24,29,.16);--gold:#7D6129}
.loan .lead{margin-top:12px}.pay{margin-top:28px;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px}.pay b{font:400 clamp(3rem,8vw,5.600rem)/1 var(--font-head);white-space:nowrap;letter-spacing:-.03em}
.loan .field label{display:flex;justify-content:space-between;font-size:1rem}.loan output{font-weight:700;color:var(--ink)}
.home-d{border:0;padding:0;width:min(860px,100vw - 28px);max-height:calc(100dvh - 28px);border-radius:18px;background:var(--card);color:var(--ink);overflow:auto}.home-d::backdrop{background:rgba(8,9,12,.75);backdrop-filter:blur(5px)}.home-d[open]{animation:zoomIn .4s var(--ease)}
.home-d img{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover}.home-d .in{padding:24px;display:grid;gap:14px}.home-d h2{font-size:2rem}.home-d .p{color:var(--gold);font-weight:700;font-size:1.25rem}
.home-d .act{display:flex;flex-wrap:wrap;gap:10px}.home-d .x{position:absolute;top:14px;inset-inline-end:14px;width:46px;height:46px;border-radius:50%;border:0;background:rgba(22,24,29,.8);color:#fff;font-size:1.5rem;line-height:1;cursor:pointer}
@media (min-width:760px){.home-d .g2{display:grid;grid-template-columns:1fr 1fr}.home-d img{height:100%;aspect-ratio:auto}.home-d .in{padding:36px;align-content:center}}
'''
JS = r'''
(function () {
  var D = window.DEMO, K = window.KIT, $ = K.$, esc = K.esc, L = K.L;
  var Z = { riad: ['Hay Riad', 'حي الرياض', 'Hay Riad'], agdal: ['Agdal', 'أكدال', 'Agdal'], souissi: ['Souissi', 'السويسي', 'Souissi'], hassan: ['Hassan', 'حسان', 'Hassan'], harhoura: ['Harhoura', 'الهرهورة', 'Harhoura'] };
  var H = [
    { i: 1, m: 'buy', t: 'apt', z: 'riad', p: 1850000, s: 112, b: 2, n: ['Appartement avec grand balcon', 'شقة مع شرفة واسعة', 'Apartment with a large balcony'], d: ['Au 3e étage, salon double plein sud, cuisine équipée, place de parking et ascenseur.', 'في الطابق الثالث، صالون مزدوج مشمس، مطبخ مجهز، موقف سيارة ومصعد.', 'Third floor, double south-facing living room, fitted kitchen, parking and lift.'] },
    { i: 2, m: 'buy', t: 'villa', z: 'souissi', p: 7400000, s: 420, b: 5, n: ['Villa contemporaine et jardin', 'فيلا عصرية مع حديقة', 'Contemporary villa and garden'], d: ['Terrain de 700 m² arboré, cinq suites, bureau, garage pour deux voitures.', 'أرض مساحتها 700 م² مشجرة، خمس غرف، مكتب ومرآب لسيارتين.', '700 m² of planted land, five suites, study, garage for two cars.'] },
    { i: 3, m: 'rent', t: 'studio', z: 'agdal', p: 4800, s: 38, b: 1, n: ['Studio meublé près du tram', 'استوديو مفروش قرب الترامواي', 'Furnished studio near the tram'], d: ['Refait à neuf, climatisation, fibre, charges comprises. Idéal étudiant ou jeune actif.', 'مجدد بالكامل، تكييف وألياف بصرية، المصاريف مشمولة.', 'Fully renovated, air conditioning, fibre, bills included. Ideal for a student or young professional.'] },
    { i: 4, m: 'rent', t: 'apt', z: 'hassan', p: 16500, s: 165, b: 3, n: ['Penthouse, terrasse sur la ville', 'بنتهاوس بتراس على المدينة', 'Penthouse with a city terrace'], d: ['Terrasse de 60 m², vue dégagée, trois chambres, deux salles de bains, deux parkings.', 'تراس 60 م² بإطلالة مفتوحة، ثلاث غرف، حمامان وموقفان.', '60 m² terrace, open view, three bedrooms, two bathrooms, two parking spaces.'] },
    { i: 5, m: 'buy', t: 'apt', z: 'harhoura', p: 2650000, s: 134, b: 3, n: ['Appartement face à l’océan', 'شقة مقابل المحيط', 'Apartment facing the ocean'], d: ['Résidence gardée avec piscine, baies vitrées sur l’Atlantique, plage à pied.', 'إقامة محروسة مع مسبح، واجهات زجاجية على المحيط، والشاطئ على الأقدام.', 'Secure residence with a pool, picture windows on the Atlantic, beach on foot.'] },
    { i: 6, m: 'rent', t: 'apt', z: 'riad', p: 9200, s: 96, b: 2, n: ['Deux chambres, résidence récente', 'غرفتان في إقامة حديثة', 'Two bedrooms, recent residence'], d: ['Immeuble de 2023, cuisine équipée, balcon, proche des écoles et des commerces.', 'عمارة من 2023، مطبخ مجهز وشرفة، قرب المدارس والمتاجر.', 'Built in 2023, fitted kitchen, balcony, close to schools and shops.'] }];
  var mode = 'buy', ty = $('#ty'), zo = $('#zo'), mx = $('#mx'), dlg = $('[data-dialog]');
  function range() { var b = mode === 'buy'; mx.min = b ? 1000000 : 3000; mx.max = b ? 8000000 : 20000; mx.step = b ? 100000 : 500; mx.value = mx.max; }
  function price(h) { return K.mad(h.p) + (h.m === 'rent' ? ' <small>' + esc(D.t('r.mo')) + '</small>' : ''); }
  function facts(h) { return '<span class="facts"><span><svg aria-hidden="true"><use href="#area"/></svg>' + h.s + ' ' + D.t('r.m2') + '</span><span><svg aria-hidden="true"><use href="#bed"/></svg>' + h.b + ' ' + D.t('r.bed') + '</span></span>'; }
  function draw() {
    var l = H.filter(function (h) { return h.m === mode && (!ty.value || h.t === ty.value) && (!zo.value || h.z === zo.value) && h.p <= +mx.value; });
    $('[data-mx]').textContent = K.mad(+mx.value);
    $('[data-n]').textContent = l.length > 1 ? K.fill(D.t('r.n'), { n: l.length }) : D.t('r.' + l.length);
    $('[data-homes]').innerHTML = l.map(function (h, i) { return '<button type="button" class="home" data-h="' + h.i + '" style="animation-delay:' + i * 70 + 'ms"><span class="im"><img src="img/b' + h.i + '.jpg" alt="" width="504" height="416" loading="lazy"></span><span><h3>' + esc(L(h.n)) + '</h3><span class="z">' + esc(L(Z[h.z])) + '</span>' + facts(h) + '</span><span class="p">' + price(h) + '</span></button>'; }).join('');
  }
  function zones(s, all) { var v = s.value; s.innerHTML = (all ? '<option value="">' + esc(D.t('k.all')) + '</option>' : '') + Object.keys(Z).map(function (k) { return '<option value="' + k + '">' + esc(L(Z[k])) + '</option>'; }).join(''); if (v) s.value = v; }
  K.pick($('[data-mode]'), mode, function (v) { mode = v; range(); draw(); });
  [ty, zo].forEach(function (s) { s.addEventListener('change', draw); }); mx.addEventListener('input', draw);
  $('[data-find]').addEventListener('submit', function (e) { e.preventDefault(); });
  function byId(i) { return H.filter(function (h) { return h.i === +i; })[0]; }
  $('[data-homes]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-h]'); if (!b) return; var h = byId(b.dataset.h);
    dlg.innerHTML = '<div class="g2"><img src="img/b' + h.i + '.jpg" alt=""><div class="in"><h2>' + esc(L(h.n)) + '</h2><span>' + esc(L(Z[h.z])) + '</span>' + facts(h) + '<p>' + esc(L(h.d)) + '</p><span class="p">' + price(h) + '</span><div class="act"><button type="button" class="btn btn-wa" data-visit="' + h.i + '"><svg aria-hidden="true"><use href="#wa"/></svg>' + esc(D.t('d.visit')) + '</button>' + (h.m === 'buy' ? '<button type="button" class="btn btn-ghost" data-loan="' + h.p + '">' + esc(D.t('d.loan')) + '</button>' : '') + '</div></div></div><button type="button" class="x" data-x aria-label="' + esc(D.t('d.close')) + '">×</button>';
    dlg.showModal();
  });
  dlg.addEventListener('click', function (e) {
    var v = e.target.closest('[data-visit]'), l = e.target.closest('[data-loan]');
    if (v) { var h = byId(v.dataset.visit); K.send([K.fill(D.t('m.visit'), { n: L(h.n), z: L(Z[h.z]), p: K.mad(h.p) })]); }
    if (l) { $('#lp').value = l.dataset.loan; loan(); dlg.close(); $('#credit').scrollIntoView(); }
    if (e.target === dlg || e.target.closest('[data-x]')) dlg.close();
  });
  function loan() {
    var p = +$('#lp').value, dn = +$('#ld').value, y = +$('#ly').value, r = +$('#lr').value / 1200, a = p * (1 - dn / 100), n = y * 12;
    $('[data-lp]').textContent = K.mad(p); $('[data-ld]').textContent = K.mad(p * dn / 100) + ' (' + dn + '\u00a0%)'; $('[data-ly]').textContent = K.fill(D.t('l.y'), { n: y }); $('[data-lr]').textContent = (+$('#lr').value).toFixed(1).replace('.', D.lang() === 'en' ? '.' : ',') + '\u00a0%';
    K.roll($('[data-pay]'), Math.round(a * r / (1 - Math.pow(1 + r, -n)))); $('[data-sum]').textContent = K.mad(a);
  }
  $('.loan .form').addEventListener('input', loan);
  var er = $('[data-form] .form-error');
  $('[data-form]').addEventListener('submit', function (e) { e.preventDefault(); var s = $('#vs'), n = $('#vn'); er.textContent = !(+s.value > 0) ? D.t('v.err') : !n.value.trim() ? D.t('err.name') : ''; if (er.textContent) return (+s.value > 0 ? n : s).focus(); K.send([D.t('m.sell'), '', D.t('m.name') + ' : ' + n.value.trim(), D.t('k.type') + ' : ' + D.t('k.' + $('#vt').value), D.t('v.size') + ' : ' + s.value, D.t('k.zone') + ' : ' + L(Z[$('#vz').value])]); });
  range();
  D.onLang = function () { zones(zo, 1); zones($('#vz')); draw(); loan(); if (dlg.open) dlg.close(); };
})();
'''
