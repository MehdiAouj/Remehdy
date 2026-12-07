/* Maison Lina demo. Concept site: WhatsApp messages go to the Remehdy number. */
window.DEMO = {
  number: '212752050264',
  i18n: {
    fr: {
      'meta.title': 'Maison Lina · Caftans et takchitas à Agdal, Rabat', skip: 'Aller au contenu',
      'nav.collection': 'Collection', 'nav.custom': 'Sur mesure', 'nav.shop': 'La boutique', 'nav.contact': 'Contact', 'nav.open': 'Ouvrir le menu',
      'hero.eyebrow': 'Caftans & takchitas · Agdal, Rabat', 'hero.title': 'Notre collection de caftans',
      'hero.sub': 'Velours, crêpe et broderie main, du prêt-à-porter au sur mesure. Choisissez votre modèle et votre taille, nous vous répondons sur WhatsApp.',
      'cta.shop': 'Voir la collection', 'cta.custom': 'Créer sur mesure',
      'col.eyebrow': 'La collection', 'col.title': 'Trouvez votre caftan',
      'f.type': 'Type', 'f.color': 'Couleur', 'type.all': 'Tout', 'type.caftan': 'Caftans', 'type.takchita': 'Takchitas', 'type.acc': 'Accessoires',
      'color.all': 'Toutes les couleurs', 'color.green': 'Vert', 'color.ivory': 'Ivoire', 'color.red': 'Bordeaux',
      'count.one': '1 modèle', 'count.many': '{n} modèles', 'count.none': 'Aucun modèle pour ce filtre.',
      'tag.new': 'Nouveau', 'tag.best': 'Coup de cœur', 'sizes': 'Du S au XL · sur mesure', 'onesize': 'Taille unique',
      'p.size': 'Taille', 'p.custom': 'Sur mesure', 'p.one': 'Unique', 'p.guide': 'S : 36–38 · M : 40–42 · L : 44–46 · XL : 48–50',
      'p.order': 'Commander sur WhatsApp', 'p.note': 'Paiement à la livraison à Rabat · Envoi partout au Maroc', 'p.close': 'Fermer', 'p.err': 'Choisissez une taille.',
      'msg.intro': 'Bonjour Maison Lina, je souhaite commander :', 'msg.model': 'Modèle', 'msg.price': 'Prix', 'msg.size': 'Taille', 'msg.ask': 'Est-il disponible ?',
      'cus.eyebrow': 'Sur mesure', 'cus.title': 'Votre caftan, à vos mesures',
      'cus.s1': 'Essayage et prise de mesures à la boutique (30 min)', 'cus.s2': 'Choix du tissu, de la couleur et de la broderie', 'cus.s3': 'Livraison en 3 à 5 semaines, retouches comprises',
      'cus.cta': 'Réserver un essayage',
      'shop.eyebrow': 'La boutique', 'shop.title': 'Venez essayer',
      'info.eyebrow': 'Nous trouver', 'info.title': 'Au cœur d’Agdal', 'info.addr': 'Adresse', 'info.addrv': 'Rue Oued Ziz, Agdal, Rabat',
      'info.hours': 'Horaires', 'info.h1': 'Lundi – samedi · 10h30 – 20h30', 'info.route': 'Itinéraire Google Maps',
      'foot.tag': 'Caftans & takchitas · Agdal, Rabat', concept: 'Site concept réalisé par',
      'wa.hello': 'Bonjour Maison Lina, j’ai une question.', 'wa.custom': 'Bonjour Maison Lina, je souhaite réserver un essayage pour un caftan sur mesure.',
      'alt.velours': 'Velours vert brodé de fil d’or', 'alt.boutique': 'La boutique, sous une arche et une lanterne', 'alt.rack': 'Caftans brodés sur portant doré',
      'alt.bijoux': 'Bracelet et boucles d’oreilles en émeraude', 'alt.emeraude': 'Caftan Émeraude'
    },
    ar: {
      'meta.title': 'دار لينا · قفاطين وتكشيطات بأكدال، الرباط', skip: 'انتقل إلى المحتوى',
      'nav.collection': 'التشكيلة', 'nav.custom': 'حسب المقاس', 'nav.shop': 'المتجر', 'nav.contact': 'اتصلي بنا', 'nav.open': 'فتح القائمة',
      'hero.eyebrow': 'قفاطين وتكشيطات · أكدال، الرباط', 'hero.title': 'تشكيلتنا من القفاطين',
      'hero.sub': 'مخمل وكريب وطرز يدوي، من الجاهز إلى التفصيل حسب المقاس. اختاري الموديل والمقاس ونجيبك على واتساب.',
      'cta.shop': 'اطّلعي على التشكيلة', 'cta.custom': 'تفصيل حسب المقاس',
      'col.eyebrow': 'التشكيلة', 'col.title': 'اختاري قفطانك',
      'f.type': 'النوع', 'f.color': 'اللون', 'type.all': 'الكل', 'type.caftan': 'قفاطين', 'type.takchita': 'تكشيطات', 'type.acc': 'إكسسوارات',
      'color.all': 'كل الألوان', 'color.green': 'أخضر', 'color.ivory': 'عاجي', 'color.red': 'عنابي',
      'count.one': 'موديل واحد', 'count.many': '{n} موديلات', 'count.none': 'لا يوجد موديل لهذا الاختيار.',
      'tag.new': 'جديد', 'tag.best': 'المفضل', 'sizes': 'من S إلى XL · حسب المقاس', 'onesize': 'مقاس واحد',
      'p.size': 'المقاس', 'p.custom': 'حسب المقاس', 'p.one': 'واحد', 'p.guide': 'S: 36–38 · M: 40–42 · L: 44–46 · XL: 48–50',
      'p.order': 'اطلبي عبر واتساب', 'p.note': 'الدفع عند الاستلام في الرباط · التوصيل لكل المغرب', 'p.close': 'إغلاق', 'p.err': 'اختاري المقاس.',
      'msg.intro': 'السلام عليكم دار لينا، أريد أن أطلب:', 'msg.model': 'الموديل', 'msg.price': 'الثمن', 'msg.size': 'المقاس', 'msg.ask': 'هل هو متوفر؟',
      'cus.eyebrow': 'حسب المقاس', 'cus.title': 'قفطانك، على مقاسك',
      'cus.s1': 'قياس وتجربة في المتجر (30 دقيقة)', 'cus.s2': 'اختيار الثوب واللون والطرز', 'cus.s3': 'التسليم خلال 3 إلى 5 أسابيع مع التعديلات',
      'cus.cta': 'احجزي موعد القياس',
      'shop.eyebrow': 'المتجر', 'shop.title': 'مرحبا بك للتجربة',
      'info.eyebrow': 'العنوان', 'info.title': 'في قلب أكدال', 'info.addr': 'العنوان', 'info.addrv': 'زنقة واد زيز، أكدال، الرباط',
      'info.hours': 'أوقات العمل', 'info.h1': 'الإثنين – السبت · 10:30 – 20:30', 'info.route': 'الاتجاهات على خرائط Google',
      'foot.tag': 'قفاطين وتكشيطات · أكدال، الرباط', concept: 'موقع نموذجي من إنجاز',
      'wa.hello': 'السلام عليكم دار لينا، عندي سؤال.', 'wa.custom': 'السلام عليكم دار لينا، أريد حجز موعد قياس لقفطان حسب المقاس.',
      'alt.velours': 'مخمل أخضر مطرز بخيط ذهبي', 'alt.boutique': 'المتجر تحت قوس وفانوس', 'alt.rack': 'قفاطين مطرزة على علاقة ذهبية',
      'alt.bijoux': 'دملج وأقراط بالزمرد', 'alt.emeraude': 'قفطان الزمرد'
    },
    en: {
      'meta.title': 'Maison Lina · Caftans and takchitas in Agdal, Rabat', skip: 'Skip to content',
      'nav.collection': 'Collection', 'nav.custom': 'Made to measure', 'nav.shop': 'The boutique', 'nav.contact': 'Contact', 'nav.open': 'Open menu',
      'hero.eyebrow': 'Caftans & takchitas · Agdal, Rabat', 'hero.title': 'Our caftan collection',
      'hero.sub': 'Velvet, crêpe and hand embroidery, from ready-to-wear to made to measure. Pick your model and size, and we reply on WhatsApp.',
      'cta.shop': 'See the collection', 'cta.custom': 'Made to measure',
      'col.eyebrow': 'The collection', 'col.title': 'Find your caftan',
      'f.type': 'Type', 'f.color': 'Colour', 'type.all': 'All', 'type.caftan': 'Caftans', 'type.takchita': 'Takchitas', 'type.acc': 'Accessories',
      'color.all': 'All colours', 'color.green': 'Green', 'color.ivory': 'Ivory', 'color.red': 'Burgundy',
      'count.one': '1 piece', 'count.many': '{n} pieces', 'count.none': 'No piece matches this filter.',
      'tag.new': 'New', 'tag.best': 'Favourite', 'sizes': 'S to XL · made to measure', 'onesize': 'One size',
      'p.size': 'Size', 'p.custom': 'Made to measure', 'p.one': 'One size', 'p.guide': 'S: 36–38 · M: 40–42 · L: 44–46 · XL: 48–50 (EU)',
      'p.order': 'Order on WhatsApp', 'p.note': 'Cash on delivery in Rabat · Shipping across Morocco', 'p.close': 'Close', 'p.err': 'Pick a size.',
      'msg.intro': 'Hello Maison Lina, I would like to order:', 'msg.model': 'Model', 'msg.price': 'Price', 'msg.size': 'Size', 'msg.ask': 'Is it available?',
      'cus.eyebrow': 'Made to measure', 'cus.title': 'Your caftan, your measurements',
      'cus.s1': 'Fitting and measurements at the boutique (30 min)', 'cus.s2': 'Choose the fabric, colour and embroidery', 'cus.s3': 'Ready in 3 to 5 weeks, alterations included',
      'cus.cta': 'Book a fitting',
      'shop.eyebrow': 'The boutique', 'shop.title': 'Come and try them on',
      'info.eyebrow': 'Find us', 'info.title': 'In the heart of Agdal', 'info.addr': 'Address', 'info.addrv': 'Rue Oued Ziz, Agdal, Rabat',
      'info.hours': 'Opening hours', 'info.h1': 'Monday – Saturday · 10:30 – 20:30', 'info.route': 'Directions on Google Maps',
      'foot.tag': 'Caftans & takchitas · Agdal, Rabat', concept: 'Concept website by',
      'wa.hello': 'Hello Maison Lina, I have a question.', 'wa.custom': 'Hello Maison Lina, I would like to book a fitting for a made-to-measure caftan.',
      'alt.velours': 'Green velvet embroidered with gold thread', 'alt.boutique': 'The boutique, under an arch and a lantern', 'alt.rack': 'Embroidered caftans on a golden rail',
      'alt.bijoux': 'Emerald bracelet and earrings', 'alt.emeraude': 'Emerald caftan'
    }
  }
};

(function () {
  'use strict';
  var D = window.DEMO, LI = { fr: 0, ar: 1, en: 2 };
  var COLORS = { green: '#0F4D3A', ivory: '#F1E7D2', red: '#6E1530' };
  var PRODUCTS = [
    { id: 'emeraude', type: 'caftan', color: 'green', p: 4800, img: 'img/emeraude.jpg?v=4', tag: 'best',
      n: ['Caftan Émeraude', 'قفطان الزمرد', 'Emerald Caftan'],
      d: ['Velours vert profond, broderie main au fil d’or et mdamma assortie. Pour les mariages et les grandes soirées.', 'مخمل أخضر داكن، طرز يدوي بخيط ذهبي ومضمة متناسقة. للأعراس والسهرات الكبيرة.', 'Deep green velvet, hand embroidery in gold thread and a matching belt. For weddings and grand evenings.'] },
    { id: 'ivoire', type: 'caftan', color: 'ivory', p: 4200, img: 'img/ivoire.jpg?v=4', tag: 'new',
      n: ['Caftan Ivoire', 'القفطان العاجي', 'Ivory Caftan'],
      d: ['Crêpe ivoire, sfifa dorée et boutons faits main. Le choix des fiançailles.', 'كريب عاجي، سفيفة ذهبية وعقاد يدوي. اختيار الخطوبة.', 'Ivory crêpe, golden sfifa trim and handmade buttons. The engagement favourite.'] },
    { id: 'bordeaux', type: 'caftan', color: 'red', p: 4500, img: 'img/bordeaux.jpg?v=4',
      n: ['Caftan Bordeaux', 'القفطان العنابي', 'Burgundy Caftan'],
      d: ['Velours bordeaux, broderie or et manches évasées. Élégant pour le henné et les soirées.', 'مخمل عنابي، طرز ذهبي وأكمام واسعة. أنيق للحناء والسهرات.', 'Burgundy velvet, gold embroidery and flared sleeves. Elegant for henna nights and evenings.'] },
    { id: 'jade', type: 'takchita', color: 'green', p: 6900, img: 'img/jade.jpg?v=4', tag: 'new',
      n: ['Takchita Jade', 'تكشيطة اليشم', 'Jade Takchita'],
      d: ['Deux pièces : dfina en velours brodé sur tahtia en mousseline. La pièce maîtresse d’un mariage.', 'قطعتان: دفينة مخمل مطرز فوق تحتية من الموسلين. قطعة العرس الأساسية.', 'Two pieces: embroidered velvet dfina over a chiffon tahtia. The centrepiece of a wedding.'] },
    { id: 'zellige', type: 'caftan', color: 'green', p: 3900, img: 'img/zellige.jpg?v=4',
      n: ['Caftan Zellige', 'قفطان الزليج', 'Zellige Caftan'],
      d: ['Coupe droite et légère, motif géométrique brodé. Facile à porter toute la soirée.', 'قصة مستقيمة وخفيفة بنقش هندسي مطرز. مريح طوال السهرة.', 'Light, straight cut with an embroidered geometric pattern. Easy to wear all evening.'] },
    { id: 'parure', type: 'acc', color: 'green', p: 1200, img: 'img/bijoux.jpg?v=4', one: true,
      n: ['Parure Fès', 'طقم فاس', 'Fès Jewellery Set'],
      d: ['Bracelet manchette et boucles d’oreilles dorés, pierres vert émeraude.', 'دملج وأقراط مذهبة بأحجار خضراء زمردية.', 'Gold-tone cuff bracelet and earrings with emerald-green stones.'] }
  ];
  var TYPES = ['all', 'caftan', 'takchita', 'acc'], SIZES = ['S', 'M', 'L', 'XL', 'custom'];
  var fType = 'all', fColor = 'all', current = null, size = null;
  var $ = function (id) { return document.getElementById(id); };
  var sheet = $('sheet');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function price(p) { var l = D.lang(), s = p.toLocaleString(l === 'en' ? 'en-US' : 'fr-FR'); return l === 'ar' ? s + ' درهم' : l === 'en' ? 'MAD ' + s : s + ' MAD'; }

  function renderFilters() {
    $('f-type').innerHTML = TYPES.map(function (t) { return '<button type="button" class="chip" data-type="' + t + '" aria-pressed="' + (t === fType) + '">' + esc(D.t('type.' + t)) + '</button>'; }).join('');
    $('f-color').innerHTML = '<button type="button" class="dot all" data-color="all" aria-pressed="' + (fColor === 'all') + '" aria-label="' + esc(D.t('color.all')) + '" title="' + esc(D.t('color.all')) + '"></button>' +
      Object.keys(COLORS).map(function (c) { return '<button type="button" class="dot" data-color="' + c + '" style="background:' + COLORS[c] + '" aria-pressed="' + (c === fColor) + '" aria-label="' + esc(D.t('color.' + c)) + '" title="' + esc(D.t('color.' + c)) + '"></button>'; }).join('');
  }
  function renderGrid() {
    var i = LI[D.lang()];
    var list = PRODUCTS.filter(function (p) { return (fType === 'all' || p.type === fType) && (fColor === 'all' || p.color === fColor); });
    $('count').textContent = !list.length ? D.t('count.none') : list.length === 1 ? D.t('count.one') : D.t('count.many').replace('{n}', list.length);
    $('grid').innerHTML = list.map(function (p, k) {
      return '<button type="button" class="card" data-id="' + p.id + '" style="animation-delay:' + k * 60 + 'ms"><span class="card-img"><img src="' + p.img + '" alt="' + esc(p.n[i]) + '" loading="lazy">' +
        (p.tag ? '<span class="badge">' + esc(D.t('tag.' + p.tag)) + '</span>' : '') + '</span>' +
        '<h3>' + esc(p.n[i]) + '</h3><span class="price">' + price(p.p) + '</span><span class="sz">' + esc(D.t(p.one ? 'onesize' : 'sizes')) + '</span></button>';
    }).join('');
  }
  $('f-type').addEventListener('click', function (e) { var b = e.target.closest('[data-type]'); if (b) { fType = b.dataset.type; renderFilters(); renderGrid(); } });
  $('f-color').addEventListener('click', function (e) { var b = e.target.closest('[data-color]'); if (b) { fColor = b.dataset.color; renderFilters(); renderGrid(); } });

  // Product sheet
  function renderSheet() {
    if (!current) return;
    var p = current, i = LI[D.lang()];
    $('p-img').src = p.img; $('p-img').alt = p.n[i];
    $('p-type').textContent = D.t('type.' + p.type);
    $('p-name').textContent = p.n[i]; $('p-price').textContent = price(p.p); $('p-desc').textContent = p.d[i];
    var sizes = p.one ? ['one'] : SIZES;
    $('p-sizes').innerHTML = sizes.map(function (s) {
      var label = s === 'custom' ? D.t('p.custom') : s === 'one' ? D.t('p.one') : s;
      return '<button type="button" class="size" role="radio" data-size="' + s + '" aria-checked="' + (s === size) + '">' + esc(label) + '</button>';
    }).join('');
    document.querySelector('.p-guide').hidden = !!p.one;
  }
  $('grid').addEventListener('click', function (e) {
    var b = e.target.closest('[data-id]'); if (!b) return;
    current = PRODUCTS.filter(function (p) { return p.id === b.dataset.id; })[0];
    size = current.one ? 'one' : null; $('p-error').textContent = '';
    renderSheet(); sheet.showModal();
  });
  $('p-sizes').addEventListener('click', function (e) { var b = e.target.closest('[data-size]'); if (b) { size = b.dataset.size; $('p-error').textContent = ''; renderSheet(); } });
  sheet.addEventListener('click', function (e) { if (e.target === sheet || e.target.closest('[data-close]')) sheet.close(); });
  $('p-order').addEventListener('click', function () {
    if (!size) { $('p-error').textContent = D.t('p.err'); return; }
    var i = LI[D.lang()], s = size === 'custom' ? D.t('p.custom') : size === 'one' ? D.t('onesize') : size;
    var lines = [D.t('msg.intro'), '', D.t('msg.model') + ' : ' + current.n[i], D.t('msg.price') + ' : ' + price(current.p), D.t('msg.size') + ' : ' + s, '', D.t('msg.ask')];
    window.open(D.wa(lines.join('\n')), '_blank', 'noopener');
  });

  D.onLang = function () { renderFilters(); renderGrid(); renderSheet(); };
})();
