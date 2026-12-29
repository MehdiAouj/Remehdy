/* Remehdy — i18n, theme, menu, reveal. Vanilla JS, no dependencies. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     EDIT HERE
     ------------------------------------------------------------------ */
  var OFFER_TOTAL = 10;          // Projects in the current −50% offer
  var OFFER_SPOTS = 0;           // Spots still open. Lower it as you sign clients; 0 hides the banner.
  var SHOW_SPOTS = false;        // true shows "X of 10 spots left". Only turn on when the number matches real signed clients.

  var CONFIG = {
    phone: '212752050264',              // WhatsApp / tel number, digits only, no +
    phoneDisplay: '+212 7 52 05 02 64', // How it's shown on the page
    instagram: 'remehdy.studio',             // Instagram handle without @
    defaultBilling: 'once',             // 'monthly' or 'once'
    // Contact form: true emails each request to info@remehdy.com (see worker/index.js).
    // false opens WhatsApp with the request instead.
    formByEmail: true
  };

  // Portfolio links. Paste each site's full URL between the quotes.
  // Leave '' and the card shows "Coming soon" instead of a link.
  var DEMOS = {
    restaurant: 'sites/dar-zitoun/',  // relative paths work on GitHub Pages; full URLs too
    salon:      'sites/nour-beauty/',
    dental:     'sites/al-bassama/',
    riad:       'sites/riad-nakhla/',
    boutique:   'sites/maison-lina/'
  };

  // Prices in MAD. once = one-time price (first year included), onceMonthly = Care plan fee from year 2,
  // monthly = monthly price when starting at 0 MAD, for `months` months.
  var PRICING = {
    months: 12,
    essential: { once: 1490, onceMonthly: 99,  monthly: 149 },
    pro:       { once: 3490, onceMonthly: 99,  monthly: 349 },
    chatbot:   { once: 5990, onceMonthly: 299, monthly: 699 }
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
      'badge.aria': 'Founder card. Tap to turn it over.',
      'badge.pass': 'Founder pass',
      'badge.city': 'Rabat · Morocco',
      'badge.quote': '“Every shop deserves to be found.”',
      'badge.hint': 'Drag the card · tap to turn it',
      'note.online': 'online',
      'note.m1': 'Hi, I’m Mehdi 👋',
      'note.m2': 'You talk to me directly, from the first message to launch day.',
      'note.m3': 'Tell me about your shop. I’ll tell you honestly what will bring you customers.',
      'note.reply': 'Reply on WhatsApp',
      'sd.eyebrow': 'Same street, same food',
      'sd.title': 'Who gets the customer?',
      'sd.desc': 'Someone nearby searches for a restaurant. The places with a website, a menu and photos get the click. Switch and see.',
      'try.eyebrow': 'Try it yourself',
      'try.title': 'Your best employee answers WhatsApp at 2 AM.',
      'try.desc': 'Pick a business and talk to its chatbot, just like a customer would. On the right, see what the owner gets on their phone.',
      'try.p1t': 'Answers in seconds', 'try.p1d': 'Prices, menu, hours and directions, day and night.',
      'try.p2t': 'Takes bookings', 'try.p2d': 'It books the table and sends a reminder, with no phone calls.',
      'try.p3t': 'Hands over to you', 'try.p3d': 'When a customer wants a real person, it lets you know.',

      'work.eyebrow': 'Our work',
      'work.title': 'Made for Moroccan businesses.',
      'work.w1t': 'Restaurant',
      'work.w1d': 'Digital menu · WhatsApp table booking',
      'work.w2t': 'Beauty salon',
      'work.w2d': 'Services & prices · Appointment booking',
      'work.w3t': 'Dental clinic',
      'work.w3d': 'Treatments & team · Online appointments',
      'work.demo': 'View the site',
      'work.demo1': 'View the restaurant site',
      'work.demo2': 'View the beauty salon site',
      'work.demo3': 'View the dental clinic site',
      'work.alt1': 'Restaurant website preview',
      'work.alt2': 'Beauty salon website preview',
      'work.alt3': 'Dental clinic website preview',
      'work.soon': 'Coming soon',
      'work.w4t': 'Riad & guest house',
      'work.w4d': 'Rooms & gallery · Direct WhatsApp booking',
      'work.w5t': 'Fashion boutique',
      'work.w5d': 'Online catalogue · Order on WhatsApp',
      'work.demo4': 'View the riad site',
      'work.demo5': 'View the fashion boutique site',
      'work.alt4': 'Riad website preview',
      'work.alt5': 'Fashion boutique website preview',
      'reel.label': 'Showreel',
      'reel.pause': 'Pause the showreel',
      'reel.play': 'Play the showreel',
      'marquee': 'Websites|WhatsApp chatbots|Google Maps|Instagram|Rabat|Salé|Témara|Casablanca',

      'pk.eyebrow': 'Packages',
      'pk.title': 'Clear prices. No surprises.',
      'pk.sub': "Start from 0 MAD, or pay once with your first year included. Your call.",
      'pk.currency': 'MAD',
      'pk.popular': 'Most popular',
      'pk.billingLabel': 'Payment option',
      'pk.payOnce': 'Pay once',
      'pk.payMonthly': 'Pay monthly',
      'pk.toStart': 'to start',
      'pk.oneTime': 'one-time',
      'pk.thenMonthly': 'then {p} {c}/month for {m} months',
      'pk.plusMonthly': "1st year included, then {p} {c}/month",
      'pk.offer': '<strong>Limited offer:</strong> 50% off the one-time price, reserved for {total} projects. <strong>{spots}</strong>',
      'pk.spots1': 'Only 1 of {total} spots left.',
      'pk.spotsN': '{n} of {total} spots left.',
      'pk1.name': 'Essential',
      'pk1.desc': 'To get found.',
      'pk1.cta': 'Choose Essential',
      'pk1.f1': "Website of 1 to 3 pages",
      'pk1.f2': 'WhatsApp button',
      'pk1.f3': 'Google Maps listing',
      'pk1.f4': "Domain in your name, hosting & support",
      'pk2.name': 'Pro',
      'pk2.desc': 'To grow with confidence.',
      'pk2.cta': 'Choose Pro',
      'pk2.f1': 'Multi-page website',
      'pk2.f2': '3 languages: French, Arabic, English',
      'pk2.f3': 'Photo gallery',
      'pk2.f4': 'Menu or price list',
      'pk2.f5': 'Instagram setup',
      'pk2.f6': "Domain in your name, hosting & support",
      'pk3.name': 'Pro + Chatbot',
      'pk3.desc': 'For owners with no time to spare.',
      'pk3.cta': 'Choose Pro + Chatbot',
      'pkc.tag': 'Bigger projects',
      'pkc.name': 'Custom',
      'pkc.desc': 'Online store, booking system, several locations or a project of your own: we build exactly what your business needs.',
      'pkc.f1': 'Online store & payments',
      'pkc.f2': 'Bookings & appointments',
      'pkc.f3': 'Several branches or brands',
      'pkc.f4': 'Custom features & integrations',
      'pkc.price': 'On quote',
      'pkc.note': 'Free consultation · same-day reply',
      'pkc.cta': 'Let’s talk about your project',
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
      'faq.eyebrow': "FAQ",
      'faq.title': "Questions, answered.",
      'faq.q1': "How much does a website cost?",
      'faq.a1': "Every plan can start at 0 MAD: Essential is 149 MAD/month, Pro 349 MAD/month and Pro + Chatbot 699 MAD/month, for 12 months. Prefer to pay once? It’s 1,490, 3,490 or 5,990 MAD, with the first year included. Bigger projects are quoted on request.",
      'faq.q2': "Do I have to pay before seeing anything?",
      'faq.a2': "No. We show you your homepage before you pay anything. You only commit once you’ve seen it.",
      'faq.q3': "How long does it take?",
      'faq.a3': "A few days from our first chat. The exact time depends on the size of your site and how quickly we receive your photos and texts.",
      'faq.q4': "Is hosting included?",
      'faq.a4': "Yes. Hosting and support are included in every plan, so there’s nothing technical for you to manage.",
      'faq.q5': "Can my site be in Arabic, French and English?",
      'faq.a5': "Yes. The Pro and Pro + Chatbot plans include all three languages, with Arabic shown right to left, as it should be.",
      'faq.q6': "How does the WhatsApp chatbot work?",
      'faq.a6': "It answers your customers’ questions on WhatsApp, sends your prices and takes bookings, day and night.",
      'faq.q7': "Do you only work in Rabat?",
      'faq.a7': "We’re based in Rabat and work with businesses all over Morocco: Salé, Témara, Casablanca and beyond. Everything can be done on WhatsApp.",
      'faq.q8': "Can I ask for changes?",
      'faq.a8': "Yes. Before launch, you ask for changes until everything feels right. After launch, support is included in your plan.",
      'faq.q9': "Is the domain name included?",
      'faq.a9': "Yes. Your domain (.ma or .com) is included in every plan and registered in your name, not ours.",
      'faq.q10': "What happens after the first 12 months?",
      'faq.a10': "You choose, with no commitment: the Care plan at 99 MAD/month (299 MAD/month with the chatbot) covers hosting, your domain, support, small changes and Google Maps updates. Or hosting only at 490 MAD/year. Or you leave and keep your domain and your site.",
      'faq.q11': "Who owns the website?",
      'faq.a11': "You do. Your domain and content are yours from day one. If you pay once, the whole site is yours right away. With the 0 MAD start, it becomes fully yours after your 12th payment.",

      'contact.eyebrow': 'Contact',
      'contact.title': 'Let’s open your shop online.',
      'contact.sub': 'Tell us about your business. We reply the same day.',
      'contact.cta': 'Chat on WhatsApp',
      'contact.based': 'Based in Rabat · Serving all of Morocco',
      'contact.or': 'or chat with us directly',
      'form.name': 'Your name',
      'form.phone': 'WhatsApp number',
      'form.biz': 'Business name',
      'form.type': 'Type of business',
      'form.typeAny': 'Choose…',
      'form.t.restaurant': 'Restaurant / café',
      'form.t.salon': 'Beauty salon / barber',
      'form.t.clinic': 'Clinic / doctor',
      'form.t.shop': 'Shop / boutique',
      'form.t.other': 'Other',
      'form.needs': 'What do you need?',
      'form.n.website': 'Website',
      'form.n.chatbot': 'WhatsApp chatbot',
      'form.n.maps': 'Google Maps',
      'form.n.instagram': 'Instagram',
      'form.pkg': 'Package',
      'form.pkgUnsure': 'Not sure yet',
      'form.msg': 'Anything else? (optional)',
      'form.send': 'Send my request',
      'form.noteWa': 'Opens WhatsApp with your request ready to send.',
      'form.noteMail': 'We’ll get back to you the same day.',
      'form.errName': 'Please tell us your name.',
      'form.errPhone': 'Please enter a valid phone number.',
      'form.doneTitle': 'Thank you!',
      'form.doneWa': 'WhatsApp opened with your request. Just press send, and we’ll reply the same day.',
      'form.sentTitle': 'Request sent!',
      'form.doneMail': 'We received your request and will contact you the same day.',
      'form.sending': 'Sending…',
      'form.sendErr': 'Sorry, that didn’t go through. Please try again, or <a href="{url}" target="_blank" rel="noopener">send it on WhatsApp</a>.',
      'form.retry': 'WhatsApp didn’t open? Tap here',
      'form.waIntro': 'Hello Remehdy! New request from your website:',

      'footer.tagline': 'The remedy for empty shops.',
      'footer.rights': 'All rights reserved.',
      'nav.faq': "FAQ",
      'faq.more': "Didn’t find your answer?",
      'faq.ask': "Ask us on WhatsApp",
      'contact.reply': "Same-day reply",
      'contact.waLabel': "WhatsApp",
      'contact.phoneLabel': "Phone",
      'contact.igLabel': "Instagram",
      'footer.explore': "Explore",
      'footer.reach': "Get in touch",
      'footer.made': "Designed and built in Rabat.",
      'footer.top': "Back to top",
      'about.alt': 'Portrait of Mehdi Aoujdad, founder of Remehdy',
      'about.s2': 'years of experience',
      'about.s2n': '10',
      'about.s1': 'websites built',
      'about.s1n': '250+',
      'work.case': 'Case study',
      'work.preview': 'Preview',
      'about.eyebrow': 'About the agency',
      'about.title': 'Your web partner <em>in Morocco.</em>',
      'about.p1': 'Remehdy is a web agency based in Rabat. We help Moroccan businesses grow their visibility online and turn visits into customers, with websites and WhatsApp chatbots designed for the phone first.',
      'about.p2': 'Remehdy was founded by Mehdi Aoujdad, a web developer who built more than 250 websites over 10 years and spent six years in sales and customer service, in Morocco and in the UAE. That experience shapes how our team of designers and developers works: a clear process, from the first brief to launch day.',
      'about.pt1': 'Understand your business, your customers and your priorities',
      'about.pt2': 'Design and build in steps, approved by you along the way',
      'about.pt3': 'Launch, then keep supporting you on WhatsApp',
      'about.role': 'Founder, Remehdy · Rabat',
      'about.badge': 'Web agency · Rabat · 10 years of experience ·',
      'about.file': 'Your site',

      'wa.general': 'Hello Remehdy! I’d like a website for my business.',
      'wa.pkg': 'Hi Remehdy, I’m interested in the {pkg} package ({billing}).',
      'wa.custom': 'Hi Remehdy, I have a custom project and would like a quote.',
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
      'badge.aria': 'Carte du fondateur. Touchez pour la retourner.',
      'badge.pass': 'Pass fondateur',
      'badge.city': 'Rabat · Maroc',
      'badge.quote': '« Chaque commerce mérite d’être trouvé. »',
      'badge.hint': 'Faites glisser la carte · touchez pour la retourner',
      'note.online': 'en ligne',
      'note.m1': 'Bonjour, moi c’est Mehdi 👋',
      'note.m2': 'Vous parlez directement avec moi, du premier message au jour du lancement.',
      'note.m3': 'Parlez-moi de votre commerce. Je vous dirai honnêtement ce qui vous amènera des clients.',
      'note.reply': 'Répondre sur WhatsApp',
      'sd.eyebrow': 'Même rue, même cuisine',
      'sd.title': 'Qui gagne le client ?',
      'sd.desc': 'Quelqu’un cherche un restaurant près de chez vous. Ceux qui ont un site, une carte et des photos reçoivent le clic. Basculez pour voir.',
      'try.eyebrow': 'Essayez vous-même',
      'try.title': 'Votre meilleur employé répond sur WhatsApp à 2 h du matin.',
      'try.desc': 'Choisissez un commerce et parlez à son chatbot, comme un client. À droite, voyez ce que le gérant reçoit sur son téléphone.',
      'try.p1t': 'Répond en quelques secondes', 'try.p1d': 'Prix, carte, horaires et itinéraire, jour et nuit.',
      'try.p2t': 'Prend les réservations', 'try.p2d': 'Il réserve la table et envoie un rappel, sans un seul appel.',
      'try.p3t': 'Vous passe la main', 'try.p3d': 'Quand un client veut parler à quelqu’un, il vous prévient.',

      'work.eyebrow': 'Réalisations',
      'work.title': 'Pensé pour les commerces marocains.',
      'work.w1t': 'Restaurant',
      'work.w1d': 'Carte digitale · Réservation par WhatsApp',
      'work.w2t': 'Salon de beauté',
      'work.w2d': 'Prestations & tarifs · Prise de rendez-vous',
      'work.w3t': 'Cabinet dentaire',
      'work.w3d': 'Soins & équipe · Rendez-vous en ligne',
      'work.demo': 'Voir le site',
      'work.demo1': 'Voir le site du restaurant',
      'work.demo2': 'Voir le site du salon de beauté',
      'work.demo3': 'Voir le site du cabinet dentaire',
      'work.alt1': 'Aperçu du site d’un restaurant',
      'work.alt2': 'Aperçu du site d’un salon de beauté',
      'work.alt3': 'Aperçu du site d’un cabinet dentaire',
      'work.soon': 'Bientôt en ligne',
      'work.w4t': 'Riad & maison d’hôtes',
      'work.w4d': 'Chambres & galerie · Réservation directe par WhatsApp',
      'work.w5t': 'Boutique de mode',
      'work.w5d': 'Catalogue en ligne · Commande par WhatsApp',
      'work.demo4': 'Voir le site du riad',
      'work.demo5': 'Voir le site de la boutique de mode',
      'work.alt4': 'Aperçu du site d’un riad',
      'work.alt5': 'Aperçu du site d’une boutique de mode',
      'reel.label': 'Aperçu des projets',
      'reel.pause': 'Mettre l’aperçu en pause',
      'reel.play': 'Lire l’aperçu',
      'marquee': 'Sites web|Chatbots WhatsApp|Google Maps|Instagram|Rabat|Salé|Témara|Casablanca',

      'pk.eyebrow': 'Offres',
      'pk.title': 'Des prix clairs. Aucune surprise.',
      'pk.sub': "Démarrez à 0 DH, ou payez en une fois, première année incluse. À vous de choisir.",
      'pk.currency': 'DH',
      'pk.popular': 'Le plus choisi',
      'pk.billingLabel': 'Mode de paiement',
      'pk.payOnce': 'Paiement unique',
      'pk.payMonthly': 'Paiement mensuel',
      'pk.toStart': 'pour démarrer',
      'pk.oneTime': 'en une fois',
      'pk.thenMonthly': 'puis {p} {c}/mois pendant {m} mois',
      'pk.plusMonthly': "1re année incluse, puis {p} {c}/mois",
      'pk.offer': '<strong>Offre limitée :</strong> −50 % sur le paiement unique, réservée à {total} projets. <strong>{spots}</strong>',
      'pk.spots1': 'Plus qu’une place sur {total}.',
      'pk.spotsN': 'Plus que {n} places sur {total}.',
      'pk1.name': 'Essentiel',
      'pk1.desc': 'Pour être trouvé.',
      'pk1.cta': 'Choisir Essentiel',
      'pk1.f1': "Site de 1 à 3 pages",
      'pk1.f2': 'Bouton WhatsApp',
      'pk1.f3': 'Fiche Google Maps',
      'pk1.f4': "Domaine à votre nom, hébergement et support",
      'pk2.name': 'Pro',
      'pk2.desc': 'Pour grandir sereinement.',
      'pk2.cta': 'Choisir Pro',
      'pk2.f1': 'Site de plusieurs pages',
      'pk2.f2': '3 langues : français, arabe, anglais',
      'pk2.f3': 'Galerie photos',
      'pk2.f4': 'Carte ou liste de prix',
      'pk2.f5': 'Configuration Instagram',
      'pk2.f6': "Domaine à votre nom, hébergement et support",
      'pk3.name': 'Pro + Chatbot',
      'pk3.desc': 'Pour ceux qui manquent de temps.',
      'pk3.cta': 'Choisir Pro + Chatbot',
      'pkc.tag': 'Projets plus ambitieux',
      'pkc.name': 'Sur mesure',
      'pkc.desc': 'Boutique en ligne, réservations, plusieurs adresses ou un projet bien à vous : on construit exactement ce dont votre activité a besoin.',
      'pkc.f1': 'Boutique en ligne et paiement',
      'pkc.f2': 'Réservations et rendez-vous',
      'pkc.f3': 'Plusieurs adresses ou enseignes',
      'pkc.f4': 'Fonctionnalités et intégrations sur mesure',
      'pkc.price': 'Sur devis',
      'pkc.note': 'Échange gratuit · réponse dans la journée',
      'pkc.cta': 'Parlons de votre projet',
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
      'faq.eyebrow': "Questions fréquentes",
      'faq.title': "Vos questions, nos réponses.",
      'faq.q1': "Combien coûte un site web ?",
      'faq.a1': "Chaque formule peut démarrer à 0 DH : Essentiel à 149 DH/mois, Pro à 349 DH/mois et Pro + Chatbot à 699 DH/mois, pendant 12 mois. Vous préférez payer en une fois ? C’est 1 490, 3 490 ou 5 990 DH, première année incluse. Les projets plus ambitieux sont sur devis.",
      'faq.q2': "Dois-je payer avant de voir quoi que ce soit ?",
      'faq.a2': "Non. Nous vous montrons votre page d’accueil avant que vous ne payiez quoi que ce soit. Vous ne vous engagez qu’après l’avoir vue.",
      'faq.q3': "Combien de temps faut-il ?",
      'faq.a3': "Quelques jours après notre premier échange. Le délai exact dépend de la taille du site et de la rapidité avec laquelle nous recevons vos photos et vos textes.",
      'faq.q4': "L’hébergement est-il inclus ?",
      'faq.a4': "Oui. L’hébergement et le support sont inclus dans chaque formule : vous n’avez rien de technique à gérer.",
      'faq.q5': "Mon site peut-il être en arabe, en français et en anglais ?",
      'faq.a5': "Oui. Les formules Pro et Pro + Chatbot incluent les trois langues, avec l’arabe affiché de droite à gauche, comme il se doit.",
      'faq.q6': "Comment fonctionne le chatbot WhatsApp ?",
      'faq.a6': "Il répond aux questions de vos clients sur WhatsApp, envoie vos tarifs et prend les réservations, de jour comme de nuit.",
      'faq.q7': "Travaillez-vous seulement à Rabat ?",
      'faq.a7': "Nous sommes basés à Rabat et travaillons avec des commerces partout au Maroc : Salé, Témara, Casablanca et ailleurs. Tout peut se faire sur WhatsApp.",
      'faq.q8': "Puis-je demander des modifications ?",
      'faq.a8': "Oui. Avant la mise en ligne, vous demandez des retouches jusqu’à ce que tout vous plaise. Ensuite, le support est inclus dans votre formule.",
      'faq.q9': "Le nom de domaine est-il inclus ?",
      'faq.a9': "Oui. Votre nom de domaine (.ma ou .com) est inclus dans chaque formule et enregistré à votre nom, pas au nôtre.",
      'faq.q10': "Que se passe-t-il après les 12 premiers mois ?",
      'faq.a10': "Vous choisissez, sans engagement : le forfait Entretien à 99 DH/mois (299 DH/mois avec le chatbot) couvre l’hébergement, le domaine, le support, les petites modifications et la mise à jour de votre fiche Google Maps. Ou l’hébergement seul à 490 DH/an. Ou vous partez en gardant votre domaine et votre site.",
      'faq.q11': "À qui appartient le site ?",
      'faq.a11': "À vous. Votre domaine et vos contenus vous appartiennent dès le premier jour. Si vous payez en une fois, tout le site est à vous immédiatement. Avec le démarrage à 0 DH, il devient entièrement à vous après la 12e mensualité.",

      'contact.eyebrow': 'Contact',
      'contact.title': 'Ouvrons votre boutique en ligne.',
      'contact.sub': 'Parlez-nous de votre commerce. Nous répondons dans la journée.',
      'contact.cta': 'Discuter sur WhatsApp',
      'contact.based': 'Basés à Rabat · Partout au Maroc',
      'contact.or': 'ou écrivez-nous directement',
      'form.name': 'Votre nom',
      'form.phone': 'Numéro WhatsApp',
      'form.biz': 'Nom du commerce',
      'form.type': 'Type de commerce',
      'form.typeAny': 'Choisir…',
      'form.t.restaurant': 'Restaurant / café',
      'form.t.salon': 'Salon de beauté / barbier',
      'form.t.clinic': 'Cabinet / clinique',
      'form.t.shop': 'Boutique / magasin',
      'form.t.other': 'Autre',
      'form.needs': 'De quoi avez-vous besoin ?',
      'form.n.website': 'Site web',
      'form.n.chatbot': 'Chatbot WhatsApp',
      'form.n.maps': 'Google Maps',
      'form.n.instagram': 'Instagram',
      'form.pkg': 'Formule',
      'form.pkgUnsure': 'Je ne sais pas encore',
      'form.msg': 'Autre chose ? (facultatif)',
      'form.send': 'Envoyer ma demande',
      'form.noteWa': 'Ouvre WhatsApp avec votre demande prête à envoyer.',
      'form.noteMail': 'Nous vous répondons dans la journée.',
      'form.errName': 'Merci d’indiquer votre nom.',
      'form.errPhone': 'Merci d’indiquer un numéro valide.',
      'form.doneTitle': 'Merci !',
      'form.doneWa': 'WhatsApp s’est ouvert avec votre demande. Il ne reste qu’à appuyer sur envoyer : nous répondons dans la journée.',
      'form.sentTitle': 'Demande envoyée !',
      'form.doneMail': 'Nous avons bien reçu votre demande et vous contactons dans la journée.',
      'form.sending': 'Envoi en cours…',
      'form.sendErr': 'L’envoi n’a pas abouti. Réessayez, ou <a href="{url}" target="_blank" rel="noopener">envoyez-la sur WhatsApp</a>.',
      'form.retry': 'WhatsApp ne s’est pas ouvert ? Appuyez ici',
      'form.waIntro': 'Bonjour Remehdy ! Nouvelle demande depuis votre site :',

      'footer.tagline': 'Le remède aux boutiques vides.',
      'footer.rights': 'Tous droits réservés.',
      'nav.faq': "FAQ",
      'faq.more': "Vous n’avez pas trouvé votre réponse ?",
      'faq.ask': "Posez-nous la question sur WhatsApp",
      'contact.reply': "Réponse dans la journée",
      'contact.waLabel': "WhatsApp",
      'contact.phoneLabel': "Téléphone",
      'contact.igLabel': "Instagram",
      'footer.explore': "Explorer",
      'footer.reach': "Nous joindre",
      'footer.made': "Conçu et développé à Rabat.",
      'footer.top': "Haut de page",
      'about.alt': 'Portrait de Mehdi Aoujdad, fondateur de Remehdy',
      'about.s2': 'ans d’expérience',
      'about.s2n': '10',
      'about.s1': 'sites réalisés',
      'about.s1n': '250+',
      'work.case': 'Étude de cas',
      'work.preview': 'Aperçu',
      'about.eyebrow': 'À propos de l’agence',
      'about.title': 'Votre partenaire web <em>au Maroc.</em>',
      'about.p1': 'Remehdy est une agence web basée à Rabat. Nous aidons les entreprises marocaines à développer leur visibilité en ligne et à transformer leurs visites en clients, avec des sites web et des chatbots WhatsApp pensés d’abord pour le mobile.',
      'about.p2': 'Remehdy a été fondée par Mehdi Aoujdad, développeur web qui a réalisé plus de 250 sites en 10 ans et passé six ans dans la vente et le service client, au Maroc et aux Émirats. Cette expérience guide le travail de notre équipe de designers et de développeurs : une démarche claire, du cadrage à la mise en ligne.',
      'about.pt1': 'Comprendre votre activité, vos clients et vos priorités',
      'about.pt2': 'Concevoir et produire par étapes, validées avec vous',
      'about.pt3': 'Mettre en ligne, puis vous accompagner sur WhatsApp',
      'about.role': 'Fondateur de Remehdy · Rabat',
      'about.badge': 'Agence web · Rabat · 10 ans d’expérience ·',
      'about.file': 'Votre site',

      'wa.general': 'Bonjour Remehdy ! J’aimerais un site web pour mon commerce.',
      'wa.pkg': 'Bonjour Remehdy, l’offre {pkg} m’intéresse ({billing}).',
      'wa.custom': 'Bonjour Remehdy, j’ai un projet sur mesure et j’aimerais un devis.',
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
      'badge.aria': 'بطاقة المؤسس. اضغط لقلبها.',
      'badge.pass': 'بطاقة المؤسس',
      'badge.city': 'الرباط · المغرب',
      'badge.quote': '«كل محل يستحق أن يُعثر عليه.»',
      'badge.hint': 'اسحب البطاقة · اضغط لقلبها',
      'note.online': 'متصل',
      'note.m1': 'مرحبا، أنا مهدي 👋',
      'note.m2': 'تتحدث معي مباشرة، من أول رسالة حتى يوم الإطلاق.',
      'note.m3': 'حدثني عن محلك، وسأقول لك بصدق ما الذي سيجلب لك الزبائن.',
      'note.reply': 'رد على واتساب',
      'sd.eyebrow': 'نفس الشارع، نفس الأكل',
      'sd.title': 'من يربح الزبون؟',
      'sd.desc': 'شخص قريب منك يبحث عن مطعم. الأماكن التي لها موقع وقائمة وصور هي التي يضغط عليها. بدّل وشاهد.',
      'try.eyebrow': 'جرّبه بنفسك',
      'try.title': 'أفضل موظف عندك يرد على واتساب في الثانية ليلًا.',
      'try.desc': 'اختر نشاطًا وتحدث مع روبوته كما يفعل الزبون. وعلى الجانب، شاهد ما يصل إلى هاتف صاحب المحل.',
      'try.p1t': 'يجيب في ثوانٍ', 'try.p1d': 'الأسعار والقائمة والأوقات والعنوان، ليلًا ونهارًا.',
      'try.p2t': 'يأخذ الحجوزات', 'try.p2d': 'يحجز الطاولة ويرسل تذكيرًا، بدون أي مكالمة.',
      'try.p3t': 'يحوّل لك المحادثة', 'try.p3d': 'عندما يريد الزبون التحدث مع شخص، يخبرك فورًا.',

      'work.eyebrow': 'أعمالنا',
      'work.title': 'مصمَّمة خصيصاً للمحلات المغربية.',
      'work.w1t': 'مطعم',
      'work.w1d': 'قائمة رقمية · حجز الطاولات عبر واتساب',
      'work.w2t': 'صالون تجميل',
      'work.w2d': 'الخدمات والأسعار · حجز المواعيد',
      'work.w3t': 'عيادة أسنان',
      'work.w3d': 'العلاجات والفريق · مواعيد عبر الإنترنت',
      'work.demo': 'شاهد الموقع',
      'work.demo1': 'شاهد موقع المطعم',
      'work.demo2': 'شاهد موقع صالون التجميل',
      'work.demo3': 'شاهد موقع عيادة الأسنان',
      'work.alt1': 'معاينة موقع مطعم',
      'work.alt2': 'معاينة موقع صالون تجميل',
      'work.alt3': 'معاينة موقع عيادة أسنان',
      'work.soon': 'قريباً',
      'work.w4t': 'رياض ودار ضيافة',
      'work.w4d': 'الغرف والصور · حجز مباشر عبر واتساب',
      'work.w5t': 'بوتيك أزياء',
      'work.w5d': 'كتالوج على الإنترنت · الطلب عبر واتساب',
      'work.demo4': 'شاهد موقع الرياض',
      'work.demo5': 'شاهد موقع بوتيك الأزياء',
      'work.alt4': 'معاينة موقع رياض',
      'work.alt5': 'معاينة موقع بوتيك أزياء',
      'reel.label': 'عرض الأعمال',
      'reel.pause': 'إيقاف العرض مؤقتاً',
      'reel.play': 'تشغيل العرض',
      'marquee': 'مواقع إلكترونية|روبوتات واتساب|خرائط جوجل|إنستغرام|الرباط|سلا|تمارة|الدار البيضاء',

      'pk.eyebrow': 'الباقات',
      'pk.title': 'أسعار واضحة، بلا مفاجآت.',
      'pk.sub': "ابدأ بـ 0 درهم، أو ادفع مرة واحدة مع السنة الأولى مشمولة. القرار لك.",
      'pk.currency': 'درهم',
      'pk.popular': 'الأكثر طلباً',
      'pk.billingLabel': 'طريقة الدفع',
      'pk.payOnce': 'دفعة واحدة',
      'pk.payMonthly': 'دفع شهري',
      'pk.toStart': 'للبدء',
      'pk.oneTime': 'مرة واحدة',
      'pk.thenMonthly': 'ثم {p} {c} شهرياً لمدة {m} شهراً',
      'pk.plusMonthly': "السنة الأولى مشمولة، ثم {p} {c} شهرياً",
      'pk.offer': '<strong>عرض محدود:</strong> خصم 50% على سعر الدفعة الواحدة، مخصّص لـ {total} مشاريع فقط. <strong>{spots}</strong>',
      'pk.spots1': 'بقي مكان واحد من أصل {total}.',
      'pk.spots2': 'بقي مكانان من أصل {total}.',
      'pk.spotsN': 'بقيت {n} أماكن من أصل {total}.',
      'pk1.name': 'الأساسية',
      'pk1.desc': 'ليجدك الزبائن.',
      'pk1.cta': 'اختر الباقة الأساسية',
      'pk1.f1': "موقع من صفحة إلى 3 صفحات",
      'pk1.f2': 'زر واتساب',
      'pk1.f3': 'صفحة على خرائط Google',
      'pk1.f4': "نطاق باسمك، والاستضافة والدعم",
      'pk2.name': 'برو',
      'pk2.desc': 'لتنمو بثقة.',
      'pk2.cta': 'اختر باقة برو',
      'pk2.f1': 'موقع متعدد الصفحات',
      'pk2.f2': '3 لغات: العربية والفرنسية والإنجليزية',
      'pk2.f3': 'معرض صور',
      'pk2.f4': 'قائمة الطعام أو لائحة الأسعار',
      'pk2.f5': 'إعداد حساب إنستغرام',
      'pk2.f6': "نطاق باسمك، والاستضافة والدعم",
      'pk3.name': 'برو + روبوت المحادثة',
      'pk3.desc': 'لأصحاب المحلات المشغولين.',
      'pk3.cta': 'اختر برو + روبوت المحادثة',
      'pkc.tag': 'للمشاريع الأكبر',
      'pkc.name': 'حسب الطلب',
      'pkc.desc': 'متجر إلكتروني، نظام حجوزات، عدة فروع أو مشروع خاص بك: نبني بالضبط ما يحتاجه نشاطك.',
      'pkc.f1': 'متجر إلكتروني ودفع',
      'pkc.f2': 'حجوزات ومواعيد',
      'pkc.f3': 'عدة فروع أو علامات تجارية',
      'pkc.f4': 'ميزات وتكاملات مخصّصة',
      'pkc.price': 'بعرض سعر مخصّص',
      'pkc.note': 'استشارة مجانية · ردّ في نفس اليوم',
      'pkc.cta': 'لنتحدث عن مشروعك',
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
      'faq.eyebrow': "أسئلة شائعة",
      'faq.title': "أسئلتكم، وأجوبتنا.",
      'faq.q1': "كم تكلّف الموقع الإلكتروني؟",
      'faq.a1': "يمكنك البدء في كل باقة بـ 0 درهم: الأساسية بـ 149 درهماً شهرياً، وبرو بـ 349 درهماً شهرياً، وبرو + روبوت المحادثة بـ 699 درهماً شهرياً، لمدة 12 شهراً. تفضّل الدفع مرة واحدة؟ السعر 1490 أو 3490 أو 5990 درهماً، مع السنة الأولى مشمولة. أما المشاريع الأكبر فلها عرض سعر خاص.",
      'faq.q2': "هل عليّ أن أدفع قبل أن أرى أي شيء؟",
      'faq.a2': "لا. نُريك صفحتك الرئيسية قبل أن تدفع أي شيء، ولا تلتزم إلا بعد أن تراها.",
      'faq.q3': "كم يستغرق إنجاز الموقع؟",
      'faq.a3': "بضعة أيام بعد أول محادثة بيننا. تتوقف المدة الدقيقة على حجم الموقع وعلى سرعة توصّلنا بصورك ونصوصك.",
      'faq.q4': "هل الاستضافة مشمولة؟",
      'faq.a4': "نعم. الاستضافة والدعم مشمولان في كل الباقات، فلا شيء تقني عليك أن تتكفّل به.",
      'faq.q5': "هل يمكن أن يكون موقعي بالعربية والفرنسية والإنجليزية؟",
      'faq.a5': "نعم. تشمل باقتا برو وبرو + روبوت المحادثة اللغات الثلاث، مع عرض العربية من اليمين إلى اليسار كما ينبغي.",
      'faq.q6': "كيف يعمل روبوت المحادثة على واتساب؟",
      'faq.a6': "يجيب عن أسئلة زبائنك على واتساب، ويرسل أسعارك، ويسجّل الحجوزات ليلاً ونهاراً.",
      'faq.q7': "هل تعملون في الرباط فقط؟",
      'faq.a7': "مقرّنا في الرباط، ونعمل مع المحلات التجارية في كل أنحاء المغرب: سلا وتمارة والدار البيضاء وغيرها. ويمكن إنجاز كل شيء عبر واتساب.",
      'faq.q8': "هل يمكنني طلب تعديلات؟",
      'faq.a8': "نعم. قبل إطلاق الموقع، تطلب التعديلات إلى أن يعجبك كل شيء. وبعد الإطلاق، يبقى الدعم مشمولاً في باقتك.",
      'faq.q9': "هل اسم النطاق مشمول؟",
      'faq.a9': "نعم. اسم نطاقك (.ma أو .com) مشمول في كل الباقات ومسجّل باسمك أنت، لا باسمنا.",
      'faq.q10': "ماذا يحدث بعد الأشهر الـ 12 الأولى؟",
      'faq.a10': "الاختيار لك، دون أي التزام: باقة الصيانة بـ 99 درهماً شهرياً (299 درهماً شهرياً مع روبوت المحادثة) تشمل الاستضافة والنطاق والدعم والتعديلات الصغيرة وتحديث صفحتك على خرائط Google. أو الاستضافة وحدها بـ 490 درهماً سنوياً. أو تغادر وتحتفظ بنطاقك وموقعك.",
      'faq.q11': "لمن يعود الموقع؟",
      'faq.a11': "إليك أنت. نطاقك ومحتواك ملكك منذ اليوم الأول. إذا دفعت مرة واحدة، يصبح الموقع كله ملكك فوراً. ومع البدء بـ 0 درهم، يصبح ملكك بالكامل بعد الدفعة الثانية عشرة.",

      'contact.eyebrow': 'تواصل معنا',
      'contact.title': 'لنفتح محلّك على الإنترنت.',
      'contact.sub': 'حدّثنا عن نشاطك التجاري، ونردّ عليك في اليوم نفسه.',
      'contact.cta': 'تحدّث معنا على واتساب',
      'contact.based': 'مقرّنا في الرباط · نخدم كل المغرب',
      'contact.or': 'أو تحدّث معنا مباشرة',
      'form.name': 'اسمك',
      'form.phone': 'رقم الواتساب',
      'form.biz': 'اسم المحلّ',
      'form.type': 'نوع النشاط',
      'form.typeAny': 'اختر…',
      'form.t.restaurant': 'مطعم / مقهى',
      'form.t.salon': 'صالون تجميل / حلاقة',
      'form.t.clinic': 'عيادة / طبيب',
      'form.t.shop': 'متجر / بوتيك',
      'form.t.other': 'نشاط آخر',
      'form.needs': 'ماذا تحتاج؟',
      'form.n.website': 'موقع إلكتروني',
      'form.n.chatbot': 'روبوت واتساب',
      'form.n.maps': 'خرائط جوجل',
      'form.n.instagram': 'إنستغرام',
      'form.pkg': 'الباقة',
      'form.pkgUnsure': 'لم أقرّر بعد',
      'form.msg': 'شيء آخر؟ (اختياري)',
      'form.send': 'أرسل طلبي',
      'form.noteWa': 'يفتح واتساب وطلبك جاهز للإرسال.',
      'form.noteMail': 'نردّ عليك في اليوم نفسه.',
      'form.errName': 'من فضلك اكتب اسمك.',
      'form.errPhone': 'من فضلك أدخل رقماً صحيحاً.',
      'form.doneTitle': 'شكراً لك!',
      'form.doneWa': 'فُتح واتساب وطلبك جاهز. اضغط على إرسال فقط، وسنردّ عليك في اليوم نفسه.',
      'form.sentTitle': 'تم إرسال طلبك!',
      'form.doneMail': 'وصلنا طلبك، وسنتواصل معك في اليوم نفسه.',
      'form.sending': 'جارٍ الإرسال…',
      'form.sendErr': 'عذراً، لم يتم الإرسال. حاول مجدداً، أو <a href="{url}" target="_blank" rel="noopener">أرسله عبر واتساب</a>.',
      'form.retry': 'لم يُفتح واتساب؟ اضغط هنا',
      'form.waIntro': 'مرحباً Remehdy! طلب جديد من موقعك:',

      'footer.tagline': 'العلاج لكل محلّ فارغ.',
      'footer.rights': 'جميع الحقوق محفوظة.',
      'nav.faq': "الأسئلة الشائعة",
      'faq.more': "لم تجد جوابك؟",
      'faq.ask': "اسألنا على واتساب",
      'contact.reply': "نرد في نفس اليوم",
      'contact.waLabel': "واتساب",
      'contact.phoneLabel': "الهاتف",
      'contact.igLabel': "إنستغرام",
      'footer.explore': "تصفّح",
      'footer.reach': "تواصل معنا",
      'footer.made': "صُمّم وطُوّر في الرباط.",
      'footer.top': "العودة إلى الأعلى",
      'about.alt': 'صورة مهدي أوجداد، مؤسس Remehdy',
      'about.s2': 'سنوات من الخبرة',
      'about.s2n': '10',
      'about.s1': 'موقعاً منجزاً',
      'about.s1n': '+250',
      'work.case': 'دراسة الحالة',
      'work.preview': 'معاينة',
      'about.eyebrow': 'عن الوكالة',
      'about.title': 'شريكك الرقمي <em>في المغرب.</em>',
      'about.p1': 'Remehdy وكالة ويب مقرّها الرباط. نساعد المحلات والشركات المغربية على تعزيز حضورها على الإنترنت وتحويل الزيارات إلى زبائن، عبر مواقع إلكترونية وروبوتات محادثة على واتساب مصمَّمة للهاتف أولاً.',
      'about.p2': 'أسّس Remehdy مهدي أوجداد، مطوّر مواقع أنجز أكثر من 250 موقعاً خلال 10 سنوات، وقضى ست سنوات في المبيعات وخدمة العملاء في المغرب والإمارات. هذه الخبرة توجّه عمل فريقنا من المصمّمين والمطوّرين: منهجية واضحة من أول لقاء حتى يوم الإطلاق.',
      'about.pt1': 'نفهم نشاطك وزبائنك وأولوياتك',
      'about.pt2': 'نصمّم وننفّذ على مراحل تصادق عليها معنا',
      'about.pt3': 'نطلق موقعك، ثم نواصل مرافقتك عبر واتساب',
      'about.role': 'مؤسس Remehdy · الرباط',
      'about.badge': 'وكالة ويب · الرباط · 10 سنوات من الخبرة ·',
      'about.file': 'موقعك',

      'wa.general': 'مرحباً Remehdy! أريد موقعاً إلكترونياً لمحلّي.',
      'wa.pkg': 'مرحباً Remehdy، أنا مهتم بباقة {pkg} ({billing}).',
      'wa.custom': 'مرحباً Remehdy، لدي مشروع خاص وأريد عرض سعر.',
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
      var kind = a.getAttribute('data-wa');
      var msg = kind === 'pkg'
        ? t('wa.pkg').replace('{pkg}', t(a.getAttribute('data-pkg'))).replace('{billing}', t('wa.' + billing))
        : kind === 'custom' ? t('wa.custom')
        : t('wa.general');
      a.href = waUrl(msg);
    });
    $all('[data-tel]').forEach(function (a) {
      a.href = 'tel:+' + String(CONFIG.phone).replace(/\D/g, '');
      (a.querySelector('[data-tel-num]') || a).textContent = CONFIG.phoneDisplay;
    });
    $all('[data-ig]').forEach(function (a) { a.href = 'https://instagram.com/' + CONFIG.instagram; });
  }

  /* ---------- Portfolio: screenshots + demo links ---------- */
  $all('.project[data-demo]').forEach(function (project) {
    var url = (DEMOS[project.getAttribute('data-demo')] || '').trim();
    var link = project.querySelector('[data-demo-link]');
    var soon = project.querySelector('[data-demo-soon]');
    if (link) { if (url) link.href = url; else link.hidden = true; }
    if (soon) soon.hidden = !!url;

    var img = project.querySelector('.shot-img');
    if (!img) return;
    function ok() { img.classList.add('is-loaded'); }
    function fail() { img.remove(); } // file missing: keep the gold placeholder
    if (img.complete) { if (img.naturalWidth) ok(); else fail(); }
    else { img.addEventListener('load', ok); img.addEventListener('error', fail); }
  });

  /* ---------- Packages: pricing, billing toggle, limited offer banner ---------- */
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
    var n = Math.max(0, parseInt(OFFER_SPOTS, 10) || 0);
    banner.hidden = n === 0;
    var spots = n === 1 ? t('pk.spots1')
      : (n === 2 && I18N[currentLang]['pk.spots2']) ? t('pk.spots2')
      : t('pk.spotsN').replace('{n}', n);
    if (!SHOW_SPOTS) spots = '';
    text.innerHTML = t('pk.offer').replace('{total}', OFFER_TOTAL).replace('{spots}', spots.replace('{total}', OFFER_TOTAL)).replace(/\s*<strong><\/strong>\s*$/, '');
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
    renderLuxe();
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
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#1E1D3D' : '#E8DFCC');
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
      var hp = document.querySelector('[data-hero-photos]');
      if (hp) hp.style.transform = 'translate3d(0,' + (window.scrollY * 0.35).toFixed(1) + 'px,0)';
    }
    motionTick = false;
  }
  window.addEventListener('scroll', function () {
    if (!motionTick) { motionTick = true; requestAnimationFrame(onScrollMotion); }
  }, { passive: true });
  onScrollMotion();

  /* ---------- Cinematic scroll layer ----------
     Writes scroll progress into CSS variables; styles.css turns them into
     motion. Only transform/opacity/clip-path change, so it stays on the GPU. */
  if (motionOK) {
    var clamp01 = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
    var problemH2 = document.querySelector('#problem .section-head h2');
    var servicesEl = document.getElementById('services');
    var processEl = document.getElementById('process');
    var problemNums = $all('.problem-num');
    var cineTick = false;
    var cinema = function () {
      cineTick = false;
      var vh = window.innerHeight;
      // Hero: 0 at the top, 1 once the hero has scrolled away
      if (hero && window.scrollY < hero.offsetHeight + 100) {
        hero.style.setProperty('--hx', clamp01(window.scrollY / hero.offsetHeight).toFixed(3));
      }
      // Problem headline: words light up between 85% and 40% of the screen
      if (problemH2) {
        var words = problemH2.querySelectorAll('.w');
        problemH2.classList.toggle('is-lighting', words.length > 0);
        var r = problemH2.getBoundingClientRect();
        var lit = Math.round(clamp01((vh * 0.85 - r.top) / (vh * 0.45)) * words.length);
        for (var i = 0; i < words.length; i++) words[i].classList.toggle('is-lit', i < lit);
      }
      // Services: arch (1) to full width (0) while its top travels up 70% of the screen
      if (servicesEl) {
        var sr = servicesEl.getBoundingClientRect();
        if (sr.top < vh * 1.2 && sr.bottom > 0) {
          servicesEl.style.setProperty('--sx', (1 - clamp01((vh - sr.top) / (vh * 0.7))).toFixed(3));
        }
      }
      // How it works: a small sheet (1) that opens to the full band (0) as it scrolls in
      if (processEl) {
        var pr = processEl.getBoundingClientRect();
        if (pr.top < vh * 1.2 && pr.bottom > 0) {
          var open = clamp01((vh * 0.95 - pr.top) / (vh * 0.6));
          processEl.style.setProperty('--ox', Math.pow(1 - open, 2).toFixed(4));
        }
      }
      // Numerals: gentle parallax around the middle of the screen
      if (finePointer) {
        problemNums.forEach(function (n) {
          var nr = n.getBoundingClientRect();
          if (nr.bottom < -150 || nr.top > vh + 150) return;
          // Capped at ±14px so a numeral never drifts onto its heading
          var drift = ((nr.top + nr.height / 2) - vh / 2) * -0.06;
          n.style.setProperty('--py', Math.max(-14, Math.min(14, drift)).toFixed(1));
        });
      }
    };
    var queueCinema = function () { if (!cineTick) { cineTick = true; requestAnimationFrame(cinema); } };
    window.addEventListener('scroll', queueCinema, { passive: true });
    window.addEventListener('resize', queueCinema);
    // Headings are re-split when the language changes: relight right away
    if (problemH2 && 'MutationObserver' in window) {
      new MutationObserver(queueCinema).observe(problemH2, { childList: true });
    }
    cinema();
  }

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

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function restartClass(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

  /* ---------- Intro curtain ---------- */
  if (root.classList.contains('intro-on')) {
    var introDone = function () { root.classList.add('intro-done'); };
    var introEl = document.querySelector('.intro');
    if (introEl) introEl.addEventListener('animationend', function (e) { if (e.animationName === 'intro-out') introDone(); });
    setTimeout(introDone, 2600); // safety net
  }

  /* ---------- Hero background: light follows the cursor, gold dust drifts ---------- */
  (function () {
    var heroEl = document.querySelector('.hero'), fx = heroEl && heroEl.querySelector('.hero-fx');
    if (!fx) return;
    if (finePointer) {
      var pend = 0, px = 0, py = 0;
      heroEl.addEventListener('pointermove', function (e) {
        px = e.clientX; py = e.clientY;
        if (pend) return;
        pend = requestAnimationFrame(function () {
          pend = 0;
          var r = heroEl.getBoundingClientRect();
          fx.style.setProperty('--mx', Math.round(px - r.left) + 'px');
          fx.style.setProperty('--my', Math.round(py - r.top) + 'px');
        });
      });
      heroEl.addEventListener('pointerleave', function () { fx.style.removeProperty('--mx'); fx.style.removeProperty('--my'); });
    }

    var cv = fx.querySelector('.hero-dust');
    if (!motionOK || !cv || !cv.getContext) return;
    var ctx = cv.getContext('2d'), w = 0, h = 0, dots = [], on = true, last = 0;
    var size = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = heroEl.offsetWidth; h = heroEl.offsetHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = w < 960 ? 16 : 34;
      while (dots.length < n) dots.push(spawn(true));
      dots.length = n;
    };
    var spawn = function (anywhere) {
      return { x: Math.random() * w, y: anywhere ? Math.random() * h : h + 10, r: .6 + Math.random() * 1.4,
        v: .08 + Math.random() * .22, ph: Math.random() * 6.28 };
    };
    var frame = function (t) {
      if (!on) { last = 0; return; }
      var dt = last ? Math.min((t - last) / 16.7, 3) : 1; last = t;
      ctx.clearRect(0, 0, w, h);
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      var rgb = dark ? '226,192,110' : '168,128,48';
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        d.y -= d.v * dt; d.x += Math.sin(t * .0005 + d.ph) * .18 * dt;
        if (d.y < -10) dots[i] = d = spawn(false);
        var a = (.35 + .4 * Math.sin(t * .0018 + d.ph)) * Math.min(1, (h - d.y) / 120, d.y / 120 + .2);
        if (a <= 0) continue;
        ctx.fillStyle = 'rgba(' + rgb + ',' + (a * .16).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 3.2, 0, 6.283); ctx.fill();
        ctx.fillStyle = 'rgba(' + rgb + ',' + a.toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(frame);
    };
    var setOn = function (v) { if (v && !on) { on = true; requestAnimationFrame(frame); } else if (!v) on = false; };
    size(); requestAnimationFrame(frame);
    window.addEventListener('resize', size);
    document.addEventListener('visibilitychange', function () { setOn(!document.hidden); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { setOn(es[0].isIntersecting); }).observe(heroEl);
  })();

  /* ---------- Showreel: photos played like a film ---------- */
  var reel = document.querySelector('[data-reel]');
  var reelIdx = 0;
  var reelSlides = [], reelBars = [];

  function renderReel() {
    if (!reel) return;
    var cur = reelSlides[reelIdx] || reelSlides[0];
    if (cur) {
      var title = reel.querySelector('[data-reel-title]');
      var slug = cur.getAttribute('data-slug');
      if (slug) {
        var href = 'work/' + slug + '.html';
        title.textContent = cur.getAttribute('data-name');
        title.setAttribute('href', href);
        var cs = reel.querySelector('[data-stage-case]'); if (cs) cs.setAttribute('href', href);
        var ty = reel.querySelector('[data-stage-type]'); if (ty) ty.textContent = t(cur.getAttribute('data-title'));
        var u = reel.querySelector('[data-stage-url]'); if (u) u.textContent = cur.getAttribute('data-host') || ('remehdy.com/sites/' + slug);
        Array.prototype.forEach.call(reel.querySelectorAll('.stage-mob'), function (m) {
          m.classList.toggle('is-active', m.getAttribute('data-slug') === slug);
        });
      } else title.textContent = t(cur.getAttribute('data-title'));
    }
    reel.querySelector('.reel-toggle').setAttribute('aria-label', t(reel.classList.contains('is-paused') ? 'reel.play' : 'reel.pause'));
  }

  if (reel) {
    reelSlides = Array.prototype.slice.call(reel.querySelectorAll('.reel-slide'));
    reelBars = Array.prototype.slice.call(reel.querySelectorAll('.reel-bars > *'));
    var reelCap = reel.querySelector('.reel-cap');
    var reelNum = reel.querySelector('.reel-num');
    var reelFrame = reel.querySelector('.reel-frame');
    var reelToggle = reel.querySelector('.reel-toggle');
    var wipe = document.createElement('span');
    wipe.className = 'reel-wipe';
    wipe.setAttribute('aria-hidden', 'true');
    if (!reel.classList.contains('stage')) reelFrame.appendChild(wipe);

    // Load the other frames once the page is idle
    window.addEventListener('load', function () {
      reelSlides.forEach(function (s) { var img = s.querySelector('img'); if (img) img.loading = 'eager'; });
      Array.prototype.forEach.call(reel.querySelectorAll('.stage-mob'), function (m) { m.loading = 'eager'; });
    });

    // Card deck: 0 = front card, 1-2 = fanned behind it, 'out' = the card just dealt away
    var setDeck = function (prev) {
      var n = reelSlides.length;
      reelSlides.forEach(function (s, i) {
        var p = (i - reelIdx + n) % n;
        s.setAttribute('data-pos', (i === prev && prev !== reelIdx) ? 'out' : (p < 3 ? String(p) : 'x'));
      });
    };
    var goReel = function (n) {
      var prev = reelIdx;
      reelIdx = (n + reelSlides.length) % reelSlides.length;
      reelSlides.forEach(function (s, i) {
        s.classList.remove('is-leaving');
        if (i === prev && prev !== reelIdx) { s.classList.remove('is-active'); s.classList.add('is-leaving'); }
        else if (i !== reelIdx) s.classList.remove('is-active');
      });
      reelSlides[reelIdx].classList.add('is-active');
      setDeck(prev);
      reelBars.forEach(function (b, i) {
        b.classList.remove('is-on');
        b.classList.toggle('is-done', i < reelIdx);
        if (b.tagName === 'BUTTON') b.setAttribute('aria-current', String(i === reelIdx));
      });
      // Keep the active project tab in view when the row scrolls (phones)
      var tab = reelBars[reelIdx], row = tab && tab.parentNode;
      if (row && row.scrollWidth > row.clientWidth) {
        row.scrollTo({ left: tab.offsetLeft - row.offsetLeft - 16, behavior: motionOK ? 'smooth' : 'auto' });
      }
      if (motionOK) restartClass(reelBars[reelIdx], 'is-on');
      updateReelNum();
      renderReel();
      restartClass(reelCap, 'is-changing');
      restartClass(wipe, 'is-go');
    };

    // Skip any photo that hasn't been uploaded yet (drops its slide and one progress bar)
    var updateReelNum = function () { reelNum.textContent = pad(reelIdx + 1) + ' / ' + pad(reelSlides.length); };
    reelSlides.forEach(function (s) {
      var img = s.querySelector('img');
      var drop = function () {
        var i = reelSlides.indexOf(s);
        if (i < 0 || reelSlides.length < 2) return;
        var wasActive = i === reelIdx;
        reelSlides.splice(i, 1); s.remove();
        var bar = reelBars.splice(i, 1)[0]; if (bar) bar.remove();
        if (i < reelIdx) reelIdx--;
        if (reelIdx >= reelSlides.length) reelIdx = 0;
        if (wasActive) { goReel(reelIdx); return; }
        reelBars.forEach(function (b, k) { b.classList.toggle('is-done', k < reelIdx); });
        if (motionOK && !reelBars[reelIdx].classList.contains('is-on')) restartClass(reelBars[reelIdx], 'is-on');
        updateReelNum();
      };
      if (img.complete && !img.naturalWidth && img.getAttribute('loading') !== 'lazy') drop();
      img.addEventListener('error', drop);
    });

    setDeck(-1);
    if (motionOK) {      reelBars[0].classList.add('is-on');
      // Each progress bar's fill animation drives the next cut, so pausing is pure CSS
      reel.querySelector('.reel-bars').addEventListener('animationend', function (e) {
        if (e.animationName === 'fill') goReel(reelIdx + 1);
      });
    }

    var setPaused = function (paused) {
      reel.classList.toggle('is-paused', paused);
      reelToggle.setAttribute('aria-pressed', String(paused));
      renderReel();
    };
    reelToggle.addEventListener('click', function () { setPaused(!reel.classList.contains('is-paused')); });

    // Project tabs: jump straight to a project
    reel.querySelector('.reel-bars').addEventListener('click', function (e) {
      var b = e.target.closest('.reel-tab'); if (!b) return;
      var i = reelBars.indexOf(b);
      if (i > -1 && i !== reelIdx) goReel(i);
    });

    // Pause while off screen
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { reel.classList.toggle('is-offscreen', !e.isIntersecting); });
      }).observe(reel);
    }

    // Gentle 3D tilt toward the mouse
    if (motionOK && finePointer) {
      reel.addEventListener('pointermove', function (e) {
        var r = reelFrame.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        reelFrame.style.transform = 'perspective(1100px) rotateX(' + (y * -6).toFixed(2) + 'deg) rotateY(' + (x * 8).toFixed(2) + 'deg)';
      });
      reel.addEventListener('pointerleave', function () { reelFrame.style.transform = ''; });
    }
  }

  /* ---------- Work list on desktop: the row under the cursor plays in the side phone ---------- */
  var stage = document.querySelector('.work-stage');
  if (stage && window.matchMedia('(min-width: 900px)').matches) {
    var stageImg = stage.querySelector('.work-stage-img');
    var stagePhone = stage.querySelector('.work-stage-phone');
    var stageNum = stage.querySelector('.work-stage-num');
    var stageName = stage.querySelector('.work-stage-name');
    var stageRows = $all('.work-row[data-preview]');
    var current = null, stageTimer, swapTimer;
    var playStage = function () {
      stageImg.classList.add('is-loaded');
      if (!motionOK) return;
      clearTimeout(stageTimer);
      stageTimer = setTimeout(function () {
        var dist = stageImg.offsetHeight - stagePhone.clientHeight + 12;
        if (dist <= 0) return;
        stageImg.style.transition = 'opacity .35s, transform ' + Math.max(6, Math.min(16, dist / 200)).toFixed(1) + 's cubic-bezier(.45,0,.55,1)';
        stageImg.style.transform = 'translateY(' + (-dist) + 'px)';
      }, 250);
    };
    var setCurrent = function (row) {
      if (row === current) return;
      if (current) current.classList.remove('is-current');
      current = row; row.classList.add('is-current');
      var i = stageRows.indexOf(row);
      stageNum.textContent = pad(i + 1);
      stageName.textContent = row.querySelector('h3').textContent;
      clearTimeout(stageTimer); clearTimeout(swapTimer);
      stageImg.classList.remove('is-loaded');
      swapTimer = setTimeout(function () {
        if (current !== row) return;
        stageImg.style.transition = 'opacity .35s'; stageImg.style.transform = '';
        var src = row.getAttribute('data-preview');
        if (stageImg.getAttribute('src') === src && stageImg.complete) { playStage(); return; }
        stageImg.onload = function () { if (current === row) playStage(); };
        stageImg.src = src;
      }, 120);
    };
    stageRows.forEach(function (row) {
      row.addEventListener('pointerenter', function () { setCurrent(row); });
      row.addEventListener('focusin', function () { setCurrent(row); });
    });
    // Start on the first project once the section comes into view
    if ('IntersectionObserver' in window) {
      var stageIO = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { stageIO.disconnect(); if (!current) setCurrent(stageRows[0]); }
      }, { rootMargin: '0px 0px -25% 0px' });
      stageIO.observe(stage);
    } else setCurrent(stageRows[0]);
  }

  /* ---------- Work list on phones: + opens a row to show the site scrolling in a phone ---------- */
  var workRows = $all('.work-row[data-preview]');
  if (workRows.length) {
    var playThumb = function (row) {
      var img = row.querySelector('.work-thumb');
      var phone = row.querySelector('.work-phone');
      if (!img || !phone) return;
      img.style.transition = 'opacity .5s'; img.style.transform = '';
      var start = function () {
        img.classList.add('is-loaded');
        if (!motionOK) return;
        setTimeout(function () {
          if (!row.classList.contains('is-open')) return;
          var dist = img.offsetHeight - phone.clientHeight + 10;
          if (dist <= 0) return;
          img.style.transition = 'opacity .5s, transform ' + Math.max(5, Math.min(14, dist / 160)).toFixed(1) + 's cubic-bezier(.45,0,.55,1)';
          img.style.transform = 'translateY(' + (-dist) + 'px)';
        }, 360);
      };
      if (!img.getAttribute('src')) {
        img.addEventListener('load', start, { once: true });
        img.src = row.getAttribute('data-preview');
      } else if (img.complete) start();
    };
    var setOpen = function (row, open) {
      row.classList.toggle('is-open', open);
      var btn = row.querySelector('.work-toggle');
      if (btn) btn.setAttribute('aria-expanded', String(open));
      if (open) playThumb(row);
    };
    workRows.forEach(function (row) {
      var btn = row.querySelector('.work-toggle');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var open = !row.classList.contains('is-open');
        workRows.forEach(function (r) { if (r !== row && r.classList.contains('is-open')) setOpen(r, false); });
        setOpen(row, open);
      });
    });
    // Phones: the first project starts open so people see that rows open.
    // Its screenshot loads only once the list comes into view.
    if (window.matchMedia('(max-width: 899px)').matches) {
      var first = workRows[0];
      first.classList.add('is-open');
      first.querySelector('.work-toggle').setAttribute('aria-expanded', 'true');
      if ('IntersectionObserver' in window) {
        var firstIO = new IntersectionObserver(function (es) {
          if (es[0].isIntersecting) { firstIO.disconnect(); if (first.classList.contains('is-open')) playThumb(first); }
        }, { rootMargin: '0px 0px -20% 0px' });
        firstIO.observe(first);
      } else playThumb(first);
    }
  }

  /* ---------- About: tile light, typed code, counting numbers ---------- */
  var about = document.getElementById('about');
  if (about) {
    // Light that follows the mouse across each tile
    if (finePointer) {
      $all('#about .tile').forEach(function (tile) {
        tile.addEventListener('pointermove', function (e) {
          var r = tile.getBoundingClientRect();
          tile.style.setProperty('--sx', Math.round(e.clientX - r.left) + 'px');
          tile.style.setProperty('--sy', Math.round(e.clientY - r.top) + 'px');
        });
      });
    }

    // Code types itself out, line after line
    var codeTile = about.querySelector('.tile--code');
    if (codeTile && motionOK && 'IntersectionObserver' in window) {
      var delay = .2;
      $all('#about .code .ln').forEach(function (ln) {
        var n = Math.max(1, ln.textContent.length);
        var dur = Math.min(.8, n * .02);
        ln.style.setProperty('--n', n);
        ln.style.setProperty('--t', dur.toFixed(2) + 's');
        ln.style.setProperty('--d', delay.toFixed(2) + 's');
        delay += dur + .12;
      });
      var codeIO = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { codeIO.disconnect(); codeTile.classList.add('is-typing'); }
      }, { threshold: .4 });
      codeIO.observe(codeTile);
    }

    // Numbers count up the first time they are seen
    var counted = false;
    var countUp = function () {
      if (counted) return; counted = true;
      $all('#about [data-count]').forEach(function (dt) {
        var text = dt.textContent, m = text.match(/\d+/);
        if (!m || !motionOK) return;
        var to = parseInt(m[0], 10), t0 = null;
        var step = function (t) {
          if (t0 === null) t0 = t;
          var k = Math.min(1, (t - t0) / 800), e = 1 - Math.pow(1 - k, 3);
          dt.textContent = text.replace(m[0], String(Math.round(to * e)));
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };
    var stats = about.querySelector('.tile--stats');
    if (stats && 'IntersectionObserver' in window) {
      var statsIO = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { statsIO.disconnect(); countUp(); }
      }, { threshold: .5 });
      statsIO.observe(stats);
    }

  }

  /* ---------- Marquee ---------- */
  function renderMarquee() {
    var html = t('marquee').split('|').map(function (s) {
      var span = document.createElement('span');
      span.textContent = s;
      return span.outerHTML + '<svg aria-hidden="true"><use href="#i-star"/></svg>';
    }).join('');
    $all('[data-marquee]').forEach(function (el) { el.innerHTML = html + html; });
  }

  /* ---------- Full-screen photo loop behind the hero ---------- */
  // Uses assets/work/loop-1.jpg … loop-N.jpg (N = LOOP_MAX). No photos = plain background.
  var LOOP_MAX = 0;       // how many loop-N.jpg photos you added (0 = no background photos)
  var LOOP_SECONDS = 7;   // how long each photo stays on screen
  function probe(src) {
    return new Promise(function (resolve) {
      var im = new Image();
      im.onload = function () { resolve(src); };
      im.onerror = function () { resolve(null); };
      im.src = src;
    });
  }
  // List of photos for the hero background (checked once)
  var loopPhotos = (window.Promise ? new Promise(function (done) {
    var own = [];
    for (var i = 1; i <= LOOP_MAX; i++) own.push(probe('assets/work/loop-' + i + '.jpg'));
    Promise.all(own).then(function (found) {
      done(found.filter(Boolean)); // no photos yet = plain midnight background with particles
    });
  }) : { then: function () {} });

  var heroPhotos = document.querySelector('[data-hero-photos]');
  if (heroPhotos) {
    var buildPhotos = function (srcs) {
      if (!srcs.length) return;
      heroPhotos.innerHTML = srcs.map(function (src, i) {
        return '<div class="hp-slide hp-k' + (i % 4) + '"><img src="' + src + '" alt="" decoding="async"></div>';
      }).join('');
      var slides = Array.prototype.slice.call(heroPhotos.children);
      var idx = 0, timer = null, onScreen = true;
      slides[0].classList.add('is-on');
      heroPhotos.classList.add('is-ready');
      if (!motionOK || slides.length < 2) return;
      var next = function () {
        var prev = slides[idx];
        idx = (idx + 1) % slides.length;
        prev.classList.add('is-off');
        prev.classList.remove('is-on');
        slides[idx].classList.remove('is-off');
        void slides[idx].offsetWidth;          // restart its slow zoom
        slides[idx].classList.add('is-on');
        setTimeout(function () { prev.classList.remove('is-off'); }, 2200);
      };
      var play = function () { if (!timer && onScreen) timer = setInterval(next, LOOP_SECONDS * 1000); };
      var pause = function () { clearInterval(timer); timer = null; };
      play();
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) {
          onScreen = es[0].isIntersecting;
          if (onScreen) play(); else pause();
        }).observe(heroPhotos);
      }
    };
    loopPhotos.then(buildPhotos);
  }

  /* ---------- Custom cursor + magnetic buttons (mouse only) ---------- */
  var cursorLabel = null;
  if (motionOK && finePointer) {
    var cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = '<div class="cursor-ring"><span class="cursor-label"></span></div>';
    var cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    cursorDot.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);
    document.body.appendChild(cursorDot);
    cursorLabel = cursor.querySelector('.cursor-label');

    var mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      cursorDot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
      root.classList.add('cursor-on');
    }, { passive: true });
    document.addEventListener('mouseleave', function () { root.classList.remove('cursor-on'); });
    (function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      cursor.style.transform = 'translate3d(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px,0)';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('pointerover', function (e) {
      var el = e.target;
      cursor.classList.toggle('is-hover', !!(el.closest && el.closest('a, button, [role="button"], input, select, textarea, label')));
    });

    $all('.btn-primary, .btn-lg, .reel-toggle, .theme-toggle').forEach(function (el) {
      var base = getComputedStyle(el).transitionProperty === 'all' ? '' : getComputedStyle(el).transition;
      el.style.transition = (base ? base + ', ' : '') + 'translate .35s cubic-bezier(.2,.7,.2,1)';
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - (r.left + r.width / 2)) * 0.28;
        var y = (e.clientY - (r.top + r.height / 2)) * 0.4;
        el.style.translate = x.toFixed(1) + 'px ' + y.toFixed(1) + 'px';
      });
      el.addEventListener('pointerleave', function () { el.style.translate = ''; });
    });
  }

  /* ---------- Gold particles ---------- */
  // Pre-rendered glowing dot, reused for every particle (much cheaper than shadowBlur)
  function makeSprite(color, core) {
    var c = document.createElement('canvas');
    c.width = c.height = 64;
    var g = c.getContext('2d');
    var grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, core || 'rgba(255,248,225,1)');
    grd.addColorStop(0.18, color.replace('A', '1'));
    grd.addColorStop(0.45, color.replace('A', '.35'));
    grd.addColorStop(1, color.replace('A', '0'));
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    return c;
  }
  var SPRITES = {
    dark: [makeSprite('rgba(201,162,75,A)'), makeSprite('rgba(241,221,163,A)')],
    // Light mode: midnight dust (with a touch of violet) instead of gold
    light: [makeSprite('rgba(20,19,42,A)', 'rgba(20,19,42,1)'), makeSprite('rgba(62,54,112,A)', 'rgba(40,36,80,1)')]
  };
  function isDark() { return root.getAttribute('data-theme') === 'dark'; }

  function ParticleField(host, opts) {
    var canvas = document.createElement('canvas');
    canvas.className = 'fx-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    host.insertBefore(canvas, host.querySelector('.hero-bg') || host.firstChild); // above the aurora, below the content
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0, dpr = 1, parts = [], running = false, visible = false;
    var mouse = { x: -9999, y: -9999, active: false };
    var star = null, nextStar = performance.now() + 2500;

    function spawn(p, fresh) {
      var big = Math.random() < 0.12;
      p.x = Math.random() * w;
      p.y = fresh ? Math.random() * h : h + 20;
      p.r = big ? 6 + Math.random() * 10 : 1.2 + Math.random() * 3.2;
      p.a = big ? 0.12 + Math.random() * 0.12 : 0.35 + Math.random() * 0.55;
      p.vy = -(0.12 + Math.random() * 0.45) * (big ? 0.5 : 1);
      p.vx = (Math.random() - 0.5) * 0.15;
      p.ph = Math.random() * Math.PI * 2;
      p.sp = 0.6 + Math.random() * 1.6;
      p.s = Math.random() < 0.3 ? 1 : 0;
      p.ox = 0; p.oy = 0;
      return p;
    }
    function resize() {
      var r = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(opts.max, (w * h) / opts.density));
      while (parts.length < n) parts.push(spawn({}, true));
      parts.length = n;
    }
    function frame(now) {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      var dark = isDark();
      var sprites = dark ? SPRITES.dark : SPRITES.light;
      ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
      var t = now / 1000;
      var near = [];
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.y += p.vy;
        p.x += p.vx + Math.sin(t * 0.6 + p.ph) * 0.18;
        // Mouse: gently push particles away
        if (mouse.active) {
          var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 16000) {
            var f = (1 - d2 / 16000) * 2.2, d = Math.sqrt(d2) || 1;
            p.ox += (dx / d) * f; p.oy += (dy / d) * f;
            if (p.r < 5) near.push(p);
          }
        }
        p.ox *= 0.92; p.oy *= 0.92;
        if (p.y < -30 || p.x < -30 || p.x > w + 30) spawn(p, false);
        var tw = 0.55 + 0.45 * Math.sin(t * p.sp + p.ph);
        var x = p.x + p.ox, y = p.y + p.oy, s = p.r * 2 * (p.r > 5 ? 1 : 2.2);
        // Midnight dust reads stronger on parchment; big soft blobs fade most so they never look like smudges
        ctx.globalAlpha = p.a * tw * (dark ? 1 : (p.r > 5 ? 0.3 : 0.55));
        ctx.drawImage(sprites[p.s], x - s / 2, y - s / 2, s, s);
      }
      // Constellation lines from the cursor to nearby dust
      if (near.length) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.lineWidth = 0.6;
        for (var j = 0; j < near.length && j < 9; j++) {
          var q = near[j], qx = q.x + q.ox, qy = q.y + q.oy;
          var dist = Math.hypot(qx - mouse.x, qy - mouse.y);
          ctx.globalAlpha = Math.max(0, 0.5 - dist / 260);
          ctx.strokeStyle = dark ? '#E9CD87' : '#14132A';
          ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(qx, qy); ctx.stroke();
        }
      }
      // Occasional shooting star
      if (opts.stars) {
        if (!star && now > nextStar) {
          star = { x: Math.random() * w * 0.7 + w * 0.15, y: Math.random() * h * 0.35, life: 0, dir: Math.random() < 0.5 ? -1 : 1 };
        }
        if (star) {
          star.life += 1;
          var k = star.life / 55, len = 140;
          var sx = star.x + star.dir * k * 420, sy = star.y + k * 220;
          var grad = ctx.createLinearGradient(sx, sy, sx - star.dir * len, sy - len * 0.52);
          grad.addColorStop(0, dark ? 'rgba(255,244,214,.95)' : 'rgba(20,19,42,.7)');
          grad.addColorStop(1, dark ? 'rgba(201,162,75,0)' : 'rgba(20,19,42,0)');
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = Math.sin(Math.min(1, k) * Math.PI);
          ctx.strokeStyle = grad; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - star.dir * len, sy - len * 0.52); ctx.stroke();
          if (star.life > 55) { star = null; nextStar = now + 4000 + Math.random() * 6000; }
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }
    // (Browsers already pause requestAnimationFrame in background tabs.)
    function start() { if (!running && visible) { running = true; requestAnimationFrame(frame); } }
    function stop() { running = false; }

    resize();
    window.addEventListener('resize', resize);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting; if (visible) start(); else stop();
      }).observe(host);
    } else { visible = true; start(); }
    if (finePointer) {
      host.addEventListener('pointermove', function (e) {
        var r = host.getBoundingClientRect();
        mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = true;
      });
      host.addEventListener('pointerleave', function () { mouse.active = false; });
    }
  }

  if (motionOK && window.HTMLCanvasElement) {
    $all('[data-particles]').forEach(function (host) {
      var isHero = host.getAttribute('data-particles') === 'hero';
      var small = window.innerWidth < 720;
      new ParticleField(host, {
        max: isHero ? (small ? 45 : 110) : (small ? 25 : 60),
        density: isHero ? 9000 : 12000,
        stars: isHero
      });
    });
  }

  /* ---------- Sparkle bursts + cursor sparks (one shared overlay) ---------- */
  var fx = null;
  if (motionOK && window.HTMLCanvasElement) {
    fx = (function () {
      var c = document.createElement('canvas');
      c.className = 'fx-overlay';
      c.setAttribute('aria-hidden', 'true');
      document.body.appendChild(c);
      var g = c.getContext('2d'), sparks = [], running = false, dpr = 1;
      function size() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        c.width = Math.round(innerWidth * dpr); c.height = Math.round(innerHeight * dpr);
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      size();
      window.addEventListener('resize', size);
      function loop() {
        g.clearRect(0, 0, innerWidth, innerHeight);
        var sprites = isDark() ? SPRITES.dark : SPRITES.light;
        g.globalCompositeOperation = isDark() ? 'lighter' : 'source-over';
        for (var i = sparks.length - 1; i >= 0; i--) {
          var s = sparks[i];
          s.life -= s.decay;
          if (s.life <= 0) { sparks.splice(i, 1); continue; }
          s.vx *= 0.94; s.vy = s.vy * 0.94 + s.grav;
          s.x += s.vx; s.y += s.vy;
          var size = s.r * (0.4 + s.life * 0.6) * 2.4;
          g.globalAlpha = s.life;
          g.drawImage(sprites[s.k], s.x - size / 2, s.y - size / 2, size, size);
        }
        g.globalAlpha = 1;
        if (sparks.length) requestAnimationFrame(loop); else { running = false; g.clearRect(0, 0, innerWidth, innerHeight); }
      }
      function add(s) { sparks.push(s); if (!running) { running = true; requestAnimationFrame(loop); } }
      return {
        burst: function (x, y, n) {
          for (var i = 0; i < n; i++) {
            var ang = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 6;
            add({ x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 1.5, grav: 0.12, r: 2 + Math.random() * 4, life: 1, decay: 0.014 + Math.random() * 0.02, k: Math.random() < 0.5 ? 0 : 1 });
          }
        },
        trail: function (x, y) {
          add({ x: x + (Math.random() - 0.5) * 6, y: y + (Math.random() - 0.5) * 6, vx: (Math.random() - 0.5) * 0.6, vy: 0.3 + Math.random() * 0.6, grav: 0.02, r: 1.2 + Math.random() * 2, life: 1, decay: 0.03 + Math.random() * 0.03, k: 1 });
        }
      };
    })();

    // Gold burst when pressing a main button
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.btn-primary, .btn-lg, .btn-xl, .pkg .btn, .billing button, .fab');
      if (!b) return;
      var x = e.clientX, y = e.clientY;
      if (!x && !y) { var r = b.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
      fx.burst(x, y, 26);
    });

    // A faint trail of gold dust behind the mouse
    if (finePointer) {
      var lastX = 0, lastY = 0;
      window.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var d = Math.hypot(e.clientX - lastX, e.clientY - lastY);
        if (d > 14) { fx.trail(e.clientX, e.clientY); lastX = e.clientX; lastY = e.clientY; }
      }, { passive: true });
    }
  }

  /* ---------- Contact form ---------- */
  var cform = document.getElementById('contact-form');
  if (cform) {
    var formDone = document.getElementById('form-done');
    var byEmail = CONFIG.formByEmail;
    var note = cform.querySelector('[data-form-note]');
    var sendLabel = cform.querySelector('.cform-submit span');
    if (byEmail) {
      note.setAttribute('data-i18n', 'form.noteMail');
      formDone.querySelector('[data-form-done-text]').setAttribute('data-i18n', 'form.doneMail');
      formDone.querySelector('[data-i18n="form.doneTitle"]').setAttribute('data-i18n', 'form.sentTitle');
      formDone.querySelector('[data-form-retry]').hidden = true;
    }

    var setError = function (input, key) {
      var err = document.getElementById(input.getAttribute('aria-describedby'));
      if (key) {
        input.setAttribute('aria-invalid', 'true');
        err.setAttribute('data-i18n', key);   // keeps the message translated if the language changes
        err.textContent = t(key);
      } else {
        input.removeAttribute('aria-invalid');
        err.removeAttribute('data-i18n');
        err.textContent = '';
      }
    };
    var validate = function () {
      var name = cform.elements.name, phone = cform.elements.phone, first = null;
      if (name.value.trim().length < 2) { setError(name, 'form.errName'); first = first || name; } else setError(name);
      var digits = phone.value.replace(/\D/g, '');
      if (digits.length < 9 || digits.length > 15) { setError(phone, 'form.errPhone'); first = first || phone; } else setError(phone);
      return first;
    };
    // Clear an error as soon as the visitor fixes it
    ['name', 'phone'].forEach(function (n) {
      cform.elements[n].addEventListener('input', function () {
        if (cform.elements[n].getAttribute('aria-invalid')) validate();
      });
    });

    var buildMessage = function () {
      var el = cform.elements;
      var optText = function (sel) { return sel.value ? sel.options[sel.selectedIndex].textContent.trim() : ''; };
      var needs = $all('#contact-form input[name="needs"]:checked').map(function (c) {
        return c.nextElementSibling.textContent.trim();
      });
      var lines = [t('form.waIntro'), ''];
      var add = function (labelKey, value) {
        if (value) lines.push('• ' + t(labelKey).replace(/\s*[?؟]\s*$/, '') + ': ' + value);
      };
      add('form.name', el.name.value.trim());
      add('form.phone', el.phone.value.trim());
      add('form.biz', el.business.value.trim());
      add('form.type', optText(el.type));
      add('form.needs', needs.join(', '));
      add('form.pkg', optText(el['package']) || t('form.pkgUnsure'));
      if (el.message.value.trim()) { lines.push(''); lines.push(el.message.value.trim()); }
      return lines.join('\n');
    };

    var showDone = function () {
      cform.hidden = true;
      formDone.hidden = false;
      formDone.focus({ preventScroll: true });
      formDone.scrollIntoView({ behavior: motionOK ? 'smooth' : 'auto', block: 'center' });
      if (fx) {
        var r = formDone.getBoundingClientRect();
        setTimeout(function () { fx.burst(r.left + r.width / 2, r.top + 60, 40); }, 350);
      }
    };

    cform.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = validate();
      if (bad) {
        bad.focus();
        if (motionOK) restartClass(cform, 'is-shaking');
        return;
      }
      if (cform.elements.website_url.value) return; // bot

      var msg = buildMessage();
      var url = waUrl(msg);
      formDone.querySelector('[data-form-retry]').href = url;

      if (!byEmail) {
        window.open(url, '_blank', 'noopener');
        showDone();
        return;
      }

      // Email mode: the request goes to our inbox; on failure the form stays filled in
      var btn = cform.querySelector('.cform-submit');
      if (btn.disabled) return;
      var el = cform.elements;
      var setText = function (node, key) { node.setAttribute('data-i18n', key); node.textContent = t(key); };
      btn.disabled = true;
      btn.setAttribute('aria-busy', 'true');
      setText(sendLabel, 'form.sending');
      note.classList.remove('is-error');
      setText(note, 'form.noteMail');
      var ctrl = new AbortController();
      var timer = setTimeout(function () { ctrl.abort(); }, 15000);
      fetch('/api/contact', {
        method: 'POST',
        signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: el.name.value.trim(),
          business: el.business.value.trim(),
          phone: el.phone.value.trim(),
          request: msg,
          website_url: el.website_url.value
        })
      })
        .then(function (res) { return res.json().then(function (d) { if (!res.ok || !d.success) throw new Error(res.status); }); })
        .then(showDone)
        .catch(function () {
          note.removeAttribute('data-i18n');
          note.classList.add('is-error');
          note.innerHTML = t('form.sendErr').replace('{url}', url.replace(/"/g, '%22'));
        })
        .then(function () {
          clearTimeout(timer);
          btn.disabled = false;
          btn.removeAttribute('aria-busy');
          setText(sendLabel, 'form.send');
        });
    });
  }

  // Language-dependent bits of the motion layer
  function renderLuxe() {
    renderReel();
    renderMarquee();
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
