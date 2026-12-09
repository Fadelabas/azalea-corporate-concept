# AZALEA Concept — Image Asset Manifest

This document is the brief for the photography team (Codex) who will prepare the final images for the AZALEA website concept. For each image it states the exact filename, where it is used on the site, the size and crop to deliver, the composition, the alt text, and the current licensing status of the temporary stand-in.

## Purpose

The site currently uses temporary, Unsplash-licensed stand-in photographs so that layouts can be reviewed. Each stand-in must be replaced with final photography before launch. Every replacement must keep the same filename and fit the composition rules below, so that no code changes are needed.

## Folder and format

- **Folder:** `public/images/` (masters). The social share image lives at the root of `public/` (see the optional section below).
- **Format:** WebP master, sRGB colour space, quality around 80.
- **Size:** deliver each master at the size listed for it in its section, or larger, with the same aspect ratio. The build never upscales.
- **Naming:** exact filename from this document. Lowercase kebab-case, `.webp` extension. The name without the extension is the key used in code (`<Img name="hero-home" />`) and in `src/content/image-manifest.json`.
- **Do not** rename files, add subfolders, or hand-edit anything under `public/images/r/`.

## Responsive pipeline

`npm run images` (also run automatically before `npm run dev` and `npm run build`):

1. Reads every master in `public/images/` (files starting with `og-` are skipped).
2. Writes responsive variants to `public/images/r/<name>-<width>.webp`, for widths 480, 828, 1280, 1920 and 2400, never wider than the master.
3. Regenerates `src/content/image-manifest.json` with `w`, `h`, `widths` and a small blurred preview for each master.

After delivering a new master, run `npm run images` and check that the `w` and `h` values in the manifest match the file. The manifest values listed below are the current stand-in dimensions.

## Licensing rules

1. Use only properly licensed or original imagery, with documented proof of licence or ownership.
2. Do not redistribute AZALEA's copyrighted photography (for example, photography taken from the AZALEA website or social channels) without written permission from AZALEA.
3. Generated or AI-created imagery must never be presented as real AZALEA employees, products, showrooms or customers.
4. Any image depicting a showroom or people stays labelled "Illustrative" on the site (`<StatusLabel status="illustrative" />` or the `illustrative` prop of `PageHero`) until real AZALEA photography is supplied and approved.
5. Keep a licence record for each master (source, photographer or agency, licence type, date). Record it in `docs/image-credits.json`.

## Shared photography direction

- Premium editorial, calm and uncluttered. Natural or warm window light; no harsh flash.
- Neutral palette: sand, paper, white, soft greys, warm wood. Blue or navy appears only in small props, if at all.
- Consistent set: the same light temperature and grading across all images, so pages look like one family.
- No logos, text, signage, packaging or visible third-party brands.
- Avoid stock clichés (handshakes, pointing at screens, posed "happy team" shots). People, where shown, are candid and natural.
- No heavy filters, vignettes or illustration effects on photographic images.

## Cropping rules (read before composing)

- **Full-width page heroes** (`PageHero`, tall variant, min-height 88–92 svh) use `object-fit: cover`. A 2:1 image on a phone shows only the central 40–50 % of its width, so the subject must sit in the **central third** horizontally. The title and a dark gradient sit at the bottom-left, so keep the bottom-left corner free of key detail.
- **Home hero** (desktop): copy is on the left and vertically centred over a left-to-right navy gradient. Keep the left part of the frame calm.
- **Home hero** (mobile): copy is anchored to the bottom over a bottom gradient. See the mobile composition in its section.
- **Portrait cards** (4:5, 3:4): crop from the centre. Keep the subject inside the central 80 % of the frame.
- **Square thumbnails** (Header menu, 1:1): a 4:5 master is cropped to its centre square. Keep the subject centred.

Note on collection detail heroes: each collection's portrait master (4:5) is also used as the full-width hero of its detail page. On a landscape screen only the middle band of the image is visible. Compose those masters with the subject in the middle 30–70 % of the height. A separate landscape crop for each collection hero would give a better result (see Known issues).

---

## Heroes (2:1 and 16:9)

### 1. `hero-home.webp`

- **Target directory:** `public/images/`
- **Pages & sections:** Home → hero (tablet and desktop, 768 px and up; priority image, loaded first)
- **Current master size:** 2400 × 1350 px
- **Aspect ratio:** 16:9
- **Desktop composition:** Interior living room with a sofa or seating group. Subject sits centre-right. Left 45 % of the frame is calm wall or negative space for the headline.
- **Mobile composition:** Not shown below 768 px; `hero-home-mobile` is used instead.
- **Subject positioning:** Sofa centred to centre-right (roughly 55–70 % across). Nothing important in the left 45 % or in the bottom-left corner.
- **Photography direction:** Natural window light, warm neutrals, minimal clutter, real materials (linen, wood, stone). Not a 3D render.
- **Alt text (EN):** "A calm, light-filled living room with a soft sofa and large windows" (from `src/content/home.ts`)
- **Licensing status:** Temporary, Unsplash License, photo by Spacejoy, https://unsplash.com/photos/white-and-brown-living-room-set-9M66C_w_ToM. Replace before launch.

### 2. `hero-home-mobile.webp`

- **Target directory:** `public/images/`
- **Pages & sections:** Home → hero (phones, below 768 px; priority)
- **Current master size:** 1080 × 1620 px
- **Aspect ratio:** 2:3 (portrait)
- **Desktop composition:** Not shown at 768 px and above.
- **Mobile composition:** The hero fills the screen height and the copy is anchored to the bottom over a bottom gradient. Keep the **top 35 %** calm and uncluttered (the header sits over it). Put the **subject in the middle band** (roughly 35–60 % of the height), above the copy block at the bottom. Keep the bottom 40 % visually quiet.
- **Subject positioning:** Seating or a room vignette in the middle band; the object-position is 50 % 60 %, so the image is slightly weighted towards the lower part.
- **Photography direction:** Same grade and light as `hero-home`. A portrait crop of the same kind of room.
- **Alt text (EN):** "A calm, light-filled living room with a soft sofa and large windows" (same as `hero-home`)
- **Licensing status:** Temporary, Unsplash License, photo by Roberto Nickson, https://unsplash.com/photos/gray-padded-chaise-couch-beside-window-rEJxpBskj3Q. Replace before launch.

### 3. `hero-about.webp`

- **Target directory:** `public/images/`
- **Pages & sections:** About → page hero (labelled illustrative); Home → intro image (about two-thirds of the width on tablet and desktop); Header → "About" mega-menu thumbnail (4:3 crop, decorative); Electronics collection page → "In context" gallery
- **Current master size:** 2400 × 1200 px
- **Aspect ratio:** 2:1
- **Desktop composition:** Open-plan kitchen or dining area with large windows and natural light. Subject (the dining area and windows) centred.
- **Mobile composition:** The About hero shows a central vertical slice. Keep the dining table and windows in the centre third. The Header thumbnail (4:3) keeps the centre.
- **Subject positioning:** Central third. Keep the bottom-left corner free.
- **Photography direction:** Bright, airy, architectural; natural daylight; warm neutral surfaces.
- **Alt text (EN):** About hero: "A bright, welcoming living space with natural light" (`about.hero`). Home intro: "An open-plan interior with natural light and refined architectural lines" (`home.intro`).
- **Licensing status:** Temporary, Unsplash License, photo by Caroline Badran, https://unsplash.com/photos/modern-kitchen-and-dining-area-with-large-windows-8FIqK2J7jSc. Replace before launch.

### 4. `hero-story.webp`

- **Target directory:** `public/images/`
- **Pages & sections:** Our Story → page hero (labelled illustrative); Heating & comfort collection page → "In context" gallery
- **Current master size:** 2400 × 1200 px
- **Aspect ratio:** 2:1
- **Desktop composition:** A heritage-feel interior: carved or panelled wood, a warm textile, or a family table. Refined and timeless, to suit "fifty years of furnishing Lebanese homes".
- **Mobile composition:** Central vertical slice. Keep the main detail in the centre third.
- **Subject positioning:** Central third. Keep the bottom-left corner free for the title.
- **Photography direction:** Warm, heritage-leaning, low-contrast; natural light; no antiques that could be read as an AZALEA archive unless AZALEA supplies them (see `corporate-story.webp`).
- **Alt text (EN):** "A warm family living room" (`about.story.hero`). Alt text updated to describe the current stand-in; rewrite it for the final photograph.
- **Licensing status:** Temporary, Unsplash License, photo by Andrew V, https://unsplash.com/photos/ornate-dark-wood-paneling-with-intricate-carvings-cb8On_PMYSE. Replace before launch.

### 5. `hero-showrooms.webp`

- **Target directory:** `public/images/`
- **Pages & sections:** Showrooms → page hero (labelled illustrative); Showrooms → Jal Al Bahr showroom card (and site showroom data, `src/content/site.ts`)
- **Current master size:** 2400 × 1200 px
- **Aspect ratio:** 2:1
- **Desktop composition:** A bright showroom interior with styled furniture and a clear floor line. Subject centred.
- **Mobile composition:** Central vertical slice. Keep the styled furniture in the centre third.
- **Subject positioning:** Central third; bottom-left free.
- **Photography direction:** Real AZALEA showroom photography when supplied. Until then, an illustrative interior only; labelled illustrative. Bright daylight, no shopper faces.
- **Alt text (EN):** "A bright showroom interior with styled furniture and soft daylight" (`showrooms-page.hero`)
- **Licensing status:** Temporary, Unsplash License, photo by Armand Khoury, https://unsplash.com/photos/a-room-with-a-bed-and-a-desk-with-a-computer-on-it-cGpQM-snU20. Replace before launch. The current stand-in is a bedroom with a desk and does not match the alt text.

### 6. `hero-collections.webp`

- **Target directory:** `public/images/`
- **Pages & sections:** Collections → page hero; "Shop online" band background (`ShopOnlineBand`, on Home, About and Collections; decorative); Furniture and Carpets & rugs collection pages → "In context" gallery
- **Current master size:** 2400 × 1200 px
- **Aspect ratio:** 2:1
- **Desktop composition:** A styled living or dining space with furniture, a rug and warm natural light, as the Collections page alt describes. Subject centred and wide.
- **Mobile composition:** Central vertical slice; keep the main furniture group in the centre third.
- **Subject positioning:** Central third; bottom-left free.
- **Photography direction:** Editorial interior, warm daylight, a rug visible on the floor to show the range.
- **Alt text (EN):** "A styled living space with furniture, a rug and warm natural light" (`collections-page.hero`). The `ShopOnlineBand` image is decorative (alt="").
- **Licensing status:** Temporary, Unsplash License, photo by Clay Banks, https://unsplash.com/photos/dining-room-with-large-windows-overlooking-autumn-trees-yJ97mWnHTVE. Replace before launch. The current stand-in shows a dining room rather than a living space with a rug, so the alt text does not match it.

### 7. `hero-careers.webp`

- **Target directory:** `public/images/`
- **Pages & sections:** Careers → page hero (labelled illustrative); Home → careers band (`BusinessCareers`)
- **Current master size:** 2400 × 1200 px
- **Aspect ratio:** 2:1
- **Desktop composition:** A small group at a table in a bright workspace. Subject centred.
- **Mobile composition:** Central vertical slice; keep the group in the centre third.
- **Subject positioning:** Central third; bottom-left free.
- **Photography direction:** Candid, natural, not posed. Shows people, so it must stay labelled illustrative until real AZALEA team photography is supplied.
- **Alt text (EN):** Careers: "A team gathered around a table in a bright workspace" (`careers.hero`). Home careers band: "A team collaborating in a bright workspace" (`home.careers`).
- **Licensing status:** Temporary, Unsplash License, photo by Sable Flow, https://unsplash.com/photos/people-in-sunlit-office-workspace-meeting-KHpjeuaWOec. Replace before launch.

### 8. `business-partnerships.webp`

- **Target directory:** `public/images/`
- **Pages & sections:** Business → page hero (labelled illustrative); Home → business band (`BusinessCareers`, half width on desktop); Services → "Corporate & bulk orders" card (proposed; decorative)
- **Current master size:** 2400 × 1200 px
- **Aspect ratio:** 2:1
- **Desktop composition:** A meeting table with chairs in a bright, modern room. No identifiable clients.
- **Mobile composition:** Central vertical slice; keep the table in the centre third.
- **Subject positioning:** Central third; bottom-left free.
- **Photography direction:** Clean, professional hospitality or office setting. Suitable for hotels, offices and projects. No people required.
- **Alt text (EN):** Business hero: "A modern business meeting around a table in a bright office" (`business.hero`). Home band: "A refined, modern meeting space" (`home.business`).
- **Licensing status:** Temporary, Unsplash License, photo by S O C I A L . C U T, https://unsplash.com/photos/brown-wooden-9-piece-office-table-and-chairs-1RT4txDDAbM. Replace before launch.

---

## Collections (4:5 portrait masters)

Each collection has one portrait master. It appears as: a portrait card on the Collections page and the Home collections showcase; an 80 px square thumbnail in the Header "Collections" mega-menu; a 3:4 card in the Showrooms "In store" section; the full-width page hero of its detail page; and as an "In context" gallery image on other detail pages. All card uses are decorative (`alt=""`). The detail page hero uses the alt text "Illustrative image for the {Collection name}" (`collectionDetailPage.imageAlt`).

Shared composition for the 4:5 collection masters:

- **Aspect ratio:** 4:5 (portrait). Current size 1600 × 2000 px.
- **Desktop and card composition:** One product group, shot in a styled room, centred, with the product clearly identifiable. Leave breathing room on all sides.
- **Detail page hero (full width):** keep the product in the middle 30–70 % of the height and centred horizontally.
- **Photography direction:** Editorial, natural light, neutral palette, consistent with the other collection shots.
- **Current stand-ins** are Unsplash photographs and must be replaced before launch.

### 9. `furniture.webp`

- **Pages & sections:** Collections → Furniture card; Home → collections showcase; Header → Collections mega-menu thumbnail; Showrooms → "In store" card; Services → "Customizable furniture" card (decorative); Furniture collection page → hero; "In context" gallery on Electronics and Home décor pages.
- **Current master size:** 1600 × 2000 px. **Aspect ratio:** 4:5.
- **Subject:** Ready-made and customizable seating or a dining/bedroom set. Show one piece clearly, ideally with a fabric option visible.
- **Mobile composition:** Same as the card rules above.
- **Alt text (EN):** Cards: decorative. Detail hero: "Illustrative image for the Furniture".
- **Licensing status:** Temporary, Unsplash License, photo by Alina Bondar, https://unsplash.com/photos/a-light-colored-armchair-with-a-cushion-on-wooden-floor-7mmmEkyk0aQ. Replace before launch.

### 10. `home-appliances.webp`

- **Pages & sections:** Collections → Home appliances card; Home → collections showcase; Header → Collections thumbnail; Showrooms → "In store" card; Home appliances collection page → hero; "In context" gallery on the Kitchen page.
- **Current master size:** 1600 × 2000 px. **Aspect ratio:** 4:5.
- **Subject:** Large and small home appliances (washing machine, refrigerator, cooker) in a real, styled home. Show the appliances clearly, not as a product catalogue shot.
- **Photography direction:** Clean, modern, warm light. Do not show third-party brand logos on appliances; if a brand is unavoidable, the photo must not be used on the site.
- **Alt text (EN):** Cards: decorative. Detail hero: "Illustrative image for the Home appliances".
- **Licensing status:** Temporary, Unsplash License, photo by Aleksandra Dementeva, https://unsplash.com/photos/modern-bathroom-with-washing-machine-sink-and-decorative-vase-RPaLRqQiBxk. Replace before launch.

### 11. `kitchen.webp`

- **Pages & sections:** Collections → Kitchen card; Home → collections showcase; Header → Collections thumbnail; Showrooms → "In store" card; Kitchen collection page → hero; "In context" gallery on the Home appliances page.
- **Current master size:** 1600 × 2000 px. **Aspect ratio:** 4:5.
- **Subject:** A kitchen with warm family character (the copy describes the kitchen as the heart of the Lebanese home). Show a table or counter with the space for gathering.
- **Photography direction:** Warm, generous, uncluttered. Natural light.
- **Alt text (EN):** Cards: decorative. Detail hero: "Illustrative image for the Kitchen".
- **Licensing status:** Temporary, Unsplash License, photo by Franco Debartolo, https://unsplash.com/photos/modern-kitchen-with-marble-accents-and-yellow-pillows--xU5Fdu-sb8. Replace before launch.

### 12. `electronics.webp`

- **Pages & sections:** Collections → Electronics card; Home → collections showcase; Header → Collections thumbnail; Showrooms → "In store" card; Services → "Online shopping" card (decorative); Electronics collection page → hero.
- **Current master size:** 1600 × 2000 px. **Aspect ratio:** 4:5.
- **Subject:** A television and entertainment area in a living room. Show the screen with a media unit, not a product close-up.
- **Photography direction:** Calm, natural light, no glare or visible third-party logos on the screen.
- **Alt text (EN):** Cards: decorative. Detail hero: "Illustrative image for the Electronics".
- **Licensing status:** Temporary, Unsplash License, photo by Prydumano Design, https://unsplash.com/photos/a-living-room-with-a-large-television-on-a-wall-AL9YkVEHc3U. Replace before launch.

### 13. `outdoor-living.webp`

- **Pages & sections:** Collections → Outdoor living card; Home → collections showcase; Header → Collections thumbnail; Showrooms → "In store" card; Outdoor living collection page → hero; News → "Outdoor living season at our showrooms" (sample story card); "In context" gallery on the Outdoor living page is `news-2` and `experience`.
- **Current master size:** 1600 × 2000 px. **Aspect ratio:** 4:5.
- **Subject:** A terrace or garden with lounge seating, a dining set or a swing. Natural greenery.
- **Photography direction:** Daylight, relaxed, premium resort feel. No people required.
- **Alt text (EN):** News card: "A stylish terrace with outdoor lounge furniture" (`news.outdoor`). Collection cards: decorative. Detail hero: "Illustrative image for the Outdoor living".
- **Licensing status:** Temporary, Unsplash License, photo by Alef Morais, https://unsplash.com/photos/a-beautiful-patio-with-seating-and-a-swing-GGx0rUwnSPk. Replace before launch.

### 14. `home-decor.webp`

- **Pages & sections:** Collections → Home décor card; Home → intro detail image (one-third width, tablet and desktop); About → intro image (two-thirds column, mobile to desktop); Header → Collections thumbnail; Showrooms → "In store" card; Home décor collection page → hero; "In context" gallery on the Carpets & rugs page.
- **Current master size:** 1600 × 2000 px. **Aspect ratio:** 4:5.
- **Subject:** Decorative objects, books and accessories on a shelf or a styled table. Not a single object close-up.
- **Photography direction:** Curated, neutral and warm; natural light.
- **Alt text (EN):** Home intro detail: "Styled décor details on a shelf" (`home.intro.detailAlt`). Cards: decorative. Detail hero: "Illustrative image for the Home décor". The About intro uses `about.intro.imageAlt` ("A styled interior with refined furniture and soft light") for the same photo. Keep that alt text for the About intro.
- **Licensing status:** Temporary, Unsplash License, photo by Aleksandra Dementeva, https://unsplash.com/photos/wooden-shelves-display-decorative-items-and-books-ShJTbyeGJdY. Replace before launch.

### 15. `carpets-rugs.webp`

- **Pages & sections:** Collections → Carpets & rugs card; Home → collections showcase; Header → Collections thumbnail; Showrooms → "In store" card; Carpets & rugs collection page → hero.
- **Current master size:** 1600 × 2000 px. **Aspect ratio:** 4:5.
- **Subject:** A rug or carpet shown in a room, with furniture on it to show scale.
- **Photography direction:** Textures visible, natural light, warm neutral palette. Avoid saturated colour clashes.
- **Alt text (EN):** Cards: decorative. Detail hero: "Illustrative image for the Carpets & rugs".
- **Licensing status:** Temporary, Unsplash License, photo by Good Days Digital, https://unsplash.com/photos/teal-2-seat-couch-and-red-area-rug-Vra_DPrrBlE. Replace before launch.

### 16. `heating-comfort.webp`

- **Pages & sections:** Collections → Heating & comfort card; Home → collections showcase; Header → Collections thumbnail; Showrooms → "In store" card; Heating & comfort collection page → hero; News → "Preparing your home for winter" (featured story, 4:3 on desktop).
- **Current master size:** 1600 × 2000 px. **Aspect ratio:** 4:5.
- **Subject:** A warm living space with a fireplace, heater or comfort product, with soft textiles.
- **Photography direction:** Cosy, warm light, seasonal feel but not overly festive.
- **Alt text (EN):** News featured story: "A warm, cosy living space with a heater and soft textiles" (`news.winter`). Cards: decorative. Detail hero: "Illustrative image for the Heating & comfort".
- **Licensing status:** Temporary, Unsplash License, photo by Clay Banks, https://unsplash.com/photos/brown-and-white-fireplace-with-fireplace-R4Kz9SNajR8. Replace before launch.

---

## Services, experience and showrooms

### 17. `experience.webp`

- **Pages & sections:** Home → "Retail experience" image (`ExperienceStory`, about 45 % width on desktop; labelled illustrative); Values → page hero (labelled illustrative); Story → "Retail experience" image (decorative); Services → "After-sales guidance" card (proposed); Furniture, Kitchen, Outdoor living and Heating & comfort collection pages → "In context" gallery.
- **Current master size:** 2000 × 1500 px. **Aspect ratio:** 4:3.
- **Desktop composition:** Friends or a family sharing a relaxed meal at a dining table. Subject centred; room for the headline on the page hero.
- **Mobile composition:** The 4:3 image keeps its centre on phones. Keep people in the centre 60 %.
- **Subject positioning:** Centre. Faces are not required; if people are shown, the image stays labelled illustrative.
- **Photography direction:** Candid, warm, natural light. Not posed.
- **Alt text (EN):** Home: "Friends sharing a relaxed meal around a dining table at home" (`home.experience`). Values hero: "A calm, welcoming home interior" (`about.values.hero`).
- **Licensing status:** Temporary, Unsplash License, photo by Tyson, https://unsplash.com/photos/boy-and-girl-eating-on-table-GkE1i7Q4Xgc. Replace before launch.

### 18. `showroom-interior.webp`

- **Pages & sections:** Home → showrooms section (`ShowroomsSection`, 58 % width; labelled illustrative); Showrooms → Cascada Mall (flagship) card; Business → "Why AZALEA" image (labelled illustrative); Our Story → "Today" image pair (labelled illustrative); Services → "Showroom consultation" card (proposed).
- **Current master size:** 2000 × 1500 px. **Aspect ratio:** 4:3.
- **Desktop composition:** A furnished showroom floor with clear aisles and layered furniture, shot wide. Subject centred.
- **Mobile composition:** Centre 60 % of the frame; keep no key objects at the edges.
- **Subject positioning:** Centre; furniture in the middle third.
- **Photography direction:** Real AZALEA showroom photography when supplied. Until then, an illustrative, clearly generic showroom, labelled illustrative. No shopper faces; no visible signage.
- **Alt text (EN):** Home showrooms: "Illustrative furniture showroom interior" (`home.showrooms`). Showrooms flagship: "{Name}, {area}" (generated from the showroom data). Story: "Illustrative furniture showroom interior" (`about.story`). Business: "A refined showroom interior with layered furniture and soft lighting" (`business.why`).
- **Licensing status:** Temporary, Unsplash License, photo by Albero Furniture Bratislava, https://unsplash.com/photos/a-living-room-filled-with-lots-of-furniture-hFO2AyjevFc. Replace before launch. The stand-in is a living room, not a showroom; it must stay labelled illustrative.

### 19. `showroom-exterior.webp`

- **Pages & sections:** Showrooms → Baalbeck Highway card; Our Story → "Today" detail image (labelled illustrative); site showroom data (`src/content/site.ts`).
- **Current master size:** 2000 × 1500 px. **Aspect ratio:** 4:3.
- **Desktop composition:** Exterior of a showroom building: façade with a clear entrance and large glazing. Subject centred.
- **Mobile composition:** Centre 60 %; keep the entrance in the centre third.
- **Subject positioning:** Centre; daylight.
- **Photography direction:** Real AZALEA exterior when supplied. Until then, an illustrative building, labelled illustrative. No readable signage or third-party logos.
- **Alt text (EN):** Showroom card: "{Name}, {area}" (generated). Story detail: "Illustrative showroom exterior" (`about.story.detailAlt`).
- **Licensing status:** Temporary, Unsplash License, photo by Willem Chan, https://unsplash.com/photos/a-very-tall-building-with-a-lot-of-windows-B89spiYpOGs. Replace before launch.

### 20. `customer-service.webp`

- **Pages & sections:** Contact → page hero (labelled illustrative); Services → "Phone online sales" card; Values → sticky image in the values list (decorative; not labelled — see Known issues).
- **Current master size:** 1600 × 1200 px. **Aspect ratio:** 4:3.
- **Desktop composition:** A friendly customer service desk or advisor station in a bright retail space. Subject centred.
- **Mobile composition:** Centre 60 %; on the Contact hero keep the desk in the centre third.
- **Subject positioning:** Centre; bottom-left free on the hero.
- **Photography direction:** Warm, welcoming, not staged. If a person is shown, the image stays labelled illustrative.
- **Alt text (EN):** Contact hero: "A friendly customer service desk in a bright retail space" (`contact.hero`). Cards: decorative.
- **Licensing status:** Temporary, Unsplash License, photo by Kelly Sikkema, https://unsplash.com/photos/a-person-sitting-at-a-table-working-on-a-project-38Pkx1dnyQU. Replace before launch.

### 21. `delivery-service.webp`

- **Pages & sections:** Services → page hero (labelled illustrative); Services → "Delivery" card; News → "Behind the scenes: delivery and installation" card (sample story).
- **Current master size:** 1600 × 1200 px. **Aspect ratio:** 4:3.
- **Desktop composition:** A delivery team carrying a sofa or furniture into a bright home. Subject centred, the piece clearly visible.
- **Mobile composition:** Centre 60 %; keep the team and the furniture in the centre third.
- **Subject positioning:** Centre. Show care (wrapping, carrying) rather than vehicles with logos.
- **Photography direction:** Candid, natural, not posed. People shown, so the image stays labelled illustrative until real AZALEA delivery photography is supplied.
- **Alt text (EN):** Services hero: "A delivery team carrying furniture into a bright home" (`services.hero`). News: "A delivery team carrying a sofa into a home" (`news.delivery`).
- **Licensing status:** Temporary, Unsplash License, photo by Steve Lieman, https://unsplash.com/photos/a-group-of-people-working-on-a-horse-5EwVJPJli-M. Replace before launch. The current stand-in shows people with a horse and does not match the alt text.

### 22. `installation-service.webp`

- **Pages & sections:** Home → services section (`ServicesSection`, about 40 % width on desktop; labelled illustrative); About → "Retail experience" image (no illustrative label; see Known issues); Services → "Installation & final setup" card; Appliances collection page → "In context" gallery.
- **Current master size:** 1600 × 1200 px. **Aspect ratio:** 4:3.
- **Desktop composition:** A technician installing or setting up a home appliance, with care and tools visible. Subject centred.
- **Mobile composition:** Centre 60 %; keep the hands and the appliance in the centre third.
- **Subject positioning:** Centre; clean background.
- **Photography direction:** Professional, calm, respectful. Show the work, not a close-up of a phone. If a person is shown, the image stays labelled illustrative.
- **Alt text (EN):** Home services: "A technician carefully installing a home appliance" (`home.services`). About: "A technician installing a home appliance with care" (`about.experience`).
- **Licensing status:** Temporary, Unsplash License, photo by Samsung Memory, https://unsplash.com/photos/a-person-using-a-phone-h9Zxc4d1Ahc. Replace before launch. The current stand-in shows a person with a phone and does not match the alt text.

### 23. `careers-team.webp`

- **Pages & sections:** Careers → "Our culture" section (`CultureSection`; labelled illustrative; 4:5 on phones, 4:3 on small tablets, 5:6 on desktop).
- **Current master size:** 1600 × 1200 px. **Aspect ratio:** 4:3 (cropped to 4:5 and 5:6 on other breakpoints).
- **Desktop composition:** Colleagues collaborating in a bright office. Subject centred; work visible.
- **Mobile composition:** The 4:5 crop cuts the sides, so keep the group in the centre 60 % of the width.
- **Subject positioning:** Centre.
- **Photography direction:** Candid, diverse, natural. Shows people, so it stays labelled illustrative until real AZALEA team photography is supplied.
- **Alt text (EN):** "Colleagues collaborating in a bright office" (`careers.culture`).
- **Licensing status:** Temporary, Unsplash License, photo by Vitaly Gariev, https://unsplash.com/photos/diverse-group-of-people-in-a-modern-office-meeting-5V6KbvRcnV8. Replace before launch.

---

## News (8:5 sample story images)

All three News images are sample-story images. The sample copy states that no verified news exists yet. Each image is 1600 × 1000 px (aspect ratio 8:5), and the cards show them at 3:2 and 4:3.

### 24. `news-1.webp`

- **Pages & sections:** News → page hero (labelled illustrative; uses the alt text of the sixth story); News → "A closer look at a new décor collection" (sample story card); Home décor collection page → "In context" gallery.
- **Current master size:** 1600 × 1000 px. **Aspect ratio:** 8:5.
- **Desktop composition:** A curated arrangement of home décor on a shelf or table. Subject centred.
- **Mobile composition:** Crops to 3:2 on cards; keep the main arrangement in the centre.
- **Subject positioning:** Centre.
- **Photography direction:** Editorial, neutral, warm light.
- **Alt text (EN):** "A curated arrangement of home décor on a shelf" (`news.collection`).
- **Licensing status:** Temporary, Unsplash License, photo by Chloe Bolton, https://unsplash.com/photos/ceramic-vases-on-wooden-surface-R0qthXq3jec. Replace before launch. The manifest notes describe the stand-in as ceramic vases on a wooden surface.

### 25. `news-2.webp`

- **Pages & sections:** News → "Celebrating the seasons with our community" (sample story card); Outdoor living collection page → "In context" gallery.
- **Current master size:** 1600 × 1000 px. **Aspect ratio:** 8:5.
- **Desktop composition:** A group sharing a warm moment (for example, a lounge or gathering). Subject centred.
- **Mobile composition:** Crops to 3:2; keep people in the centre 60 %.
- **Subject positioning:** Centre.
- **Photography direction:** Warm, genuine, not posed. People shown, so the card stays labelled as a sample story; add the illustrative label if the image is not real AZALEA photography.
- **Alt text (EN):** "A group of people sharing a warm moment together" (`news.community`).
- **Licensing status:** Temporary, Unsplash License, photo by Barney Goodman, https://unsplash.com/photos/elegant-outdoor-lounge-under-a-white-gazebo-by-a-pool-PTeZhmhR9Qg. Replace before launch.

### 26. `news-3.webp`

- **Pages & sections:** News → "Company update: a sample announcement" (sample story card).
- **Current master size:** 1600 × 1000 px. **Aspect ratio:** 8:5.
- **Desktop composition:** A team gathered around a table in discussion. Subject centred.
- **Mobile composition:** Crops to 3:2; keep the table and people in the centre 60 %.
- **Subject positioning:** Centre.
- **Photography direction:** Candid, professional, natural light. People shown, so label it illustrative until real AZALEA photography is supplied.
- **Alt text (EN):** "A team gathered around a table in discussion" (`news.team`).
- **Licensing status:** Temporary, Unsplash License, photo by Clay Banks, https://unsplash.com/photos/a-cozy-living-room-with-a-sofa-and-armchair-KL_xnnjbRgs. Replace before launch. Note: the manifest notes describe a cosy living room, which does not match the alt text.

---

## Optional and not yet created

### `og-image.jpg` (social share image)

- **Target directory:** `public/` (root; not under `public/images/`). It is skipped by the responsive pipeline (file names starting with `og-`), so it is used as-is.
- **Used in:** `src/lib/seo.ts` as the default `og:image` for every page (social link previews).
- **Size:** 1200 × 630 px, JPG.
- **Composition:** Safe text area in the centre for the concept title, or a hero-style interior with the brand name area kept clear. Keep key content inside the central 1000 × 500 px, because platforms crop the edges.
- **Alt/text:** Social cards do not use alt text; the title and description come from each page's metadata.
- **Licensing status:** **To be produced.** Must be original, or from a licence that allows social use. Do not use any photograph that depicts a real AZALEA employee, product or showroom without permission.
- **Status:** Not yet created.

### `corporate-story.webp` (optional, Our Story)

- **Target directory:** `public/images/`
- **Intended use:** Our Story page hero, as an archival or heritage photograph tied to NEW Home (established 1970) and AZALEA. This image is not referenced in the code yet; it would replace `hero-story` on the Our Story page once wired.
- **Size:** 2400 × 1200 px (2:1), WebP, sRGB.
- **Composition:** Archival or heritage photograph with the subject centred and the bottom-left free for the title.
- **Alt text (EN):** To be written with the approved photograph.
- **Licensing status:** Requires company-supplied photography. AZALEA must provide the image and confirm rights to use it. Until then, `hero-story` remains the stand-in.
- **Status:** Not supplied.

---

## Known issues

1. **Stand-in alt text.** On 2026-12-09 the alt text for the stand-ins `hero-story`, `hero-showrooms`, `hero-collections`, `news-2` and `news-3` was rewritten to describe the photo actually shown. When the final photography is delivered, rewrite each alt text (EN and AR) to describe the new image. The other stand-ins (`delivery-service`, `installation-service` and the rest) match their alt text.
2. **Portrait masters used as full-width heroes.** The eight 4:5 collection masters are the page heroes of their detail pages. Compose them as described above, or supply a 2400 × 1200 landscape crop per collection (this would need a code change to add the names).
3. **Illustrative labels.** Images depicting showrooms or people must carry the illustrative label. Current code labels most of them, but these are not labelled in the code as far as the usage review shows: `experience` (Story page image), `customer-service` (Values page sticky image), `installation-service` (About page image), and `news-2` and `news-3` (News story cards). Add the label, or supply real AZALEA photography.

## Delivery checklist

- [ ] Filenames exactly match the table (lowercase kebab-case, `.webp`).
- [ ] Each master is WebP, sRGB, quality around 80, at the listed size or larger, with the same aspect ratio.
- [ ] Composition respects the subject positioning rules for its section (central third for 2:1 heroes; centre 60 % for 4:3 cards; centre band for collection hero masters).
- [ ] No logos, readable signage, text, watermarks or visible third-party brands.
- [ ] Any image showing a showroom or people is labelled illustrative in the code, or is real, approved AZALEA photography.
- [ ] Alt text reviewed against the final image (update `src/content/*.ts` if the new photo changes the scene).
- [ ] Licence record added to `docs/image-credits.json` (source, photographer or agency, licence type, date). Replace-before-launch entries removed.
- [ ] `npm run images` run; manifest `w` and `h` values match the delivered files.
- [ ] `npm run build` passes and the pages were checked at phone and desktop widths.
- [ ] `og-image.jpg` produced at 1200 × 630 and placed at the root of `public/`.

## Status summary

| File | Status | Notes |
|---|---|---|
| `hero-home.webp` | Temporary (Unsplash) | Replace; 3D-style stand-in |
| `hero-home-mobile.webp` | Temporary (Unsplash) | Replace |
| `hero-about.webp` | Temporary (Unsplash) | Replace |
| `hero-story.webp` | Temporary (Unsplash) | Replace; does not match alt text |
| `hero-showrooms.webp` | Temporary (Unsplash) | Replace; labelled illustrative; does not match alt text |
| `hero-collections.webp` | Temporary (Unsplash) | Replace; does not match alt text |
| `hero-careers.webp` | Temporary (Unsplash) | Replace; shows people, keep illustrative |
| `business-partnerships.webp` | Temporary (Unsplash) | Replace |
| `furniture.webp` | Temporary (Unsplash) | Replace |
| `home-appliances.webp` | Temporary (Unsplash) | Replace |
| `kitchen.webp` | Temporary (Unsplash) | Replace |
| `electronics.webp` | Temporary (Unsplash) | Replace |
| `outdoor-living.webp` | Temporary (Unsplash) | Replace |
| `home-decor.webp` | Temporary (Unsplash) | Replace |
| `carpets-rugs.webp` | Temporary (Unsplash) | Replace |
| `heating-comfort.webp` | Temporary (Unsplash) | Replace |
| `experience.webp` | Temporary (Unsplash) | Replace; shows people, label gap on Story page |
| `showroom-interior.webp` | Temporary (Unsplash) | Replace with real showroom photography or keep illustrative |
| `showroom-exterior.webp` | Temporary (Unsplash) | Replace with real exterior or keep illustrative |
| `customer-service.webp` | Temporary (Unsplash) | Replace; label gap on Values page |
| `delivery-service.webp` | Temporary (Unsplash) | Replace; does not match alt text |
| `installation-service.webp` | Temporary (Unsplash) | Replace; does not match alt text; label gap on About page |
| `careers-team.webp` | Temporary (Unsplash) | Replace; shows people, keep illustrative |
| `news-1.webp` | Temporary (Unsplash) | Replace |
| `news-2.webp` | Temporary (Unsplash) | Replace; shows people, label gap on News cards |
| `news-3.webp` | Temporary (Unsplash) | Replace; does not match alt text; label gap on News cards |
| `og-image.jpg` | To be produced | 1200 × 630, root of `public/`; not yet created |
| `corporate-story.webp` | Optional, requires company photography | 2400 × 1200; not referenced in code yet |
