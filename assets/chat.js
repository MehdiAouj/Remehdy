/* Remehdy — WhatsApp chatbot demo (#try): pick a business, chat with its bot,
   watch the owner's phone update. Texts in EN / FR / AR. */
(function () {
  'use strict';
  var root = document.documentElement;
  var motionOK = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $all = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lang() { return ['en', 'fr', 'ar'].indexOf(root.lang) > -1 ? root.lang : 'en'; }

  /* ---------- 2. WhatsApp chatbot demo ---------- */
  // Three businesses. Each one: what the bot shows and how it books.
  var BIZ = {
    en: {
      ui: { owner: 'What you receive', live: 'on your phone', sAns: 'Answered', sBook: 'Bookings', sHand: 'Sent to you',
        wait: 'Waiting for the first customer…', evAns: 'Answered', evBook: 'New booking', evHand: 'A customer wants to talk to you',
        place: 'Type a message…', send: 'Send', today: 'Today', fallback: 'Good question! I’ve passed it to the owner, who will answer you right here.',
        again: 'Anything else I can help with?', restart: '↺ Start again', typing: 'typing…', status: 'online · replies instantly', demo: 'Live demo · tap or type',
        tHours: 'opening hours', tWhere: 'directions', tList: 'prices', tHello: 'greeting', done: 'Booked ✅', human: 'Of course. The owner has been notified and will answer you right here.', maps: 'Open in Google Maps' },
      restaurant: { name: 'Dar Zitoun', tab: 'Restaurant', hello: 'Marhba! 👋 Welcome to Dar Zitoun. How can I help you?',
        cList: '🍽 See the menu', cBook: '📅 Book a table', cHours: '🕒 Opening hours', cWhere: '📍 Where are you?', cHuman: '🙋 Talk to a person',
        listT: 'Here is today’s menu:', items: [['Chicken tagine, preserved lemon', '85 MAD'], ['Friday couscous, seven vegetables', '95 MAD'], ['Mint tea', '15 MAD']], listAfter: 'Would you like to book a table?',
        ask1: 'Of course! For how many people?', o1: ['2 people', '4 people', '6 or more'], ask2: 'Perfect. What time tonight?', o2: ['19:30', '20:30', '21:30'],
        doneFmt: '{1} · tonight {2}', doneSee: 'See you soon! We’ll send you a reminder one hour before.',
        hours: 'We’re open every day from 12:00 to 23:00. The kitchen closes at 22:30.', where: 'We’re in Agdal, Rabat, five minutes from the train station.' },
      salon: { name: 'Nour Beauty Lounge', tab: 'Beauty salon', hello: 'Hello! ✨ Welcome to Nour Beauty Lounge. What can I do for you?',
        cList: '💅 Services & prices', cBook: '📅 Book an appointment', cHours: '🕒 Opening hours', cWhere: '📍 Where are you?', cHuman: '🙋 Talk to a person',
        listT: 'Our most popular services:', items: [['Blow-dry', '80 MAD'], ['Manicure', '120 MAD'], ['Hammam & scrub', '250 MAD']], listAfter: 'Would you like to book one?',
        ask1: 'With pleasure! Which service?', o1: ['Blow-dry', 'Manicure', 'Hammam'], ask2: 'When suits you best?', o2: ['Tomorrow 11:00', 'Tomorrow 16:00', 'Saturday 10:00'],
        doneFmt: '{1} · {2}', doneSee: 'See you soon! You’ll get a reminder the day before.',
        hours: 'Tuesday to Sunday, from 10:00 to 20:00. Closed on Mondays.', where: 'We’re in Hay Riad, Rabat, with free parking in front.' },
      riad: { name: 'Riad Nakhla', tab: 'Riad', hello: 'Welcome to Riad Nakhla 🌿 How can I help with your stay?',
        cList: '🛏 Rooms & prices', cBook: '📅 Book a room', cHours: '🕒 Check-in times', cWhere: '📍 How to get here', cHuman: '🙋 Talk to a person',
        listT: 'Our rooms, per night:', items: [['Patio room', '900 MAD'], ['Terrace room', '1,100 MAD'], ['Oudaya suite', '1,400 MAD']], listAfter: 'Shall I check availability for you?',
        ask1: 'Happily! How many guests?', o1: ['1 guest', '2 guests', 'Family of 4'], ask2: 'Which dates?', o2: ['This weekend', 'Next week', 'I’m flexible'],
        doneFmt: '{1} · {2}', doneSee: 'Request received! We’ll confirm your room within the hour.',
        hours: 'Reception is open day and night. Check-in from 14:00, check-out until 12:00.', where: 'We’re in the Medina of Rabat, a short walk from the Kasbah of the Udayas. We can pick you up from the station.' }
    },
    fr: {
      ui: { owner: 'Ce que vous recevez', live: 'sur votre téléphone', sAns: 'Réponses', sBook: 'Réservations', sHand: 'Pour vous',
        wait: 'En attente du premier client…', evAns: 'Réponse envoyée', evBook: 'Nouvelle réservation', evHand: 'Un client veut vous parler',
        place: 'Écrivez un message…', send: 'Envoyer', today: 'Aujourd’hui', fallback: 'Bonne question ! Je l’ai transmise au gérant, qui vous répond ici même.',
        again: 'Puis-je vous aider pour autre chose ?', restart: '↺ Recommencer', typing: 'écrit…', status: 'en ligne · répond tout de suite', demo: 'Démo en direct · touchez ou écrivez',
        tHours: 'horaires', tWhere: 'itinéraire', tList: 'prix', tHello: 'accueil', done: 'Réservé ✅', human: 'Bien sûr. Le gérant a été prévenu et vous répond ici même.', maps: 'Ouvrir dans Google Maps' },
      restaurant: { name: 'Dar Zitoun', tab: 'Restaurant', hello: 'Marhba ! 👋 Bienvenue chez Dar Zitoun. Comment puis-je vous aider ?',
        cList: '🍽 Voir la carte', cBook: '📅 Réserver une table', cHours: '🕒 Horaires', cWhere: '📍 Où êtes-vous ?', cHuman: '🙋 Parler à quelqu’un',
        listT: 'Voici la carte du jour :', items: [['Tajine de poulet au citron confit', '85 MAD'], ['Couscous du vendredi aux sept légumes', '95 MAD'], ['Thé à la menthe', '15 MAD']], listAfter: 'Souhaitez-vous réserver une table ?',
        ask1: 'Avec plaisir ! Pour combien de personnes ?', o1: ['2 personnes', '4 personnes', '6 ou plus'], ask2: 'Parfait. À quelle heure ce soir ?', o2: ['19h30', '20h30', '21h30'],
        doneFmt: '{1} · ce soir {2}', doneSee: 'À bientôt ! Nous vous enverrons un rappel une heure avant.',
        hours: 'Ouvert tous les jours de 12h à 23h. La cuisine ferme à 22h30.', where: 'Nous sommes à Agdal, Rabat, à cinq minutes de la gare.' },
      salon: { name: 'Nour Beauty Lounge', tab: 'Salon de beauté', hello: 'Bonjour ! ✨ Bienvenue au Nour Beauty Lounge. Que puis-je faire pour vous ?',
        cList: '💅 Prestations & prix', cBook: '📅 Prendre rendez-vous', cHours: '🕒 Horaires', cWhere: '📍 Où êtes-vous ?', cHuman: '🙋 Parler à quelqu’un',
        listT: 'Nos prestations les plus demandées :', items: [['Brushing', '80 MAD'], ['Manucure', '120 MAD'], ['Hammam & gommage', '250 MAD']], listAfter: 'Souhaitez-vous réserver ?',
        ask1: 'Avec plaisir ! Quelle prestation ?', o1: ['Brushing', 'Manucure', 'Hammam'], ask2: 'Quel moment vous arrange ?', o2: ['Demain 11h', 'Demain 16h', 'Samedi 10h'],
        doneFmt: '{1} · {2}', doneSee: 'À bientôt ! Vous recevrez un rappel la veille.',
        hours: 'Du mardi au dimanche, de 10h à 20h. Fermé le lundi.', where: 'Nous sommes à Hay Riad, Rabat, avec parking gratuit devant.' },
      riad: { name: 'Riad Nakhla', tab: 'Riad', hello: 'Bienvenue au Riad Nakhla 🌿 Comment puis-je vous aider pour votre séjour ?',
        cList: '🛏 Chambres & prix', cBook: '📅 Réserver une chambre', cHours: '🕒 Arrivée & départ', cWhere: '📍 Comment venir', cHuman: '🙋 Parler à quelqu’un',
        listT: 'Nos chambres, par nuit :', items: [['Chambre Patio', '900 MAD'], ['Chambre Terrasse', '1 100 MAD'], ['Suite Oudaya', '1 400 MAD']], listAfter: 'Je vérifie les disponibilités ?',
        ask1: 'Avec plaisir ! Combien de voyageurs ?', o1: ['1 voyageur', '2 voyageurs', 'Famille de 4'], ask2: 'Quelles dates ?', o2: ['Ce week-end', 'La semaine prochaine', 'Je suis flexible'],
        doneFmt: '{1} · {2}', doneSee: 'Demande reçue ! Nous confirmons votre chambre dans l’heure.',
        hours: 'La réception est ouverte jour et nuit. Arrivée dès 14h, départ avant 12h.', where: 'Nous sommes dans la Médina de Rabat, à quelques pas de la Kasbah des Oudayas. Nous pouvons venir vous chercher à la gare.' }
    },
    ar: {
      ui: { owner: 'ما يصلك أنت', live: 'على هاتفك', sAns: 'ردود', sBook: 'حجوزات', sHand: 'محولة إليك',
        wait: 'في انتظار أول زبون…', evAns: 'تم الرد', evBook: 'حجز جديد', evHand: 'زبون يريد التحدث معك',
        place: 'اكتب رسالة…', send: 'إرسال', today: 'اليوم', fallback: 'سؤال جيد! أرسلته إلى صاحب المحل، وسيجيبك هنا مباشرة.',
        again: 'هل يمكنني مساعدتك في شيء آخر؟', restart: '↺ ابدأ من جديد', typing: 'يكتب…', status: 'متصل · يرد فورًا', demo: 'عرض مباشر · اضغط أو اكتب',
        tHours: 'الأوقات', tWhere: 'العنوان', tList: 'الأسعار', tHello: 'ترحيب', done: 'تم الحجز ✅', human: 'بالتأكيد. تم إخبار صاحب المحل وسيجيبك هنا مباشرة.', maps: 'افتح في خرائط جوجل' },
      restaurant: { name: 'دار الزيتون', tab: 'مطعم', hello: 'مرحبا! 👋 أهلاً بك في دار الزيتون. كيف يمكنني مساعدتك؟',
        cList: '🍽 القائمة', cBook: '📅 حجز طاولة', cHours: '🕒 أوقات العمل', cWhere: '📍 أين أنتم؟', cHuman: '🙋 التحدث مع شخص',
        listT: 'هذه قائمة اليوم:', items: [['طاجين الدجاج بالحامض المرقد', '85 درهم'], ['كسكس الجمعة بسبع خضر', '95 درهم'], ['أتاي بالنعناع', '15 درهم']], listAfter: 'هل تريد حجز طاولة؟',
        ask1: 'بكل سرور! لكم شخص؟', o1: ['شخصان', '4 أشخاص', '6 أو أكثر'], ask2: 'ممتاز. في أي ساعة الليلة؟', o2: ['19:30', '20:30', '21:30'],
        doneFmt: '{1} · الليلة {2}', doneSee: 'إلى اللقاء! سنرسل لك تذكيرًا قبل ساعة.',
        hours: 'نفتح كل يوم من 12:00 إلى 23:00. المطبخ يغلق على 22:30.', where: 'نحن في أكدال، الرباط، على بعد خمس دقائق من محطة القطار.' },
      salon: { name: 'نور بيوتي لاونج', tab: 'صالون تجميل', hello: 'مرحبا! ✨ أهلاً بك في نور بيوتي لاونج. كيف يمكنني خدمتك؟',
        cList: '💅 الخدمات والأسعار', cBook: '📅 حجز موعد', cHours: '🕒 أوقات العمل', cWhere: '📍 أين أنتم؟', cHuman: '🙋 التحدث مع شخص',
        listT: 'أكثر خدماتنا طلبًا:', items: [['تصفيف الشعر', '80 درهم'], ['مانيكير', '120 درهم'], ['حمام وتقشير', '250 درهم']], listAfter: 'هل تريد الحجز؟',
        ask1: 'بكل سرور! أي خدمة؟', o1: ['تصفيف الشعر', 'مانيكير', 'حمام'], ask2: 'ما الوقت المناسب لك؟', o2: ['غدًا 11:00', 'غدًا 16:00', 'السبت 10:00'],
        doneFmt: '{1} · {2}', doneSee: 'إلى اللقاء! ستصلك رسالة تذكير قبل يوم.',
        hours: 'من الثلاثاء إلى الأحد، من 10:00 إلى 20:00. مغلق يوم الإثنين.', where: 'نحن في حي الرياض، الرباط، مع موقف مجاني أمام الصالون.' },
      riad: { name: 'رياض النخلة', tab: 'رياض', hello: 'أهلاً بك في رياض النخلة 🌿 كيف يمكنني مساعدتك في إقامتك؟',
        cList: '🛏 الغرف والأسعار', cBook: '📅 حجز غرفة', cHours: '🕒 أوقات الوصول', cWhere: '📍 كيف تصل إلينا', cHuman: '🙋 التحدث مع شخص',
        listT: 'غرفنا، لليلة الواحدة:', items: [['غرفة الفناء', '900 درهم'], ['غرفة السطح', '1100 درهم'], ['جناح الأوداية', '1400 درهم']], listAfter: 'هل أتحقق من التوفر؟',
        ask1: 'بكل سرور! كم عدد الضيوف؟', o1: ['ضيف واحد', 'ضيفان', 'عائلة من 4'], ask2: 'ما هي التواريخ؟', o2: ['نهاية هذا الأسبوع', 'الأسبوع القادم', 'تواريخ مرنة'],
        doneFmt: '{1} · {2}', doneSee: 'تم استلام طلبك! سنؤكد غرفتك خلال ساعة.',
        hours: 'الاستقبال مفتوح ليلًا ونهارًا. الوصول من 14:00 والمغادرة قبل 12:00.', where: 'نحن في المدينة القديمة بالرباط، على بعد خطوات من قصبة الأوداية. يمكننا استقبالك من المحطة.' }
    }
  };
  var KEYS = {
    list: /menu|carte|prix|price|tarif|cost|combien|how much|service|presta|room|chambre|قائمة|ثمن|سعر|أسعار|اسعار|غرف|خدمات|بشحال/i,
    book: /book|r[ée]serv|rdv|rendez|appoint|table|dispo|حجز|موعد/i,
    hours: /hour|heure|horaire|\bopen|ouvert|ferm|clos|quand|check|وقت|ساعة|أوقات|مفتوح/i,
    where: /\bwhere\b|où|adresse|address|locat|\bmaps?\b|itin[ée]raire|get here|find you|عنوان|فين|أين|موقع/i,
    human: /human|person|personne|quelqu|owner|g[ée]rant|manager|real|vrai|شخص|المالك|صاحب|إنسان/i,
    hello: /^(hi|hello|hey|salut|bonjour|bonsoir|salam|slm|marhba|coucou)|مرحبا|سلام|السلام/i
  };
  /* ---------- More businesses: dental clinic, gym, car rental ---------- */
  var MORE = {
    en: {
      dental: { name: 'Al Bassama Dental', tab: 'Dental clinic', hello: 'Hello! 😁 Welcome to Al Bassama Dental. How can I help you?',
        cList: '🦷 Treatments & prices', cBook: '📅 Book an appointment', cHours: '🕒 Opening hours', cWhere: '📍 Where are you?', cHuman: '🙋 Talk to a person',
        listT: 'Our most requested treatments:', items: [['Check-up & cleaning', '300 MAD'], ['Whitening', '1,500 MAD'], ['Filling', 'from 400 MAD']], listAfter: 'Would you like to book a visit?',
        ask1: 'Of course! What is it for?', o1: ['Check-up', 'Toothache', 'Whitening'], ask2: 'When would suit you?', o2: ['Tomorrow 10:00', 'Tomorrow 17:30', 'Saturday 11:00'],
        doneFmt: '{1} · {2}', doneSee: 'See you soon! You’ll get a reminder the day before.',
        hours: 'Monday to Saturday, 9:00 to 19:00. Emergencies on WhatsApp.', where: 'We’re on Avenue Mohammed VI, Souissi, Rabat, with parking nearby.' },
      gym: { name: 'Atlas Gym', tab: 'Gym', hello: 'Hey! 💪 Welcome to Atlas Gym. What can I do for you?',
        cList: '💳 Memberships & prices', cBook: '📅 Book a free class', cHours: '🕒 Opening hours', cWhere: '📍 Where are you?', cHuman: '🙋 Talk to a coach',
        listT: 'Our memberships:', items: [['1 month', '350 MAD'], ['3 months', '900 MAD'], ['12 months', '2,900 MAD']], listAfter: 'Want to try a free class first?',
        ask1: 'Great! Which class?', o1: ['CrossFit', 'Boxing', 'Yoga'], ask2: 'When can you come?', o2: ['Tomorrow 7:00', 'Tomorrow 19:00', 'Saturday 10:00'],
        doneFmt: '{1} · {2}', doneSee: 'See you there! Bring water and a towel.',
        hours: 'Every day from 6:00 to midnight. Fridays from 14:00.', where: 'We’re in Hay Riad, Rabat, next to the Mahaj Riad.' },
      car: { name: 'Rent Car Rabat', tab: 'Car rental', hello: 'Welcome to Rent Car Rabat 🚗 Need a car?',
        cList: '🚙 Cars & prices', cBook: '📅 Reserve a car', cHours: '🕒 Opening hours', cWhere: '📍 Where do I pick it up?', cHuman: '🙋 Talk to a person',
        listT: 'Our cars, per day:', items: [['Dacia Logan', '250 MAD'], ['Peugeot 208', '350 MAD'], ['Hyundai Tucson', '650 MAD']], listAfter: 'Shall I reserve one for you?',
        ask1: 'Sure! Which car?', o1: ['Logan', '208', 'Tucson'], ask2: 'Where should we hand you the keys?', o2: ['Rabat airport', 'Rabat Agdal station', 'Delivered to me'],
        doneFmt: '{1} · {2}', doneSee: 'Request received! We’ll confirm on WhatsApp within the hour.',
        hours: 'Every day from 8:00 to 22:00. Airport handover at any hour on request.', where: 'Our office is in Agdal, Rabat. We also hand over cars at the airport and the train station.' }
    },
    fr: {
      dental: { name: 'Al Bassama Dental', tab: 'Cabinet dentaire', hello: 'Bonjour ! 😁 Bienvenue au cabinet Al Bassama. Comment puis-je vous aider ?',
        cList: '🦷 Soins & tarifs', cBook: '📅 Prendre rendez-vous', cHours: '🕒 Horaires', cWhere: '📍 Où êtes-vous ?', cHuman: '🙋 Parler à quelqu’un',
        listT: 'Nos soins les plus demandés :', items: [['Contrôle & détartrage', '300 MAD'], ['Blanchiment', '1 500 MAD'], ['Plombage', 'dès 400 MAD']], listAfter: 'Souhaitez-vous prendre rendez-vous ?',
        ask1: 'Bien sûr ! C’est pour quoi ?', o1: ['Contrôle', 'Mal de dents', 'Blanchiment'], ask2: 'Quel moment vous arrange ?', o2: ['Demain 10h', 'Demain 17h30', 'Samedi 11h'],
        doneFmt: '{1} · {2}', doneSee: 'À bientôt ! Vous recevrez un rappel la veille.',
        hours: 'Du lundi au samedi, de 9h à 19h. Urgences sur WhatsApp.', where: 'Nous sommes avenue Mohammed VI, Souissi, Rabat, avec parking à proximité.' },
      gym: { name: 'Atlas Gym', tab: 'Salle de sport', hello: 'Salut ! 💪 Bienvenue chez Atlas Gym. Que puis-je faire pour vous ?',
        cList: '💳 Abonnements & prix', cBook: '📅 Cours d’essai gratuit', cHours: '🕒 Horaires', cWhere: '📍 Où êtes-vous ?', cHuman: '🙋 Parler à un coach',
        listT: 'Nos abonnements :', items: [['1 mois', '350 MAD'], ['3 mois', '900 MAD'], ['12 mois', '2 900 MAD']], listAfter: 'Envie d’essayer un cours gratuit d’abord ?',
        ask1: 'Super ! Quel cours ?', o1: ['CrossFit', 'Boxe', 'Yoga'], ask2: 'Quand pouvez-vous venir ?', o2: ['Demain 7h', 'Demain 19h', 'Samedi 10h'],
        doneFmt: '{1} · {2}', doneSee: 'À très vite ! Pensez à l’eau et à une serviette.',
        hours: 'Tous les jours de 6h à minuit. Le vendredi dès 14h.', where: 'Nous sommes à Hay Riad, Rabat, à côté du Mahaj Riad.' },
      car: { name: 'Rent Car Rabat', tab: 'Location de voitures', hello: 'Bienvenue chez Rent Car Rabat 🚗 Besoin d’une voiture ?',
        cList: '🚙 Voitures & prix', cBook: '📅 Réserver une voiture', cHours: '🕒 Horaires', cWhere: '📍 Où la récupérer ?', cHuman: '🙋 Parler à quelqu’un',
        listT: 'Nos voitures, par jour :', items: [['Dacia Logan', '250 MAD'], ['Peugeot 208', '350 MAD'], ['Hyundai Tucson', '650 MAD']], listAfter: 'Je vous en réserve une ?',
        ask1: 'Bien sûr ! Quelle voiture ?', o1: ['Logan', '208', 'Tucson'], ask2: 'Où vous remettre les clés ?', o2: ['Aéroport de Rabat', 'Gare Rabat Agdal', 'Livraison chez moi'],
        doneFmt: '{1} · {2}', doneSee: 'Demande reçue ! Nous confirmons sur WhatsApp dans l’heure.',
        hours: 'Tous les jours de 8h à 22h. Remise à l’aéroport à toute heure sur demande.', where: 'Notre agence est à Agdal, Rabat. Nous remettons aussi les voitures à l’aéroport et à la gare.' }
    },
    ar: {
      dental: { name: 'عيادة البسمة', tab: 'عيادة أسنان', hello: 'مرحبا! 😁 أهلاً بك في عيادة البسمة. كيف يمكنني مساعدتك؟',
        cList: '🦷 العلاجات والأسعار', cBook: '📅 حجز موعد', cHours: '🕒 أوقات العمل', cWhere: '📍 أين أنتم؟', cHuman: '🙋 التحدث مع شخص',
        listT: 'أكثر العلاجات طلبًا:', items: [['فحص وتنظيف', '300 درهم'], ['تبييض', '1500 درهم'], ['حشوة', 'من 400 درهم']], listAfter: 'هل تريد حجز موعد؟',
        ask1: 'بالتأكيد! ما سبب الزيارة؟', o1: ['فحص', 'ألم في الأسنان', 'تبييض'], ask2: 'ما الوقت المناسب لك؟', o2: ['غدًا 10:00', 'غدًا 17:30', 'السبت 11:00'],
        doneFmt: '{1} · {2}', doneSee: 'إلى اللقاء! ستصلك رسالة تذكير قبل يوم.',
        hours: 'من الإثنين إلى السبت، من 9:00 إلى 19:00. الحالات المستعجلة عبر واتساب.', where: 'نحن في شارع محمد السادس، السويسي، الرباط، مع موقف قريب.' },
      gym: { name: 'أطلس جيم', tab: 'قاعة رياضة', hello: 'أهلاً! 💪 مرحبًا بك في أطلس جيم. كيف يمكنني خدمتك؟',
        cList: '💳 الاشتراكات والأسعار', cBook: '📅 احجز حصة مجانية', cHours: '🕒 أوقات العمل', cWhere: '📍 أين أنتم؟', cHuman: '🙋 التحدث مع مدرب',
        listT: 'اشتراكاتنا:', items: [['شهر واحد', '350 درهم'], ['3 أشهر', '900 درهم'], ['12 شهرًا', '2900 درهم']], listAfter: 'هل تريد تجربة حصة مجانية أولًا؟',
        ask1: 'رائع! أي حصة؟', o1: ['كروسفيت', 'ملاكمة', 'يوغا'], ask2: 'متى يمكنك المجيء؟', o2: ['غدًا 7:00', 'غدًا 19:00', 'السبت 10:00'],
        doneFmt: '{1} · {2}', doneSee: 'نراك هناك! لا تنس الماء والمنشفة.',
        hours: 'كل يوم من 6:00 إلى منتصف الليل. الجمعة ابتداءً من 14:00.', where: 'نحن في حي الرياض، الرباط، بجانب مهج الرياض.' },
      car: { name: 'رونت كار الرباط', tab: 'كراء السيارات', hello: 'مرحبًا بك في رونت كار الرباط 🚗 هل تحتاج سيارة؟',
        cList: '🚙 السيارات والأسعار', cBook: '📅 احجز سيارة', cHours: '🕒 أوقات العمل', cWhere: '📍 أين أستلمها؟', cHuman: '🙋 التحدث مع شخص',
        listT: 'سياراتنا، لليوم الواحد:', items: [['داسيا لوغان', '250 درهم'], ['بيجو 208', '350 درهم'], ['هيونداي توسان', '650 درهم']], listAfter: 'هل أحجز لك واحدة؟',
        ask1: 'بالتأكيد! أي سيارة؟', o1: ['لوغان', '208', 'توسان'], ask2: 'أين نسلمك المفاتيح؟', o2: ['مطار الرباط', 'محطة الرباط أكدال', 'توصيل إلى عنواني'],
        doneFmt: '{1} · {2}', doneSee: 'تم استلام طلبك! سنؤكد عبر واتساب خلال ساعة.',
        hours: 'كل يوم من 8:00 إلى 22:00. التسليم في المطار في أي وقت عند الطلب.', where: 'وكالتنا في أكدال، الرباط. نسلم السيارات أيضًا في المطار ومحطة القطار.' }
    }
  };
  Object.keys(MORE).forEach(function (l) { Object.keys(MORE[l]).forEach(function (k) { BIZ[l][k] = MORE[l][k]; }); });
  KEYS.list = /menu|carte|prix|price|tarif|cost|combien|how much|service|presta|room|chambre|car\b|cars|voiture|membership|abonnement|treatment|soin|قائمة|ثمن|سعر|أسعار|اسعار|غرف|خدمات|سيار|اشتراك|بشحال/i;

  var chat = $('[data-chat]');
  var owner = $('[data-owner]');
  var log, chips, form, input, chatBusy = false, chatStarted = false, timers = [], bizKey = 'restaurant';
  var stats = { ans: 0, book: 0, hand: 0 };
  function B() { var L = BIZ[lang()] || BIZ.en; return L[bizKey]; }
  function U(k) { var L = BIZ[lang()] || BIZ.en; return L.ui[k] || BIZ.en.ui[k]; }
  function later(fn, ms) { var id = setTimeout(fn, motionOK ? ms : 0); timers.push(id); }
  function clock(add) {
    var d = new Date(Date.now() + (add || 0) * 60000);
    return (d.getHours() < 10 ? '0' : '') + d.getHours() + ':' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes();
  }
  function scrollLog() { log.scrollTo({ top: log.scrollHeight, behavior: motionOK ? 'smooth' : 'auto' }); }
  function bubble(html, who) {
    var b = document.createElement('div');
    b.className = 'ch-msg ch-msg--' + who;
    b.innerHTML = html + '<span class="ch-time">' + clock() + (who === 'me' ? ' <span class="ch-ticks" aria-hidden="true">✓✓</span>' : '') + '</span>';
    log.appendChild(b); scrollLog();
    return b;
  }
  function botSay(htmlList, next) {
    chatBusy = true; setChips([]);
    var i = 0;
    (function step() {
      var typing = document.createElement('div');
      typing.className = 'ch-msg ch-msg--bot ch-typing';
      typing.setAttribute('aria-label', U('typing'));
      typing.innerHTML = '<i></i><i></i><i></i>';
      log.appendChild(typing); scrollLog();
      later(function () {
        typing.remove();
        bubble(htmlList[i], 'bot');
        i++;
        if (i < htmlList.length) later(step, 220);
        else { chatBusy = false; if (next) next(); }
      }, 480 + Math.min(520, htmlList[i].replace(/<[^>]+>/g, '').length * 5));
    })();
  }
  function setChips(list) {
    chips.innerHTML = '';
    list.forEach(function (c, n) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ch-chip'; b.textContent = c.label;
      b.style.setProperty('--n', n);
      b.addEventListener('click', function () {
        if (chatBusy) return;
        bubble(esc(c.label.replace(/^[^\wÀ-ÿ\u0600-\u06FF↺]+\s*/, '')), 'me');
        c.go();
      });
      chips.appendChild(b);
    });
  }
  /* owner panel */
  function ownerEvent(kind, text) {
    if (!owner) return;
    if (kind === 'ans') stats.ans++; else if (kind === 'book') stats.book++; else if (kind === 'hand') stats.hand++;
    renderStats();
    var feed = $('.owner-feed', owner);
    var empty = $('.owner-empty', owner); if (empty) empty.remove();
    var li = document.createElement('li');
    li.className = 'owner-ev owner-ev--' + kind;
    var icon = kind === 'book' ? '📅' : kind === 'hand' ? '🔔' : '💬';
    var title = kind === 'book' ? U('evBook') : kind === 'hand' ? U('evHand') : U('evAns');
    li.innerHTML = '<span class="oe-ic" aria-hidden="true">' + icon + '</span><span class="oe-body"><b>' + esc(title) + '</b>' + (text ? '<span>' + esc(text) + '</span>' : '') + '</span><time>' + clock() + '</time>';
    feed.insertBefore(li, feed.firstChild);
    while (feed.children.length > 5) feed.removeChild(feed.lastChild);
    if (kind !== 'ans') { owner.classList.remove('is-ping'); void owner.offsetWidth; owner.classList.add('is-ping'); }
  }
  function renderStats() {
    if (!owner) return;
    $('[data-stat="ans"]', owner).textContent = stats.ans;
    $('[data-stat="book"]', owner).textContent = stats.book;
    $('[data-stat="hand"]', owner).textContent = stats.hand;
  }
  function renderOwnerChrome() {
    if (!owner) return;
    $('.owner-title', owner).textContent = U('owner');
    $('.owner-live', owner).textContent = U('live');
    $('[data-stat-l="ans"]', owner).textContent = U('sAns');
    $('[data-stat-l="book"]', owner).textContent = U('sBook');
    $('[data-stat-l="hand"]', owner).textContent = U('sHand');
    var feed = $('.owner-feed', owner);
    if (!feed.children.length) feed.innerHTML = '<li class="owner-empty">' + esc(U('wait')) + '</li>';
    else { var e = $('.owner-empty', owner); if (e) e.textContent = U('wait'); }
  }
  /* conversation */
  function mainChips() {
    var b = B();
    return [
      { label: b.cList, go: showList },
      { label: b.cBook, go: book },
      { label: b.cHours, go: hours },
      { label: b.cWhere, go: where },
      { label: b.cHuman, go: human }
    ];
  }
  function backToMain() { setChips(mainChips()); }
  function hours() { botSay([esc(B().hours), esc(U('again'))], backToMain); ownerEvent('ans', U('tHours')); }
  function where() {
    botSay(['<span class="ch-map" aria-hidden="true"></span>' + esc(B().where) + '<span class="ch-link">' + esc(U('maps')) + ' ↗</span>', esc(U('again'))], backToMain);
    ownerEvent('ans', U('tWhere'));
  }
  function human() { botSay([esc(U('human'))], function () { setChips([{ label: U('restart'), go: startChat }]); }); ownerEvent('hand', ''); }
  function showList() {
    var b = B();
    var m = '<b>' + esc(b.listT) + '</b><ul class="ch-menu">' +
      b.items.map(function (r) { return '<li><span>' + esc(r[0]) + '</span><b dir="ltr">' + esc(r[1]) + '</b></li>'; }).join('') + '</ul>';
    botSay([m, esc(b.listAfter)], function () {
      setChips([{ label: b.cBook, go: book }, { label: b.cHours, go: hours }, { label: b.cWhere, go: where }]);
    });
    ownerEvent('ans', U('tList'));
  }
  function book() {
    var b = B();
    botSay([esc(b.ask1)], function () {
      setChips(b.o1.map(function (o1) {
        return { label: '· ' + o1, go: function () {
          botSay([esc(b.ask2)], function () {
            setChips(b.o2.map(function (o2) {
              return { label: '· ' + o2, go: function () {
                var line = b.doneFmt.replace('{1}', o1).replace('{2}', o2);
                botSay(['<span class="ch-card"><b>' + esc(U('done')) + '</b><span>' + esc(line) + '</span><span>' + esc(b.name) + '</span></span>', esc(b.doneSee)],
                  function () { setChips([{ label: U('restart'), go: startChat }, { label: b.cList, go: showList }]); });
                ownerEvent('book', line);
              } };
            }));
          });
        } };
      }));
    });
  }
  function onTyped(text) {
    if (chatBusy || !text.trim()) return;
    bubble(esc(text.trim()), 'me');
    if (KEYS.human.test(text)) return human();
    if (KEYS.book.test(text)) return book();
    if (KEYS.list.test(text)) return showList();
    if (KEYS.hours.test(text)) return hours();
    if (KEYS.where.test(text)) return where();
    if (KEYS.hello.test(text.trim())) { botSay([esc(B().hello)], backToMain); ownerEvent('ans', U('tHello')); return; }
    botSay([esc(U('fallback'))], backToMain);
    ownerEvent('hand', '“' + text.trim().slice(0, 40) + '”');
  }
  function startChat() {
    timers.forEach(clearTimeout); timers = [];
    chatBusy = false;
    log.innerHTML = '<p class="ch-day">' + esc(U('today')) + '</p>';
    botSay([esc(B().hello)], backToMain);
  }
  function renderChatChrome() {
    var b = B();
    $('.ch-name', chat).textContent = b.name;
    $('.ch-status', chat).textContent = U('status');
    $('.ch-demo', chat).textContent = U('demo');
    if (input) { input.placeholder = U('place'); input.setAttribute('aria-label', U('place')); }
    var sb = $('.ch-send', chat); if (sb) sb.setAttribute('aria-label', U('send'));
    $all('.try-tabs [data-biz]').forEach(function (btn) {
      var k = btn.getAttribute('data-biz');
      var L = BIZ[lang()] || BIZ.en;
      $('.tb-name', btn).textContent = L[k].tab;
      btn.setAttribute('aria-selected', String(k === bizKey));
    });
    chat.setAttribute('data-biz', bizKey);
    var logo = $('.ch-avatar use', chat); if (logo) logo.setAttribute('href', '#z-' + bizKey);
    renderOwnerChrome();
  }
  if (chat) {
    log = $('.ch-log', chat); chips = $('.ch-chips', chat); form = $('.ch-input', chat); input = form && $('input', form);
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; onTyped(v); });
    $all('.try-tabs [data-biz]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-biz');
        if (k === bizKey) return;
        bizKey = k; renderChatChrome(); startChat(); chatStarted = true;
      });
    });
    renderChatChrome(); renderStats();
    if ('IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        cio.disconnect(); chatStarted = true; startChat();
      }, { threshold: 0.35 });
      cio.observe(chat);
    } else { chatStarted = true; startChat(); }
  }


  new MutationObserver(function () {
    if (chat) { renderChatChrome(); if (chatStarted) startChat(); }
  }).observe(root, { attributes: true, attributeFilter: ['lang'] });
})();
