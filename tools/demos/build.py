"""Builds the newer demo websites in /sites from the files next to this one.
   Run:  python tools/demos/build.py            (all)   or   python tools/demos/build.py atlas-gym
   Each demo is one Python file: META, T (texts: key -> [fr, ar, en]), BODY (html), CSS, JS.
   In BODY, <p>{{key}}</p> becomes the French text plus the attribute that lets it be translated; alt="{{key}}" works too."""
import re, sys, json, html, importlib.util, pathlib
HERE = pathlib.Path(__file__).parent; ROOT = HERE.parent.parent / 'sites'; V = '11'
wa = re.search(r'<symbol id="wa".*?</symbol>', (ROOT / 'dar-zitoun/index.html').read_text(encoding='utf-8')).group(0)
S = lambda i, d: f'<symbol id="{i}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{d}</g></symbol>'
ICONS = wa + S('arrow', '<path d="M5 12h14M13 6l6 6-6 6"/>') + S('pin', '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>') + \
  S('clock', '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>') + S('menu', '<path d="M4 7h16M4 12h16M4 17h16"/>') + S('check', '<path d="m5 12.5 4.5 4.5L19 7.5"/>')
BASE = {'skip': ['Aller au contenu', 'انتقل إلى المحتوى', 'Skip to content'], 'nav.open': ['Ouvrir le menu', 'افتح القائمة', 'Open the menu'],
  'concept': ['Site de démonstration réalisé par', 'موقع تجريبي من إنجاز', 'Demo website made by'], 'info.addr': ['Adresse', 'العنوان', 'Address'],
  'info.hours': ['Horaires', 'أوقات العمل', 'Opening hours'], 'info.route': ['Itinéraire Google Maps', 'الطريق على خرائط جوجل', 'Directions on Google Maps'],
  'f.name': ['Votre nom', 'اسمك', 'Your name'], 'f.send': ['Envoyer sur WhatsApp', 'أرسل عبر واتساب', 'Send on WhatsApp'],
  'err.name': ['Écrivez votre nom.', 'اكتب اسمك.', 'Please write your name.'], 'm.name': ['Nom', 'الاسم', 'Name'], 'm.date': ['Date', 'التاريخ', 'Date']}

def build(slug):
    sp = importlib.util.spec_from_file_location(slug.replace('-', '_'), HERE / f'{slug}.py'); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    M, T = m.META, {**BASE, **m.T}; used = set()
    def fr(k):
        if k not in T: raise SystemExit(f'{slug}: missing text {k}')
        used.add(k); return html.escape(T[k][0], quote=False)
    def fill(b):
        b = re.sub(r'(<(?!br\b|img\b)[a-z][a-z0-9]*\b[^<>]*)>\{\{([\w.]+)\}\}(?=</)', lambda x: f'{x[1]} data-i18n="{x[2]}">{fr(x[2])}', b)
        b = re.sub(r'\b(alt|aria-label|placeholder)="\{\{([\w.]+)\}\}"', lambda x: f'{x[1]}="{fr(x[2])}" data-i18n-attr="{x[1]}:{x[2]}"', b)
        return re.sub(r'\{\{([\w.]+)\}\}', lambda x: f'<span data-i18n="{x[1]}">{fr(x[1])}</span>', b)
    I = lambda n, c='': f'<svg aria-hidden="true"{" class=" + chr(34) + c + chr(34) if c else ""}><use href="#{n}"/></svg>'
    brand = f'<a class="brand" href="#top">{M["logo"]}<span>{M["name"]}</span></a>'
    nav = ''.join(f'<a href="#{i}">{{{{{k}}}}}</a>' for i, k in M['nav'])
    q = M['map'].replace(' ', '+')
    place = f'''
  <section class="section place" id="infos"><div class="wrap split2">
    <div class="reveal"><h2 class="t2">{{{{info.title}}}}</h2>
      <dl class="info"><div>{I('pin')}<dt>{{{{info.addr}}}}</dt><dd>{{{{info.addrv}}}}</dd></div><div>{I('clock')}<dt>{{{{info.hours}}}}</dt><dd>{{{{info.h1}}}}<br>{{{{info.h2}}}}</dd></div>
      <div>{I('wa')}<dt>WhatsApp</dt><dd><a href="#" data-wa-text="wa.hello" target="_blank" rel="noopener" dir="ltr">+212 7 52 05 02 64</a></dd></div></dl>
      <a class="btn btn-ghost" href="https://www.google.com/maps/dir/?api=1&amp;destination={q}" target="_blank" rel="noopener">{I('pin')}{{{{info.route}}}}</a></div>
    <div class="map reveal" data-r="zoom" data-map="https://www.google.com/maps?q={q}&amp;z=15&amp;output=embed" data-map-title="{M['name']}"></div>
  </div></section>'''
    body = re.sub(r'\{I:(\w+)(?: (\w+))?\}', lambda x: I(x[1], x[2] or ''), m.BODY)
    doc = f'''<!doctype html>
<html lang="fr" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{fr('meta.title')}</title>
<meta name="description" content="{html.escape(M['desc'])}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="{M['theme']}">
<meta property="og:title" content="{fr('meta.title')}">
<meta property="og:image" content="img/hero.jpg">
<link rel="icon" href="data:image/svg+xml,{M['icon'].replace('#', '%23').replace('<', '%3C').replace('>', '%3E').replace(chr(34), chr(39))}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?{M['fonts']}&family=Noto+Kufi+Arabic:wght@400;600;800&display=swap">
<link rel="preload" as="image" href="img/hero.jpg">
<link rel="stylesheet" href="../_core/core.css?v=4">
<link rel="stylesheet" href="../_core/kit.css?v={V}">
<link rel="stylesheet" href="style.css?v={V}">
</head>
<body>
<a class="skip" href="#main">{{{{skip}}}}</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">{ICONS}{M.get('icons', '')}</svg>
<header class="site-header"><div class="wrap header-in">{brand}
  <nav class="nav" id="nav" aria-label="Menu">{nav}</nav>
  <div class="langs" role="group" aria-label="Langue / اللغة / Language"><button type="button" data-lang="fr">FR</button><button type="button" data-lang="ar" lang="ar">ع</button><button type="button" data-lang="en">EN</button></div>
  <button class="nav-toggle" aria-controls="nav" aria-expanded="false" aria-label="{{{{nav.open}}}}">{I('menu')}</button>
</div></header>
<main id="main">{body}{place}
</main>
<footer class="foot"><div class="wrap foot-in">{brand}<p>{{{{foot}}}}</p><p>© <span data-year></span> {M['name']}</p></div>
  <p class="concept">{{{{concept}}}} <a href="../../">Remehdy</a></p></footer>
{m.AFTER if hasattr(m, 'AFTER') else ''}
<a class="wa-float" href="#" data-wa-text="wa.hello" target="_blank" rel="noopener" aria-label="WhatsApp">{I('wa')}</a>
<script src="../_core/kit.js?v={V}"></script>
<script src="app.js?v={V}"></script>
<script src="../_core/core.js?v=5"></script>
</body>
</html>
'''
    out = ROOT / slug; (out / 'img').mkdir(parents=True, exist_ok=True)
    doc = re.sub(r'\{I:(\w+)(?: (\w+))?\}', lambda x: I(x[1], x[2] or ''), doc)
    w = lambda n, s: (out / n).write_text(s, encoding='utf-8', newline='\n')
    w('index.html', fill(doc)); w('style.css', re.sub(r'(--font-head:[^,;]+),', r'\1,"Noto Kufi Arabic",', m.CSS.strip(), count=1) + '\n')
    dic = {l: {k: v[i] for k, v in T.items()} for i, l in enumerate(('fr', 'ar', 'en'))}
    w('app.js', '/* Built by tools/demos/build.py: edit tools/demos/' + slug + '.py, not this file. */\nwindow.DEMO = { number: "212752050264", i18n: ' + json.dumps(dic, ensure_ascii=False, indent=1) + ' };\n' + m.JS.strip() + '\n')
    js = m.JS + m.BODY + getattr(m, 'AFTER', '') + 'wa.hello'
    for k in m.T:
        if k not in used and k not in js and not any(k.startswith(p) for p in re.findall(r"'([\w.]+\.)' \+", js)): print(slug, 'unused text:', k)
    print('built', slug)

for s in (sys.argv[1:] or [p.stem for p in sorted(HERE.glob('*.py')) if p.stem != 'build']): build(s)
