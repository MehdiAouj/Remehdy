/* Riad Nakhla demo. Concept site: WhatsApp messages go to the Remehdy number. */
window.DEMO = {
  number: '212752050264',
  i18n: {
    fr: {
      'meta.title': 'Riad Nakhla · Maison d’hôtes dans la médina de Rabat', skip: 'Aller au contenu',
      'nav.rooms': 'Chambres', 'nav.gallery': 'Galerie', 'nav.book': 'Réserver', 'nav.contact': 'Contact', 'nav.open': 'Ouvrir le menu',
      'hero.eyebrow': 'Maison d’hôtes · Médina de Rabat',
      'hero.sub': 'Un patio, une fontaine et cinq chambres, à deux pas de la Kasbah des Oudayas et de l’océan.',
      'cta.book': 'Vérifier mes dates', 'cta.rooms': 'Voir les chambres',
      'perk.1': 'Petit-déjeuner inclus', 'perk.2': 'Terrasse vue océan', 'perk.3': '5 min des Oudayas', 'perk.4': 'Réservation directe, sans commission',
      'rooms.eyebrow': 'Chambres & suites', 'rooms.title': 'Dormir au cœur de la médina', 'rooms.lead': 'Tarifs par nuit pour deux personnes, petit-déjeuner marocain sur la terrasse inclus.',
      'room.night': '/ nuit', 'room.choose': 'Choisir cette chambre', 'room.popular': 'La plus demandée',
      'am.guests': '{n} personnes', 'am.wifi': 'Wi-Fi', 'am.ac': 'Climatisation', 'am.view': 'Vue sur l’océan', 'am.bath': 'Salle de bain en tadelakt',
      'book.eyebrow': 'Réservation directe', 'book.title': 'Vos dates, votre total, en un instant',
      'book.lead': 'Choisissez la chambre et les dates : le total se calcule tout seul. Envoyez la demande sur WhatsApp, nous confirmons la disponibilité dans l’heure.',
      'book.save': 'Chaque réservation directe, c’est 15 à 20 % de commission de plateforme en moins, et le meilleur prix pour vous.',
      'f.room': 'Chambre', 'f.in': 'Arrivée', 'f.out': 'Départ', 'f.guests': 'Voyageurs', 'f.name': 'Votre nom',
      'f.calc': '{n} nuit × {p}', 'f.calcs': '{n} nuits × {p}', 'f.pick': 'Choisissez vos dates',
      'f.note': 'Taxe de séjour (15 MAD / pers. / nuit) payée sur place.', 'f.send': 'Réserver sur WhatsApp',
      'err.dates': 'La date de départ doit être après la date d’arrivée.', 'err.past': 'Choisissez une arrivée à partir d’aujourd’hui.', 'err.name': 'Indiquez votre nom.',
      'msg.intro': 'Bonjour Riad Nakhla, je souhaite réserver.', 'msg.room': 'Chambre', 'msg.in': 'Arrivée', 'msg.out': 'Départ', 'msg.nights': 'Nuits', 'msg.guests': 'Voyageurs', 'msg.total': 'Total estimé', 'msg.name': 'Nom',
      'gal.eyebrow': 'Galerie', 'gal.title': 'Entrez dans le riad',
      'info.eyebrow': 'Nous trouver', 'info.title': 'Dans la médina, près des Oudayas', 'info.addr': 'Adresse', 'info.addrv': 'Médina de Rabat, à 5 min à pied de la Kasbah des Oudayas',
      'info.times': 'Arrivée / départ', 'info.timesv': 'Arrivée dès 14h00 · départ avant 12h00', 'info.route': 'Itinéraire Google Maps',
      'info.access': 'La médina est piétonne : nous venons vous chercher avec vos bagages au parking de Bab El Bahr.',
      'foot.tag': 'Maison d’hôtes · Médina de Rabat', concept: 'Site concept réalisé par',
      'wa.hello': 'Bonjour Riad Nakhla, j’ai une question.',
      'alt.patio': 'Le patio, sa fontaine et ses palmiers', 'alt.vue': 'Vue sur la Kasbah des Oudayas au coucher du soleil', 'alt.suite': 'La Suite Oudaya',
      'alt.salon': 'Le salon de la terrasse', 'alt.couloir': 'Galerie en zellige', 'alt.the': 'Thé à la menthe et dattes'
    },
    ar: {
      'meta.title': 'رياض النخلة · دار ضيافة في المدينة القديمة بالرباط', skip: 'انتقل إلى المحتوى',
      'nav.rooms': 'الغرف', 'nav.gallery': 'الصور', 'nav.book': 'احجز', 'nav.contact': 'اتصل بنا', 'nav.open': 'فتح القائمة',
      'hero.eyebrow': 'دار ضيافة · المدينة القديمة، الرباط',
      'hero.sub': 'رياض بنافورة وخمس غرف، على بعد خطوات من قصبة الوداية والمحيط.',
      'cta.book': 'تحقق من التواريخ', 'cta.rooms': 'اطّلع على الغرف',
      'perk.1': 'الفطور مشمول', 'perk.2': 'سطح بإطلالة على المحيط', 'perk.3': '5 دقائق من الوداية', 'perk.4': 'حجز مباشر بدون عمولة',
      'rooms.eyebrow': 'الغرف والأجنحة', 'rooms.title': 'إقامة في قلب المدينة القديمة', 'rooms.lead': 'الأثمنة لليلة واحدة لشخصين، مع فطور مغربي على السطح.',
      'room.night': '/ الليلة', 'room.choose': 'اختر هذه الغرفة', 'room.popular': 'الأكثر طلبًا',
      'am.guests': '{n} أشخاص', 'am.wifi': 'واي فاي', 'am.ac': 'مكيف الهواء', 'am.view': 'إطلالة على المحيط', 'am.bath': 'حمام بالتادلاكت',
      'book.eyebrow': 'حجز مباشر', 'book.title': 'تواريخك ومجموعك في لحظة',
      'book.lead': 'اختر الغرفة والتواريخ فيُحسب المجموع تلقائيًا. أرسل الطلب عبر واتساب ونؤكد التوفر خلال ساعة.',
      'book.save': 'كل حجز مباشر يوفر 15 إلى 20٪ من عمولة المنصات، وأفضل ثمن لك.',
      'f.room': 'الغرفة', 'f.in': 'الوصول', 'f.out': 'المغادرة', 'f.guests': 'المسافرون', 'f.name': 'الاسم',
      'f.calc': 'ليلة واحدة × {p}', 'f.calcs': '{n} ليالٍ × {p}', 'f.pick': 'اختر التواريخ',
      'f.note': 'ضريبة الإقامة (15 درهم للشخص في الليلة) تُدفع في عين المكان.', 'f.send': 'احجز عبر واتساب',
      'err.dates': 'يجب أن يكون تاريخ المغادرة بعد تاريخ الوصول.', 'err.past': 'اختر تاريخ وصول ابتداءً من اليوم.', 'err.name': 'المرجو كتابة الاسم.',
      'msg.intro': 'السلام عليكم رياض النخلة، أريد الحجز.', 'msg.room': 'الغرفة', 'msg.in': 'الوصول', 'msg.out': 'المغادرة', 'msg.nights': 'عدد الليالي', 'msg.guests': 'المسافرون', 'msg.total': 'المجموع التقديري', 'msg.name': 'الاسم',
      'gal.eyebrow': 'الصور', 'gal.title': 'ادخل إلى الرياض',
      'info.eyebrow': 'العنوان', 'info.title': 'في المدينة القديمة قرب الوداية', 'info.addr': 'العنوان', 'info.addrv': 'المدينة القديمة بالرباط، على بعد 5 دقائق مشيًا من قصبة الوداية',
      'info.times': 'الوصول / المغادرة', 'info.timesv': 'الوصول ابتداءً من 14:00 · المغادرة قبل 12:00', 'info.route': 'الاتجاهات على خرائط Google',
      'info.access': 'المدينة القديمة للراجلين: نستقبلك مع أمتعتك في موقف باب البحر.',
      'foot.tag': 'دار ضيافة · المدينة القديمة، الرباط', concept: 'موقع نموذجي من إنجاز',
      'wa.hello': 'السلام عليكم رياض النخلة، عندي سؤال.',
      'alt.patio': 'الرياض بنافورته ونخيله', 'alt.vue': 'إطلالة على قصبة الوداية عند الغروب', 'alt.suite': 'جناح الوداية',
      'alt.salon': 'صالون السطح', 'alt.couloir': 'رواق بالزليج', 'alt.the': 'أتاي بالنعناع وتمر'
    },
    en: {
      'meta.title': 'Riad Nakhla · Guest house in the medina of Rabat', skip: 'Skip to content',
      'nav.rooms': 'Rooms', 'nav.gallery': 'Gallery', 'nav.book': 'Book', 'nav.contact': 'Contact', 'nav.open': 'Open menu',
      'hero.eyebrow': 'Guest house · Medina of Rabat',
      'hero.sub': 'A patio, a fountain and five rooms, steps from the Kasbah of the Udayas and the ocean.',
      'cta.book': 'Check my dates', 'cta.rooms': 'See the rooms',
      'perk.1': 'Breakfast included', 'perk.2': 'Ocean-view terrace', 'perk.3': '5 min from the Udayas', 'perk.4': 'Direct booking, no commission',
      'rooms.eyebrow': 'Rooms & suites', 'rooms.title': 'Sleep in the heart of the medina', 'rooms.lead': 'Nightly rates for two, Moroccan breakfast on the terrace included.',
      'room.night': '/ night', 'room.choose': 'Choose this room', 'room.popular': 'Most requested',
      'am.guests': '{n} guests', 'am.wifi': 'Wi-Fi', 'am.ac': 'Air conditioning', 'am.view': 'Ocean view', 'am.bath': 'Tadelakt bathroom',
      'book.eyebrow': 'Direct booking', 'book.title': 'Your dates, your total, instantly',
      'book.lead': 'Pick the room and dates and the total is calculated for you. Send the request on WhatsApp and we confirm availability within the hour.',
      'book.save': 'Every direct booking saves 15–20% in platform commission, and gets you the best price.',
      'f.room': 'Room', 'f.in': 'Check-in', 'f.out': 'Check-out', 'f.guests': 'Guests', 'f.name': 'Your name',
      'f.calc': '{n} night × {p}', 'f.calcs': '{n} nights × {p}', 'f.pick': 'Pick your dates',
      'f.note': 'Tourist tax (MAD 15 / person / night) paid on site.', 'f.send': 'Book on WhatsApp',
      'err.dates': 'Check-out must be after check-in.', 'err.past': 'Pick a check-in date from today.', 'err.name': 'Please enter your name.',
      'msg.intro': 'Hello Riad Nakhla, I would like to book.', 'msg.room': 'Room', 'msg.in': 'Check-in', 'msg.out': 'Check-out', 'msg.nights': 'Nights', 'msg.guests': 'Guests', 'msg.total': 'Estimated total', 'msg.name': 'Name',
      'gal.eyebrow': 'Gallery', 'gal.title': 'Step inside the riad',
      'info.eyebrow': 'Find us', 'info.title': 'In the medina, by the Udayas', 'info.addr': 'Address', 'info.addrv': 'Medina of Rabat, a 5-minute walk from the Kasbah of the Udayas',
      'info.times': 'Check-in / out', 'info.timesv': 'Check-in from 14:00 · check-out by 12:00', 'info.route': 'Directions on Google Maps',
      'info.access': 'The medina is car-free: we meet you and your luggage at the Bab El Bahr car park.',
      'foot.tag': 'Guest house · Medina of Rabat', concept: 'Concept website by',
      'wa.hello': 'Hello Riad Nakhla, I have a question.',
      'alt.patio': 'The patio with its fountain and palms', 'alt.vue': 'View of the Kasbah of the Udayas at sunset', 'alt.suite': 'The Oudaya Suite',
      'alt.salon': 'The terrace lounge', 'alt.couloir': 'Zellige gallery', 'alt.the': 'Mint tea and dates'
    }
  }
};

(function () {
  'use strict';
  var D = window.DEMO, LI = { fr: 0, ar: 1, en: 2 };
  var ROOMS = [
    { id: 'oudaya', img: 'img/suite.jpg?v=4', p: 1200, guests: 2, popular: true, am: ['wifi', 'ac', 'bath'],
      n: ['Suite Oudaya', 'جناح الوداية', 'Oudaya Suite'],
      d: ['Plafond en bois de cèdre sculpté, grand lit et salon privé donnant sur le patio.', 'سقف من خشب الأرز المنقوش، سرير كبير وصالون خاص يطل على الرياض.', 'Carved cedar ceiling, king bed and private lounge overlooking the patio.'] },
    { id: 'andalouse', img: 'img/chambre.jpg?v=4', p: 750, guests: 2, am: ['wifi', 'ac'],
      n: ['Chambre Andalouse', 'الغرفة الأندلسية', 'Andalusian Room'],
      d: ['Chambre douce et lumineuse, zellige d’origine et lit double.', 'غرفة هادئة ومشرقة، بزليج أصيل وسرير مزدوج.', 'Calm, bright room with original zellige and a double bed.'] },
    { id: 'terrasse', img: 'img/vue.jpg?v=4', p: 1500, guests: 3, am: ['view', 'wifi', 'ac'],
      n: ['Suite Terrasse', 'جناح السطح', 'Terrace Suite'],
      d: ['Au dernier étage, terrasse privée face aux Oudayas et à l’océan.', 'في الطابق الأخير، سطح خاص يطل على الوداية والمحيط.', 'Top floor, private terrace facing the Udayas and the ocean.'] }
  ];
  var AM_ICON = { wifi: 'wifi', ac: 'snow', view: 'sun', bath: 'cup' };
  var $ = function (id) { return document.getElementById(id); };
  var form = $('book-form'), roomSel = $('b-room'), dIn = $('b-in'), dOut = $('b-out'), err = $('b-error');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function price(p) { var l = D.lang(), s = p.toLocaleString(l === 'en' ? 'en-US' : 'fr-FR'); return l === 'ar' ? s + ' درهم' : l === 'en' ? 'MAD ' + s : s + ' MAD'; }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function addDays(s, n) { var d = new Date(s + 'T12:00'); d.setDate(d.getDate() + n); return iso(d); }
  function room() { return ROOMS.filter(function (r) { return r.id === roomSel.value; })[0] || ROOMS[0]; }
  function nights() { return dIn.value && dOut.value ? Math.round((new Date(dOut.value + 'T12:00') - new Date(dIn.value + 'T12:00')) / 864e5) : 0; }
  function fmt(s) { return new Date(s + 'T12:00').toLocaleDateString(D.lang() + '-MA', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }); }

  function renderRooms() {
    var i = LI[D.lang()];
    $('rooms').innerHTML = ROOMS.map(function (r) {
      var am = ['<li><svg aria-hidden="true"><use href="#bed"/></svg>' + esc(D.t('am.guests').replace('{n}', r.guests)) + '</li>'].concat(r.am.map(function (a) {
        return '<li><svg aria-hidden="true"><use href="#' + AM_ICON[a] + '"/></svg>' + esc(D.t('am.' + a)) + '</li>';
      })).join('');
      return '<article class="room"><div class="room-img"><img src="' + r.img + '" alt="' + esc(r.n[i]) + '" loading="lazy">' +
        (r.popular ? '<span class="room-badge">' + esc(D.t('room.popular')) + '</span>' : '') + '</div>' +
        '<div class="room-body"><h3>' + esc(r.n[i]) + '</h3><p class="room-price"><strong>' + price(r.p) + '</strong> ' + esc(D.t('room.night')) + '</p>' +
        '<p>' + esc(r.d[i]) + '</p><ul class="amen">' + am + '</ul>' +
        '<a class="btn btn-ghost" href="#reserver" data-pick="' + r.id + '">' + esc(D.t('room.choose')) + '</a></div></article>';
    }).join('');
    var v = roomSel.value;
    roomSel.innerHTML = ROOMS.map(function (r) { return '<option value="' + r.id + '">' + esc(r.n[i]) + ' · ' + price(r.p) + '</option>'; }).join('');
    roomSel.value = v || 'oudaya';
  }
  $('rooms').addEventListener('click', function (e) { var a = e.target.closest('[data-pick]'); if (a) { roomSel.value = a.dataset.pick; update(); } });

  function update() {
    var n = nights(), r = room();
    $('sum-calc').textContent = n > 0 ? D.t(n > 1 ? 'f.calcs' : 'f.calc').replace('{n}', n).replace('{p}', price(r.p)) : D.t('f.pick');
    var total = n > 0 ? price(n * r.p) : '';
    if ($('sum-total').textContent !== total) { $('sum-total').textContent = total; D.bump($('sum-total')); }
    var g = $('b-guests'); Array.prototype.forEach.call(g.options, function (o) { o.disabled = Number(o.value) > r.guests; });
    if (Number(g.value) > r.guests) g.value = String(r.guests);
  }
  var today = iso(new Date());
  dIn.min = today; dIn.value = addDays(today, 14); dOut.value = addDays(today, 17); dOut.min = addDays(dIn.value, 1);
  dIn.addEventListener('change', function () {
    if (!dIn.value) { update(); return; } // field cleared: keep the old minimum instead of an invalid date
    dOut.min = addDays(dIn.value, 1);
    if (!dOut.value || dOut.value <= dIn.value) dOut.value = addDays(dIn.value, 1);
    update();
  });
  [dOut, roomSel].forEach(function (el) { el.addEventListener('change', update); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nm = $('b-name').value.trim(), n = nights();
    var p = !dIn.value || dIn.value < today ? 'err.past' : n < 1 ? 'err.dates' : !nm ? 'err.name' : '';
    if (p) { err.textContent = D.t(p); if (p === 'err.name') $('b-name').focus(); return; }
    err.textContent = '';
    var r = room(), i = LI[D.lang()];
    var lines = [D.t('msg.intro'), '',
      D.t('msg.room') + ' : ' + r.n[i] + ' (' + price(r.p) + ' ' + D.t('room.night') + ')',
      D.t('msg.in') + ' : ' + fmt(dIn.value), D.t('msg.out') + ' : ' + fmt(dOut.value),
      D.t('msg.nights') + ' : ' + n, D.t('msg.guests') + ' : ' + $('b-guests').value,
      D.t('msg.total') + ' : ' + price(n * r.p), D.t('msg.name') + ' : ' + nm];
    window.open(D.wa(lines.join('\n')), '_blank', 'noopener');
  });

  D.onLang = function () { renderRooms(); update(); };
})();
