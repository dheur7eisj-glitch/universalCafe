# Universal Café & Restaurant — Website

> **Production-quality website** for Universal Café & Restaurant, Jharoda Kalan, New Delhi.  
> Chinese & North Indian cuisine | Dine-in · Takeaway · Home Delivery | Open 10 AM–9 PM

---

## ⚡ Quick Deployment Checklist

Complete these steps **before going live**:

- [ ] **Phone numbers** — Replace all `+91-XXXXXXXXXX` in `js/config.js` and `index.html`
- [ ] **WhatsApp number** — Update `whatsapp: "91XXXXXXXXXX"` in `js/config.js`
- [ ] **Menu prices** — Open `pages/admin.html` → enter all prices → download `menu.json` → replace `data/menu.json`
- [ ] **Google Maps** — Replace embed URL in `index.html` (`#contact` section) and `js/config.js`
- [ ] **Photos** — Add real food/restaurant photos to `assets/images/` (WebP, 800×600px)
- [ ] **Hero image** — Replace `assets/images/hero-bg.webp` (1920×1080px recommended)
- [ ] **GA4 ID** — Replace `G-XXXXXXXXXX` in `js/config.js` with your real Measurement ID
- [ ] **Domain** — Replace `https://universalcafe.in` in `js/config.js`, `sitemap.xml`, `index.html`
- [ ] **Social links** — Update all social URLs in `js/config.js`
- [ ] **Reviews** — Replace `REVIEWS_DATA` array in `js/main.js` with real customer reviews
- [ ] **Years in business** — Update the `5+` badge in About section of `index.html`
- [ ] **Email** — Replace `info@universalcafe.in` throughout
- [ ] **Legal** — Have a professional review `pages/privacy.html` and `pages/terms.html`
- [ ] **Submit sitemap** — Add sitemap URL to Google Search Console after deployment

---

## 📁 Project Structure

```
universal-cafe/
├── index.html                  # Home page (all sections)
├── css/
│   └── style.css               # Complete stylesheet
├── js/
│   ├── config.js               # 🔧 MASTER CONFIG — edit this first
│   ├── main.js                 # All functionality (menu, cart, gallery…)
│   └── admin.js                # Menu admin panel logic
├── data/
│   └── menu.json               # Menu data (edit via admin panel)
├── pages/
│   ├── admin.html              # Menu admin panel
│   ├── privacy.html            # Privacy Policy
│   ├── terms.html              # Terms of Service
│   └── blog-butter-chicken-secret.html   # Blog post template
├── assets/
│   ├── images/
│   │   └── placeholder.svg     # Replace all with real photos
│   └── icons/
│       ├── logo.svg            # Primary logo (3 variants via CSS)
│       └── favicon.svg         # Browser favicon
├── sitemap.xml                 # SEO sitemap
├── robots.txt                  # Search engine directives
└── README.md                   # This file
```

---

## 🚀 GitHub Pages Deployment

### Method 1: GitHub.com Web Interface (Easiest)

1. **Create repository**  
   Go to [github.com/new](https://github.com/new) → Name it `universal-cafe` → Public → Create

2. **Upload files**  
   On your repository page → click **"uploading an existing file"** →  
   Drag the entire `universal-cafe/` folder contents → Commit changes

3. **Enable GitHub Pages**  
   Settings → Pages → Source: **Deploy from a branch** → Branch: `main` → Folder: `/ (root)` → Save

4. **Your site is live at:**  
   `https://YOUR-GITHUB-USERNAME.github.io/universal-cafe/`

5. **Custom domain** (optional)  
   Settings → Pages → Custom domain → Enter `universalcafe.in` →  
   Update DNS at your registrar: Add CNAME record pointing to `YOUR-USERNAME.github.io`

---

### Method 2: Git Command Line

```bash
# Clone or init
git init universal-cafe
cd universal-cafe

# Copy all files here, then:
git add .
git commit -m "Initial commit: Universal Café website"

# Create GitHub repo first, then:
git remote add origin https://github.com/YOUR-USERNAME/universal-cafe.git
git branch -M main
git push -u origin main

# Enable Pages via GitHub Settings (as above)
```

### Update the site after changes

```bash
git add .
git commit -m "Update: menu prices and photos"
git push
# Site updates in ~60 seconds
```

---

## 🍽 Updating the Menu

### Via Admin Panel (Recommended)
1. Open `pages/admin.html` in your browser (works locally or on the live site)
2. Enter prices for all items
3. Add/edit any items
4. Click **Save & Download menu.json**
5. Replace the file at `data/menu.json`
6. Commit and push to GitHub

### Direct JSON Edit
Edit `data/menu.json` directly. Structure:
```json
{
  "categories": [
    {
      "id": "starters",
      "name": "Starters",
      "items": [
        {
          "id": "s01",
          "name": "Veg Spring Roll",
          "price": 120,       ← Add your actual price here
          "veg": true,
          "desc": "Crispy rolls…"
        }
      ]
    }
  ]
}
```

---

## 📸 Image Guidelines

| Image | Location | Size | Format |
|-------|----------|------|--------|
| Hero background | `assets/images/hero-bg.webp` | 1920×1080px | WebP |
| About restaurant | `assets/images/about-restaurant.webp` | 800×600px | WebP |
| Food photos | `assets/images/food-1.webp` to `food-8.webp` | 800×600px | WebP |
| Blog post images | `assets/images/blog-1.webp` etc. | 1200×630px | WebP |
| OG/Social share | `assets/images/og-image.webp` | 1200×630px | WebP |
| Restaurant interior | `assets/images/restaurant-interior.webp` | 800×600px | WebP |

**Convert to WebP:**
- Online: [squoosh.app](https://squoosh.app)
- Mac: `sips -s format webp input.jpg --out output.webp`
- Windows: Use [WebP Converter](https://developers.google.com/speed/webp/download)

---

## 📊 Google Analytics 4 Setup

1. Go to [analytics.google.com](https://analytics.google.com)
2. Create account → Create property → Web
3. Enter your website URL → Get **Measurement ID** (format: `G-XXXXXXXXXX`)
4. Open `js/config.js` → Replace `ga4Id: "G-XXXXXXXXXX"` with your ID
5. Redeploy — analytics will start collecting data

---

## 🗺 Google Maps Embed

1. Go to [maps.google.com](https://maps.google.com)
2. Search for your restaurant or exact address
3. Click **Share** → **Embed a map** → Copy the `<iframe>` src URL
4. In `index.html`, find the `<iframe>` in the `#contact` section
5. Replace the `src="..."` attribute with your copied URL
6. Also update `mapsEmbedUrl` in `js/config.js`

---

## 📞 WhatsApp Ordering Setup

1. Open `js/config.js`
2. Set `whatsapp: "91XXXXXXXXXX"` — your WhatsApp Business number  
   (Country code + number, no + sign or spaces, e.g. `"919876543210"`)
3. Test: click "Order via WhatsApp" button and verify the message format

**To customize the order message template:**  
Edit `waOrderPrefix` in `js/config.js`

---

## 🔒 Securing the Admin Panel

The admin panel at `pages/admin.html` is a public URL in this static setup.  
**For production security**, choose one of:

**Option A: Rename the file** (minimal)  
Rename `admin.html` to something obscure like `admin-uc2024-panel.html`

**Option B: GitHub repository private** (recommended)  
Make your GitHub repository **Private** — the site still works publicly on GitHub Pages but the source code is protected.

**Option C: Simple JS password** (basic)  
Add to the top of `admin.html`:
```html
<script>
  if (prompt('Enter admin password:') !== 'YourSecretPassword') {
    window.location.href = '../';
  }
</script>
```

**Option D: Proper backend** (best for production)  
Use a simple Node.js/PHP backend with session authentication.

---

## 📝 Adding a New Blog Post

1. Copy `pages/blog-butter-chicken-secret.html` → rename to `pages/blog-YOUR-SLUG.html`
2. Update the `<title>`, `<meta name="description">`, and `<h1>` tags
3. Replace the hero image `src` with your blog post image
4. Write your content in the `<article>` section
5. Add the new post to `BLOG_POSTS` array in `js/main.js`:
```javascript
{
  id: 4,
  title: "Your New Post Title",
  excerpt: "Short description for the blog card…",
  category: "Food Culture",
  date: "2024-02-01",
  readTime: "5 min",
  slug: "your-new-slug",
  img: "assets/images/blog-4.webp"
}
```
6. Add to `sitemap.xml`

---

## ♿ Accessibility Features

- Semantic HTML5 landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`, `<article>`)
- ARIA labels on all interactive elements
- Skip to content link
- Focus-visible outlines (3px gold ring)
- Color contrast: all text pairs meet WCAG 2.1 AA
- Screen reader only content via `.sr-only`
- `prefers-reduced-motion` media query (disables animations)
- `alt` text on all images
- Keyboard-navigable gallery lightbox (Escape, Arrow keys)
- Modal focus trapping

---

## ⚡ Performance

| Optimization | Implementation |
|---|---|
| Critical CSS | Inlined in `<head>` |
| JS deferred | All `<script>` tags have `defer` |
| Images lazy-loaded | `loading="lazy"` + IntersectionObserver |
| Google Fonts | `preconnect` + `display=swap` |
| Semantic HTML | Minimizes rendering work |
| CSS variables | Single source of truth, no duplication |
| Reduced motion | Respects user OS preference |

**To run Lighthouse:**
1. Open Chrome DevTools → Lighthouse tab
2. Check: Performance, Accessibility, Best Practices, SEO
3. Target: ≥ 90 on all metrics after adding real images

---

## 🛠 Owner Verification Checklist

All items marked `[OWNER VERIFY]` in the code:

| File | Item to verify |
|------|---------------|
| `js/config.js` | Phone numbers (2), WhatsApp, email, website URL, GPS coordinates, PIN code, social links, GA4 ID, Maps embed URL |
| `index.html` | Phone in nav CTA, phone in hero info bar, phone in footer WhatsApp link, about badge years, review count & rating, Maps embed src, social hrefs in footer |
| `js/main.js` | REVIEWS_DATA — replace with real reviews; aggregateRating ratingValue and reviewCount |
| `data/menu.json` | All prices (currently set to 0) |
| `pages/admin.html` | Deploy to server first |
| `pages/privacy.html` | Full address, email, data retention duration, last updated date |
| `pages/terms.html` | Full address, email, service area, delivery time, min order, payment methods |
| `sitemap.xml` | All domain URLs |
| `robots.txt` | Domain URL in Sitemap directive |

---

## 📱 Tested Layouts

- ✅ Mobile: 320px – 768px (stacked, hamburger nav)
- ✅ Tablet: 768px – 1024px (2-column grids)
- ✅ Desktop: 1024px+ (full layout)

---

## 📦 Dependencies

Zero npm dependencies for production.  
Everything uses vanilla HTML/CSS/JS.

Optional additions for enhanced features:
- **[jsPDF](https://cdnjs.com/libraries/jspdf)** — for PDF menu generation
- **[Marked.js](https://marked.js.org/)** — for Markdown blog posts
- **[Formspree](https://formspree.io/)** — for contact form backend (free tier available)

---

## 🆘 Support

For technical issues with this website template, refer to:
- [GitHub Pages docs](https://docs.github.com/en/pages)
- [Google Search Console](https://search.google.com/search-console) for SEO
- [PageSpeed Insights](https://pagespeed.web.dev) for performance checks

---

*Built with ❤️ for Universal Café & Restaurant, Jharoda Kalan, New Delhi.*
