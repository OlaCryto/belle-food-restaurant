/**
 * Belle Food Restaurant - Menu Categories Slider
 * Inspired by Zed Dash options selector
 * Enhanced with smooth animations and clickable links
 */

class MenuSlider {
    constructor(containerId, categories) {
        this.container = document.getElementById(containerId);
        this.categories = categories;
        this.activeIndex = 0;
        this.init();
    }

    init() {
        if (!this.container) return;

        this.render();
        this.attachEventListeners();
        this.handleResize();
        window.addEventListener('resize', () => this.handleResize());
    }

    handleResize() {
        this.isMobile = window.innerWidth <= 1024;
    }

    render() {
        this.container.innerHTML = `
            <div class="menu-slider-wrapper">
                ${this.categories.map((category, index) => `
                    <a href="${category.link}"
                       class="menu-slide ${index === this.activeIndex ? 'active' : ''}"
                       data-index="${index}"
                       data-link="${category.link}"
                       style="background-image: url('${category.background}')">
                        <div class="slide-shadow"></div>
                        <div class="slide-label">
                            <div class="slide-icon" style="color: ${category.color}">
                                <i class="${category.icon}"></i>
                            </div>
                            <div class="slide-info">
                                <div class="slide-main">${category.name}</div>
                                <div class="slide-sub">${category.description}</div>
                            </div>
                        </div>
                        ${index === this.activeIndex ? '<div class="slide-view-menu">View Menu <i class="fas fa-arrow-right"></i></div>' : ''}
                    </a>
                `).join('')}

                <div class="inactive-slides">
                    ${this.categories.map((category, index) => `
                        ${index !== this.activeIndex ? `
                            <a href="${category.link}"
                               class="inactive-slide"
                               data-index="${index}"
                               data-link="${category.link}"
                               style="background-image: url('${category.background}')">
                                <div class="inactive-slide-inner">
                                    <i class="${category.icon}" style="color: ${category.color}"></i>
                                </div>
                            </a>
                        ` : ''}
                    `).join('')}
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        const slides = this.container.querySelectorAll('.menu-slide');
        const inactiveSlides = this.container.querySelectorAll('.inactive-slide');

        slides.forEach((slide) => {
            slide.addEventListener('click', (e) => {
                const index = parseInt(e.currentTarget.dataset.index);
                const link = e.currentTarget.dataset.link;

                // If clicking on active slide, navigate to link
                if (index === this.activeIndex) {
                    window.location.href = link;
                } else {
                    // If clicking inactive slide, prevent navigation and activate it
                    e.preventDefault();
                    this.setActive(index);
                }
            });
        });

        inactiveSlides.forEach((slide) => {
            slide.addEventListener('click', (e) => {
                e.preventDefault();
                const index = parseInt(e.currentTarget.dataset.index);
                this.setActive(index);
            });
        });
    }

    setActive(index) {
        if (this.activeIndex === index) return;

        // Add slide-out animation to current active
        const currentActive = this.container.querySelector('.menu-slide.active');
        if (currentActive) {
            currentActive.classList.add('slide-out');
        }

        // Small delay for smooth transition
        setTimeout(() => {
            this.activeIndex = index;
            this.render();
            this.attachEventListeners();

            // Trigger slide-in animation
            const newActive = this.container.querySelector('.menu-slide.active');
            if (newActive) {
                newActive.classList.add('slide-in');
                setTimeout(() => {
                    newActive.classList.remove('slide-in');
                }, 600);
            }
        }, 100);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    const menuCategories = [
        {
            name: 'Swallows & Soups',
            description: 'Traditional Nigerian staples',
            icon: 'fas fa-bowl-rice',
            color: '#DC2626',
            background: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800',
            link: 'menu.html?category=swallows'
        },
        {
            name: 'Rice & Grains',
            description: 'Jollof, Fried Rice & More',
            icon: 'fas fa-seedling',
            color: '#FC6E51',
            background: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=800',
            link: 'menu.html?category=grains'
        },
        {
            name: 'Proteins & Meat',
            description: 'Fresh grilled selections',
            icon: 'fas fa-drumstick-bite',
            color: '#FFCE54',
            background: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800',
            link: 'menu.html?category=protein'
        },
        {
            name: 'Snacks & Sides',
            description: 'Puff puff, Samosa & More',
            icon: 'fas fa-cookie-bite',
            color: '#2ECC71',
            background: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800',
            link: 'menu.html?category=snacks'
        },
        {
            name: 'Drinks & Beverages',
            description: 'Fresh juices and smoothies',
            icon: 'fas fa-glass-whiskey',
            color: '#5D9CEC',
            background: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=800',
            link: 'menu.html?category=drinks'
        }
    ];

    new MenuSlider('menuSliderContainer', menuCategories);
});
