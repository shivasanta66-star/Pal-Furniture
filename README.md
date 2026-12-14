# Pal Furniture website

A static website for Pal Furniture, DNK, Paterkoti, Raighar, Kodovatta, Odisha.
Everything the website needs is in the **`site/`** folder:

```
site/
  index.html     the page
  style.css      colours, fonts, layout
  script.js      phone/WhatsApp number + small helpers
  images/        all photos (placeholders for now)
  favicon.svg    browser-tab icon
  robots.txt     for search engines
  sitemap.xml    for search engines
  _headers       Netlify caching/security settings
```

The original Claude Design files are kept in `project/` and `chats/` for reference only. The live site does not use them.

---

## What you need to replace

### 1. Phone and WhatsApp number (one place)
Open **`site/script.js`**. At the top is a block marked
`PHONE / WHATSAPP NUMBER: CHANGE IT HERE`:

```js
var CONFIG = {
  phone: '+919777741135',
  phoneDisplay: '097777 41135',
  whatsapp: '919777741135',
  whatsappDisplay: '097777 41135'
};
```

These are the shop's numbers from the Google Maps listing. Changing them here updates
every Call button, every WhatsApp button, and every number shown on the page.

- [ ] Confirm the number with the owner.
- [ ] Confirm WhatsApp uses the **same** number. If it doesn't, change `whatsapp` and `whatsappDisplay`.

The same number is also written in `index.html` as a backup for old phones with JavaScript
turned off. If the number changes, search `index.html` for `9777741135` and replace it there too.

### 2. Photos
Every image in `site/images/` is a placeholder drawing marked "Placeholder".
Replace each one with a real photo **using the exact same file name**. No code changes are needed.

| File | Size (approx.) | What to photograph |
|---|---|---|
| `hero.jpg` | 1200×900 | Best showroom / furniture shot. Also shown when the link is shared on WhatsApp |
| `category-beds.jpg` | 800×600 | Beds & headboards |
| `category-mattresses.jpg` | 800×600 | Mattresses |
| `category-sofas.jpg` | 800×600 | Sofas |
| `category-wardrobes.jpg` | 800×600 | Wardrobes |
| `category-dining.jpg` | 800×600 | Dining sets |
| `category-tables-chairs.jpg` | 800×600 | Tables & chairs |
| `gallery-1.jpg` | 1600×900 | Wide shot of the showroom (full-width photo behind the reviews) |
| `gallery-2.jpg` | 800×800 | Beds in the shop |
| `gallery-3.jpg` | 800×800 | Wardrobes in the shop |
| `gallery-4.jpg` | 800×800 | Dining sets in the shop |
| `gallery-5.jpg` | 800×800 | Sofas in the shop |
| `gallery-6.jpg` | 800×800 | Tables and chairs in the shop |
| `shop-front.jpg` | 1200×800 | Outside of the shop with the signboard |

Keep each photo under about 200 KB so the site loads fast on mobile data. Other shapes work
too, because photos are cropped to fit. If you want better descriptions for blind users and Google,
edit the `alt="..."` text next to each image in `index.html`.

### Product photos from Pixabay
The `category-*.jpg`, `hero.jpg` and `gallery-*.jpg` photos are free photos from Pixabay (free for commercial use, no credit needed).
They are examples, not photos of this shop, and the site says so under the Products and Gallery headings. When you swap in real photos, delete those two notes in `index.html` (search `photo-note`) and the words "(example photo)" in the alt texts.
Swap them for real shop photos when you have them.

| File | Pixabay page |
|---|---|
| `category-beds.jpg` | https://pixabay.com/photos/bedroom-bed-bedside-lamp-490779/ |
| `category-mattresses.jpg` | https://pixabay.com/photos/mattress-bed-pillow-sleep-relax-2489615/ |
| `category-sofas.jpg` | https://pixabay.com/photos/living-room-couch-interior-room-2732939/ |
| `category-wardrobes.jpg` | https://pixabay.com/photos/bedroom-bed-interior-house-8428516/ |
| `category-dining.jpg` | https://pixabay.com/photos/furniture-dining-table-dining-chairs-5058151/ |
| `category-tables-chairs.jpg` | https://pixabay.com/photos/desk-chair-interior-design-nordic-6185023/ |
| `hero.jpg` | https://pixabay.com/photos/interior-living-room-furniture-room-1961070/ |
| `gallery-1.jpg` | https://pixabay.com/photos/furniture-armchair-decor-5050719/ |
| `gallery-2.jpg` | https://pixabay.com/photos/bedroom-indoors-interior-design-bed-6577523/ |
| `gallery-3.jpg` | https://pixabay.com/photos/bed-bedroom-closet-furniture-lamp-1839184/ |
| `gallery-4.jpg` | https://pixabay.com/photos/dining-room-living-room-modern-3108037/ |
| `gallery-5.jpg` | https://pixabay.com/photos/real-estate-sofa-living-room-table-9053405/ |
| `gallery-6.jpg` | https://pixabay.com/photos/workplace-workspace-home-office-5517744/ |

### 3. Opening hours
The site says **"Open 24 hours"** (from Google Maps) which still needs to be confirmed with the owner.
If the hours are different, change them in `index.html` in these places:
- [ ] Top bar above the header and the line under the hero buttons: `Open 24 hours`
- [ ] "Why buy from Pal Furniture", point 03 (heading and sentence)
- [ ] Visit & contact section: **Hours**
- [ ] Footer: `Open 24 hours`
- [ ] In the `<head>`, the `openingHoursSpecification` block (`"opens": "00:00", "closes": "23:59"`), which Google reads

### 4. Address
The address comes from Google Maps: *DNK, Paterkoti, Raighar, Kodovatta, Odisha 764074*.
If it needs changing, edit it in `index.html` in the **Visit & contact** section, the **footer**,
the `<head>` description, and the `address` block of the schema in the `<head>`.

### 5. Details still to confirm or add
These are not shown on the website. They are notes inside `index.html`:
- [ ] Confirm the final product list
- [ ] Confirm the shop is open 24 hours
- [ ] Confirm the WhatsApp number
- [ ] Add the **Owner** name and **Established** year, if the owner wants them shown

Search `index.html` for `TO CONFIRM` and `TO ADD` to find them.

### 6. Website address (after you deploy)
The site uses the address **`https://pal-furniture.netlify.app/`**. Once you know the real one
(Netlify name or your own domain), replace that text in:
- [ ] `site/index.html` (canonical link, Open Graph tags, schema `url` and `image`)
- [ ] `site/robots.txt`
- [ ] `site/sitemap.xml`

### 7. Optional checks
- [ ] Odia tagline "ଉତ୍ତମ ମାନର ଆସବାବପତ୍ର, ଉଚିତ ଦାମରେ" was machine-translated. Ask a native speaker to check it. It appears twice in `index.html`, once in the hero and once in the footer.
- [ ] Map: it uses the official Google Maps embed for "PAL FURNITURE". To change it, in Google Maps go to Share → Embed a map, copy the `src="..."` link and paste it into the `<iframe>` in the Visit & contact section of `index.html`.

---

## Deploy on Netlify

**Option A: drag and drop (easiest)**
1. Log in at <https://app.netlify.com>.
2. Go to *Sites → Add new site → Deploy manually*.
3. Drag the **`site`** folder (not the whole project) onto the page.

**Option B: from GitHub (auto-updates when you push)**
1. *Add new site → Import an existing project →* pick this repository.
2. Leave the build command empty. `netlify.toml` already sets the publish folder to `site`.
3. Deploy.

No build step, no frameworks, no npm. The only outside files are the Google font and the Google Map.

## Preview on your computer
Open `site/index.html` in a browser. To test it exactly as Netlify serves it, run
`python3 -m http.server` inside `site/` and visit <http://localhost:8000>.
