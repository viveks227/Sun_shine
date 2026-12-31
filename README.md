# 🌻 Sun_Shine | The Sunflower Website

> **Bloom in Every Moment 🌻**

**Sun_Shine** is a sunflower-inspired static website built around the idea of the **Sunflower Theory** — the belief that every person is like a sunflower, meant to face the light, stand tall, grow, and spread positivity.

🌐 **Live Site:** [https://viveks227.github.io/Sun_shine/](https://viveks227.github.io/Sun_shine/)

---

## 🌻 Sunflower Theory

A sunflower naturally turns toward light. In the same way, Sun_Shine represents looking toward positivity, growing through every moment, and bringing warmth into the lives of others.

- 🌻 Facing the light
- ☀️ Choosing positivity
- 🌱 Growing through every moment
- 💛 Spreading happiness
- 🌸 Appreciating the beauty of nature

> *"Every person is like a sunflower — meant to face the light, stand tall, and spread positivity."*

---

## ✨ Features

- 🌻 **Sunflower Theory** themed landing page with hero video (`preload="metadata"` + poster fallback)
- 🌸 **Flower Gallery / Botanical Section** (`flower-section/flower.html`) with curated flower varieties
- 💐 **Product Storefront** (`product-section/product.html`) with bouquets, hampers, plants, and cart badge counter
- 🖼️ **Expandable Gallery Cards** with interactive preview toggles
- 📩 **Contact & Newsletter Forms** with client-side validation (CSP-ready `addEventListener` handlers)
- 🔐 **Login / Register / Forgot Password UI** (`login/login.html` with `noindex, nofollow`)
- 📱 **Responsive Design** built with HTML5, CSS3, Bootstrap 5, and Font Awesome
- ⚡ **Performance Optimized** with `loading="lazy"` / `loading="eager"`, `decoding="async"`, `fetchpriority="high"` on critical assets, and `defer` script loading
- 🔍 **SEO Ready** with `robots.txt`, `sitemap.xml` (including image sitemap), Open Graph/Twitter meta tags, and Google Search Console verification
- 🔒 **Security Hardened** with CSP-ready JavaScript (no inline `onclick`/`onsubmit` handlers), `SECURITY.md`, root `.gitignore`, and `Front-end/vercel.json` security/caching headers

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla ES5/ES6)
- Bootstrap 5
- Font Awesome
- Git & GitHub
- GitHub Actions / GitHub Pages
- Vercel-ready configuration (`Front-end/vercel.json`)

---

## 📂 Project Structure

```text
Sun_shine/
│
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages deployment (deploys ./Front-end)
│
├── Front-end/
│   ├── index.html              # Homepage
│   ├── style.css               # Main stylesheet
│   ├── script.js               # Interactive UI, form validation & cart logic
│   ├── robots.txt              # Search engine crawl rules
│   ├── sitemap.xml             # XML + image sitemap
│   ├── vercel.json             # Security & caching headers for Vercel
│   ├── .gitignore
│   │
│   ├── flower-section/
│   │   ├── flower.html         # Botanical flower guide & varieties
│   │   └── flower.css
│   │
│   ├── product-section/
│   │   ├── product.html        # Flower bouquets, combos & gifts
│   │   ├── product.css
│   │   └── product-img/
│   │
│   ├── login/
│   │   ├── login.html          # Login, Register & Forgot Password UI
│   │   ├── login.css
│   │   └── login.js
│   │
│   ├── flower-img/             # Flower collection images
│   └── image/                  # Brand logo, hero video & contact media
│
├── .gitignore                  # Root ignore rules (secrets, keys, OS files)
├── LICENSE
├── README.md
└── SECURITY.md                 # Security policy & reporting instructions
```

---

## 🚀 Running Locally

No build step is required. Open `Front-end/index.html` directly in your browser, or serve `Front-end/` locally:

```bash
cd Front-end
python -m http.server 8080
```

Then visit `http://localhost:8080`.

---

## 🌐 Deployment

### GitHub Pages (Configured)
- Automatic deployment is set up in `.github/workflows/deploy.yml`, which publishes the `./Front-end` folder on pushes to `main`.

### Vercel (Ready)
1. Import the repository in Vercel.
2. Set **Root Directory** to `Front-end`.
3. Leave the Build Command empty (static site).
4. `Front-end/vercel.json` will automatically apply security headers (CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) and asset caching rules.

> **Note:** If moving to a custom domain or Vercel URL as your primary site, update `canonical`, `og:url`, `robots.txt`, and `sitemap.xml` to match the primary URL.

---

## 🔒 Security

See [SECURITY.md](SECURITY.md) for security practices and how to report a vulnerability.
