Pictures for the site go in this folder, with these exact names (JPG format).

PROJECT CARDS (also used in the hero showreel)
  restaurant.jpg   -> Restaurant
  salon.jpg        -> Beauty salon
  dental.jpg       -> Dental clinic
  riad.jpg         -> Riad & guest house
  boutique.jpg     -> Fashion boutique
  Portrait, 1024 x 1536 px. The centre is kept if it gets cropped.

HERO BACKGROUND (full-screen photos that fade one into another at the top of the page)
  loop-1.jpg, loop-2.jpg, loop-3.jpg ... up to loop-8.jpg
  Size: 1920 x 1080 px (16:9, landscape), JPG quality ~80, 250-400 KB each.
  Keep the main subject in the CENTRE: phones crop the sides away.
  No text or logos in the photos (a dark layer goes on top for the headline).
  After adding them, set LOOP_MAX in assets/main.js to how many you added (e.g. 4).
  While it is 0, the top of the page shows the plain midnight background with particles.
Weight: keep each under about 300 KB. Image generators usually give 2 MB PNGs:
convert them to JPG first (e.g. https://squoosh.app, MozJPEG, quality 80).
If a file is missing, the site skips it or shows a gold placeholder, so nothing breaks.
Demo links are set in DEMOS at the top of assets/main.js.