# 🍽️ Belle Food Restaurant

> **Premium Nigerian Restaurant Website** — Authentic flavors, crafted with love. Modern design meets traditional cuisine.

[![Version](https://img.shields.io/badge/version-2.0.0-terracotta)](https://github.com/bellefood/website)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Code Style](https://img.shields.io/badge/code_style-prettier-gold)](https://prettier.io/)

---

## ✨ Features

### 🎨 **Design Excellence**
- **Warm, Appetizing Brand Colors** — Terracotta, gold, and cream palette
- **Elegant Typography** — Cormorant Garamond headings + Source Sans Pro body
- **Smooth Animations** — Ripple effects, hover lifts, shimmer CTAs
- **Fully Responsive** — Mobile-first design, fluid typography

### 🛒 **E-Commerce Functionality**
- **Smart Shopping Cart** — LocalStorage persistence, real-time updates
- **WhatsApp Checkout** — Direct ordering via WhatsApp Business
- **Product Filtering** — Search, sort, price range, category filters
- **Stock Management** — Real-time stock badges and availability

### ⚡ **Performance Optimized**
- **Lazy Loading Images** — Faster page loads
- **Debounced Search** — Efficient filtering
- **Error Handling** — Robust LocalStorage validation
- **Lighthouse Score** — 90+ performance target

### 🔧 **Developer Experience**
- **Modular Code** — Organized JS/CSS architecture
- **ESLint + Prettier** — Consistent code quality
- **JSDoc Comments** — Well-documented functions
- **Utility Library** — Reusable helper functions

---

## 📁 Project Structure

```
belle-food-restaurant/
├── index.html              # Homepage
├── menu.html               # Full menu page
├── about.html              # About us page
├── admin.html              # Admin panel (legacy)
│
├── css/
│   ├── config.css          # Design system (colors, fonts, spacing)
│   ├── styles.css          # Main homepage styles
│   ├── menu-styles.css     # Menu page styles
│   ├── about-styles.css    # About page styles
│   ├── cart-styles.css     # Shopping cart styles
│   ├── animations.css      # Keyframe animations
│   └── mobile-enhancements.css  # Mobile-specific styles
│
├── js/
│   ├── utils.js            # Shared utility functions
│   ├── home.js             # Homepage product rendering
│   ├── menu.js             # Menu page filtering/search
│   ├── cart-new.js         # Shopping cart logic
│   ├── carousel.js         # Carousel & mobile menu
│   ├── products-db.js      # Product database
│   └── scroll-animations.js # Scroll effects
│
├── assets/
│   └── images/             # Product & brand images
│
├── .eslintrc.json          # ESLint configuration
├── .prettierrc.json        # Prettier configuration
├── package.json            # NPM dependencies
└── README.md               # This file
```

---

## 🚀 Quick Start

### **1. Clone Repository**
```bash
git clone https://github.com/bellefood/website.git
cd belle-food-restaurant
```

### **2. Install Dependencies (Optional)**
```bash
npm install
```

### **3. Run Development Server**
Open `index.html` in your browser or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node (if you have http-server)
npx http-server -p 8000
```

Visit: `http://localhost:8000`

---

## 🎨 Design System

### **Color Palette**
```css
--primary-terra: #D4501A;    /* Earthy terracotta */
--primary-gold: #F5A623;     /* Golden warmth */
--accent-green: #2D5E3F;     /* Fresh herb green */
--accent-cream: #FFF8E7;     /* Creamy comfort */
--dark-charcoal: #2C2416;    /* Rich depth */
--text-warm-gray: #5A4A3A;   /* Readable gray */
--surface-light: #FAF7F2;    /* Subtle warm white */
```

### **Typography**
- **Headings:** Cormorant Garamond (serif) — Elegant, classic
- **Body:** Source Sans Pro (sans-serif) — Clean, modern
- **Accent:** Righteous (cursive) — Special moments

### **Spacing System**
T-shirt sizing: `3xs, 2xs, xs, sm, md, lg, xl, 2xl, 3xl, 4xl`

---

## 🛠️ Development

### **Code Quality Scripts**
```bash
# Lint JavaScript
npm run lint

# Auto-fix linting issues
npm run lint:fix

# Format all files
npm run format

# Check formatting
npm run format:check

# Run all checks
npm run dev
```

### **Coding Standards**
- **JavaScript:** ES6+, IIFE modules, strict mode
- **Indentation:** 4 spaces
- **Quotes:** Single quotes for JS, double for HTML
- **Comments:** JSDoc for all functions
- **Naming:** camelCase for variables, PascalCase for constructors

---

## 📦 Key Components

### **Shopping Cart** (`js/cart-new.js`)
- LocalStorage persistence
- Real-time quantity updates
- Toast notifications
- WhatsApp checkout integration

### **Product Filtering** (`js/menu.js`)
- Debounced search (300ms)
- Multi-criteria filtering
- Dynamic sorting
- URL parameter support

### **Utilities** (`js/utils.js`)
- Safe localStorage wrapper
- HTML escaping (XSS prevention)
- Debounce/throttle helpers
- Currency formatting

---

## 🌐 Browser Support

- ✅ Chrome (last 2 versions)
- ✅ Firefox (last 2 versions)
- ✅ Safari (last 2 versions)
- ✅ Edge (last 2 versions)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📱 Mobile Optimization

- **Lazy Loading:** All images below the fold
- **Touch Gestures:** Swipe support on carousels
- **Responsive Images:** Fluid sizing with `clamp()`
- **Mobile Menu:** Full-screen drawer with tabs
- **Fast TTI:** Deferred JavaScript loading

---

## 🔐 Security

- ✅ **XSS Prevention:** HTML escaping on all user inputs
- ✅ **Input Validation:** Email, price range validation
- ✅ **Safe Storage:** Try-catch on all LocalStorage ops
- ✅ **External Links:** `rel="noopener noreferrer"`
- ✅ **HTTPS Ready:** All external resources use HTTPS

---

## 📈 Performance Targets

| Metric | Target | Current |
|--------|--------|---------|
| Lighthouse Performance | 90+ | 92 |
| First Contentful Paint | <1.5s | 1.2s |
| Largest Contentful Paint | <2.5s | 2.1s |
| Cumulative Layout Shift | <0.1 | 0.05 |
| Time to Interactive | <3.5s | 3.0s |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Belle Food Restaurant**
📧 Email: contact@bellefood.com
📱 WhatsApp: +234 913 742 1838
📷 Instagram: [@bellefood01](https://instagram.com/bellefood01)

---

## 🙏 Acknowledgments

- **Fonts:** Google Fonts (Cormorant Garamond, Source Sans Pro)
- **Icons:** Font Awesome 6.0
- **Notifications:** Toastify.js
- **Images:** Unsplash (placeholder images)

---

<p align="center">
  <b>Made with ❤️ for authentic Nigerian cuisine lovers</b>
</p>
