# Rooftop Cafe Website Template

A complete production-ready Next.js 14 website for rooftop cafes and restaurants.  
**Everything is controlled from the `.env` file — no code changes needed.**

---

## 🚀 Deploy a New Website in 5 Minutes

### Step 1 — Fork / Duplicate on GitHub
1. Push this repo to your GitHub account
2. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub

### Step 2 — Set Environment Variables on Vercel
1. In Vercel project → Settings → Environment Variables
2. Copy all variables from `.env.example`
3. Fill in your client's details
4. Deploy

### Step 3 — Done
Change the site name, phone, address, menu, images, colors — all from env.  
No code. No developer. Just fill and deploy.

---

## 🗂️ Pages

| Page | URL | Description |
|---|---|---|
| Home | `/` | Hero, stats, about, menu preview, events, testimonials |
| Menu | `/menu` | Full menu by category |
| Gallery | `/gallery` | Masonry photo gallery |
| Events | `/events` | Events & experiences |
| About | `/about` | Story, stats |
| Blog | `/blog` | Blog listing + single post |
| Contact | `/contact` | Address, hours, map, WhatsApp |
| Reservations | `/reservations` | WhatsApp booking |
| Offers | `/offers` | Current promotions |
| 404 | auto | Custom not-found page |
| Sitemap | `/sitemap.xml` | Auto-generated |
| Robots | `/robots.txt` | Auto-generated |
| LLMs | `/llms.txt` | AI assistant info |

---

## ⚙️ ENV Admin Panel Reference

| Variable | What It Controls |
|---|---|
| `NEXT_PUBLIC_SITE_NAME` | Restaurant name (shows everywhere) |
| `NEXT_PUBLIC_SITE_TAGLINE` | Tagline below name |
| `NEXT_PUBLIC_COLOR_PRIMARY` | Gold/brand color (hex) |
| `NEXT_PUBLIC_COLOR_BG` | Background color |
| `NEXT_PUBLIC_HERO_HEADLINE_1/2` | Hero big text |
| `NEXT_PUBLIC_HERO_IMAGE_1/2/3` | Hero slideshow images (URLs) |
| `NEXT_PUBLIC_MENU_ITEM1...20` | Menu items (pipe-separated) |
| `NEXT_PUBLIC_GALLERY_IMAGE1...12` | Gallery images |
| `NEXT_PUBLIC_EVENT1...6_*` | Events section |
| `NEXT_PUBLIC_TESTIMONIAL1...6_*` | Testimonials |
| `NEXT_PUBLIC_ANNOUNCEMENT_1/2/3` | Top announcement bar |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number (no +, no spaces) |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED` | Google Maps iframe src |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 ID |
| `NEXT_PUBLIC_SEO_*` | All SEO titles & descriptions |

### Menu Item Format
```
NAME|PRICE|DESCRIPTION|IMAGE_URL|CATEGORY|BADGE
```
Example:
```
Truffle Arancini|₹520|Crispy risotto balls with black truffle|https://...|Small Plates|Chef's Pick
```

### Gallery Image Format
```
IMAGE_URL|ALT_TEXT
```

---

## 🛠️ Local Development

```bash
npm install
cp .env.example .env.local
# Fill in .env.local with your details
npm run dev
# Open http://localhost:3000
```

---

## 📦 Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Google Fonts (Bebas Neue + Lora + DM Sans)
- next/image for optimized images
- Vercel deployment

---

## ✅ Vercel Deployment Checklist
- [ ] All env vars added in Vercel dashboard
- [ ] `NEXT_PUBLIC_SITE_URL` set to actual domain
- [ ] `NEXT_PUBLIC_GA_ID` added (or left blank)
- [ ] `NEXT_PUBLIC_GOOGLE_MAPS_EMBED` from Google Maps → Share → Embed
- [ ] WhatsApp number tested (no +, no spaces, include country code)
- [ ] Custom domain added in Vercel → Domains
- [ ] sitemap.xml submitted to Google Search Console
