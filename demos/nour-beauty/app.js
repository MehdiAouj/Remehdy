/* Nour Beauty Lounge demo. Concept site: WhatsApp messages go to the Remehdy number. */
window.DEMO = {
  number: '212752050264',
  i18n: {
    fr: {
      'meta.title': 'Nour Beauty Lounge · Salon de beauté à Hay Riad, Rabat', skip: 'Aller au contenu',
      'nav.services': 'Prestations', 'nav.book': 'Rendez-vous', 'nav.gallery': 'Le salon', 'nav.info': 'Infos', 'nav.open': 'Ouvrir le menu',
      'hero.eyebrow': 'Salon de beauté · Hay Riad, Rabat',
      'hero.sub': 'Coiffure, ongles, soins du visage et hammam, dans un salon lumineux pensé pour prendre le temps. Choisissez vos prestations, votre créneau, et c’est confirmé sur WhatsApp.',
      'cta.book': 'Prendre rendez-vous', 'cta.prices': 'Voir les tarifs',
      'svc.title': 'Nos services', 'svc.lead': 'Touchez une prestation pour l’ajouter à votre rendez-vous. Tarifs en dirhams, produits professionnels inclus.',
      'cat.hair': 'Cheveux', 'cat.nails': 'Ongles', 'cat.face': 'Visage & regard', 'cat.spa': 'Hammam & spa',
      'book.title': 'Prendre un rendez-vous', 'book.picked': 'Services sélectionnés', 'book.none': 'Aucun service pour l’instant : choisissez-en dans la liste.',
      'book.total': 'Total : {p} · environ {d}', 'book.slot': 'Choisir un horaire',
      'book.eyebrow': 'Comment ça marche', 'book.title2': 'Fini les « c’est combien ? » à 23 h',
      'book.s1': 'Choisissez une ou plusieurs prestations', 'book.s2': 'Sélectionnez le jour et l’heure qui vous arrangent', 'book.s3': 'Envoyez : nous confirmons sur WhatsApp',
      'cal.prev': 'Mois précédent', 'cal.next': 'Mois suivant', 'cal.closed': 'Fermé le lundi',
      'f.name': 'Votre prénom', 'f.send': 'Confirmer sur WhatsApp',
      'err.svc': 'Choisissez au moins une prestation.', 'err.date': 'Choisissez un jour dans le calendrier.', 'err.slot': 'Choisissez un horaire.', 'err.name': 'Indiquez votre prénom.',
      'msg.intro': 'Bonjour Nour Beauty Lounge, je souhaite prendre rendez-vous.', 'msg.svc': 'Prestations', 'msg.total': 'Total', 'msg.date': 'Date', 'msg.time': 'Heure', 'msg.name': 'Prénom',
      'selbar.one': '1 prestation · {p}', 'selbar.many': '{n} prestations · {p}', 'selbar.go': 'Réserver',
      'gal.title': 'Le salon',
      'info.eyebrow': 'Nous trouver', 'info.title': 'Au cœur de Hay Riad', 'info.addr': 'Adresse', 'info.addrv': 'Mahaj Riad, Hay Riad, Rabat',
      'info.hours': 'Horaires', 'info.h1': 'Du mardi au dimanche · 10h00 – 20h00', 'info.h2': 'Fermé le lundi', 'info.route': 'Itinéraire Google Maps',
      'foot.tag': 'Salon de beauté · Hay Riad, Rabat', concept: 'Site concept réalisé par',
      'wa.hello': 'Bonjour Nour Beauty Lounge, j’ai une question.',
      'alt.mains': 'Manucure couleur prune, mains posées sur une serviette', 'alt.parfum': 'Serviettes moelleuses et flacon de parfum rose', 'alt.salon': 'Le salon, miroirs en arche et fauteuils roses',
      'alt.fauteuils': 'Fauteuils de coiffure en velours rose', 'alt.fleurs': 'Branches de cerisier en fleurs', 'alt.bougie': 'Bougie et coupelle dorée'
    },
    ar: {
      'meta.title': 'نور بيوتي لاونج · صالون تجميل بحي الرياض، الرباط', skip: 'انتقل إلى المحتوى',
      'nav.services': 'الخدمات', 'nav.book': 'موعد', 'nav.gallery': 'الصالون', 'nav.info': 'معلومات', 'nav.open': 'فتح القائمة',
      'hero.eyebrow': 'صالون تجميل · حي الرياض، الرباط',
      'hero.sub': 'تصفيف الشعر، الأظافر، العناية بالوجه والحمام، في صالون مشرق يمنحك وقتك. اختاري خدماتك وموعدك، والتأكيد على واتساب.',
      'cta.book': 'احجزي موعدًا', 'cta.prices': 'اطّلعي على الأثمنة',
      'svc.title': 'خدماتنا', 'svc.lead': 'اضغطي على الخدمة لإضافتها إلى موعدك. الأثمنة بالدرهم والمنتجات الاحترافية مشمولة.',
      'cat.hair': 'الشعر', 'cat.nails': 'الأظافر', 'cat.face': 'الوجه والعيون', 'cat.spa': 'الحمام والسبا',
      'book.title': 'احجزي موعدًا', 'book.picked': 'الخدمات المختارة', 'book.none': 'لم تختاري أي خدمة بعد: اختاري من القائمة.',
      'book.total': 'المجموع: {p} · حوالي {d}', 'book.slot': 'اختاري الساعة',
      'book.eyebrow': 'كيف يعمل', 'book.title2': 'وداعًا لرسائل «شحال الثمن؟» في منتصف الليل',
      'book.s1': 'اختاري خدمة أو أكثر', 'book.s2': 'حدّدي اليوم والساعة المناسبين', 'book.s3': 'أرسلي، ونؤكد لك على واتساب',
      'cal.prev': 'الشهر السابق', 'cal.next': 'الشهر التالي', 'cal.closed': 'مغلق يوم الإثنين',
      'f.name': 'الاسم', 'f.send': 'أكّدي عبر واتساب',
      'err.svc': 'اختاري خدمة واحدة على الأقل.', 'err.date': 'اختاري يومًا من التقويم.', 'err.slot': 'اختاري ساعة.', 'err.name': 'المرجو كتابة الاسم.',
      'msg.intro': 'السلام عليكم نور بيوتي لاونج، أريد حجز موعد.', 'msg.svc': 'الخدمات', 'msg.total': 'المجموع', 'msg.date': 'التاريخ', 'msg.time': 'الساعة', 'msg.name': 'الاسم',
      'selbar.one': 'خدمة واحدة · {p}', 'selbar.many': '{n} خدمات · {p}', 'selbar.go': 'احجزي',
      'gal.title': 'الصالون',
      'info.eyebrow': 'العنوان', 'info.title': 'في قلب حي الرياض', 'info.addr': 'العنوان', 'info.addrv': 'محج الرياض، حي الرياض، الرباط',
      'info.hours': 'أوقات العمل', 'info.h1': 'من الثلاثاء إلى الأحد · 10:00 – 20:00', 'info.h2': 'مغلق يوم الإثنين', 'info.route': 'الاتجاهات على خرائط Google',
      'foot.tag': 'صالون تجميل · حي الرياض، الرباط', concept: 'موقع نموذجي من إنجاز',
      'wa.hello': 'السلام عليكم نور بيوتي لاونج، عندي سؤال.',
      'alt.mains': 'مانيكير بلون البرقوق', 'alt.parfum': 'مناشف ناعمة وقارورة عطر وردية', 'alt.salon': 'الصالون بمرايا مقوسة وكراسي وردية',
      'alt.fauteuils': 'كراسي تصفيف وردية', 'alt.fleurs': 'أغصان مزهرة', 'alt.bougie': 'شمعة وصحن ذهبي'
    },
    en: {
      'meta.title': 'Nour Beauty Lounge · Beauty salon in Hay Riad, Rabat', skip: 'Skip to content',
      'nav.services': 'Services', 'nav.book': 'Book', 'nav.gallery': 'The salon', 'nav.info': 'Info', 'nav.open': 'Open menu',
      'hero.eyebrow': 'Beauty salon · Hay Riad, Rabat',
      'hero.sub': 'Hair, nails, facials and hammam in a bright salon made for taking your time. Pick your services and a time slot, and we confirm on WhatsApp.',
      'cta.book': 'Book an appointment', 'cta.prices': 'See prices',
      'svc.title': 'Our services', 'svc.lead': 'Tap a service to add it to your appointment. Prices in dirhams, professional products included.',
      'cat.hair': 'Hair', 'cat.nails': 'Nails', 'cat.face': 'Face & lashes', 'cat.spa': 'Hammam & spa',
      'book.title': 'Book an appointment', 'book.picked': 'Selected services', 'book.none': 'No service yet: pick one from the list.',
      'book.total': 'Total: {p} · about {d}', 'book.slot': 'Pick a time',
      'book.eyebrow': 'How it works', 'book.title2': 'No more “how much is it?” at 11 pm',
      'book.s1': 'Pick one or more services', 'book.s2': 'Choose the day and time that suit you', 'book.s3': 'Send it: we confirm on WhatsApp',
      'cal.prev': 'Previous month', 'cal.next': 'Next month', 'cal.closed': 'Closed on Mondays',
      'f.name': 'Your first name', 'f.send': 'Confirm on WhatsApp',
      'err.svc': 'Pick at least one service.', 'err.date': 'Pick a day in the calendar.', 'err.slot': 'Pick a time.', 'err.name': 'Please enter your first name.',
      'msg.intro': 'Hello Nour Beauty Lounge, I would like to book an appointment.', 'msg.svc': 'Services', 'msg.total': 'Total', 'msg.date': 'Date', 'msg.time': 'Time', 'msg.name': 'Name',
      'selbar.one': '1 service · {p}', 'selbar.many': '{n} services · {p}', 'selbar.go': 'Book',
      'gal.title': 'The salon',
      'info.eyebrow': 'Find us', 'info.title': 'In the heart of Hay Riad', 'info.addr': 'Address', 'info.addrv': 'Mahaj Riad, Hay Riad, Rabat',
      'info.hours': 'Opening hours', 'info.h1': 'Tuesday to Sunday · 10:00 – 20:00', 'info.h2': 'Closed on Mondays', 'info.route': 'Directions on Google Maps',
      'foot.tag': 'Beauty salon · Hay Riad, Rabat', concept: 'Concept website by',
      'wa.hello': 'Hello Nour Beauty Lounge, I have a question.',
      'alt.mains': 'Plum manicure, hands resting on a towel', 'alt.parfum': 'Soft towels and a pink perfume bottle', 'alt.salon': 'The salon, arched mirrors and pink chairs',
      'alt.fauteuils': 'Pink velvet salon chairs', 'alt.fleurs': 'Blossoming branches', 'alt.bougie': 'Candle and golden dish'
    }
  }
};

(function () {
  'use strict';
  var D = window.DEMO, LI = { fr: 0, ar: 1, en: 2 };
  var ICONS = {
    hair: '<path d="M5 4c0 6 2 10 7 16M9 4c0 5 1.5 8 5 12M13 4c0 4 1 6 3 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    nails: '<path d="M9 21V11a3 3 0 0 1 6 0v10zM10 8V4h4v4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    face: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/>',
    spa: '<path d="M12 21c-5 0-8-3-8-7 4 0 7 2 8 7zm0 0c5 0 8-3 8-7-4 0-7 2-8 7zM12 21c-2-4-2-10 0-15 2 5 2 11 0 15z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'
  };
  // id: [fr, ar, en] name, price MAD, minutes
  var SERVICES = {
    hair: [
      ['brushing', ['Brushing', 'براشينغ', 'Blow-dry'], 80, 45],
      ['coupe', ['Coupe & brushing', 'قص وبراشينغ', 'Cut & blow-dry'], 150, 60],
      ['couleur', ['Coloration racines', 'صباغة الجذور', 'Root colour'], 250, 90],
      ['keratine', ['Soin kératine', 'علاج الكيراتين', 'Keratin treatment'], 900, 180],
      ['soiree', ['Coiffure de soirée', 'تسريحة سهرة', 'Evening hairstyle'], 300, 60]
    ],
    nails: [
      ['manucure', ['Manucure', 'مانيكير', 'Manicure'], 150, 45],
      ['semi', ['Manucure semi-permanent', 'مانيكير شبه دائم', 'Gel polish manicure'], 200, 60],
      ['pedicure', ['Pédicure spa', 'باديكير سبا', 'Spa pedicure'], 180, 60],
      ['gel', ['Pose capsules gel', 'تركيب أظافر جل', 'Gel extensions'], 350, 90]
    ],
    face: [
      ['eclat', ['Soin visage éclat', 'علاج الوجه للإشراقة', 'Radiance facial'], 300, 60],
      ['sourcils', ['Sourcils au fil', 'الحواجب بالخيط', 'Eyebrow threading'], 50, 15],
      ['cils', ['Rehaussement de cils', 'رفع الرموش', 'Lash lift'], 250, 60],
      ['maquillage', ['Maquillage de soirée', 'ماكياج سهرة', 'Evening make-up'], 350, 60]
    ],
    spa: [
      ['hammam', ['Hammam & gommage', 'حمام مع الكسال', 'Hammam & scrub'], 200, 60],
      ['hammam-massage', ['Hammam + massage', 'حمام + تدليك', 'Hammam + massage'], 450, 120],
      ['massage', ['Massage relaxant 60 min', 'تدليك استرخائي 60 دقيقة', 'Relaxing massage 60 min'], 400, 60],
      ['henne', ['Henné des mains', 'حناء اليدين', 'Hand henna'], 150, 45]
    ]
  };
  var CATS = Object.keys(SERVICES), BY_ID = {};
  CATS.forEach(function (c) { SERVICES[c].forEach(function (s) { BY_ID[s[0]] = { cat: c, n: s[1], p: s[2], m: s[3] }; }); });

  var cat = 'hair', picked = ['manucure'], day = null, slot = null;
  var now = new Date(), view = new Date(now.getFullYear(), now.getMonth(), 1);
  var OPEN = 10, CLOSE = 20, SLOTS = [10, 11, 12, 13, 14, 15, 16, 17, 18];
  var $ = function (id) { return document.getElementById(id); };
  var err = $('r-error');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function price(p) { var l = D.lang(); return l === 'ar' ? p + ' درهم' : l === 'en' ? 'MAD ' + p : p + ' MAD'; }
  function dur(m) {
    var h = Math.floor(m / 60), r = m % 60, l = D.lang();
    if (l === 'ar') return (h ? h + ' س' : '') + (h && r ? ' ' : '') + (r ? r + ' د' : '');
    return (h ? h + ' h' : '') + (h && r ? ' ' : '') + (r ? (h ? String(r).padStart(2, '0') : r + ' min') : '');
  }
  function name(id) { return BY_ID[id].n[LI[D.lang()]]; }
  function totals() { return picked.reduce(function (a, id) { a.p += BY_ID[id].p; a.m += BY_ID[id].m; return a; }, { p: 0, m: 0 }); }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function hm(h) { return D.lang() === 'fr' ? h + 'h00' : h + ':00'; }

  // Services
  function renderTabs() {
    document.querySelector('.tabs').innerHTML = CATS.map(function (c) {
      return '<button class="tab" role="tab" id="tab-' + c + '" aria-controls="svc-panel" aria-selected="' + (c === cat) + '" data-cat="' + c + '">' + esc(D.t('cat.' + c)) + '</button>';
    }).join('');
    $('svc-panel').setAttribute('aria-labelledby', 'tab-' + cat);
  }
  function renderServices() {
    var i = LI[D.lang()];
    $('svc-panel').innerHTML = SERVICES[cat].map(function (s, k) {
      return '<button type="button" class="svc" data-svc="' + s[0] + '" aria-pressed="' + (picked.indexOf(s[0]) > -1) + '" style="animation-delay:' + k * 50 + 'ms">' +
        '<span class="svc-ic"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[cat] + '</svg></span>' +
        '<span><span class="svc-name">' + esc(s[1][i]) + '</span><span class="svc-dur">' + dur(s[3]) + '</span></span>' +
        '<span class="svc-price">' + price(s[2]) + '</span><span class="svc-tick" aria-hidden="true"><svg><use href="#check"/></svg></span></button>';
    }).join('');
  }
  document.querySelector('.tabs').addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; renderTabs(); renderServices();
  });
  function toggle(id) {
    var k = picked.indexOf(id); if (k > -1) picked.splice(k, 1); else picked.push(id);
    document.querySelectorAll('[data-svc="' + id + '"]').forEach(function (b) { b.setAttribute('aria-pressed', k < 0); });
    renderPicked(); renderSlots(); D.bump($('total'));
  }
  $('svc-panel').addEventListener('click', function (e) { var b = e.target.closest('[data-svc]'); if (b) toggle(b.dataset.svc); });
  $('chips').addEventListener('click', function (e) { var b = e.target.closest('[data-chip]'); if (b) toggle(b.dataset.chip); });

  function renderPicked() {
    var t = totals();
    $('chips').innerHTML = picked.length ? picked.map(function (id) {
      return '<button type="button" class="chip" data-chip="' + id + '" aria-label="' + esc(name(id)) + ' ×">' + esc(name(id)) + '<span aria-hidden="true">×</span></button>';
    }).join('') : '<p class="chips-empty">' + esc(D.t('book.none')) + '</p>';
    $('total').textContent = picked.length ? D.t('book.total').replace('{p}', price(t.p)).replace('{d}', dur(t.m)) : '';
    $('selbar-txt').textContent = (picked.length === 1 ? D.t('selbar.one') : D.t('selbar.many')).replace('{n}', picked.length).replace('{p}', price(t.p));
    updateBar();
  }

  // Sticky selection bar: visible when services are picked and the booking card is off screen
  var bookVisible = false;
  function updateBar() { $('selbar').hidden = !picked.length || bookVisible; }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { bookVisible = es[0].isIntersecting; updateBar(); }, { threshold: .15 }).observe($('rdv'));
  }

  // Calendar (weeks start on Monday, closed Mondays, up to 2 months ahead)
  function renderCal() {
    var l = D.lang() + '-MA';
    $('cal-title').textContent = view.toLocaleDateString(l, { month: 'long', year: 'numeric' });
    var html = '', ref = new Date(2024, 0, 1); // a Monday
    for (var k = 0; k < 7; k++) html += '<span class="cal-dow" role="columnheader">' + new Date(2024, 0, 1 + k).toLocaleDateString(l, { weekday: 'short' }).replace('.', '') + '</span>';
    var lead = (new Date(view.getFullYear(), view.getMonth(), 1).getDay() + 6) % 7;
    for (k = 0; k < lead; k++) html += '<span></span>';
    var days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate(), today = iso(now);
    for (var d = 1; d <= days; d++) {
      var dt = new Date(view.getFullYear(), view.getMonth(), d), s = iso(dt);
      var off = s < today || dt.getDay() === 1 || (s === today && now.getHours() >= SLOTS[SLOTS.length - 1]);
      html += '<button type="button" class="day' + (s === today ? ' today' : '') + '" data-day="' + s + '"' + (off ? ' disabled' : '') +
        ' aria-pressed="' + (s === day) + '" aria-label="' + dt.toLocaleDateString(l, { weekday: 'long', day: 'numeric', month: 'long' }) + '">' + d + '</button>';
    }
    $('cal-grid').innerHTML = html;
    var first = new Date(now.getFullYear(), now.getMonth(), 1);
    document.querySelector('[data-month="-1"]').disabled = view <= first;
    document.querySelector('[data-month="1"]').disabled = view >= new Date(first.getFullYear(), first.getMonth() + 2, 1);
  }
  $('calendar').addEventListener('click', function (e) {
    var m = e.target.closest('[data-month]');
    if (m && !m.disabled) { view = new Date(view.getFullYear(), view.getMonth() + Number(m.dataset.month), 1); renderCal(); return; }
    var b = e.target.closest('[data-day]');
    if (b && !b.disabled) { day = b.dataset.day; slot = null; renderCal(); renderSlots(); }
  });

  function renderSlots() {
    var len = totals().m || 60, isToday = day === iso(now);
    $('slots').innerHTML = SLOTS.map(function (h) {
      var off = !day || h * 60 + len > CLOSE * 60 || (isToday && h <= now.getHours());
      if (off && slot === h) slot = null;
      return '<button type="button" class="slot" data-slot="' + h + '"' + (off ? ' disabled' : '') + ' aria-pressed="' + (slot === h) + '">' + hm(h) + '</button>';
    }).join('');
  }
  $('slots').addEventListener('click', function (e) {
    var b = e.target.closest('[data-slot]'); if (!b || b.disabled) return; slot = Number(b.dataset.slot); renderSlots();
  });

  $('r-send').addEventListener('click', function () {
    var nm = $('r-name').value.trim();
    var problem = !picked.length ? 'err.svc' : !day ? 'err.date' : slot === null ? 'err.slot' : !nm ? 'err.name' : '';
    if (problem) { err.textContent = D.t(problem); if (problem === 'err.name') $('r-name').focus(); return; }
    err.textContent = '';
    var t = totals(), date = new Date(day + 'T12:00').toLocaleDateString(D.lang() + '-MA', { weekday: 'long', day: 'numeric', month: 'long' });
    var lines = [D.t('msg.intro'), '',
      D.t('msg.svc') + ' : ' + picked.map(function (id) { return name(id) + ' (' + price(BY_ID[id].p) + ')'; }).join(', '),
      D.t('msg.total') + ' : ' + price(t.p) + ' · ' + dur(t.m),
      D.t('msg.date') + ' : ' + date, D.t('msg.time') + ' : ' + hm(slot), D.t('msg.name') + ' : ' + nm];
    window.open(D.wa(lines.join('\n')), '_blank', 'noopener');
  });

  D.onLang = function () { renderTabs(); renderServices(); renderPicked(); renderCal(); renderSlots(); };
})();
