# 🍽️ Belle Food Restaurant

A modern, responsive restaurant website featuring Nigerian cuisine with a premium mobile-first experience.

## ✨ Features

- 🎨 **Modern UI/UX** - Clean, professional design with smooth animations
- 📱 **Mobile-Optimized** - 2-column grid layout, bottom sheets, and app-like interactions
- 🛒 **Shopping Cart** - Full cart functionality with local storage
- 📋 **Dynamic Menu** - Searchable, filterable product catalog
- 💳 **WhatsApp Checkout** - Direct ordering via WhatsApp
- 👨‍💼 **Admin Panel** - Manage products, inventory, and pricing
- ⚡ **Fast & Lightweight** - Pure HTML/CSS/JS, no frameworks

## 🚀 Live Demo

[View Live Site](#) *(Add your Vercel URL here after deployment)*

## 📸 Screenshots

### Desktop
- Modern hero section with gradient background
- Product carousel and category showcase
- Responsive navigation

### Mobile
- 2-column product grid
- Sticky bottom cart bar
- Bottom sheet modals
- Quick view product details

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Styling:** Custom CSS with CSS Variables
- **Storage:** LocalStorage for cart and products
- **Deployment:** Vercel
- **Version Control:** Git/GitHub

## 📦 Project Structure

```
food-restaurant/
├── index.html              # Homepage
├── menu.html               # Menu/Products page
├── admin.html              # Admin dashboard
├── config.css              # CSS variables & configuration
├── styles.css              # Main styles
├── menu-styles.css         # Menu page styles
├── mobile-enhancements.css # Mobile-specific styles
├── cart.js                 # Shopping cart logic
├── menu.js                 # Menu page logic
├── carousel.js             # Carousel functionality
├── mobile-interactions.js  # Mobile gestures & interactions
├── products-db.js          # Product database
├── admin.js                # Admin panel logic
├── vercel.json             # Vercel configuration
└── README.md               # This file
```

## 🚀 Deployment Instructions

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Belle Food Restaurant"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/belle-food-restaurant.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Done! Your site is live

### Manual Deployment

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   cd "food restrurant"
   vercel
   ```

3. Follow the prompts and your site will be deployed

## 🎯 Features Overview

### Homepage (`index.html`)
- Hero section with call-to-action
- Featured products carousel
- Product tabs (Best Sellers, Featured, Sale)
- Category showcase
- Footer with social links

### Menu Page (`menu.html`)
- Full product catalog
- Category filters
- Search functionality
- Price range filter
- Sort options
- Mobile filter bottom sheet

### Admin Panel (`admin.html`)
- Add/Edit/Delete products
- Manage inventory
- Update pricing
- Stock management
- Product images

### Mobile Enhancements
- **2-Column Grid Layout** - Compact, efficient product display
- **Bottom Sheet Modals** - Native app-like filters and quick view
- **Sticky Cart Bar** - Always visible cart with total
- **Quick View** - Tap product to see details without navigation
- **Smooth Animations** - 60fps transitions and gestures
- **Touch Optimized** - Large tap targets, swipe gestures

## 📱 Mobile Features

1. **Product Quick View**
   - Tap any product card
   - View image, details, and price
   - Adjust quantity inline
   - Add to cart instantly

2. **Sticky Cart Bar**
   - Shows item count and total
   - Tap to open full cart
   - Auto-updates on changes

3. **Filter Bottom Sheet**
   - Floating filter button
   - Slide-up filter panel
   - Swipe down to close

4. **Responsive Grid**
   - 2 columns on mobile
   - Compact card sizing
   - Clean typography

## 🎨 Customization

### Colors
Edit `config.css` to change the color scheme:
```css
--primary-red: #FF4B2B;
--primary-orange: #FF8E53;
--dark-brown: #7A3E1E;
```

### Products
Add/edit products in `products-db.js` or use the admin panel.

### Contact Info
Update WhatsApp number in:
- `index.html` (line 381)
- `menu.html` (line 294)
- Mobile menu drawer

## 📞 Contact Integration

The site uses WhatsApp for order processing:
- Replace `2349137421838` with your WhatsApp number
- Orders are sent directly via WhatsApp Web/App
- Cart contents are included in the message

## 🔧 Configuration

### `vercel.json`
- Configures Vercel deployment
- Sets caching headers
- Defines routes

### `.gitignore`
- Excludes editor files
- Ignores system files
- Keeps repo clean

## 📝 To-Do / Future Enhancements

- [ ] Add user authentication
- [ ] Implement payment gateway
- [ ] Add order tracking
- [ ] Email notifications
- [ ] Customer reviews/ratings
- [ ] Multi-language support
- [ ] Dark mode toggle

## 🐛 Known Issues

- None currently reported

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Belle Food Restaurant**
- Website: [Your URL]
- WhatsApp: +234 913 742 1838
- Instagram: [@bellefood01](https://instagram.com/bellefood01)

## 🙏 Acknowledgments

- Images from [Unsplash](https://unsplash.com)
- Icons from [Font Awesome](https://fontawesome.com)
- Deployed on [Vercel](https://vercel.com)

---

**Built with ❤️ for Nigerian food lovers**
