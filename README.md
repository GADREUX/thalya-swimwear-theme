# ThalyaSwimWear — Shopify Theme

> *"You can't always go to Brasil — but you can wear it."*

A premium Shopify 2.0 theme built for **ThalyaSwimWear**, a Brazilian swimwear brand born from the heat, soul, and body of Rio de Janeiro.

---

## ✦ Features

### 🌗 Dark / Light Mode (Rio Day & Night)
- **Light Mode**: Bright, warm — Rio's beaches, sun, and sand
- **Dark Mode**: Moody, cinematic — Rio at night, Lapa at 2am, Arpoador at dusk
- Toggle in the header (sun/moon switch)
- Separate images for each mode on hero and sections
- Persists across sessions via `localStorage`
- Supports system preference auto-detection

### 🎨 Brand Identity
- **Azure Blue** `#448aa6` — The ocean, the sky
- **Light Orange / Sand** `#f6dbae` — Warm skin, golden hour
- **Dark Grey** `#1b1b1b` — The night, the contrast
- **Medium Green** `#07854b` — The Tijuca, the palms

### 📐 Typography
- **Headings**: Cormorant Garamond — elegant, editorial
- **Body**: Montserrat — clean, modern
- Wide letter-spacing for luxury feel

### 🛒 E-Commerce
- AJAX Add to Cart with slide-out drawer
- Product gallery with thumbnail navigation
- Variant selector with visual options
- Quick Add from collection pages
- Sort & filter on collection pages

### ✨ Sections Available
| Section | Description |
|---------|-------------|
| **Hero Banner** | Full-screen with separate day/night images |
| **Text Marquee** | Scrolling brand slogans ticker |
| **Featured Collection** | Product grid with hover effects |
| **Image with Text** | Split-screen storytelling |
| **Rich Text** | Quotes and narrative content |
| **Collection List** | Visual collection cards |
| **Testimonials** | Customer reviews slider |
| **Newsletter** | Email signup with on-brand copy |

### 🎭 Animations
- Scroll-reveal on all sections
- Smooth hero fade-in
- Product card hover zoom + secondary image
- Marquee infinite scroll
- Header glass morphism on scroll

---

## 📂 Theme Structure

```
thalya-swimwear-theme/
├── assets/
│   ├── base.css          # All styles with CSS custom properties
│   └── theme.js          # All JavaScript functionality
├── config/
│   ├── settings_schema.json   # Theme customizer settings
│   └── settings_data.json     # Default values
├── layout/
│   └── theme.liquid      # Main layout wrapper
├── locales/
│   ├── en.default.json   # English
│   └── pt-BR.json        # Portuguese (Brazil)
├── sections/
│   ├── header.liquid
│   ├── footer.liquid
│   ├── hero-banner.liquid
│   ├── featured-collection.liquid
│   ├── image-with-text.liquid
│   ├── rich-text.liquid
│   ├── newsletter.liquid
│   ├── marquee.liquid
│   ├── collection-list.liquid
│   ├── testimonials.liquid
│   ├── main-product.liquid
│   ├── main-collection.liquid
│   ├── main-cart.liquid
│   ├── main-page.liquid
│   ├── main-blog.liquid
│   ├── main-article.liquid
│   ├── main-search.liquid
│   ├── main-404.liquid
│   ├── main-list-collections.liquid
│   ├── header-group.json
│   └── footer-group.json
├── snippets/
│   └── cart-drawer.liquid
├── templates/
│   ├── index.json
│   ├── product.json
│   ├── collection.json
│   ├── list-collections.json
│   ├── cart.json
│   ├── page.json
│   ├── blog.json
│   ├── article.json
│   ├── search.json
│   └── 404.json
└── README.md
```

---

## 🚀 How to Deploy

### Option 1: GitHub + Shopify
1. Push this repo to GitHub
2. In Shopify Admin → **Online Store → Themes**
3. Click **Add Theme → Connect from GitHub**
4. Select the repository
5. The theme will auto-sync with your GitHub repo

### Option 2: Shopify CLI
```bash
npm install -g @shopify/cli
shopify theme push --store=thalyaswimwear
```

### Option 3: ZIP Upload
1. Zip the entire theme folder
2. Shopify Admin → **Online Store → Themes → Add Theme → Upload ZIP**

---

## 🖼️ Adding Your Images

After deploying, go to **Customize** in the Shopify theme editor:

1. **Hero Banner**: Upload your Rio daytime photo for "Light Mode Image" and Rio nighttime photo for "Dark Mode Image"
2. **Image with Text sections**: Upload corresponding day/night images
3. **Collection images**: Add through Products → Collections in Shopify Admin
4. **Logo**: Upload in Header settings

---

## 💡 Brand Copy (from Rebranding Document)

### Slogans
- "You can't always go to Brasil — but you can wear it."
- "Brasil looks better on you."
- "Escape to Brasil — anytime."

### Tone
- Sensorial, not symbolic
- Portuguese as seduction, not information
- Sell belonging, not exotism
- Intentional imperfection as luxury

---

*thalyaswimwear.com*
