/* Remehdy — i18n, theme, menu, reveal. Vanilla JS, no dependencies. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     EDIT HERE
     ------------------------------------------------------------------ */
  var FOUNDING_SPOTS = 5;        // Founding-offer spots left. Set to 0 to hide the banner.

  var CONFIG = {
    phone: '212752050264',              // WhatsApp / tel number, digits only, no +
    phoneDisplay: '+212 7 52 05 02 64', // How it's shown on the page
    instagram: 'remehdy',               // Instagram handle without @
    defaultBilling: 'monthly'           // 'monthly' or 'once'
  };

  // Prices in MAD. once = one-time price, onceMonthly = monthly fee after paying once,
  // monthly = monthly price when starting at 0 MAD, for `months` months.
  var PRICING = {
    months: 12,
    essential: { once: 1500, onceMonthly: 99,  monthly: 249 },
    pro:       { once: 3000, onceMonthly: 149, monthly: 399 },
    chatbot:   { once: 4500, onceMonthly: 299, monthly: 649 }
  };

  /* ------------------------------------------------------------------
     TRANSLATIONS
     ------------------------------------------------------------------ */
  var I18N = {
    en: {
      'meta.title': 'Remehdy — Websites & WhatsApp Chatbots for Moroccan Businesses · Rabat',
      'meta.desc': 'Remehdy is a digital growth studio in Rabat. We build elegant websites and WhatsApp chatbots that bring local businesses the customers already searching for them.',
      'meta.ogTitle': 'Remehdy — The remedy for empty shops.',
      'meta.ogDesc': 'Websites and WhatsApp chatbots for local businesses in Morocco. Based in Rabat.',
      'meta.locale': 'en_US',

      'a11y.skip': 'Skip to content',
      'a11y.fab': 'Chat with us on WhatsApp',
      'theme.toNight': 'Switch to night mode',
      'theme.toDay': 'Switch to day mode',
      'nav.open': 'Open menu',
      'nav.close': 'Close menu',
      'nav.services': 'Services',
      'nav.work': 'Work',
      'nav.packages': 'Packages',
      'nav.process': 'Process',
      'nav.contact': 'Contact',
      'nav.cta': 'Get your website',

      'hero.eyebrow': 'Digital growth studio · Rabat',
      'hero.title': 'Your shop is open.<br><em>Online, it’s closed.</em>',
      'hero.sub': 'We build websites and WhatsApp chatbots that bring you the customers who are already searching for you.',
      'hero.cta1': 'Get your website',
      'hero.cta2': 'See our work',

      'problem.eyebrow': 'The problem',
      'problem.title': 'Without a website, you lose customers every single day.',
      'problem.p1t': 'They can’t find you.',
      'problem.p1d': 'People search Google Maps and Instagram first. If you’re not there, you simply don’t exist.',
      'problem.p2t': 'They can’t see your prices.',
      'problem.p2d': 'No menu, no price list, no opening hours. Most people won’t call to ask. They just keep scrolling.',
      'problem.p3t': 'They go next door.',
      'problem.p3d': 'Your competitor with a clean website gets the booking that should have been yours.',

      'services.eyebrow': 'What we do',
      'services.title': 'Three tools. One shop that never closes.',
      'services.s1t': 'Website',
      'services.s1d': 'A fast, elegant site in French, Arabic and English, designed to turn visitors into calls and visits.',
      'services.s2t': 'WhatsApp chatbot',
      'services.s2d': 'Answers questions, shares your prices and takes bookings around the clock, even while you sleep.',
      'services.s3t': 'Google Maps & Instagram',
      'services.s3d': 'A verified Maps listing and a polished Instagram profile, so customers find you and trust you.',

      'work.eyebrow': 'Our work',
      'work.title': 'Made for Moroccan businesses.',
      'work.w1t': 'Restaurant',
      'work.w1d': 'Digital menu · WhatsApp table booking',
      'work.w2t': 'Beauty salon',
      'work.w2d': 'Services & prices · Appointment booking',
      'work.w3t': 'Dental clinic',
      'work.w3d': 'Treatments & team · Online appointments',
      'work.demo': 'View demo',
      'work.demo1': 'View the restaurant demo',
      'work.demo2': 'View the beauty salon demo',
      'work.demo3': 'View the dental clinic demo',
      'work.alt1': 'Restaurant website preview',
      'work.alt2': 'Beauty salon website preview',
      'work.alt3': 'Dental clinic website preview',

      'pk.eyebrow': 'Packages',
      'pk.title': 'Clear prices. No surprises.',
      'pk.sub': 'Start from 0 MAD, or pay once and keep the monthly fee low. Your call.',
      'pk.currency': 'MAD',
      'pk.popular': 'Most popular',
      'pk.billingLabel': 'Payment option',
      'pk.payOnce': 'Pay once',
      'pk.payMonthly': 'Pay monthly',
      'pk.toStart': 'to start',
      'pk.oneTime': 'one-time',
      'pk.thenMonthly': 'then {p} {c}/month for {m} months',
      'pk.plusMonthly': '+ {p} {c}/month',
      'pk.founding': '<strong>Founding offer:</strong> the first 5 clients get 50% off the one-time price. <strong>{spots}</strong>',
      'pk.spots1': 'Only 1 spot left.',
      'pk.spotsN': '{n} spots left.',
      'pk1.name': 'Essential',
      'pk1.desc': 'To get found.',
      'pk1.cta': 'Choose Essential',
      'pk1.f1': 'One-page website',
      'pk1.f2': 'WhatsApp button',
      'pk1.f3': 'Google Maps listing',
      'pk1.f4': 'Hosting & support',
      'pk2.name': 'Pro',
      'pk2.desc': 'To grow with confidence.',
      'pk2.cta': 'Choose Pro',
      'pk2.f1': 'Multi-page website',
      'pk2.f2': '3 languages: French, Arabic, English',
      'pk2.f3': 'Photo gallery',
      'pk2.f4': 'Menu or price list',
      'pk2.f5': 'Instagram setup',
      'pk2.f6': 'Hosting & support',
      'pk3.name': 'Pro + Chatbot',
      'pk3.desc': 'For owners with no time to spare.',
      'pk3.cta': 'Choose Pro + Chatbot',
      'pk3.f1': 'Everything in Pro',
      'pk3.f2': 'A WhatsApp chatbot that answers your customers 24/7',

      'trust.t1': 'See your homepage before you pay anything.',
      'trust.t2': '50% at start, 50% at launch. No surprises.',
      'trust.t3': 'One extra customer a week pays for your website.',

      'process.eyebrow': 'How it works',
      'process.title': 'From first message to online, in days.',
      'process.s1t': 'We talk',
      'process.s1d': 'A short WhatsApp chat about your business and what you need.',
      'process.s2t': 'We design',
      'process.s2d': 'We build your site and send you a private preview.',
      'process.s3t': 'You approve',
      'process.s3d': 'Ask for changes until it feels exactly right.',
      'process.s4t': 'You’re online',
      'process.s4d': 'We launch, and customers start finding you.',

      'contact.eyebrow': 'Contact',
      'contact.title': 'Let’s open your shop online.',
      'contact.sub': 'Send us a message on WhatsApp. We reply the same day.',
      'contact.cta': 'Chat on WhatsApp',
      'contact.based': 'Based in Rabat · Serving all of Morocco',

      'footer.tagline': 'The remedy for empty shops.',
      'footer.rights': 'All rights reserved.',

      'wa.general': 'Hello Remehdy! I’d like a website for my business.',
      'wa.pkg': 'Hi Remehdy, I’m interested in the {pkg} package ({billing}).',
      'wa.once': 'pay once',
      'wa.monthly': 'pay monthly'
    },

    fr: {
      'meta.title': 'Remehdy — Sites web & chatbots WhatsApp pour les commerces au Maroc · Rabat',
      'meta.desc': 'Remehdy, studio de croissance digitale à Rabat. Nous créons des sites web élégants et des chatbots WhatsApp qui amènent aux commerces locaux les clients qui les cherchent déjà.',
      'meta.ogTitle': 'Remehdy — Le remède aux boutiques vides.',
      'meta.ogDesc': 'Sites web et chatbots WhatsApp pour les commerces au Maroc. Basés à Rabat.',
      'meta.locale': 'fr_MA',

      'a11y.skip': 'Aller au contenu',
      'a11y.fab': 'Discuter avec nous sur WhatsApp',
      'theme.toNight': 'Passer en mode nuit',
      'theme.toDay': 'Passer en mode jour',
      'nav.open': 'Ouvrir le menu',
      'nav.close': 'Fermer le menu',
      'nav.services': 'Services',
      'nav.work': 'Réalisations',
      'nav.packages': 'Offres',
      'nav.process': 'Méthode',
      'nav.contact': 'Contact',
      'nav.cta': 'Obtenir mon site',

      'hero.eyebrow': 'Studio de croissance digitale · Rabat',
      'hero.title': 'Votre boutique est ouverte.<br><em>En ligne, elle est fermée.</em>',
      'hero.sub': 'Nous créons des sites web et des chatbots WhatsApp qui vous amènent les clients qui vous cherchent déjà.',
      'hero.cta1': 'Obtenir mon site',
      'hero.cta2': 'Voir nos réalisations',

      'problem.eyebrow': 'Le constat',
      'problem.title': 'Sans site web, vous perdez des clients chaque jour.',
      'problem.p1t': 'On ne vous trouve pas.',
      'problem.p1d': 'Vos clients cherchent d’abord sur Google Maps et Instagram. Si vous n’y êtes pas, vous n’existez pas.',
      'problem.p2t': 'On ne voit pas vos prix.',
      'problem.p2d': 'Pas de carte, pas de tarifs, pas d’horaires. La plupart n’appelleront pas pour demander : ils passent au suivant.',
      'problem.p3t': 'On va chez le voisin.',
      'problem.p3d': 'Votre concurrent, avec son joli site, décroche la réservation qui vous revenait.',

      'services.eyebrow': 'Nos services',
      'services.title': 'Trois outils. Une boutique qui ne ferme jamais.',
      'services.s1t': 'Site web',
      'services.s1d': 'Un site rapide et élégant, en français, en arabe et en anglais, pensé pour transformer les visiteurs en clients.',
      'services.s2t': 'Chatbot WhatsApp',
      'services.s2d': 'Il répond aux questions, envoie vos tarifs et prend les réservations jour et nuit, même pendant que vous dormez.',
      'services.s3t': 'Google Maps & Instagram',
      'services.s3d': 'Une fiche Maps vérifiée et un profil Instagram soigné : on vous trouve, et on vous fait confiance.',

      'work.eyebrow': 'Réalisations',
      'work.title': 'Pensé pour les commerces marocains.',
      'work.w1t': 'Restaurant',
      'work.w1d': 'Carte digitale · Réservation par WhatsApp',
      'work.w2t': 'Salon de beauté',
      'work.w2d': 'Prestations & tarifs · Prise de rendez-vous',
      'work.w3t': 'Cabinet dentaire',
      'work.w3d': 'Soins & équipe · Rendez-vous en ligne',
      'work.demo': 'Voir la démo',
      'work.demo1': 'Voir la démo du restaurant',
      'work.demo2': 'Voir la démo du salon de beauté',
      'work.demo3': 'Voir la démo du cabinet dentaire',
      'work.alt1': 'Aperçu du site d’un restaurant',
      'work.alt2': 'Aperçu du site d’un salon de beauté',
      'work.alt3': 'Aperçu du site d’un cabinet dentaire',

      'pk.eyebrow': 'Offres',
      'pk.title': 'Des prix clairs. Aucune surprise.',
      'pk.sub': 'Démarrez à 0 DH, ou payez en une fois pour alléger la mensualité. À vous de choisir.',
      'pk.currency': 'DH',
      'pk.popular': 'Le plus choisi',
      'pk.billingLabel': 'Mode de paiement',
      'pk.payOnce': 'Paiement unique',
      'pk.payMonthly': 'Paiement mensuel',
      'pk.toStart': 'pour démarrer',
      'pk.oneTime': 'en une fois',
      'pk.thenMonthly': 'puis {p} {c}/mois pendant {m} mois',
      'pk.plusMonthly': '+ {p} {c}/mois',
      'pk.founding': '<strong>Offre fondateurs :</strong> les 5 premiers clients profitent de −50 % sur le paiement unique. <strong>{spots}</strong>',
      'pk.spots1': 'Plus qu’une seule place.',
      'pk.spotsN': 'Plus que {n} places.',
      'pk1.name': 'Essentiel',
      'pk1.desc': 'Pour être trouvé.',
      'pk1.cta': 'Choisir Essentiel',
      'pk1.f1': 'Site d’une page',
      'pk1.f2': 'Bouton WhatsApp',
      'pk1.f3': 'Fiche Google Maps',
      'pk1.f4': 'Hébergement et support',
      'pk2.name': 'Pro',
      'pk2.desc': 'Pour grandir sereinement.',
      'pk2.cta': 'Choisir Pro',
      'pk2.f1': 'Site de plusieurs pages',
      'pk2.f2': '3 langues : français, arabe, anglais',
      'pk2.f3': 'Galerie photos',
      'pk2.f4': 'Carte ou liste de prix',
      'pk2.f5': 'Configuration Instagram',
      'pk2.f6': 'Hébergement et support',
      'pk3.name': 'Pro + Chatbot',
      'pk3.desc': 'Pour ceux qui manquent de temps.',
      'pk3.cta': 'Choisir Pro + Chatbot',
      'pk3.f1': 'Tout le pack Pro',
      'pk3.f2': 'Un chatbot WhatsApp qui répond à vos clients 24h/24, 7j/7',

      'trust.t1': 'Découvrez votre page d’accueil avant de payer quoi que ce soit.',
      'trust.t2': '50 % au démarrage, 50 % à la mise en ligne. Sans surprise.',
      'trust.t3': 'Un client de plus par semaine, et votre site est rentabilisé.',

      'process.eyebrow': 'Méthode',
      'process.title': 'Du premier message à la mise en ligne, en quelques jours.',
      'process.s1t': 'On échange',
      'process.s1d': 'Une courte discussion sur WhatsApp autour de votre activité et de vos besoins.',
      'process.s2t': 'On conçoit',
      'process.s2d': 'Nous créons votre site et vous envoyons un aperçu privé.',
      'process.s3t': 'Vous validez',
      'process.s3d': 'Demandez des retouches jusqu’à ce que tout vous plaise.',
      'process.s4t': 'Vous êtes en ligne',
      'process.s4d': 'On lance, et les clients commencent à vous trouver.',

      'contact.eyebrow': 'Contact',
      'contact.title': 'Ouvrons votre boutique en ligne.',
      'contact.sub': 'Écrivez-nous sur WhatsApp, nous répondons dans la journée.',
      'contact.cta': 'Discuter sur WhatsApp',
      'contact.based': 'Basés à Rabat · Partout au Maroc',

      'footer.tagline': 'Le remède aux boutiques vides.',
      'footer.rights': 'Tous droits réservés.',

      'wa.general': 'Bonjour Remehdy ! J’aimerais un site web pour mon commerce.',
      'wa.pkg': 'Bonjour Remehdy, l’offre {pkg} m’intéresse ({billing}).',
      'wa.once': 'paiement unique',
      'wa.monthly': 'paiement mensuel'
    },

    ar: {
      'meta.title': 'Remehdy — مواقع إلكترونية وروبوتات واتساب للمحلات في المغرب · الرباط',
      'meta.desc': 'Remehdy استوديو للنمو الرقمي في الرباط. نصمّم مواقع إلكترونية أنيقة وروبوتات محادثة على واتساب تجلب للمحلات الزبائن الذين يبحثون عنها أصلاً.',
      'meta.ogTitle': 'Remehdy — العلاج لكل محلّ فارغ.',
      'meta.ogDesc': 'مواقع إلكترونية وروبوتات واتساب للمحلات والشركات في المغرب. مقرّنا في الرباط.',
      'meta.locale': 'ar_MA',

      'a11y.skip': 'انتقل إلى المحتوى',
      'a11y.fab': 'راسلنا على واتساب',
      'theme.toNight': 'التبديل إلى الوضع الليلي',
      'theme.toDay': 'التبديل إلى الوضع النهاري',
      'nav.open': 'فتح القائمة',
      'nav.close': 'إغلاق القائمة',
      'nav.services': 'خدماتنا',
      'nav.work': 'أعمالنا',
      'nav.packages': 'الباقات',
      'nav.process': 'طريقة العمل',
      'nav.contact': 'تواصل معنا',
      'nav.cta': 'احصل على موقعك',

      'hero.eyebrow': 'استوديو للنمو الرقمي · الرباط',
      'hero.title': 'محلّك مفتوح،<br><em>لكنّه مُغلق على الإنترنت.</em>',
      'hero.sub': 'نصمّم مواقع إلكترونية وروبوتات محادثة على واتساب تُوصل إليك الزبائن الذين يبحثون عنك أصلاً.',
      'hero.cta1': 'احصل على موقعك',
      'hero.cta2': 'شاهد أعمالنا',

      'problem.eyebrow': 'المشكلة',
      'problem.title': 'بدون موقع إلكتروني، تخسر زبائن كل يوم.',
      'problem.p1t': 'لا يجدونك.',
      'problem.p1d': 'الزبائن يبحثون أولاً في خرائط Google وإنستغرام. إن لم تكن هناك، فكأنك غير موجود.',
      'problem.p2t': 'لا يرون أسعارك.',
      'problem.p2d': 'لا قائمة، لا أسعار، لا أوقات عمل. أغلب الناس لن يتصلوا للسؤال، بل يمرّون إلى غيرك.',
      'problem.p3t': 'يذهبون إلى جارك.',
      'problem.p3d': 'منافسك صاحب الموقع الأنيق يحصل على الحجز الذي كان من نصيبك.',

      'services.eyebrow': 'خدماتنا',
      'services.title': 'ثلاث أدوات، ومحلّ لا يُغلق أبداً.',
      'services.s1t': 'موقع إلكتروني',
      'services.s1d': 'موقع سريع وأنيق بالعربية والفرنسية والإنجليزية، مصمَّم ليحوّل الزوّار إلى زبائن.',
      'services.s2t': 'روبوت محادثة على واتساب',
      'services.s2d': 'يجيب عن الأسئلة، يرسل أسعارك ويستقبل الحجوزات ليلاً ونهاراً، حتى وأنت نائم.',
      'services.s3t': 'خرائط Google وإنستغرام',
      'services.s3d': 'صفحة موثّقة على الخرائط وحساب إنستغرام احترافي، ليجدك الزبائن ويثقوا بك.',

      'work.eyebrow': 'أعمالنا',
      'work.title': 'مصمَّمة خصيصاً للمحلات المغربية.',
      'work.w1t': 'مطعم',
      'work.w1d': 'قائمة رقمية · حجز الطاولات عبر واتساب',
      'work.w2t': 'صالون تجميل',
      'work.w2d': 'الخدمات والأسعار · حجز المواعيد',
      'work.w3t': 'عيادة أسنان',
      'work.w3d': 'العلاجات والفريق · مواعيد عبر الإنترنت',
      'work.demo': 'شاهد النموذج',
      'work.demo1': 'شاهد نموذج موقع المطعم',
      'work.demo2': 'شاهد نموذج موقع صالون التجميل',
      'work.demo3': 'شاهد نموذج موقع عيادة الأسنان',
      'work.alt1': 'معاينة موقع مطعم',
      'work.alt2': 'معاينة موقع صالون تجميل',
      'work.alt3': 'معاينة موقع عيادة أسنان',

      'pk.eyebrow': 'الباقات',
      'pk.title': 'أسعار واضحة، بلا مفاجآت.',
      'pk.sub': 'ابدأ بـ 0 درهم، أو ادفع مرة واحدة واستفد من اشتراك شهري أقل. القرار لك.',
      'pk.currency': 'درهم',
      'pk.popular': 'الأكثر طلباً',
      'pk.billingLabel': 'طريقة الدفع',
      'pk.payOnce': 'دفعة واحدة',
      'pk.payMonthly': 'دفع شهري',
      'pk.toStart': 'للبدء',
      'pk.oneTime': 'مرة واحدة',
      'pk.thenMonthly': 'ثم {p} {c} شهرياً لمدة {m} شهراً',
      'pk.plusMonthly': '+ {p} {c} شهرياً',
      'pk.founding': '<strong>عرض المؤسّسين:</strong> أول 5 زبائن يحصلون على خصم 50% من سعر الدفعة الواحدة. <strong>{spots}</strong>',
      'pk.spots1': 'بقي مكان واحد فقط.',
      'pk.spots2': 'بقي مكانان فقط.',
      'pk.spotsN': 'بقيت {n} أماكن فقط.',
      'pk1.name': 'الأساسية',
      'pk1.desc': 'ليجدك الزبائن.',
      'pk1.cta': 'اختر الباقة الأساسية',
      'pk1.f1': 'موقع من صفحة واحدة',
      'pk1.f2': 'زر واتساب',
      'pk1.f3': 'صفحة على خرائط Google',
      'pk1.f4': 'الاستضافة والدعم',
      'pk2.name': 'برو',
      'pk2.desc': 'لتنمو بثقة.',
      'pk2.cta': 'اختر باقة برو',
      'pk2.f1': 'موقع متعدد الصفحات',
      'pk2.f2': '3 لغات: العربية والفرنسية والإنجليزية',
      'pk2.f3': 'معرض صور',
      'pk2.f4': 'قائمة الطعام أو لائحة الأسعار',
      'pk2.f5': 'إعداد حساب إنستغرام',
      'pk2.f6': 'الاستضافة والدعم',
      'pk3.name': 'برو + روبوت المحادثة',
      'pk3.desc': 'لأصحاب المحلات المشغولين.',
      'pk3.cta': 'اختر برو + روبوت المحادثة',
      'pk3.f1': 'كل ما في باقة برو',
      'pk3.f2': 'روبوت محادثة على واتساب يجيب زبائنك ليلاً ونهاراً',

      'trust.t1': 'شاهد صفحتك الرئيسية قبل أن تدفع أي درهم.',
      'trust.t2': '50% عند البدء و50% عند الإطلاق. بلا مفاجآت.',
      'trust.t3': 'زبون إضافي واحد في الأسبوع يغطّي تكلفة موقعك.',

      'process.eyebrow': 'طريقة العمل',
      'process.title': 'من أول رسالة إلى الإطلاق، في أيام قليلة.',
      'process.s1t': 'نتحدّث',
      'process.s1d': 'محادثة قصيرة على واتساب حول نشاطك وما تحتاجه.',
      'process.s2t': 'نصمّم',
      'process.s2d': 'نبني موقعك ونرسل لك معاينة خاصة.',
      'process.s3t': 'توافق',
      'process.s3d': 'اطلب التعديلات حتى يصبح كل شيء كما تريد.',
      'process.s4t': 'أنت على الإنترنت',
      'process.s4d': 'نُطلق الموقع، ويبدأ الزبائن في الوصول إليك.',

      'contact.eyebrow': 'تواصل معنا',
      'contact.title': 'لنفتح محلّك على الإنترنت.',
      'contact.sub': 'راسلنا على واتساب، نردّ عليك في اليوم نفسه.',
      'contact.cta': 'تحدّث معنا على واتساب',
      'contact.based': 'مقرّنا في الرباط · نخدم كل المغرب',

      'footer.tagline': 'العلاج لكل محلّ فارغ.',
      'footer.rights': 'جميع الحقوق محفوظة.',

      'wa.general': 'مرحباً Remehdy! أريد موقعاً إلكترونياً لمحلّي.',
      'wa.pkg': 'مرحباً Remehdy، أنا مهتم بباقة {pkg} ({billing}).',
      'wa.once': 'دفعة واحدة',
      'wa.monthly': 'دفع شهري'
    }
  };

  var root = document.documentElement;
  var LANGS = ['en', 'fr', 'ar'];
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var $all = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
  var currentLang = LANGS.indexOf(root.lang) > -1 ? root.lang : 'en';

  function t(key) {
    var dict = I18N[currentLang];
    return (dict && dict[key] != null) ? dict[key] : I18N.en[key];
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  function loadArabicFont() {
    if (document.getElementById('font-ar')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.id = 'font-ar';
    l.href = 'https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600&display=swap';
    document.head.appendChild(l);
  }

  /* ---------- WhatsApp links ---------- */
  function waUrl(message) {
    var digits = String(CONFIG.phone).replace(/\D/g, '');
    return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(message);
  }
  function updateWhatsApp() {
    $all('[data-wa]').forEach(function (a) {
      var msg = a.getAttribute('data-wa') === 'pkg'
        ? t('wa.pkg').replace('{pkg}', t(a.getAttribute('data-pkg'))).replace('{billing}', t('wa.' + billing))
        : t('wa.general');
      a.href = waUrl(msg);
    });
    $all('[data-tel]').forEach(function (a) {
      a.href = 'tel:+' + String(CONFIG.phone).replace(/\D/g, '');
      a.textContent = CONFIG.phoneDisplay;
    });
    $all('[data-ig]').forEach(function (a) { a.href = 'https://instagram.com/' + CONFIG.instagram; });
  }

  /* ---------- Packages: pricing, billing toggle, founding offer ---------- */
  var pkSection = document.getElementById('packages');
  var billing = CONFIG.defaultBilling === 'once' ? 'once' : 'monthly';

  function fmt(n) {
    // Western digits in every language (standard in Morocco); FR uses a thin space for thousands
    return currentLang === 'fr'
      ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
      : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function renderPrices() {
    var c = t('pk.currency');
    $all('[data-price-once]').forEach(function (el) {
      var p = PRICING[el.getAttribute('data-price-once')];
      if (p) el.textContent = fmt(p.once);
    });
    $all('[data-price-line]').forEach(function (el) {
      var p = PRICING[el.getAttribute('data-plan')];
      if (!p) return;
      el.textContent = el.getAttribute('data-price-line') === 'monthly'
        ? t('pk.thenMonthly').replace('{p}', fmt(p.monthly)).replace('{c}', c).replace('{m}', PRICING.months)
        : t('pk.plusMonthly').replace('{p}', fmt(p.onceMonthly)).replace('{c}', c);
    });
  }

  function renderFounding() {
    var banner = document.querySelector('[data-founding]');
    var text = document.querySelector('[data-founding-text]');
    if (!banner || !text) return;
    var n = Math.max(0, parseInt(FOUNDING_SPOTS, 10) || 0);
    banner.hidden = n === 0;
    var spots = n === 1 ? t('pk.spots1')
      : (n === 2 && I18N[currentLang]['pk.spots2']) ? t('pk.spots2')
      : t('pk.spotsN').replace('{n}', n);
    text.innerHTML = t('pk.founding').replace('{spots}', spots);
  }

  function setBilling(mode) {
    billing = mode === 'once' ? 'once' : 'monthly';
    if (pkSection) pkSection.setAttribute('data-billing', billing);
    $all('.billing [data-billing]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-billing') === billing));
    });
    updateWhatsApp();
  }
  $all('.billing [data-billing]').forEach(function (b) {
    b.addEventListener('click', function () { setBilling(b.getAttribute('data-billing')); });
  });

  /* ---------- Language ---------- */
  function applyLang(lang, persist) {
    if (LANGS.indexOf(lang) < 0) lang = 'en';
    currentLang = lang;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (lang === 'ar') loadArabicFont();

    $all('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $all('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $all('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':');
        if (p.length === 2) el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });

    document.title = t('meta.title');
    setMeta('meta[name="description"]', t('meta.desc'));
    setMeta('meta[property="og:title"]', t('meta.ogTitle'));
    setMeta('meta[property="og:description"]', t('meta.ogDesc'));
    setMeta('meta[property="og:locale"]', t('meta.locale'));

    $all('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });

    updateThemeLabel();
    updateBurgerLabel();
    renderPrices();
    renderFounding();
    updateWhatsApp();
    splitHeadings();
    if (persist) store.set('remehdy-lang', lang);
  }

  $all('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-lang');
      if (lang === currentLang) return;
      applyLang(lang, true);
      // Keep the URL clean but shareable
      if (history.replaceState) {
        var url = new URL(location.href);
        url.searchParams.delete('lang');
        history.replaceState(null, '', url.pathname + url.search + url.hash);
      }
    });
  });

  /* ---------- Theme ---------- */
  var themeBtn = document.querySelector('.theme-toggle');
  var metaTheme = document.getElementById('meta-theme');
  var mq = window.matchMedia('(prefers-color-scheme: dark)');

  function currentTheme() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function updateThemeLabel() {
    if (themeBtn) themeBtn.setAttribute('aria-label', t(currentTheme() === 'dark' ? 'theme.toDay' : 'theme.toNight'));
  }
  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#14132A' : '#F6F1E7');
    updateThemeLabel();
    if (persist) store.set('remehdy-theme', theme);
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });
  }
  var onSystemChange = function (e) {
    if (!store.get('remehdy-theme')) applyTheme(e.matches ? 'dark' : 'light', false);
  };
  if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
  else if (mq.addListener) mq.addListener(onSystemChange);

  /* ---------- Header + mobile menu ---------- */
  var header = document.querySelector('.site-header');
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('mobile-menu');

  function isMenuOpen() { return burger && burger.getAttribute('aria-expanded') === 'true'; }
  function updateBurgerLabel() {
    if (burger) burger.setAttribute('aria-label', t(isMenuOpen() ? 'nav.close' : 'nav.open'));
  }
  function setMenu(open) {
    if (!burger || !menu) return;
    burger.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    updateBurgerLabel();
  }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(!isMenuOpen()); });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isMenuOpen()) { setMenu(false); burger.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (isMenuOpen() && !header.contains(e.target)) setMenu(false);
    });
    window.matchMedia('(min-width: 960px)').addEventListener('change', function (e) { if (e.matches) setMenu(false); });
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      ticking = false;
    });
  }, { passive: true });

  /* ---------- Reveal on scroll ---------- */
  var reveals = $all('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Motion ---------- */
  var motionOK = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Wrap each word of the big headings so they can rise in one by one.
  function splitHeadings() {
    if (!motionOK) return;
    $all('.hero h1, .section-head h2, .contact-card h2').forEach(function (el) {
      var i = 0;
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (child) {
          if (child.nodeType === 3) {
            var frag = document.createDocumentFragment();
            child.textContent.split(/(\s+)/).forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
              var outer = document.createElement('span');
              var inner = document.createElement('span');
              outer.className = 'w';
              inner.style.setProperty('--i', i++);
              inner.textContent = part;
              outer.appendChild(inner);
              frag.appendChild(outer);
            });
            node.replaceChild(frag, child);
          } else if (child.nodeType === 1 && !child.classList.contains('w') && child.tagName !== 'BR') {
            walk(child);
          }
        });
      })(el);
    });
  }

  // Lines that draw in when they scroll into view
  if ('IntersectionObserver' in window) {
    var lineIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); lineIO.unobserve(e.target); }
      });
    }, { threshold: 0.3 });
    $all('.steps').forEach(function (el) { lineIO.observe(el); });
  } else {
    $all('.steps').forEach(function (el) { el.classList.add('is-in'); });
  }

  // Scroll progress line under the header
  var progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  header.appendChild(progress);
  var heroBg = document.querySelector('.hero-bg');
  var hero = document.querySelector('.hero');
  var motionTick = false;
  function onScrollMotion() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty('--p', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0);
    if (motionOK && heroBg && window.scrollY < hero.offsetHeight) {
      heroBg.style.transform = 'translate3d(0,' + (window.scrollY * 0.25).toFixed(1) + 'px,0)';
    }
    motionTick = false;
  }
  window.addEventListener('scroll', function () {
    if (!motionTick) { motionTick = true; requestAnimationFrame(onScrollMotion); }
  }, { passive: true });
  onScrollMotion();

  // Gold glow that follows the cursor on cards
  if (finePointer) {
    $all('.card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  // 3D tilt on portfolio images
  if (motionOK && finePointer) {
    $all('.project').forEach(function (project) {
      var shot = project.querySelector('.shot');
      if (!shot) return;
      project.addEventListener('pointermove', function (e) {
        var r = shot.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        shot.classList.add('is-tilting');
        shot.style.transform = 'perspective(900px) rotateX(' + (y * -7).toFixed(2) + 'deg) rotateY(' + (x * 9).toFixed(2) + 'deg) translateY(-4px)';
      });
      project.addEventListener('pointerleave', function () {
        shot.classList.remove('is-tilting');
        shot.style.transform = '';
      });
    });
  }

  // Prices count up when switching to "Pay once"
  function countUp(el, to) {
    var start = null, dur = 700;
    function frame(ts) {
      if (start === null) start = ts;
      var k = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(Math.round(to * eased / 10) * 10);
      if (k < 1) requestAnimationFrame(frame); else el.textContent = fmt(to);
    }
    requestAnimationFrame(frame);
  }
  $all('.billing [data-billing="once"]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!motionOK) return;
      $all('[data-price-once]').forEach(function (el) {
        var p = PRICING[el.getAttribute('data-price-once')];
        if (p) countUp(el, p.once);
      });
    });
  });

  /* ---------- Init ---------- */
  $all('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  applyTheme(currentTheme(), false);
  setBilling(billing);
  applyLang(currentLang, false);
})();
