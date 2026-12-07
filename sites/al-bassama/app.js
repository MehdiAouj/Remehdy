/* Al Bassama Dental demo. Concept site: WhatsApp messages go to the Remehdy number. */
window.DEMO = {
  number: '212752050264',
  i18n: {
    fr: {
      'meta.title': 'Al Bassama Dental · Clinique dentaire à Rabat', skip: 'Aller au contenu',
      'nav.care': 'Soins', 'nav.team': 'Équipe', 'nav.faq': 'Questions', 'nav.contact': 'Contact', 'nav.open': 'Ouvrir le menu',
      'hero.eyebrow': 'Clinique dentaire · Rabat', 'hero.title': 'Votre sourire, notre priorité',
      'hero.sub': 'Soins dentaires modernes et personnalisés à Rabat. Nous expliquons chaque étape avant de commencer, sans jargon et sans surprise sur le prix.',
      'cta.book': 'Prendre rendez-vous', 'cta.care': 'Découvrir nos soins',
      'trust.1': 'ans d’expérience', 'trust.2t': 'Urgences', 'trust.2': 'reçues le jour même', 'trust.3': 'CNSS · CNOPS · mutuelles',
      'care.eyebrow': 'Nos soins', 'care.title': 'Expliqués simplement',
      'care.lead': 'Ce que nous faisons, combien de temps cela prend, et à partir de quel prix. Le devis exact est donné après la consultation.',
      'care.from': 'À partir de {p}', 'care.quote': 'Sur devis',
      'team.eyebrow': 'L’équipe', 'team.title': 'Des visages avant le fauteuil',
      'book.eyebrow': 'Rendez-vous', 'book.title': 'Prendre un rendez-vous',
      'book.lead': 'Choisissez le soin et un créneau. Notre assistante vous confirme sur WhatsApp, et vous envoie un rappel la veille.',
      'book.urgent': '<strong>Douleur ou urgence ?</strong> Écrivez « URGENCE » sur WhatsApp : nous vous recevons le jour même.',
      'f.care': 'Soin', 'f.date': 'Date', 'f.time': 'Horaire', 'f.name': 'Nom et prénom', 'f.first': 'Première visite ?', 'f.yes': 'Oui', 'f.no': 'Non, déjà patient',
      'f.send': 'Confirmer sur WhatsApp', 'f.sat': 'Le samedi, la clinique est ouverte le matin seulement.', 'f.sun': 'La clinique est fermée le dimanche : choisissez un autre jour.',
      'err.date': 'Choisissez une date (lundi à samedi).', 'err.slot': 'Choisissez un horaire.', 'err.name': 'Indiquez votre nom.',
      'msg.intro': 'Bonjour Al Bassama Dental, je souhaite prendre rendez-vous.', 'msg.care': 'Soin', 'msg.date': 'Date', 'msg.time': 'Horaire', 'msg.name': 'Nom', 'msg.first': 'Première visite', 'msg.yes': 'oui', 'msg.no': 'non',
      'faq.eyebrow': 'Questions fréquentes', 'faq.title': 'Ce que nos patients nous demandent',
      'info.eyebrow': 'Nous trouver', 'info.title': 'Face à la Tour Hassan', 'info.addr': 'Adresse', 'info.addrv': 'Quartier Hassan, Rabat · 1er étage, ascenseur',
      'info.hours': 'Horaires', 'info.h1': 'Lundi – vendredi · 9h00 – 19h00', 'info.h2': 'Samedi · 9h00 – 13h00', 'info.route': 'Itinéraire Google Maps',
      'foot.tag': 'Clinique dentaire · Rabat', concept: 'Site concept réalisé par',
      'wa.hello': 'Bonjour Al Bassama Dental, j’ai une question.',
      'alt.cabinet': 'Salle de soins lumineuse avec fauteuil dentaire', 'alt.accueil': 'L’accueil de la clinique', 'alt.salon': 'Salle d’attente', 'alt.zellige': 'Mur en zellige turquoise'
    },
    ar: {
      'meta.title': 'عيادة البسمة لطب الأسنان · الرباط', skip: 'انتقل إلى المحتوى',
      'nav.care': 'العلاجات', 'nav.team': 'الفريق', 'nav.faq': 'أسئلة', 'nav.contact': 'اتصل بنا', 'nav.open': 'فتح القائمة',
      'hero.eyebrow': 'عيادة طب الأسنان · الرباط', 'hero.title': 'ابتسامتك أولويتنا',
      'hero.sub': 'علاجات أسنان حديثة ومخصصة في الرباط. نشرح كل مرحلة قبل البدء، بلا مصطلحات معقدة وبلا مفاجآت في الثمن.',
      'cta.book': 'احجز موعدًا', 'cta.care': 'اكتشف علاجاتنا',
      'trust.1': 'سنة من الخبرة', 'trust.2t': 'المستعجلات', 'trust.2': 'نستقبلها في نفس اليوم', 'trust.3': 'CNSS · CNOPS · التعاضديات',
      'care.eyebrow': 'علاجاتنا', 'care.title': 'بشرح بسيط',
      'care.lead': 'ماذا نفعل، كم يستغرق، وابتداءً من أي ثمن. يُعطى الثمن النهائي بعد الفحص.',
      'care.from': 'ابتداءً من {p}', 'care.quote': 'حسب التقدير',
      'team.eyebrow': 'الفريق', 'team.title': 'تعرّف على الفريق قبل الكرسي',
      'book.eyebrow': 'المواعيد', 'book.title': 'احجز موعدًا',
      'book.lead': 'اختر العلاج والموعد. تؤكد لك المساعدة عبر واتساب وترسل لك تذكيرًا في اليوم السابق.',
      'book.urgent': '<strong>ألم أو حالة مستعجلة؟</strong> اكتب «مستعجل» على واتساب ونستقبلك في نفس اليوم.',
      'f.care': 'العلاج', 'f.date': 'التاريخ', 'f.time': 'الساعة', 'f.name': 'الاسم الكامل', 'f.first': 'أول زيارة؟', 'f.yes': 'نعم', 'f.no': 'لا، مريض سابق',
      'f.send': 'أكّد عبر واتساب', 'f.sat': 'يوم السبت، العيادة مفتوحة في الصباح فقط.', 'f.sun': 'العيادة مغلقة يوم الأحد: اختر يومًا آخر.',
      'err.date': 'اختر تاريخًا (من الإثنين إلى السبت).', 'err.slot': 'اختر ساعة.', 'err.name': 'المرجو كتابة الاسم.',
      'msg.intro': 'السلام عليكم عيادة البسمة، أريد حجز موعد.', 'msg.care': 'العلاج', 'msg.date': 'التاريخ', 'msg.time': 'الساعة', 'msg.name': 'الاسم', 'msg.first': 'أول زيارة', 'msg.yes': 'نعم', 'msg.no': 'لا',
      'faq.eyebrow': 'أسئلة شائعة', 'faq.title': 'ما يسألنا عنه المرضى',
      'info.eyebrow': 'العنوان', 'info.title': 'قبالة صومعة حسان', 'info.addr': 'العنوان', 'info.addrv': 'حي حسان، الرباط · الطابق الأول، يوجد مصعد',
      'info.hours': 'أوقات العمل', 'info.h1': 'الإثنين – الجمعة · 9:00 – 19:00', 'info.h2': 'السبت · 9:00 – 13:00', 'info.route': 'الاتجاهات على خرائط Google',
      'foot.tag': 'عيادة طب الأسنان · الرباط', concept: 'موقع نموذجي من إنجاز',
      'wa.hello': 'السلام عليكم عيادة البسمة، عندي سؤال.',
      'alt.cabinet': 'قاعة علاج مشرقة بكرسي أسنان', 'alt.accueil': 'استقبال العيادة', 'alt.salon': 'قاعة الانتظار', 'alt.zellige': 'جدار بالزليج الفيروزي'
    },
    en: {
      'meta.title': 'Al Bassama Dental · Dental clinic in Rabat', skip: 'Skip to content',
      'nav.care': 'Treatments', 'nav.team': 'Team', 'nav.faq': 'FAQ', 'nav.contact': 'Contact', 'nav.open': 'Open menu',
      'hero.eyebrow': 'Dental clinic · Rabat', 'hero.title': 'Your smile, our priority',
      'hero.sub': 'Modern, personal dental care in Rabat. We explain every step before we start, with no jargon and no surprises on price.',
      'cta.book': 'Book an appointment', 'cta.care': 'See our treatments',
      'trust.1': 'years of experience', 'trust.2t': 'Emergencies', 'trust.2': 'seen the same day', 'trust.3': 'CNSS · CNOPS · insurers',
      'care.eyebrow': 'Treatments', 'care.title': 'Explained simply',
      'care.lead': 'What we do, how long it takes, and the starting price. The exact quote is given after the consultation.',
      'care.from': 'From {p}', 'care.quote': 'On quote',
      'team.eyebrow': 'The team', 'team.title': 'Meet us before the chair',
      'book.eyebrow': 'Appointments', 'book.title': 'Book an appointment',
      'book.lead': 'Pick the treatment and a time slot. Our assistant confirms on WhatsApp and sends you a reminder the day before.',
      'book.urgent': '<strong>Pain or emergency?</strong> Write “URGENT” on WhatsApp and we will see you the same day.',
      'f.care': 'Treatment', 'f.date': 'Date', 'f.time': 'Time', 'f.name': 'Full name', 'f.first': 'First visit?', 'f.yes': 'Yes', 'f.no': 'No, existing patient',
      'f.send': 'Confirm on WhatsApp', 'f.sat': 'On Saturdays the clinic is open in the morning only.', 'f.sun': 'The clinic is closed on Sundays: pick another day.',
      'err.date': 'Pick a date (Monday to Saturday).', 'err.slot': 'Pick a time.', 'err.name': 'Please enter your name.',
      'msg.intro': 'Hello Al Bassama Dental, I would like to book an appointment.', 'msg.care': 'Treatment', 'msg.date': 'Date', 'msg.time': 'Time', 'msg.name': 'Name', 'msg.first': 'First visit', 'msg.yes': 'yes', 'msg.no': 'no',
      'faq.eyebrow': 'FAQ', 'faq.title': 'What our patients ask us',
      'info.eyebrow': 'Find us', 'info.title': 'Facing the Hassan Tower', 'info.addr': 'Address', 'info.addrv': 'Hassan district, Rabat · 1st floor, lift available',
      'info.hours': 'Opening hours', 'info.h1': 'Monday – Friday · 9:00 – 19:00', 'info.h2': 'Saturday · 9:00 – 13:00', 'info.route': 'Directions on Google Maps',
      'foot.tag': 'Dental clinic · Rabat', concept: 'Concept website by',
      'wa.hello': 'Hello Al Bassama Dental, I have a question.',
      'alt.cabinet': 'Bright treatment room with a dental chair', 'alt.accueil': 'The clinic reception', 'alt.salon': 'Waiting room', 'alt.zellige': 'Turquoise zellige wall'
    }
  }
};

(function () {
  'use strict';
  var D = window.DEMO, LI = { fr: 0, ar: 1, en: 2 };
  // id, icon, [names], [descriptions], [durations], starting price (null = on quote), shown in hero quick links
  var CARE = [
    ['consult', 'tooth', ['Soins généraux', 'العلاجات العامة', 'General care'],
      ['Bilan complet, radio panoramique, détartrage et soin des caries. Le point de départ de tout traitement.', 'فحص شامل، صورة بانورامية، تنظيف الجير وعلاج التسوس. نقطة البداية لكل علاج.', 'Full check-up, panoramic X-ray, scaling and fillings. The starting point of any treatment.'],
      ['30 à 45 min', '30 إلى 45 دقيقة', '30–45 min'], 200, true],
    ['implant', 'implant', ['Implantologie', 'زراعة الأسنان', 'Implants'],
      ['Remplacer une dent manquante par une racine en titane et une couronne, sous anesthésie locale.', 'تعويض سن مفقود بجذر من التيتانيوم وتاج، تحت تخدير موضعي.', 'Replace a missing tooth with a titanium root and a crown, under local anaesthetic.'],
      ['2 rendez-vous sur 3 mois', 'موعدان على مدى 3 أشهر', '2 visits over 3 months'], 6500, true],
    ['ortho', 'braces', ['Orthodontie', 'تقويم الأسنان', 'Orthodontics'],
      ['Bagues ou aligneurs transparents pour enfants et adultes, avec un suivi mensuel.', 'تقويم ثابت أو شفاف للأطفال والكبار، مع متابعة شهرية.', 'Braces or clear aligners for children and adults, with monthly follow-up.'],
      ['12 à 24 mois', '12 إلى 24 شهرًا', '12–24 months'], null, true],
    ['white', 'sparkle', ['Blanchiment', 'تبييض الأسنان', 'Whitening'],
      ['Éclaircir les dents de plusieurs teintes au fauteuil, sans abîmer l’émail.', 'تفتيح الأسنان بعدة درجات في العيادة دون الإضرار بالمينا.', 'Lighten teeth by several shades in the chair, without harming the enamel.'],
      ['1 séance de 1 h', 'حصة واحدة لمدة ساعة', '1 session of 1 h'], 2500, true],
    ['kids', 'child', ['Soins des enfants', 'أسنان الأطفال', 'Children’s care'],
      ['Première visite en douceur, vernis protecteur et conseils de brossage pour toute la famille.', 'زيارة أولى بلطف، طلاء واقٍ ونصائح التنظيف لكل العائلة.', 'A gentle first visit, protective varnish and brushing tips for the whole family.'],
      ['20 à 30 min', '20 إلى 30 دقيقة', '20–30 min'], 150, false],
    ['urgent', 'shield', ['Urgences dentaires', 'مستعجلات الأسنان', 'Dental emergencies'],
      ['Rage de dents, dent cassée, abcès : nous vous recevons le jour même pour soulager la douleur.', 'ألم حاد، سن مكسور، خراج: نستقبلك في نفس اليوم لتخفيف الألم.', 'Toothache, broken tooth, abscess: we see you the same day to relieve the pain.'],
      ['Le jour même', 'في نفس اليوم', 'Same day'], 300, false]
  ];
  var TEAM = [
    ['SB', '#1D6B66', ['Dr Salma B.', 'د. سلمى ب.', 'Dr Salma B.'], ['Chirurgienne-dentiste, fondatrice', 'جراحة أسنان، مؤسسة العيادة', 'Dental surgeon, founder'], 'FR · AR · EN'],
    ['YA', '#E0742B', ['Dr Youssef A.', 'د. يوسف أ.', 'Dr Youssef A.'], ['Implantologie et prothèses', 'زراعة الأسنان والتركيبات', 'Implants and prosthetics'], 'FR · AR'],
    ['MK', '#B5832F', ['Dr Meryem K.', 'د. مريم ك.', 'Dr Meryem K.'], ['Orthodontie, enfants et adultes', 'تقويم الأسنان للأطفال والكبار', 'Orthodontics, children and adults'], 'FR · AR · ES'],
    ['IM', '#4F8F86', ['Imane', 'إيمان', 'Imane'], ['Assistante, accueil et rendez-vous', 'مساعدة، الاستقبال والمواعيد', 'Assistant, reception and bookings'], 'FR · AR · EN']
  ];
  var FAQ = [
    [['Est-ce que ça fait mal ?', 'هل العلاج مؤلم؟', 'Does it hurt?'],
     ['Presque jamais. Nous utilisons une anesthésie locale avec un gel préalable, et nous nous arrêtons dès que vous levez la main.', 'نادرًا جدًا. نستعمل تخديرًا موضعيًا مع جل مسبق، ونتوقف بمجرد أن ترفع يدك.', 'Hardly ever. We use local anaesthetic after a numbing gel, and we stop as soon as you raise your hand.']],
    [['Êtes-vous remboursés par la CNSS ou la CNOPS ?', 'هل يتم التعويض من طرف CNSS أو CNOPS؟', 'Are treatments covered by CNSS or CNOPS?'],
     ['Oui, nous vous remettons la feuille de soins pour l’AMO (CNSS, CNOPS) et les mutuelles privées. Le devis précise la part remboursable.', 'نعم، نسلمك ورقة العلاج للتأمين الإجباري (CNSS، CNOPS) والتعاضديات الخاصة. ويوضح التقدير الجزء القابل للتعويض.', 'Yes, we give you the claim form for AMO (CNSS, CNOPS) and private insurers. The quote shows the reimbursable part.']],
    [['Puis-je payer en plusieurs fois ?', 'هل يمكنني الأداء على دفعات؟', 'Can I pay in instalments?'],
     ['Pour les implants et l’orthodontie, oui : le paiement est étalé sur la durée du traitement, sans frais.', 'بالنسبة للزراعة والتقويم، نعم: يتم الأداء على مدة العلاج دون مصاريف إضافية.', 'For implants and orthodontics, yes: payment is spread over the treatment, at no extra cost.']],
    [['Que faire en cas d’urgence ?', 'ماذا أفعل في حالة مستعجلة؟', 'What should I do in an emergency?'],
     ['Écrivez « URGENCE » sur WhatsApp avec une photo si possible. Nous gardons des créneaux chaque jour pour les urgences.', 'اكتب «مستعجل» على واتساب مع صورة إن أمكن. نخصص مواعيد يومية للحالات المستعجلة.', 'Write “URGENT” on WhatsApp, with a photo if you can. We keep slots every day for emergencies.']],
    [['Le blanchiment abîme-t-il les dents ?', 'هل يضر التبييض بالأسنان؟', 'Does whitening damage teeth?'],
     ['Non, s’il est fait au cabinet après un bilan. Une légère sensibilité peut apparaître 24 à 48 h, puis disparaît.', 'لا، إذا تم في العيادة بعد الفحص. قد تظهر حساسية خفيفة لمدة 24 إلى 48 ساعة ثم تختفي.', 'No, when done in the clinic after a check-up. Mild sensitivity can appear for 24–48 h, then fades.']]
  ];
  var WEEK = [9, 10, 11, 12, 14, 15, 16, 17, 18], SAT = [9, 10, 11, 12];
  var $ = function (id) { return document.getElementById(id); };
  var careSel = $('b-care'), dateIn = $('b-date'), err = $('b-error'), slot = null;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function price(p) { var l = D.lang(), s = p.toLocaleString(l === 'en' ? 'en-US' : 'fr-FR'); return l === 'ar' ? s + ' درهم' : l === 'en' ? 'MAD ' + s : s + ' MAD'; }
  function hm(h) { return D.lang() === 'fr' ? h + 'h00' : h + ':00'; }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function icon(id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; }

  function render() {
    var i = LI[D.lang()];
    $('quick').innerHTML = CARE.filter(function (c) { return c[6]; }).map(function (c) {
      return '<a href="#care-' + c[0] + '">' + icon(c[1]) + esc(c[2][i]) + '</a>';
    }).join('');
    $('care').innerHTML = CARE.map(function (c) {
      return '<article class="care-card" id="care-' + c[0] + '"><div class="care-top"><span class="care-ic">' + icon(c[1]) + '</span><h3>' + esc(c[2][i]) + '</h3></div>' +
        '<p>' + esc(c[3][i]) + '</p><div class="care-meta"><span>' + esc(c[4][i]) + '</span><span class="price">' +
        esc(c[5] ? D.t('care.from').replace('{p}', price(c[5])) : D.t('care.quote')) + '</span></div></article>';
    }).join('');
    $('team').innerHTML = TEAM.map(function (m) {
      return '<article class="member"><span class="avatar" style="background:' + m[1] + '" aria-hidden="true">' + m[0] + '</span><h3>' + esc(m[2][i]) + '</h3><p>' + esc(m[3][i]) + '</p><p class="langs-s" dir="ltr">' + m[4] + '</p></article>';
    }).join('');
    $('faq-list').innerHTML = FAQ.map(function (f, k) {
      return '<details' + (k === 0 ? ' open' : '') + '><summary>' + esc(f[0][i]) + icon('plus') + '</summary><p>' + esc(f[1][i]) + '</p></details>';
    }).join('');
    var v = careSel.value;
    careSel.innerHTML = CARE.map(function (c) { return '<option value="' + c[0] + '">' + esc(c[2][i]) + '</option>'; }).join('');
    careSel.value = v || 'consult';
    renderSlots();
  }
  // Hero quick links preselect the treatment in the booking form
  $('quick').addEventListener('click', function (e) { var a = e.target.closest('a'); if (a) careSel.value = a.getAttribute('href').slice(6); });

  var now = new Date();
  dateIn.min = iso(now);
  (function () { var d = new Date(now); d.setDate(d.getDate() + 1); while (d.getDay() === 0) d.setDate(d.getDate() + 1); dateIn.value = iso(d); })();

  function renderSlots() {
    var d = dateIn.value ? new Date(dateIn.value + 'T12:00') : null, dow = d ? d.getDay() : -1;
    var list = dow === 6 ? SAT : dow === 0 ? [] : WEEK, today = dateIn.value === iso(now);
    $('slot-hint').textContent = dow === 6 ? D.t('f.sat') : dow === 0 ? D.t('f.sun') : '';
    if (list.indexOf(slot) < 0) slot = null;
    $('slots').innerHTML = list.map(function (h) {
      var off = today && h <= now.getHours(); if (off && slot === h) slot = null;
      return '<button type="button" class="slot" data-slot="' + h + '" aria-pressed="' + (slot === h) + '"' + (off ? ' disabled' : '') + '>' + hm(h) + '</button>';
    }).join('');
  }
  dateIn.addEventListener('change', renderSlots);
  $('slots').addEventListener('click', function (e) { var b = e.target.closest('[data-slot]'); if (b && !b.disabled) { slot = Number(b.dataset.slot); renderSlots(); } });

  $('book-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var nm = $('b-name').value.trim(), d = dateIn.value;
    var p = !d || d < iso(now) || new Date(d + 'T12:00').getDay() === 0 ? 'err.date' : slot === null ? 'err.slot' : !nm ? 'err.name' : '';
    if (p) { err.textContent = D.t(p); if (p === 'err.name') $('b-name').focus(); return; }
    err.textContent = '';
    var i = LI[D.lang()], c = CARE.filter(function (x) { return x[0] === careSel.value; })[0];
    var first = this.querySelector('input[name=first]:checked').value === 'yes';
    var lines = [D.t('msg.intro'), '',
      D.t('msg.care') + ' : ' + c[2][i],
      D.t('msg.date') + ' : ' + new Date(d + 'T12:00').toLocaleDateString(D.lang() + '-MA', { weekday: 'long', day: 'numeric', month: 'long' }),
      D.t('msg.time') + ' : ' + hm(slot), D.t('msg.name') + ' : ' + nm, D.t('msg.first') + ' : ' + D.t(first ? 'msg.yes' : 'msg.no')];
    window.open(D.wa(lines.join('\n')), '_blank', 'noopener');
  });

  D.onLang = render;
})();
