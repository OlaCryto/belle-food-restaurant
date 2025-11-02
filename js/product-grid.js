/**
 * Belle Food Restaurant - Animated Product Grid
 * Featured products with squiggly borders and hover effects
 */

class ProductGrid {
    constructor(containerId, products) {
        this.container = document.getElementById(containerId);
        this.products = products;
        this.init();
    }

    init() {
        if (!this.container) return;
        this.render();
        this.animateOnScroll();
    }

    render() {
        this.container.innerHTML = `
            <div class="product-grid-wrapper">
                ${this.products.map((product, index) => `
                    <div class="product-card" data-index="${index}" style="animation-delay: ${index * 0.1}s">
                        <div class="product-card-inner">
                            <svg class="product-border" width="100%" height="100%">
                                <rect class="border-rect" x="2" y="2" width="calc(100% - 4px)" height="calc(100% - 4px)"
                                      fill="none" stroke="url(#redGradient-${index})" stroke-width="3" rx="20"/>
                                <defs>
                                    <linearGradient id="redGradient-${index}" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" style="stop-color:${product.gradientStart};stop-opacity:1" />
                                        <stop offset="100%" style="stop-color:${product.gradientEnd};stop-opacity:1" />
                                    </linearGradient>
                                    <filter id="squiggly-${index}">
                                        <feTurbulence baseFrequency="0.02" numOctaves="3" result="noise" seed="${index}"/>
                                        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" />
                                    </filter>
                                </defs>
                            </svg>

                            <div class="product-image-container">
                                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                                <div class="product-badge">${product.badge}</div>
                            </div>

                            <div class="product-content">
                                <div class="product-header">
                                    <h3 class="product-name">${product.name}</h3>
                                    <div class="product-rating">
                                        <i class="fas fa-star"></i>
                                        <span>${product.rating}</span>
                                    </div>
                                </div>

                                <p class="product-description">${product.description}</p>

                                <div class="product-footer">
                                    <div class="product-price-container">
                                        <span class="product-price">₦${product.price.toLocaleString()}</span>
                                        ${product.oldPrice ? `<span class="product-old-price">₦${product.oldPrice.toLocaleString()}</span>` : ''}
                                    </div>
                                </div>
                            </div>

                            <button class="product-customize-btn" data-product="${product.name}" onclick="window.scrollToMenu('${product.category}')">
                                <span class="btn-text">Order Now</span>
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        this.applySquigglyEffect();
    }

    applySquigglyEffect() {
        const rects = this.container.querySelectorAll('.border-rect');
        rects.forEach((rect, index) => {
            rect.style.filter = `url(#squiggly-${index})`;
        });
    }

    animateOnScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('product-card-visible');
                }
            });
        }, {
            threshold: 0.1
        });

        const cards = this.container.querySelectorAll('.product-card');
        cards.forEach(card => observer.observe(card));
    }
}

// Helper function to scroll to menu section
window.scrollToMenu = function(category) {
    const menuSection = document.querySelector('.menu-slider-section');
    if (menuSection) {
        menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => {
            window.location.href = `menu.html?category=${category}`;
        }, 800);
    } else {
        window.location.href = `menu.html?category=${category}`;
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    const featuredProducts = [
        {
            name: 'Jollof Rice Special',
            description: 'Nigerian party jollof with grilled chicken, plantain & coleslaw',
            price: 3500,
            oldPrice: 4200,
            rating: 4.9,
            badge: 'BESTSELLER',
            image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=800',
            category: 'grains',
            gradientStart: '#DC2626',
            gradientEnd: '#B91C1C'
        },
        {
            name: 'Pounded Yam & Egusi',
            description: 'Fresh pounded yam with rich egusi soup & assorted meat',
            price: 4000,
            oldPrice: null,
            rating: 4.8,
            badge: 'POPULAR',
            image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800',
            category: 'swallows',
            gradientStart: '#D4AF37',
            gradientEnd: '#F4D03F'
        },
        {
            name: 'Suya Platter',
            description: 'Spicy grilled beef suya with onions, tomatoes & yaji spice',
            price: 2800,
            oldPrice: null,
            rating: 5.0,
            badge: 'CHEF\'S PICK',
            image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800',
            category: 'protein',
            gradientStart: '#FC6E51',
            gradientEnd: '#FFCE54'
        },
        {
            name: 'Chapman Cocktail',
            description: 'Refreshing Nigerian cocktail with fruits & signature blend',
            price: 1500,
            oldPrice: 1800,
            rating: 4.7,
            badge: 'NEW',
            image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=800',
            category: 'drinks',
            gradientStart: '#2ECC71',
            gradientEnd: '#5D9CEC'
        }
    ];

    new ProductGrid('productGridContainer', featuredProducts);
});
