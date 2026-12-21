# Changelog

Every version published to the live site gets a number. Each is tagged in git
(`v1`, `v2`, …), and the live page shows its number at the bottom of the footer.

## v36
- Support our work: the Donate button now opens the TAVOLO donation Google Form in a new
  tab (name, email, country, way to give, amount, message), instead of an email.
- Support our work: new MVola box for donors in Madagascar, with the official MVola
  logo and the association's number (034 29 872 09), in English and French.

## v34
- Support our work: "Write to us" now opens a new Gmail message to
  associationtavolo@gmail.com in a new tab (subject "Partnership with TAVOLO"), in English
  and French.
- Our impact: works like "What we do". As you scroll, the heading of the item in the
  middle of the screen turns red and the others stay dimmed.

## v33
- Contact and footer: the emojis are replaced by simple line icons (envelope, phone,
  chat bubble, map pin) drawn in the text colour.

## v32
- Contact: a small emoji before each contact (✉️ email, 📞 phone, 💬 WhatsApp, 📍 address).
- Footer: the association's email, associationtavolo@gmail.com.

## v31
- Partners: Centre ValBio removed until a partnership is formalised.

## v30
- News & events: the big slider photo is no longer cropped. Each photo is shown whole,
  at its own shape, with a soft blurred copy of it filling the space around. The slider
  photos no longer zoom with the parallax, so nothing is cut off at the edges.

## v29
Changes from Andrea Baden's review (email of 16 December 2026), supported by Randy Junge.
- Who we are: the association is described as a conservation association, with a new
  paragraph on the name (TAVOLO = "Tontolo Arovana, Volavolaina ho Lovainjafy", and a
  favourite food of Varecia). "Field sites" is now "field site": Mangevo, about 35 km
  south of Ranomafana village, in the southernmost parcel of Ranomafana National Park.
- Our impact: Infrastructure added first (primary school, lab in the RRLP house,
  equipment in Mahaliana).
- News & events: World Lemur Day now says 19 TAVOLO members took part. New school:
  Andrea's description (Columbus Zoo and Hunter College, two 30-student classrooms,
  storage room, latrine, nearly 100 students from five villages) and four new photos
  from Andrea (ribbon cutting, inside a classroom, veranda, side of the building).
  Resized for the web, location data removed.
- Support our work: its own section with a Donate button, the non-profit status,
  ways to give and funding priorities. The Donate button opens an email for now;
  point it at the donation page once the Columbus Zoo route is set up.
- Partners: Centre ValBio added (as a name, no logo yet).
- Join us: "the President of TAVOLO".
- Menu: a Donate link.

## v28
- Publishing: added a .nojekyll file. GitHub now copies the site as it is instead of
  running it through Jekyll, which the plain HTML site never needed. Builds are
  quicker and no longer fail when GitHub's metadata server has a brief outage
  (as happened once on 16 December 2026, run 49754133883).

## v27
- Photos: the morph intro is replaced by parallax. The big photos (Who we are,
  What we do, Our impact and the News & events sliders) drift more slowly than the
  page as you scroll, inside frames that keep their shape. Reduced motion keeps
  them still.

## v26
- Photos now morph in as you scroll to them: each starts as a soft, blurred rounded
  shape and grows into the full photo as it comes into focus (instead of the
  top-down wipe). Reduced motion still shows photos straight away.

## v25
- Language switch: the flags are now small images (assets/flags) instead of emoji,
  so they show on Windows too, where browsers draw flag emoji as letters.

## v24
- The footer shows the version as "V24" instead of "Version 24".
- Language switch: a flag beside each language (🇬🇧 EN, 🇫🇷 FR), stacked one above
  the other instead of side by side.

## v23
- Our impact: the dark olive-green background is gone; the section is now white with
  dark text, purple quote and light grey lines.
- What we do and Our impact: the lemur photo and the community work photo are plain,
  with square corners.

## v22
- Phones get the same experience as computers: the looping lemur video now plays in
  the hero on phones too (filling the hero behind the words), with the drifting mist,
  the slowly moving forest, and the "What we do" items lighting up as you read.
  Visitors who ask for reduced motion or data saving still get the still photo.
- The World Lemur Day parade thumbnail is framed on the Association TAVOLO sign.

## v21
- News & events, World Lemur Day: a third photo, the TAVOLO group in the parade
  beside the Association TAVOLO sign, in the slider and as a small photo under the stand,
  with a caption in English and French. Resized for the web, location data removed.

## v20
- Ready for Google: added robots.txt and sitemap.xml, a canonical link, robots,
  keywords, Open Graph and Twitter card tags, and more detail in the structured
  data (other names, description, area served).

## v19
- Style and script links carry the version number (styles.css?v=19 …), so browsers
  load the new files after each update instead of an old cached copy. Bump it with
  every release.

## v18
- Hero: a looping video of a black-and-white ruffed lemur (Varecia variegata) in the
  forest fades in on the right of the hero, its left edge melting into the forest photo. Free clip from Pixabay (Pixabay Content
  License), mirrored so the lemur sits on the right, played forward and back for a
  seamless 11-second loop, 1280 px, muted, about 0.6 MB. Phones, data-saver mode and
  reduced motion keep the still photo; the video pauses when scrolled away.

## v17
- News & events: instead of a pop-up, the big photo of each card is now a slider
  of all that card's photos, with arrows, swiping, a counter and captions.
  Clicking a small photo shows it in the big view (its caption turns red).

## v16
- News & events photos are clickable: each opens full screen, and you can swipe,
  scroll sideways, use the arrows or the keyboard to move through that card's
  photos, with captions and a counter. Esc or the × closes it. Works in French too.

## v15
- News & events: a second card, "A new school in Ambinanindranofotaka" (August 2026),
  with a description in English and French, the school seen from the path, and
  three smaller photos: the opening with the village, the classrooms and the building.
  Photos resized for the web, with their location data removed.

## v14
- Removed the lemur drawing from the hero.

## v13
- Join us: a red "Fill in the membership form" button (French: "Remplir le formulaire
  d’adhésion") opens the TAVOLO membership Google Form in a new tab. The form asks
  for name, phone/WhatsApp, email (optional), where you live, occupation or studies,
  why you want to join, and a confirmation of being 18 or older.

## v12
- A looping lemur in the hero: an original drawing of a black-and-white ruffed lemur
  on a branch (no outside artwork, so no copyright issue). It swings its tail,
  looks around, breathes and blinks; it holds still for visitors who turn off motion.
- Fireflies now only drift in the hero at the top of the page, not in
  "Our impact", Join us or the footer.

## v11
- Added Columbus Zoo red (#B2111B, from their logo) as an accent next to TAVOLO purple:
  Join us buttons, section labels, "What we do" numbers, event figures, the mission
  rule, menu underline, reading-progress line and a stripe above the footer.
- "Who we are" village photo: the arch frame is gone; the photo now fades in from
  its left edge into the page, and reveals from right to left.

## v10
- Fixed the phone layout: the "Who we are" village photo (the arch) had shrunk to
  nothing on phones. A broken rule had also kept "What we do", "Our impact",
  the event card and the Join section in squeezed columns on small screens.
  They now stack in one column again.
- On phones the village photo reveals with the same rounded corners it ends with.

## v9
- Fixed "start" → "starts" in the quote, page description and search data.
- Join us button stays visible (outlined) inside the purple Join section.
- Nothing is highlighted in the menu while you are at the top of the page.
- Alt text for the header emblem and the forest photo.
- Malagasy mission: "vondrono'olona" → "vondron'olona".
- Hero: one job. Removed the second "Association" and the big emblem; button is now "Support our work".
- World Lemur Day became "News & events", with a dated event card.
- New "Support our work" block with a partnership email, phone and WhatsApp.
- Partner logos in one grey, coloured on hover, linked to Hunter College and Columbus Zoo.
- Sharper hero photo (2000 px) with 800 and 1200 px versions for smaller screens.
- English / French language switch (remembers the choice).
- Fireflies drifting in the dark sections.

## v8
Always-visible navigation with a reading-progress line; swipeable links on phones; headings rise, lines draw; executive bureau and team section removed.

## v7
Larger text, readable mission, contrast fix in "What we do", lighter photos for phones, partner logo sizes, search-engine data.

## v6
Motion: drifting mist, photo reveals, counters, word-by-word quote, section highlight.

## v5
Lighter hero, emblem as on the flyer, less template styling, new favicon.

## v4
Rebrand to TAVOLO purple using the flyer, roll-up and presentation; partner logos; Malagasy mission.

## v3
Photos and a partners section.

## v2
Rewritten copy and layout.

## v1
First website.
