# Demo website prompts

Paste each prompt into a site builder (Claude, Lovable, Bolt, v0…). Each prompt is complete on its own.
The businesses are fictional, and every demo says so in its footer.

**After each demo is built:**
1. Deploy it as its own Cloudflare Pages project (e.g. `dar-zitoun.pages.dev`).
2. Paste the URL into `DEMOS` at the top of `assets/main.js`.
3. Take a phone-size screenshot of the top of the demo, crop it to roughly 1000 × 1100 px, and save it as `assets/work/restaurant.webp` (or `salon.webp`, `dental.webp`, `riad.webp`, `boutique.webp`).
   - Easy way: open the demo in Chrome → F12 → device toolbar (Ctrl+Shift+M) → pick a phone → ⋮ menu → "Capture screenshot".

> Tip: don't upload this file to GitHub. Cloudflare would publish it with the site.

---

## 1. Restaurant: "Dar Zitoun"

```
Build a one-page demo website for "Dar Zitoun", a fictional traditional Moroccan restaurant in Agdal, Rabat. It is a portfolio demo made by the web studio Remehdy, so it must look like a real, premium restaurant site.

TECH
- Plain HTML, CSS and vanilla JavaScript only, ideally in a single index.html. No frameworks, no build step. It must deploy as-is to Cloudflare Pages.
- Mobile-first, flawless from 360px wide. Fast: lazy-load images, no heavy libraries.
- Accessible: semantic HTML, alt text, visible focus, buttons at least 44px tall, respect prefers-reduced-motion.

LANGUAGES
- French (default), Arabic and English, with a FR / ع / EN switch that changes text instantly without reloading. Arabic is right-to-left with the layout mirrored. Remember the choice in localStorage.
- Write natural copy in each language, not word-for-word translations.

LOOK
- Warm and elegant: deep olive green (#2F3B2A), terracotta (#B5643C), cream (#F5EFE4), with brass accents.
- Headings in Playfair Display, body text in Inter, Arabic in Noto Kufi Arabic (Google Fonts).
- Subtle Moroccan details: arch-shaped photo frames, a thin zellige pattern divider. Gentle fade-in on scroll.
- Use high-quality royalty-free food and interior photos (Unsplash URLs): tagine, couscous, pastilla, mint tea, a riad courtyard.

SECTIONS
1. Hero: a full-width photo, the name, the tagline "La cuisine de nos grands-mères, au cœur de l'Agdal", and two buttons: "Réserver une table" and "Voir la carte".
2. Our story: two short paragraphs and a photo.
3. Menu: tabs for Entrées, Tajines, Couscous (Fridays), Desserts, Boissons. Each dish has a name, a one-line description and a price in MAD (realistic Rabat prices, e.g. 45–160 MAD). Mark a few as "Spécialité de la maison" and "Végétarien".
4. Booking: a small form (name, date, time, number of guests, note). On submit, it opens WhatsApp (https://wa.me/212752050264) with a pre-filled message in the current language containing all the details. No backend.
5. Gallery: 6 photos in a tidy grid that opens a simple lightbox.
6. Reviews: 3 short reviews, clearly labelled as sample reviews.
7. Hours & location: opening hours (12:00–15:30 and 19:00–23:30, closed Monday), with an "Open now / Closed" badge calculated from the visitor's clock in Morocco time. Add an embedded Google Map of Agdal, Rabat, the address "Avenue de France, Agdal, Rabat (fictional address)" and a "Get directions" button.
8. Footer: social icons, "© Dar Zitoun", and a small line: "Site de démonstration — commerce fictif. Réalisé par Remehdy", where "Remehdy" links to https://wa.me/212752050264.

EXTRAS
- A sticky header with the logo text, links, the language switch and a "Réserver" button. A hamburger menu on phones.
- A floating WhatsApp button on phones.
- Day/night is not needed. Keep it warm and light.
- SEO title, meta description and Open Graph tags in French.
```

---

## 2. Beauty salon: "Nour Beauty Lounge"

```
Build a one-page demo website for "Nour Beauty Lounge", a fictional women's beauty salon in Hay Riad, Rabat. It is a portfolio demo made by the web studio Remehdy, so it must look like a real, high-end salon site.

TECH
- Plain HTML, CSS and vanilla JavaScript only, ideally in a single index.html. No frameworks, no build step. It must deploy as-is to Cloudflare Pages.
- Mobile-first, flawless from 360px wide. Fast: lazy-load images, no heavy libraries.
- Accessible: semantic HTML, alt text, visible focus, buttons at least 44px tall, respect prefers-reduced-motion.

LANGUAGES
- French (default), Arabic and English, with a FR / ع / EN switch that changes text instantly without reloading. Arabic is right-to-left with the layout mirrored. Remember the choice in localStorage.
- Write natural copy in each language, not word-for-word translations.

LOOK
- Soft and luxurious: blush pink (#F4E3DF), deep plum (#4A2340), champagne gold (#C8A97E), off-white (#FFFBF8).
- Headings in Cormorant Garamond italic, body text in Inter, Arabic in Noto Kufi Arabic (Google Fonts).
- Rounded arch shapes, lots of white space, slow and graceful fade/slide animations.
- Use high-quality royalty-free photos (Unsplash URLs): hair styling, manicure, skincare, a calm salon interior. Hands and products rather than faces where possible.

SECTIONS
1. Hero: a photo, the name, the tagline "Votre moment à vous, à Hay Riad", and two buttons: "Prendre rendez-vous" and "Nos prestations".
2. Services & prices: categories in tabs or accordions: Coiffure, Ongles, Soins du visage, Hammam & gommage, Épilation, Mariée. Each service has a name, a duration and a price in MAD (realistic Rabat prices, e.g. brushing 80 MAD, manicure semi-permanent 150 MAD, hammam + gommage 200 MAD, bridal package "sur devis").
3. Booking: a form where the visitor picks one or more services (checkboxes with a running total), a preferred date and time slot (Morning / Afternoon / Evening), and their name. On submit, it opens WhatsApp (https://wa.me/212752050264) with a pre-filled message in the current language listing the services, the estimated total and the slot. No backend.
4. Before / after: two image pairs with a draggable comparison slider (works with touch).
5. Team: 3 stylists with a first name, specialty and photo (illustrative).
6. Reviews: 3 short reviews, clearly labelled as sample reviews.
7. Hours & location: open Tuesday to Sunday, 10:00–20:00, with an "Open now / Closed" badge calculated in Morocco time. An embedded Google Map of Hay Riad, Rabat, with a fictional address and an Instagram button.
8. Footer: "© Nour Beauty Lounge" and a small line: "Site de démonstration — commerce fictif. Réalisé par Remehdy", where "Remehdy" links to https://wa.me/212752050264.

EXTRAS
- A sticky header with links, the language switch and a "Rendez-vous" button. A hamburger menu on phones.
- A floating WhatsApp button on phones.
- A small "Offre du mois" banner at the top (e.g. "-20% sur le soin hydratant ce mois-ci"), dismissible.
- SEO title, meta description and Open Graph tags in French.
```

---

## 3. Dental clinic: "Al Bassama Dental"

```
Build a one-page demo website for "Al Bassama Dental", a fictional modern dental clinic in Hassan, Rabat. It is a portfolio demo made by the web studio Remehdy, so it must look like a real, trustworthy clinic site.

TECH
- Plain HTML, CSS and vanilla JavaScript only, ideally in a single index.html. No frameworks, no build step. It must deploy as-is to Cloudflare Pages.
- Mobile-first, flawless from 360px wide. Fast: lazy-load images, no heavy libraries.
- Accessible: semantic HTML, alt text, visible focus, buttons at least 44px tall, good contrast, respect prefers-reduced-motion.

LANGUAGES
- French (default), Arabic and English, with a FR / ع / EN switch that changes text instantly without reloading. Arabic is right-to-left with the layout mirrored. Remember the choice in localStorage.
- Write natural copy in each language, not word-for-word translations. Calm, reassuring, professional tone.

LOOK
- Clean and calm: teal (#1F6F78), soft mint (#E6F2EF), white, navy text (#14233A), one warm accent (#E7A04B) for buttons.
- Headings in Manrope, body text in Inter, Arabic in Noto Kufi Arabic (Google Fonts).
- Rounded cards, simple line icons (inline SVG), a subtle arch shape around the hero photo. Gentle animations only.
- Use high-quality royalty-free photos (Unsplash URLs): a bright treatment room, dental tools, a smiling patient.

SECTIONS
1. Hero: a photo, the clinic name, the tagline "Des soins dentaires doux, au cœur de Rabat", a "Prendre rendez-vous" button and a "Urgence ? Appelez-nous" button (tel:+212752050264).
2. Why us: 4 points with icons (modern equipment, no-pain approach, transparent prices, CNSS/mutual insurance paperwork handled).
3. Treatments: cards for Consultation & détartrage, Blanchiment, Implants, Orthodontie & aligneurs, Soins enfants, Couronnes & facettes. Each has a short explanation and a "starting from" price in MAD (e.g. consultation 250 MAD, détartrage 400 MAD, blanchiment from 2,500 MAD, implant "sur devis").
4. The team: 2 dentists and 1 assistant with illustrative names, roles and photos.
5. FAQ: 5 questions in an accordion (Does it hurt? Do you accept insurance? How long does an implant take? Do you treat children? Can I come for an emergency?).
6. Booking: a form (name, reason from a dropdown, preferred day, morning/afternoon, "first visit?" yes/no). On submit, it opens WhatsApp (https://wa.me/212752050264) with a pre-filled message in the current language. No backend.
7. Hours & location: Monday to Friday 9:00–19:00, Saturday 9:00–13:00, with an "Open now / Closed" badge calculated in Morocco time. An embedded Google Map of the Hassan district, Rabat, with a fictional address, plus a parking note.
8. Footer: "© Al Bassama Dental" and a small line: "Site de démonstration — cabinet fictif. Réalisé par Remehdy", where "Remehdy" links to https://wa.me/212752050264.

EXTRAS
- A sticky header with links, the language switch and a "Rendez-vous" button. A hamburger menu on phones.
- A floating WhatsApp button on phones.
- SEO title, meta description and Open Graph tags in French, plus schema.org Dentist structured data.
```

---

## 4. Riad: "Riad Nakhla"

```
Build a one-page demo website for "Riad Nakhla", a fictional boutique riad (guest house) in the Rabat medina, 5 minutes from the Kasbah des Oudayas. It is a portfolio demo made by the web studio Remehdy, so it must look like a real, high-end guest house site.

TECH
- Plain HTML, CSS and vanilla JavaScript only, ideally in a single index.html. No frameworks, no build step. It must deploy as-is to Cloudflare Pages.
- Mobile-first, flawless from 360px wide. Fast: lazy-load images, no heavy libraries.
- Accessible: semantic HTML, alt text, visible focus, buttons at least 44px tall, respect prefers-reduced-motion.

LANGUAGES
- French (default), English and Arabic, with a FR / EN / ع switch that changes text instantly without reloading. Arabic is right-to-left with the layout mirrored. Remember the choice in localStorage.
- Write natural copy in each language, not word-for-word translations. Many guests are foreign tourists, so the English must be excellent.

LOOK
- Calm and luxurious: lime-wash white (#F7F3EC), terracotta (#A8573A), deep green (#1F3A33), brass (#B8913F).
- Headings in Cormorant Garamond, body text in Inter, Arabic in Noto Kufi Arabic (Google Fonts).
- Arch-shaped image frames, zellige pattern dividers, slow fades and a gentle parallax on the hero.
- Use high-quality royalty-free photos (Unsplash URLs): riad courtyard with fountain, rooftop terrace, rooms with Moroccan textiles, breakfast with msemen and mint tea.

SECTIONS
1. Hero: a full-width courtyard photo, the name, the tagline "Le calme de la médina, à deux pas de l'océan", and a "Réserver sur WhatsApp" button.
2. The riad: a short story, 3 highlights with icons (rooftop with ocean view, breakfast included, hammam).
3. Rooms: 4 room cards (Chambre Jasmin, Suite Oudaya, Chambre Safran, Suite Terrasse) with photo, capacity, size, and price per night in MAD (e.g. 750–1,600 MAD). Each card has a "Check availability" button.
4. Booking: a form with arrival date, departure date, number of guests and room. It calculates the number of nights and an estimated total. On submit, it opens WhatsApp (https://wa.me/212752050264) with a pre-filled message in the current language. No backend.
5. Gallery: 8 photos in a masonry grid with a lightbox (swipe on mobile).
6. Experiences: hammam, cooking class, surf lesson, medina walk, each with a small price.
7. Reviews: 3 short guest reviews, clearly labelled as sample reviews.
8. Location: an embedded Google Map of the Rabat medina, the fictional address, and "how to find us" tips (the riad is in a pedestrian street).
9. Footer: "© Riad Nakhla" and a small line: "Site de démonstration — établissement fictif. Réalisé par Remehdy", where "Remehdy" links to https://wa.me/212752050264.

EXTRAS
- A sticky header with links, the language switch and a "Réserver" button. A hamburger menu on phones.
- A floating WhatsApp button on phones.
- SEO title, meta description and Open Graph tags in French, plus schema.org LodgingBusiness structured data.
```

---

## 5. Fashion boutique: "Maison Lina"

```
Build a one-page demo website for "Maison Lina", a fictional boutique in Agdal, Rabat, selling modern caftans, djellabas and accessories. It is a portfolio demo made by the web studio Remehdy, so it must look like a real, high-end fashion site.

TECH
- Plain HTML, CSS and vanilla JavaScript only, ideally in a single index.html. No frameworks, no build step. It must deploy as-is to Cloudflare Pages.
- Mobile-first, flawless from 360px wide. Fast: lazy-load images, no heavy libraries.
- Accessible: semantic HTML, alt text, visible focus, buttons at least 44px tall, respect prefers-reduced-motion.

LANGUAGES
- French (default), Arabic and English, with a FR / ع / EN switch that changes text instantly without reloading. Arabic is right-to-left with the layout mirrored. Remember the choice in localStorage.
- Write natural copy in each language, not word-for-word translations.

LOOK
- Editorial and elegant, like a fashion magazine: ivory (#FAF6F0), black (#111111), emerald (#0F5C4D), gold (#C6A15B).
- Headings in Bodoni Moda or Playfair Display, body text in Inter, Arabic in Noto Kufi Arabic (Google Fonts).
- Large images, lots of white space, thin lines, slow image reveals on scroll, a subtle hover zoom on products.
- Use high-quality royalty-free fashion photos (Unsplash URLs): embroidered fabrics, caftans on hangers, jewellery, the boutique interior. Prefer fabric and detail shots over faces.

SECTIONS
1. Hero: a large photo, the name, the tagline "Le caftan, réinventé", and two buttons: "Voir la collection" and "Commander sur WhatsApp".
2. New collection: a product grid with filters (Tout, Caftans, Djellabas, Takchita, Accessoires). Each product has 2 photos (the second shows on hover), a name, a price in MAD (e.g. 1,200–6,500 MAD) and size chips (S, M, L, XL, Sur mesure).
3. Product quick view: clicking a product opens a panel with bigger photos, the description, the fabric, the sizes, and an "Order on WhatsApp" button that opens WhatsApp (https://wa.me/212752050264) with the product name, size and price pre-filled in the current language.
4. Made to measure: 3 steps (choose a fabric, take measurements in the boutique, fitting) with a "Book a fitting" button that opens WhatsApp.
5. Lookbook: a horizontal scrolling gallery of 6 photos.
6. Reviews: 3 short reviews, clearly labelled as sample reviews.
7. Visit us: opening hours (Monday to Saturday, 10:00–20:00) with an "Open now / Closed" badge in Morocco time, an embedded Google Map of Agdal, Rabat, a fictional address and an Instagram button.
8. Footer: "© Maison Lina" and a small line: "Site de démonstration — boutique fictive. Réalisé par Remehdy", where "Remehdy" links to https://wa.me/212752050264.

EXTRAS
- A sticky header with links, the language switch and a small "bag" icon showing how many products were added. The bag sends everything in one WhatsApp message.
- A floating WhatsApp button on phones.
- SEO title, meta description and Open Graph tags in French.
```