META = dict(name='Clinique Nour', theme='#D5F2EA', map='Avenue de France, Agdal, Rabat',
  desc='Clinique Nour, cabinet dentaire à Agdal, Rabat. Montrez la dent qui vous gêne et demandez un rendez-vous sur WhatsApp.',
  fonts='family=Onest:wght@400;500;600;700',
  logo='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M10 4c-4 0-6 3-6 7 0 6 2 7 3 13 .5 3 3.500 3 4 0l1.200-6c.6-2 7-2 7.600 0L21 24c.5 3 3.500 3 4 0 1-6 3-7 3-13 0-4-2-7-6-7-2.500 0-4 1.200-6 1.200S12.500 4 10 4z" fill="currentColor"/></svg>',
  icon='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="10" fill="#0B5F58"/><path d="M11 7c-3 0-5 2-5 5.500C6 17 7.500 18 8.300 23c.4 2.500 2.800 2.500 3.200 0l1-4.500c.5-1.500 6.500-1.500 7 0l1 4.500c.4 2.500 2.800 2.500 3.200 0C24.500 18 26 17 26 12.500 26 9 24 7 21 7c-2 0-3.300 1-5 1s-3-1-5-1z" fill="#D5F2EA"/></svg>',
  nav=[('dent', 'nav.tooth'), ('soins', 'nav.care'), ('rdv', 'nav.book'), ('infos', 'nav.where')])
T = {
 'meta.title': ['Clinique Nour · Dentiste à Agdal, Rabat', 'عيادة نور · طبيب أسنان بأكدال، الرباط', 'Clinique Nour · Dentist in Agdal, Rabat'],
 'nav.tooth': ['Où avez-vous mal ?', 'أين الألم؟', 'Where does it hurt?'], 'nav.care': ['Soins et prix', 'العلاجات والأسعار', 'Care and prices'], 'nav.book': ['Rendez-vous', 'موعد', 'Appointment'], 'nav.where': ['La clinique', 'العيادة', 'The clinic'],
 'h1': ['Souriez sans crainte.', 'ابتسم بلا خوف.', 'Smile without fear.'],
 'h.sub': ['On vous explique chaque geste avant de le faire, et le prix avant de commencer.', 'نشرح لك كل خطوة قبل القيام بها، والثمن قبل البدء.', 'We explain every step before we do it, and the price before we start.'],
 'h.cta': ['Montrer ma dent', 'أرنا السن', 'Show my tooth'], 'h.cta2': ['Prendre rendez-vous', 'احجز موعداً', 'Book a visit'],
 'z.title': ['Touchez la dent qui vous gêne', 'المس السن الذي يؤلمك', 'Tap the tooth that bothers you'], 'z.lead': ['Comme dans un miroir : votre gauche est à gauche.', 'كما في المرآة: يسارك على اليسار.', 'As in a mirror: your left is on the left.'],
 'z.none': ['Aucune dent choisie', 'لم تختر أي سن', 'No tooth chosen yet'], 'z.what': ['Que ressentez-vous ?', 'بماذا تشعر؟', 'What do you feel?'], 'z.up': ['en haut', 'فوق', 'upper'], 'z.low': ['en bas', 'تحت', 'lower'], 'z.l': ['à gauche', 'على اليسار', 'left'], 'z.r': ['à droite', 'على اليمين', 'right'],
 't.i': ['Incisive', 'قاطعة', 'Incisor'], 't.c': ['Canine', 'ناب', 'Canine'], 't.p': ['Prémolaire', 'ضاحكة', 'Premolar'], 't.m': ['Molaire', 'ضرس', 'Molar'], 't.w': ['Dent de sagesse', 'ضرس العقل', 'Wisdom tooth'],
 's.pain': ['Douleur continue', 'ألم مستمر', 'Constant pain'], 's.cold': ['Froid ou chaud', 'البارد أو الساخن', 'Cold or heat'], 's.chew': ['En mâchant', 'عند المضغ', 'When chewing'], 's.break': ['Dent cassée', 'سن مكسور', 'Broken tooth'], 's.look': ['Couleur ou forme', 'اللون أو الشكل', 'Colour or shape'],
 'a.pain': ['Venez aujourd’hui. Nous gardons chaque jour deux places pour les urgences.', 'تعال اليوم. نحتفظ كل يوم بمكانين للحالات المستعجلة.', 'Come today. We keep two places every day for emergencies.'], 'a.cold': ['Un contrôle cette semaine suffit le plus souvent.', 'غالباً يكفي فحص خلال هذا الأسبوع.', 'A check-up this week is usually enough.'], 'a.chew': ['Mieux vaut la montrer cette semaine. Mâchez de l’autre côté en attendant.', 'من الأفضل فحصه هذا الأسبوع. امضغ من الجهة الأخرى في الانتظار.', 'Best to have it seen this week. Chew on the other side until then.'], 'a.break': ['Gardez le morceau dans du lait et venez dès que possible.', 'احتفظ بالقطعة في الحليب وتعال في أقرب وقت.', 'Keep the piece in milk and come as soon as you can.'], 'a.look': ['Pas d’urgence. Nous vous montrons les solutions et leurs prix.', 'لا شيء مستعجل. نعرض عليك الحلول وأسعارها.', 'No rush. We’ll show you the options and their prices.'],
 'z.send': ['Envoyer à la clinique', 'أرسل إلى العيادة', 'Send to the clinic'], 'z.note': ['Cette indication ne remplace pas l’avis du dentiste.', 'هذه المعلومة لا تعوض رأي الطبيب.', 'This is a guide, not a diagnosis.'],
 'c.title': ['Les soins, avec leur prix', 'العلاجات مع أسعارها', 'Care, with its price'], 'c.from': ['dès', 'ابتداءً من', 'from'],
 'c1': ['Contrôle et détartrage', 'فحص وإزالة الجير', 'Check-up and cleaning'], 'c1p': ['45 minutes, sans douleur, une fois par an.', '45 دقيقة، بدون ألم، مرة في السنة.', '45 minutes, painless, once a year.'], 'c2': ['Facettes', 'قشور الأسنان', 'Veneers'], 'c2p': ['Essayées sur vous avant d’être posées.', 'نجربها عليك قبل تثبيتها.', 'Tried on before they are fitted.'], 'c3': ['Gouttières invisibles', 'تقويم شفاف', 'Clear aligners'], 'c3p': ['Vous voyez le résultat en 3D avant de décider.', 'ترى النتيجة ثلاثية الأبعاد قبل أن تقرر.', 'See the result in 3D before you decide.'], 'c4': ['Dentiste des enfants', 'أسنان الأطفال', 'Children’s dentist'], 'c4p': ['La première visite est un jeu : on compte les dents.', 'الزيارة الأولى لعبة: نعدّ الأسنان معاً.', 'The first visit is a game: we count teeth.'],
 'b.title': ['Venez comme vous êtes', 'تعال كما أنت', 'Come as you are'], 'b.lead': ['Peur du dentiste ? Dites-le nous : on prend plus de temps, et vous levez la main pour faire une pause.', 'تخاف من طبيب الأسنان؟ أخبرنا: نأخذ وقتاً أطول، وترفع يدك متى أردت التوقف.', 'Nervous? Tell us: we take more time, and you raise a hand whenever you want a break.'], 'b.day': ['Jour', 'اليوم', 'Day'], 'b.when': ['Moment', 'الفترة', 'Time of day'], 'b.am': ['Matin', 'صباحاً', 'Morning'], 'b.pm': ['Après-midi', 'بعد الظهر', 'Afternoon'], 'b.fear': ['J’ai un peu peur, prenez votre temps', 'أنا خائف قليلاً، خذوا وقتكم', 'I’m a little nervous, please take your time'],
 'm.hi': ['Bonjour Clinique Nour, je voudrais un rendez-vous.', 'السلام عليكم عيادة نور، أريد موعداً.', 'Hello Clinique Nour, I’d like an appointment.'], 'm.tooth': ['Dent', 'السن', 'Tooth'], 'm.feel': ['Problème', 'المشكل', 'Problem'],
 'wa.hello': ['Bonjour Clinique Nour, j’ai une question.', 'السلام عليكم عيادة نور، عندي سؤال.', 'Hello Clinique Nour, I have a question.'],
 'info.title': ['À deux pas du tram, avenue de France', 'على بعد خطوتين من الترامواي، شارع فرنسا', 'Right by the tram, avenue de France'], 'info.addrv': ['Avenue de France, 2e étage, Agdal, Rabat', 'شارع فرنسا، الطابق الثاني، أكدال، الرباط', 'Avenue de France, 2nd floor, Agdal, Rabat'], 'info.h1': ['Lundi au vendredi : 9 h – 19 h', 'الاثنين إلى الجمعة: 9:00 – 19:00', 'Monday to Friday: 9 am – 7 pm'], 'info.h2': ['Samedi : 9 h – 13 h', 'السبت: 9:00 – 13:00', 'Saturday: 9 am – 1 pm'],
 'foot': ['Cabinet dentaire à Agdal, Rabat (fictif)', 'عيادة أسنان بأكدال، الرباط (خيالية)', 'Dental clinic in Agdal, Rabat (fictional)'], 'alt.hero': ['Une grande dent blanche brillante, un verre d’eau et une brosse à dents', 'سن أبيض لامع وكأس ماء وفرشاة أسنان', 'A glossy white tooth, a glass of water and a toothbrush'], 'alt.room': ['La salle d’attente', 'قاعة الانتظار', 'The waiting room'],
}
BODY = '''
  <section class="hf" id="top"><div class="hf-m"><img src="img/hero.jpg" width="1536" height="1024" alt="{{alt.hero}}" fetchpriority="high"><i class="fx star" data-at=".835,.27,.09" aria-hidden="true"></i><i class="fx star" data-at=".715,.3,.05" style="--dl:1.7s" aria-hidden="true"></i></div>
    <div class="wrap"><div class="hf-t"><h1>{{h1}}</h1><p class="hf-sub">{{h.sub}}</p><div class="cta"><a class="btn btn-primary" href="#dent">{{h.cta}}</a><a class="btn btn-ghost" href="#rdv">{{h.cta2}}</a></div></div></div></section>
  <section class="section" id="dent"><div class="wrap mouth"><svg class="jaw" viewBox="0 0 400 410" data-jaw role="group" aria-label="{{z.title}}"></svg>
    <div class="ask"><h2 class="t2">{{z.title}}</h2><p class="lead">{{z.lead}}</p><p class="tname" data-tname aria-live="polite"></p><div data-more hidden><p class="q">{{z.what}}</p><div class="chips" data-sym><button class="chip" type="button" data-v="pain">{{s.pain}}</button><button class="chip" type="button" data-v="cold">{{s.cold}}</button><button class="chip" type="button" data-v="chew">{{s.chew}}</button><button class="chip" type="button" data-v="break">{{s.break}}</button><button class="chip" type="button" data-v="look">{{s.look}}</button></div><p class="adv" data-adv aria-live="polite"></p><button class="btn btn-wa" type="button" data-send>{I:wa}{{z.send}}</button><p class="note">{{z.note}}</p></div></div></div></section>
  <section class="section care" id="soins"><div class="wrap"><div class="head"><h2>{{c.title}}</h2></div><div class="cs" data-in>
    <article><img src="img/outils.jpg" alt="" loading="lazy" width="502" height="502"><div><h3>{{c1}}</h3><p>{{c1p}}</p></div><b data-p="400"></b></article><article><img src="img/facette.jpg" alt="" loading="lazy" width="502" height="502"><div><h3>{{c2}}</h3><p>{{c2p}}</p></div><b data-p="3500"></b></article><article><img src="img/gouttiere.jpg" alt="" loading="lazy" width="502" height="502"><div><h3>{{c3}}</h3><p>{{c3p}}</p></div><b data-p="15000"></b></article><article><img src="img/enfant.jpg" alt="" loading="lazy" width="502" height="502"><div><h3>{{c4}}</h3><p>{{c4p}}</p></div><b data-p="250"></b></article></div></div></section>
  <section class="section" id="rdv"><div class="wrap split2"><div><h2 class="t2">{{b.title}}</h2><p class="lead">{{b.lead}}</p><img class="room" src="img/attente.jpg" alt="{{alt.room}}" loading="lazy" width="502" height="502"></div>
    <form class="form" data-form novalidate><div class="field"><label for="n">{{f.name}}</label><input id="n" autocomplete="name"></div><div class="field"><span class="label">{{b.day}}</span><div class="wd" data-days></div></div><div class="field"><span class="label">{{b.when}}</span><div class="chips" data-when><button class="chip" type="button" data-v="am">{{b.am}}</button><button class="chip" type="button" data-v="pm">{{b.pm}}</button></div></div><label class="tick"><input type="checkbox" id="fear"><span data-i18n="b.fear">J’ai un peu peur, prenez votre temps</span></label><p class="form-error" role="alert"></p><button class="btn btn-wa btn-full" type="submit">{I:wa}{{f.send}}</button></form></div></section>'''
CSS = '''
:root{--bg:#F4FBF9;--bg2:#D5F2EA;--hb:#B4E8DB;--card:#FFFFFF;--ink:#07322F;--muted:#46706B;--line:rgba(7,50,47,.15);--accent:#0B5F58;--accent-ink:#FFFFFF;--gold:#0B7A70;--r:32px;--ri:16px;--op:78% 55%;
  --font-head:Onest,system-ui,sans-serif;--font-body:Onest,system-ui,sans-serif}
h1,h2,h3{letter-spacing:-.045em;font-weight:600}
.brand{font-size:1.25rem;letter-spacing:-.03em}
.site-header{background:color-mix(in srgb,#CFF1E8 86%,transparent)}
h1{font-size:clamp(3.2rem,8.4vw,6.6rem);line-height:.98}[dir=rtl] h1{font-size:clamp(2.7rem,6vw,4.6rem);line-height:1.4}
.hf-sub{color:#1C4B47}.hf .btn-ghost{background:rgba(255,255,255,.5);border-color:transparent}
.star::before{content:"";position:absolute;inset:0;background:#fff;clip-path:polygon(50% 0,54% 46%,100% 50%,54% 54%,50% 100%,46% 54%,0 50%,46% 46%);animation:star 5s var(--dl,0s) ease-in-out infinite}
.star{border-radius:0;mix-blend-mode:normal}@keyframes star{0%,62%,100%{opacity:0;transform:scale(.2) rotate(-30deg)}78%{opacity:1;transform:scale(1) rotate(0)}}
.mouth{display:grid;gap:30px;align-items:center}.mouth>*{min-width:0}@media (min-width:900px){.mouth{grid-template-columns:1fr 1fr;gap:80px}}
.jaw{width:min(100%,480px);margin-inline:auto;overflow:visible}
.tooth{cursor:pointer;outline:none}.tooth rect{fill:#fff;stroke:#8CCFC1;stroke-width:1.600;transition:fill .25s,stroke .25s,transform .35s var(--ease-spring);transform-box:fill-box;transform-origin:center}
.tooth path{fill:none;stroke:#C9E9E1;stroke-width:1.600;stroke-linecap:round;pointer-events:none}
@media (hover:hover){.tooth:hover rect{fill:#D5F2EA;transform:scale(1.12)}}.tooth:focus-visible rect{stroke:var(--ink);stroke-width:3}
.tooth.on rect{fill:#FF7D63;stroke:#FF7D63;transform:scale(1.2)}.tooth.on path{stroke:#fff}
.jaw .gum{fill:none;stroke:#FFC9BC;stroke-width:46;stroke-linecap:round;opacity:.55}
.jaw.is-in .tooth{animation:popIn .5s var(--ease-spring) calc(var(--i)*28ms) backwards;transform-box:fill-box;transform-origin:center}
.ask .lead{margin-top:14px}.tname{font-weight:600;font-size:clamp(1.5rem,3vw,2.1rem);letter-spacing:-.03em;margin:28px 0 0;min-height:1.5em;color:#C4452B}.tname.no{color:var(--muted);font-weight:500}
.q{margin:14px 0 12px;font-weight:600}.adv{margin:20px 0;font-size:1.12rem;max-width:40ch;min-height:3.2em}.note{margin-top:14px;font-size:.88rem;color:var(--muted)}
.care{background:var(--bg2)}
.cs{border-top:1px solid var(--line)}.cs article{display:grid;grid-template-columns:84px 1fr;gap:4px 18px;align-items:center;padding:16px 0;border-bottom:1px solid var(--line)}
.cs img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:22px;grid-row:span 2;transition:border-radius .6s var(--ease),transform .6s var(--ease)}@media (hover:hover){.cs article:hover img{border-radius:50%;transform:scale(1.06)}}
.cs h3{font-size:clamp(1.25rem,2.6vw,1.9rem)}.cs p{color:var(--muted);margin-top:4px}.cs b{grid-column:2;color:var(--accent);white-space:nowrap}
@media (min-width:760px){.cs article{grid-template-columns:130px 1fr auto;gap:30px;padding:20px 0}.cs img{grid-row:auto}.cs b{grid-column:auto;font-size:1.25rem}}
.room{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:var(--r);margin-top:28px}#rdv .lead{margin-top:16px}
.tick{display:flex;gap:12px;align-items:center;min-height:44px;cursor:pointer}.tick input{width:22px;height:22px;accent-color:var(--accent);flex:none}
'''
JS = r'''
(function () {
  var D = window.DEMO, K = window.KIT, $ = K.$, esc = K.esc, W = [30, 29, 28, 24, 24, 23, 21, 23, 23, 21, 23, 24, 24, 28, 29, 30], sum = W.reduce(function (a, b) { return a + b; }), jaw = $('[data-jaw]'), tooth = null, sym = null, when = 'am';
  function kind(i) { var d = Math.abs(i - 7.5); return d < 2 ? 'i' : d < 3 ? 'c' : d < 5 ? 'p' : d < 7 ? 'm' : 'w'; }
  function name(id) { var up = id[0] === 'u', i = +id.slice(1); return D.t('t.' + kind(i)) + ' ' + D.t(up ? 'z.up' : 'z.low') + ' ' + D.t(i < 8 ? 'z.l' : 'z.r'); }
  function draw() {
    var h = '<path class="gum" d="M70 188A130 140 0 0 1 330 188"/><path class="gum" d="M70 222A130 140 0 0 0 330 222"/>';
    ['u', 'l'].forEach(function (s) { var c = 0; W.forEach(function (w, i) {
      var a = Math.PI * (c + w / 2) / sum, up = s === 'u'; c += w; var x = 200 - 130 * Math.cos(a), y = up ? 188 - 140 * Math.sin(a) : 222 + 140 * Math.sin(a), r = Math.atan2(140 * Math.cos(a) * (up ? -1 : 1), 130 * Math.sin(a)) * 180 / Math.PI, H = kind(i) === 'i' || kind(i) === 'c' ? 26 : 31, id = s + i, m = 'mpw'.indexOf(kind(i)) > -1;
      h += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + r.toFixed(1) + ')"><g class="tooth" role="button" tabindex="0" data-id="' + id + '" style="--i:' + i + '" aria-label="' + esc(name(id)) + '"><rect x="' + (-w / 2 + 1) + '" y="' + -H / 2 + '" width="' + (w - 2) + '" height="' + H + '" rx="9"/>' + (m ? '<path d="M-5 -4q5 4 10 0M-5 5q5 -4 10 0"/>' : '') + '</g></g>';
    }); });
    jaw.innerHTML = h; mark();
  }
  function mark() { K.$all('.tooth', jaw).forEach(function (t) { t.classList.toggle('on', t.dataset.id === tooth); t.setAttribute('aria-pressed', String(t.dataset.id === tooth)); }); var n = $('[data-tname]'); n.textContent = tooth ? name(tooth) : D.t('z.none'); n.classList.toggle('no', !tooth); $('[data-more]').hidden = !tooth; $('[data-adv]').textContent = sym ? D.t('a.' + sym) : ''; $('[data-send]').hidden = !sym; }
  function choose(e) { var t = e.target.closest('.tooth'); if (!t) return; tooth = t.dataset.id; mark(); D.bump($('[data-tname]')); }
  jaw.addEventListener('click', choose); jaw.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(e); } });
  if ('IntersectionObserver' in window) { var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { jaw.classList.add('is-in'); o.disconnect(); setTimeout(function () { jaw.classList.remove('is-in'); }, 1600); } }, { threshold: .3 }); o.observe(jaw); }
  K.pick($('[data-sym]'), sym, function (v) { sym = v; mark(); }); K.pick($('[data-when]'), when, function (v) { when = v; });
  $('[data-send]').addEventListener('click', function () { K.send([D.t('m.hi'), '', D.t('m.tooth') + ' : ' + name(tooth), D.t('m.feel') + ' : ' + D.t('s.' + sym)]); });
  var dd = K.days($('[data-days]'), 5, function (d) { return !d.getDay(); });
  K.form($('[data-form]'), function () { return $('#n').value.trim() ? '' : D.t('err.name'); }, function () { return [D.t('m.hi'), '', D.t('m.name') + ' : ' + $('#n').value.trim(), D.t('m.date') + ' : ' + K.day(dd.get()) + ', ' + D.t('b.' + when).toLowerCase(), tooth ? D.t('m.tooth') + ' : ' + name(tooth) : null, $('#fear').checked ? D.t('b.fear') : null]; });
  D.onLang = function () { draw(); dd.draw(); K.$all('[data-p]').forEach(function (b) { b.textContent = D.t('c.from') + ' ' + K.mad(+b.dataset.p); }); };
})();
'''
