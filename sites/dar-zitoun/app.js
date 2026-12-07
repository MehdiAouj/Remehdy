/* Dar Zitoun demo. Concept site: WhatsApp messages go to the Remehdy number. */
window.DEMO = {
  number: '212752050264',
  i18n: {
    fr: {
      'meta.title': 'Dar Zitoun · Restaurant marocain à Agdal, Rabat', skip: 'Aller au contenu',
      'nav.menu': 'La carte', 'nav.gallery': 'Galerie', 'nav.book': 'Réserver', 'nav.info': 'Infos', 'nav.open': 'Ouvrir le menu',
      'hero.eyebrow': 'Cuisine marocaine · Agdal, Rabat',
      'hero.sub': 'Les tajines de nos grands-mères, le couscous du vendredi et le thé à la menthe, servis sous les arcades d’un patio à Agdal.',
      'cta.book': 'Réserver une table', 'cta.menu': 'Voir la carte',
      'open.now': 'Ouvert maintenant · jusqu’à {t}', 'open.later': 'Fermé · ouvre à {t}',
      'menu.eyebrow': 'La carte', 'menu.title': 'Fait maison, chaque jour',
      'menu.lead': 'Produits du marché, épices de la médina, huile d’olive de Meknès. Les prix sont en dirhams, service compris.',
      'menu.note': 'Végétarien ou allergie ? Dites-le-nous en réservant, la cuisine s’adapte.',
      'cat.entrees': 'Entrées', 'cat.tajines': 'Tajines', 'cat.couscous': 'Couscous', 'cat.desserts': 'Desserts & thé',
      'tag.veg': 'Végétarien', 'tag.chef': 'Signature', 'tag.fri': 'Le vendredi',
      'house.eyebrow': 'La maison', 'house.title': 'Un patio, des lanternes, et le temps de manger',
      'house.p1': '80 couverts', 'house.p1s': 'Patio, salle et terrasse', 'house.p2': 'Groupes', 'house.p2s': 'Anniversaires, repas d’affaires', 'house.p3': 'Vendredi', 'house.p3s': 'Couscous servi dès midi',
      'gal.eyebrow': 'Galerie', 'gal.title': 'Un avant-goût',
      'book.eyebrow': 'Réservation', 'book.title': 'Votre table en un message',
      'book.lead': 'Remplissez le formulaire : WhatsApp s’ouvre avec votre demande déjà écrite. Nous confirmons en quelques minutes pendant les heures d’ouverture.',
      'book.s1': 'Choisissez la date, l’heure et le nombre de personnes', 'book.s2': 'Envoyez le message sur WhatsApp', 'book.s3': 'Recevez la confirmation de votre table',
      'f.name': 'Votre nom', 'f.date': 'Date', 'f.time': 'Heure', 'f.guests': 'Personnes', 'f.area': 'Préférence', 'f.any': 'Peu importe', 'f.patio': 'Patio', 'f.terrace': 'Terrasse',
      'f.note': 'Occasion ou demande (facultatif)', 'f.send': 'Envoyer sur WhatsApp', 'f.lunch': 'Déjeuner', 'f.dinner': 'Dîner',
      'err.name': 'Indiquez votre nom.', 'err.date': 'Choisissez une date à partir d’aujourd’hui.',
      'msg.intro': 'Bonjour Dar Zitoun, je souhaite réserver une table.', 'msg.name': 'Nom', 'msg.date': 'Date', 'msg.time': 'Heure', 'msg.guests': 'Personnes', 'msg.area': 'Préférence', 'msg.note': 'Note',
      'info.eyebrow': 'Nous trouver', 'info.title': 'À deux pas de l’avenue de France', 'info.addr': 'Adresse', 'info.addrv': 'Avenue de France, Agdal, Rabat',
      'info.hours': 'Horaires', 'info.h1': 'Tous les jours · 12h00 – 15h30', 'info.h2': 'Le soir · 19h00 – 23h30', 'info.route': 'Itinéraire Google Maps',
      'foot.tag': 'Cuisine marocaine · Agdal, Rabat', concept: 'Site concept réalisé par',
      'wa.hello': 'Bonjour Dar Zitoun, j’ai une question.',
      'alt.tajine': 'Tajine de poulet au citron confit et aux olives', 'alt.salle': 'La salle de Dar Zitoun le soir, sous les arcades', 'alt.terrasse': 'Le patio et ses lanternes',
      'alt.the': 'Thé à la menthe servi en verres', 'alt.couscous': 'Couscous royal', 'alt.zellige': 'Arche en zellige', 'alt.poterie': 'Tajine en terre cuite'
    },
    ar: {
      'meta.title': 'دار زيتون · مطعم مغربي بأكدال، الرباط', skip: 'انتقل إلى المحتوى',
      'nav.menu': 'قائمة الطعام', 'nav.gallery': 'الصور', 'nav.book': 'احجز', 'nav.info': 'معلومات', 'nav.open': 'فتح القائمة',
      'hero.eyebrow': 'مطبخ مغربي · أكدال، الرباط',
      'hero.sub': 'طواجن جداتنا، كسكس الجمعة وأتاي بالنعناع، تحت أقواس رياض في قلب أكدال.',
      'cta.book': 'احجز طاولة', 'cta.menu': 'اطّلع على القائمة',
      'open.now': 'مفتوح الآن · حتى {t}', 'open.later': 'مغلق · نفتح على {t}',
      'menu.eyebrow': 'قائمة الطعام', 'menu.title': 'طبخ منزلي كل يوم',
      'menu.lead': 'خضر السوق، توابل المدينة القديمة وزيت زيتون مكناس. الأثمنة بالدرهم والخدمة مشمولة.',
      'menu.note': 'نباتي أو عندك حساسية؟ أخبرنا عند الحجز وسنتكيّف.',
      'cat.entrees': 'المقبلات', 'cat.tajines': 'الطواجن', 'cat.couscous': 'الكسكس', 'cat.desserts': 'الحلويات والأتاي',
      'tag.veg': 'نباتي', 'tag.chef': 'طبق الدار', 'tag.fri': 'يوم الجمعة',
      'house.eyebrow': 'الدار', 'house.title': 'رياض، فوانيس، ووقت للاستمتاع بالأكل',
      'house.p1': '80 مقعدًا', 'house.p1s': 'الرياض، القاعة والتراس', 'house.p2': 'المجموعات', 'house.p2s': 'أعياد الميلاد ووجبات العمل', 'house.p3': 'الجمعة', 'house.p3s': 'الكسكس من منتصف النهار',
      'gal.eyebrow': 'الصور', 'gal.title': 'لمحة قبل الزيارة',
      'book.eyebrow': 'الحجز', 'book.title': 'طاولتك برسالة واحدة',
      'book.lead': 'املأ الاستمارة فيفتح واتساب برسالتك جاهزة. نؤكد الحجز في دقائق خلال أوقات العمل.',
      'book.s1': 'اختر التاريخ والساعة وعدد الأشخاص', 'book.s2': 'أرسل الرسالة عبر واتساب', 'book.s3': 'توصّل بتأكيد طاولتك',
      'f.name': 'الاسم', 'f.date': 'التاريخ', 'f.time': 'الساعة', 'f.guests': 'عدد الأشخاص', 'f.area': 'المكان المفضل', 'f.any': 'لا يهم', 'f.patio': 'الرياض', 'f.terrace': 'التراس',
      'f.note': 'مناسبة أو طلب خاص (اختياري)', 'f.send': 'أرسل عبر واتساب', 'f.lunch': 'الغداء', 'f.dinner': 'العشاء',
      'err.name': 'المرجو كتابة الاسم.', 'err.date': 'اختر تاريخًا ابتداءً من اليوم.',
      'msg.intro': 'السلام عليكم دار زيتون، أريد حجز طاولة.', 'msg.name': 'الاسم', 'msg.date': 'التاريخ', 'msg.time': 'الساعة', 'msg.guests': 'عدد الأشخاص', 'msg.area': 'المكان', 'msg.note': 'ملاحظة',
      'info.eyebrow': 'العنوان', 'info.title': 'على بعد خطوات من شارع فرنسا', 'info.addr': 'العنوان', 'info.addrv': 'شارع فرنسا، أكدال، الرباط',
      'info.hours': 'أوقات العمل', 'info.h1': 'كل يوم · 12:00 – 15:30', 'info.h2': 'في المساء · 19:00 – 23:30', 'info.route': 'الاتجاهات على خرائط Google',
      'foot.tag': 'مطبخ مغربي · أكدال، الرباط', concept: 'موقع نموذجي من إنجاز',
      'wa.hello': 'السلام عليكم دار زيتون، عندي سؤال.',
      'alt.tajine': 'طاجين الدجاج بالحامض المرقد والزيتون', 'alt.salle': 'قاعة دار زيتون في المساء', 'alt.terrasse': 'الرياض وفوانيسه',
      'alt.the': 'أتاي بالنعناع في الكؤوس', 'alt.couscous': 'كسكس ملكي', 'alt.zellige': 'قوس بالزليج', 'alt.poterie': 'طاجين من الفخار'
    },
    en: {
      'meta.title': 'Dar Zitoun · Moroccan restaurant in Agdal, Rabat', skip: 'Skip to content',
      'nav.menu': 'Menu', 'nav.gallery': 'Gallery', 'nav.book': 'Book', 'nav.info': 'Info', 'nav.open': 'Open menu',
      'hero.eyebrow': 'Moroccan cuisine · Agdal, Rabat',
      'hero.sub': 'Our grandmothers’ tajines, Friday couscous and mint tea, served under the arches of a patio in Agdal.',
      'cta.book': 'Book a table', 'cta.menu': 'See the menu',
      'open.now': 'Open now · until {t}', 'open.later': 'Closed · opens at {t}',
      'menu.eyebrow': 'Menu', 'menu.title': 'Homemade, every day',
      'menu.lead': 'Market produce, spices from the medina, olive oil from Meknes. Prices in dirhams, service included.',
      'menu.note': 'Vegetarian or allergic? Tell us when you book and the kitchen will adapt.',
      'cat.entrees': 'Starters', 'cat.tajines': 'Tajines', 'cat.couscous': 'Couscous', 'cat.desserts': 'Desserts & tea',
      'tag.veg': 'Vegetarian', 'tag.chef': 'Signature', 'tag.fri': 'Fridays',
      'house.eyebrow': 'The house', 'house.title': 'A patio, lanterns, and time to enjoy your meal',
      'house.p1': '80 seats', 'house.p1s': 'Patio, dining room, terrace', 'house.p2': 'Groups', 'house.p2s': 'Birthdays, business meals', 'house.p3': 'Friday', 'house.p3s': 'Couscous from noon',
      'gal.eyebrow': 'Gallery', 'gal.title': 'A little taste',
      'book.eyebrow': 'Booking', 'book.title': 'Your table in one message',
      'book.lead': 'Fill in the form and WhatsApp opens with your request already written. We confirm within minutes during opening hours.',
      'book.s1': 'Pick the date, time and party size', 'book.s2': 'Send the message on WhatsApp', 'book.s3': 'Get your table confirmed',
      'f.name': 'Your name', 'f.date': 'Date', 'f.time': 'Time', 'f.guests': 'Guests', 'f.area': 'Seating', 'f.any': 'No preference', 'f.patio': 'Patio', 'f.terrace': 'Terrace',
      'f.note': 'Occasion or request (optional)', 'f.send': 'Send on WhatsApp', 'f.lunch': 'Lunch', 'f.dinner': 'Dinner',
      'err.name': 'Please enter your name.', 'err.date': 'Pick a date from today onwards.',
      'msg.intro': 'Hello Dar Zitoun, I would like to book a table.', 'msg.name': 'Name', 'msg.date': 'Date', 'msg.time': 'Time', 'msg.guests': 'Guests', 'msg.area': 'Seating', 'msg.note': 'Note',
      'info.eyebrow': 'Find us', 'info.title': 'Steps from Avenue de France', 'info.addr': 'Address', 'info.addrv': 'Avenue de France, Agdal, Rabat',
      'info.hours': 'Opening hours', 'info.h1': 'Every day · 12:00 – 15:30', 'info.h2': 'Evenings · 19:00 – 23:30', 'info.route': 'Directions on Google Maps',
      'foot.tag': 'Moroccan cuisine · Agdal, Rabat', concept: 'Concept website by',
      'wa.hello': 'Hello Dar Zitoun, I have a question.',
      'alt.tajine': 'Chicken tajine with preserved lemon and olives', 'alt.salle': 'Dar Zitoun’s dining room at night, under the arches', 'alt.terrasse': 'The patio and its lanterns',
      'alt.the': 'Mint tea served in glasses', 'alt.couscous': 'Royal couscous', 'alt.zellige': 'Zellige archway', 'alt.poterie': 'Clay tajine pot'
    }
  }
};

(function () {
  'use strict';
  var D = window.DEMO;
  // [fr, ar, en] name and description, price in MAD, optional image and tag
  var MENU = {
    entrees: [
      { n: ['Salade marocaine', 'سلطة مغربية', 'Moroccan salad'], d: ['Tomate, concombre, oignon, coriandre, huile d’argan', 'طماطم، خيار، بصل، قزبر وزيت أركان', 'Tomato, cucumber, onion, coriander, argan oil'], p: 35, tag: 'veg' },
      { n: ['Zaalouk & taktouka', 'زعلوك وتكتوكة', 'Zaalouk & taktouka'], d: ['Aubergines fumées et poivrons grillés, pain maison', 'باذنجان مدخن وفلفل مشوي مع خبز الدار', 'Smoky aubergine and roasted peppers, homemade bread'], p: 40, tag: 'veg' },
      { n: ['Harira', 'حريرة', 'Harira'], d: ['Soupe de tomates, lentilles et pois chiches, dattes et chebakia', 'حريرة بالعدس والحمص، مع التمر والشباكية', 'Tomato, lentil and chickpea soup, with dates and chebakia'], p: 30 },
      { n: ['Briouates (6 pièces)', 'بريوات (6 قطع)', 'Briouates (6 pieces)'], d: ['Feuilles croustillantes à la viande hachée et aux fromages', 'ورقة مقرمشة بالكفتة والجبن', 'Crispy pastries with minced beef and cheese'], p: 55 },
      { n: ['Pastilla au poulet', 'بسطيلة بالدجاج', 'Chicken pastilla'], d: ['Poulet, amandes, cannelle et sucre glace', 'دجاج، لوز، قرفة وسكر', 'Chicken, almonds, cinnamon and icing sugar'], p: 75, tag: 'chef' }
    ],
    tajines: [
      { n: ['Tajine poulet citron confit', 'طاجين الدجاج بالحامض المرقد', 'Chicken tajine, preserved lemon'], d: ['Poulet fermier, olives violettes, citron confit maison', 'دجاج بلدي، زيتون وحامض مرقد', 'Free-range chicken, purple olives, house preserved lemon'], p: 95, img: 'img/tajine-card.jpg?v=4', tag: 'chef' },
      { n: ['Tajine agneau aux pruneaux', 'طاجين اللحم بالبرقوق', 'Lamb tajine with prunes'], d: ['Épaule d’agneau, pruneaux, amandes grillées, sésame', 'كتف الغنمي، برقوق، لوز مقلي وجلجلان', 'Lamb shoulder, prunes, toasted almonds, sesame'], p: 120 },
      { n: ['Tajine kefta aux œufs', 'طاجين الكفتة بالبيض', 'Kefta tajine with eggs'], d: ['Boulettes de bœuf, sauce tomate épicée, œufs', 'كويرات الكفتة، صلصة الطماطم والبيض', 'Beef meatballs, spiced tomato sauce, eggs'], p: 85 },
      { n: ['Tajine de légumes', 'طاجين الخضر', 'Vegetable tajine'], d: ['Légumes du marché, pois chiches, ras el hanout', 'خضر السوق، حمص ورأس الحانوت', 'Market vegetables, chickpeas, ras el hanout'], p: 75, tag: 'veg' }
    ],
    couscous: [
      { n: ['Couscous royal', 'كسكس ملكي', 'Royal couscous'], d: ['Agneau, poulet, merguez et sept légumes', 'لحم الغنمي، دجاج، مرقاز وسبع خضار', 'Lamb, chicken, merguez and seven vegetables'], p: 110, img: 'img/couscous.jpg?v=4', tag: 'fri' },
      { n: ['Couscous tfaya', 'كسكس بالتفاية', 'Couscous tfaya'], d: ['Agneau, oignons caramélisés aux raisins secs et cannelle', 'لحم مع تفاية البصل والزبيب والقرفة', 'Lamb, onions caramelised with raisins and cinnamon'], p: 105, tag: 'fri' },
      { n: ['Couscous aux sept légumes', 'كسكس بسبع خضار', 'Seven-vegetable couscous'], d: ['Semoule roulée à la main, bouillon parfumé', 'كسكس مفتول باليد ومرق معطر', 'Hand-rolled semolina, fragrant broth'], p: 85, tag: 'veg' }
    ],
    desserts: [
      { n: ['Pastilla au lait', 'بسطيلة بالحليب', 'Milk pastilla'], d: ['Feuilles croustillantes, crème à la fleur d’oranger, amandes', 'ورقة مقرمشة، كريمة بماء الزهر ولوز', 'Crispy layers, orange-blossom cream, almonds'], p: 45, tag: 'chef' },
      { n: ['Cornes de gazelle & chebakia', 'كعب غزال وشباكية', 'Gazelle horns & chebakia'], d: ['Assortiment de pâtisseries de la maison', 'تشكيلة من حلويات الدار', 'Selection of house pastries'], p: 40 },
      { n: ['Oranges à la cannelle', 'برتقال بالقرفة', 'Oranges with cinnamon'], d: ['Fraîches, eau de fleur d’oranger', 'برتقال طري وماء الزهر', 'Fresh, with orange-blossom water'], p: 30, tag: 'veg' },
      { n: ['Thé à la menthe', 'أتاي بالنعناع', 'Mint tea'], d: ['Servi à la marocaine, théière pour deux', 'على الطريقة المغربية، براد لشخصين', 'Moroccan style, pot for two'], p: 20 }
    ]
  };
  var CATS = ['entrees', 'tajines', 'couscous', 'desserts'];
  var LI = { fr: 0, ar: 1, en: 2 };
  var current = 'tajines';
  var tabs = document.querySelector('.tabs'), panel = document.getElementById('menu-panel');

  function price(p) { var l = D.lang(); return l === 'ar' ? p + ' درهم' : l === 'en' ? 'MAD ' + p : p + ' MAD'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function renderTabs() {
    tabs.innerHTML = CATS.map(function (c) {
      return '<button class="tab" role="tab" id="tab-' + c + '" aria-controls="menu-panel" aria-selected="' + (c === current) + '" tabindex="' + (c === current ? 0 : -1) + '" data-cat="' + c + '">' + esc(D.t('cat.' + c)) + '</button>';
    }).join('');
    panel.setAttribute('aria-labelledby', 'tab-' + current);
  }
  function renderMenu() {
    var i = LI[D.lang()];
    panel.innerHTML = MENU[current].map(function (m, k) {
      return '<article class="dish' + (m.img ? '' : ' no-img') + '" style="animation-delay:' + k * 60 + 'ms">' +
        (m.img ? '<img src="' + m.img + '" alt="" width="88" height="88" loading="lazy">' : '') +
        '<div><div class="dish-top"><h3>' + esc(m.n[i]) + '</h3><span class="price">' + price(m.p) + '</span></div>' +
        '<p>' + esc(m.d[i]) + '</p>' + (m.tag ? '<span class="tag">' + esc(D.t('tag.' + m.tag)) + '</span>' : '') + '</div></article>';
    }).join('');
  }
  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]'); if (!b) return;
    current = b.dataset.cat; renderTabs(); renderMenu(); document.getElementById('tab-' + current).focus();
  });
  tabs.addEventListener('keydown', function (e) {
    var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return;
    if (document.documentElement.dir === 'rtl') k = -k;
    current = CATS[(CATS.indexOf(current) + k + CATS.length) % CATS.length];
    renderTabs(); renderMenu(); document.getElementById('tab-' + current).focus();
  });

  // Open / closed status (Morocco time)
  var SLOTS = [[12 * 60, 15 * 60 + 30], [19 * 60, 23 * 60 + 30]];
  function hm(m) { var h = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0'); return D.lang() === 'fr' ? h + 'h' + mm : h + ':' + mm; }
  function status() {
    var now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Casablanca' }));
    var m = now.getHours() * 60 + now.getMinutes(), out, open = false;
    SLOTS.forEach(function (s) { if (m >= s[0] && m < s[1]) { open = true; out = D.t('open.now').replace('{t}', hm(s[1])); } });
    if (!open) { var nx = SLOTS.filter(function (s) { return m < s[0]; })[0] || SLOTS[0]; out = D.t('open.later').replace('{t}', hm(nx[0])); }
    document.querySelector('[data-open-status]').textContent = out;
    document.querySelector('.hero-open .dot').classList.toggle('closed', !open);
  }

  // Booking form
  var form = document.getElementById('book-form'), timeSel = document.getElementById('b-time'), dateIn = document.getElementById('b-date');
  var guests = 2, out = document.getElementById('b-guests'), err = document.getElementById('b-error');
  function today() { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
  dateIn.min = today(); dateIn.value = today();
  // Times already past (plus 30 min to prepare the table) are disabled when booking for today
  function nowMin() { var n = new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Casablanca' })); return n.getHours() * 60 + n.getMinutes(); }
  function renderTimes() {
    var v = timeSel.value, html = '', limit = dateIn.value === today() ? nowMin() + 30 : -1, first = '';
    [['f.lunch', 12 * 60, 14 * 60 + 30], ['f.dinner', 19 * 60, 22 * 60 + 30]].forEach(function (g) {
      html += '<optgroup label="' + esc(D.t(g[0])) + '">';
      for (var m = g[1]; m <= g[2]; m += 30) {
        var off = m < limit; if (!off && !first) first = String(m);
        html += '<option value="' + m + '"' + (off ? ' disabled' : '') + '>' + hm(m) + '</option>';
      }
      html += '</optgroup>';
    });
    timeSel.innerHTML = html;
    var want = v || String(20 * 60), opt = timeSel.querySelector('option[value="' + want + '"]');
    timeSel.value = opt && !opt.disabled ? want : first;
  }
  dateIn.addEventListener('change', renderTimes);
  form.addEventListener('click', function (e) {
    var b = e.target.closest('[data-step]'); if (!b) return;
    guests = Math.min(20, Math.max(1, guests + Number(b.dataset.step))); out.textContent = guests; D.bump(out);
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    if (!name) { err.textContent = D.t('err.name'); form.name.focus(); return; }
    if (!dateIn.value || dateIn.value < today()) { err.textContent = D.t('err.date'); dateIn.focus(); return; }
    if (!timeSel.value) { err.textContent = D.t('err.date'); dateIn.focus(); return; }
    err.textContent = '';
    var date = new Date(dateIn.value + 'T12:00').toLocaleDateString(D.lang() + '-MA', { weekday: 'long', day: 'numeric', month: 'long' });
    var lines = [D.t('msg.intro'), '',
      D.t('msg.name') + ' : ' + name, D.t('msg.date') + ' : ' + date, D.t('msg.time') + ' : ' + hm(Number(timeSel.value)),
      D.t('msg.guests') + ' : ' + guests, D.t('msg.area') + ' : ' + D.t('f.' + form.area.value)];
    if (form.note.value.trim()) lines.push(D.t('msg.note') + ' : ' + form.note.value.trim());
    window.open(D.wa(lines.join('\n')), '_blank', 'noopener');
  });

  D.onLang = function () { renderTabs(); renderMenu(); status(); renderTimes(); };
  setInterval(status, 60000);
})();
