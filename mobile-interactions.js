/* ============================================
   BELLE FOOD - MOBILE INTERACTIONS
   Touch Gestures & App-Like Behaviors
   ============================================ */

// ============================================
// 1. BOTTOM SHEET HANDLER
// ============================================

class BottomSheet {
    constructor(id) {
        this.sheet = document.getElementById(id);
        this.overlay = this.sheet?.previousElementSibling;
        this.isOpen = false;

        if (this.sheet && this.overlay) {
            this.init();
        }
    }

    init() {
        // Close on overlay click
        this.overlay.addEventListener('click', () => this.close());

        // Close button
        const closeBtn = this.sheet.querySelector('.bottom-sheet-close, .quick-view-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
        }

        // Swipe down to close
        this.addSwipeToClose();
    }

    open() {
        this.overlay.classList.add('active');
        this.sheet.classList.add('active');
        this.isOpen = true;
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.overlay.classList.remove('active');
        this.sheet.classList.remove('active');
        this.isOpen = false;
        document.body.style.overflow = '';
    }

    addSwipeToClose() {
        let startY = 0;
        let currentY = 0;
        const content = this.sheet.querySelector('.bottom-sheet-content, .quick-view-content');

        this.sheet.addEventListener('touchstart', (e) => {
            // Only allow swipe from top of sheet
            if (content && content.scrollTop === 0) {
                startY = e.touches[0].clientY;
            }
        });

        this.sheet.addEventListener('touchmove', (e) => {
            if (startY === 0) return;

            currentY = e.touches[0].clientY;
            const diff = currentY - startY;

            if (diff > 0 && content && content.scrollTop === 0) {
                e.preventDefault();
                this.sheet.style.transform = `translateY(${diff}px)`;
            }
        });

        this.sheet.addEventListener('touchend', () => {
            const diff = currentY - startY;

            if (diff > 100) {
                this.close();
            }

            this.sheet.style.transform = '';
            startY = 0;
            currentY = 0;
        });
    }
}

// ============================================
// 2. HORIZONTAL SCROLL WITH SNAP
// ============================================

function initHorizontalScroll(containerSelector) {
    const containers = document.querySelectorAll(containerSelector);

    containers.forEach(container => {
        let isDown = false;
        let startX;
        let scrollLeft;

        container.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - container.offsetLeft;
            scrollLeft = container.scrollLeft;
            container.style.cursor = 'grabbing';
        });

        container.addEventListener('mouseleave', () => {
            isDown = false;
            container.style.cursor = 'grab';
        });

        container.addEventListener('mouseup', () => {
            isDown = false;
            container.style.cursor = 'grab';
        });

        container.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - container.offsetLeft;
            const walk = (x - startX) * 2;
            container.scrollLeft = scrollLeft - walk;
        });

        // Update scroll progress indicator
        container.addEventListener('scroll', () => {
            updateScrollProgress(container);
        });
    });
}

// ============================================
// 3. SCROLL PROGRESS INDICATOR
// ============================================

function updateScrollProgress(container) {
    const parent = container.closest('.products-section, .categories-section');
    if (!parent) return;

    let progressBar = parent.querySelector('.scroll-progress-fill');

    // Create progress bar if it doesn't exist
    if (!progressBar) {
        const progressContainer = document.createElement('div');
        progressContainer.className = 'scroll-progress-container';
        progressContainer.innerHTML = `
            <div class="scroll-progress-bar">
                <div class="scroll-progress-fill"></div>
            </div>
        `;
        container.parentNode.insertBefore(progressContainer, container);
        progressBar = progressContainer.querySelector('.scroll-progress-fill');
    }

    const scrollWidth = container.scrollWidth - container.clientWidth;
    const scrolled = container.scrollLeft;
    const progress = (scrolled / scrollWidth) * 100;

    progressBar.style.width = `${progress}%`;
}

// ============================================
// 4. STICKY CART BAR
// ============================================

function updateStickyCartBar() {
    const cart = JSON.parse(localStorage.getItem('belleFood_cart')) || [];
    const cartBar = document.getElementById('stickyCartBar');

    if (!cartBar) {
        createStickyCartBar();
        return;
    }

    if (cart.length > 0) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        cartBar.querySelector('.sticky-cart-badge').textContent = totalItems;
        cartBar.querySelector('.sticky-cart-items').textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
        cartBar.querySelector('.sticky-cart-total').textContent = `₦${subtotal.toLocaleString()}`;
        cartBar.classList.add('visible');
        document.body.classList.add('has-cart-items');
    } else {
        cartBar.classList.remove('visible');
        document.body.classList.remove('has-cart-items');
    }
}

function createStickyCartBar() {
    const existingBar = document.getElementById('stickyCartBar');
    if (existingBar) return;

    const cartBar = document.createElement('div');
    cartBar.id = 'stickyCartBar';
    cartBar.className = 'sticky-cart-bar';
    cartBar.innerHTML = `
        <div class="sticky-cart-info">
            <div class="sticky-cart-icon">
                <i class="fas fa-shopping-cart"></i>
                <span class="sticky-cart-badge">0</span>
            </div>
            <div class="sticky-cart-details">
                <div class="sticky-cart-items">0 items</div>
                <div class="sticky-cart-total">₦0</div>
            </div>
        </div>
        <button class="sticky-cart-button" onclick="openCart()">
            View Cart
        </button>
    `;

    document.body.appendChild(cartBar);

    // Click to open cart
    cartBar.querySelector('.sticky-cart-info').addEventListener('click', () => {
        if (typeof openCart === 'function') {
            openCart();
        }
    });
}

// ============================================
// 5. PRODUCT QUICK VIEW
// ============================================

let quickViewSheet = null;

function showProductQuickView(productId) {
    const products = typeof PRODUCTS_DB !== 'undefined' ? PRODUCTS_DB :
                     JSON.parse(localStorage.getItem('belleFood_products')) || [];
    const product = products.find(p => p.id === productId);

    if (!product) return;

    // Create quick view if it doesn't exist
    if (!document.getElementById('productQuickView')) {
        createProductQuickView();
    }

    // Update content
    const quickView = document.getElementById('productQuickView');
    quickView.querySelector('.quick-view-image img').src = product.image;
    quickView.querySelector('.quick-view-category').textContent = product.category.toUpperCase();
    quickView.querySelector('.quick-view-name').textContent = product.name;
    quickView.querySelector('.quick-view-price').textContent = `₦${product.price.toLocaleString()}`;
    quickView.querySelector('.quick-view-description').textContent = product.description || 'Delicious Nigerian cuisine served hot & tasty.';

    // Set product ID on add button
    const addBtn = quickView.querySelector('.quick-view-add-btn');
    addBtn.dataset.productId = productId;
    addBtn.disabled = !product.inStock;
    addBtn.textContent = product.inStock ? 'Add to Cart' : 'Out of Stock';

    // Reset quantity
    quickView.querySelector('.quantity-value').textContent = '1';

    // Open sheet
    if (!quickViewSheet) {
        quickViewSheet = new BottomSheet('productQuickView');
    }
    quickViewSheet.open();
}

function createProductQuickView() {
    const overlay = document.createElement('div');
    overlay.className = 'bottom-sheet-overlay';

    const quickView = document.createElement('div');
    quickView.id = 'productQuickView';
    quickView.className = 'product-quick-view';
    quickView.innerHTML = `
        <div class="quick-view-image">
            <img src="" alt="Product">
            <button class="quick-view-close"><i class="fas fa-times"></i></button>
        </div>
        <div class="quick-view-content">
            <p class="quick-view-category">CATEGORY</p>
            <h2 class="quick-view-name">Product Name</h2>
            <p class="quick-view-price">₦0</p>
            <p class="quick-view-description">Description here</p>

            <div class="quantity-selector">
                <span class="quantity-label">Quantity:</span>
                <div class="quantity-controls-inline">
                    <button class="quantity-btn-inline" onclick="adjustQuickViewQuantity(-1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity-value">1</span>
                    <button class="quantity-btn-inline" onclick="adjustQuickViewQuantity(1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
        <div class="quick-view-footer">
            <button class="quick-view-add-btn" onclick="addFromQuickView()">
                <i class="fas fa-shopping-cart"></i>
                Add to Cart
            </button>
        </div>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(quickView);
}

function adjustQuickViewQuantity(change) {
    const valueEl = document.querySelector('.quantity-value');
    let current = parseInt(valueEl.textContent);
    current = Math.max(1, current + change);
    valueEl.textContent = current;
}

function addFromQuickView() {
    const addBtn = document.querySelector('.quick-view-add-btn');
    const productId = parseInt(addBtn.dataset.productId);
    const quantity = parseInt(document.querySelector('.quantity-value').textContent);

    if (typeof addToCart === 'function') {
        for (let i = 0; i < quantity; i++) {
            addToCart(productId);
        }
    }

    if (quickViewSheet) {
        quickViewSheet.close();
    }
}

// ============================================
// 6. MOBILE FILTER BOTTOM SHEET
// ============================================

let filterSheet = null;

function initMobileFilters() {
    // Only on menu page and mobile
    if (window.innerWidth > 768 || !document.querySelector('.menu-sidebar')) return;

    // Create filter trigger button
    if (!document.getElementById('mobileFilterTrigger')) {
        const trigger = document.createElement('button');
        trigger.id = 'mobileFilterTrigger';
        trigger.className = 'mobile-filter-trigger';
        trigger.innerHTML = '<i class="fas fa-sliders-h"></i>';
        trigger.addEventListener('click', showMobileFilters);
        document.body.appendChild(trigger);
    }
}

function showMobileFilters() {
    if (!document.getElementById('filterBottomSheet')) {
        createFilterBottomSheet();
    }

    if (!filterSheet) {
        filterSheet = new BottomSheet('filterBottomSheet');
    }
    filterSheet.open();
}

function createFilterBottomSheet() {
    const sidebar = document.querySelector('.menu-sidebar');
    if (!sidebar) return;

    const overlay = document.createElement('div');
    overlay.className = 'bottom-sheet-overlay';

    const sheet = document.createElement('div');
    sheet.id = 'filterBottomSheet';
    sheet.className = 'bottom-sheet';
    sheet.innerHTML = `
        <div class="bottom-sheet-header">
            <h3 class="bottom-sheet-title">Filters</h3>
            <button class="bottom-sheet-close"><i class="fas fa-times"></i></button>
        </div>
        <div class="bottom-sheet-content">
            ${sidebar.innerHTML}
        </div>
        <div class="bottom-sheet-footer">
            <button onclick="applyMobileFilters()">Apply Filters</button>
        </div>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(sheet);

    // Copy event listeners
    const sheetFilters = sheet.querySelectorAll('.filter-btn');
    sheetFilters.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            // Remove active from all
            sheetFilters.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            this.classList.add('active');

            // Sync with desktop filters
            const desktopFilters = document.querySelectorAll('.menu-sidebar .filter-btn');
            if (desktopFilters[index]) {
                desktopFilters[index].click();
            }
        });
    });
}

function applyMobileFilters() {
    if (filterSheet) {
        filterSheet.close();
    }
}

// ============================================
// 7. VERTICAL SWIPE CAROUSEL
// ============================================

function initVerticalCarousel() {
    if (window.innerWidth > 768) return;

    const carousel = document.querySelector('.featured-carousel');
    if (!carousel) return;

    let startY = 0;
    let currentSlide = 0;
    const slides = document.querySelectorAll('.carousel-slide');

    carousel.addEventListener('touchstart', (e) => {
        startY = e.touches[0].clientY;
    });

    carousel.addEventListener('touchend', (e) => {
        const endY = e.changedTouches[0].clientY;
        const diff = startY - endY;

        if (Math.abs(diff) > 50) { // Min swipe distance
            if (diff > 0 && currentSlide < slides.length - 1) {
                // Swipe up - next slide
                currentSlide++;
            } else if (diff < 0 && currentSlide > 0) {
                // Swipe down - previous slide
                currentSlide--;
            }

            if (typeof currentSlide === 'function') {
                currentSlide(currentSlide);
            } else if (typeof moveSlide === 'function') {
                const direction = diff > 0 ? 1 : -1;
                moveSlide(direction);
            }
        }
    });
}

// ============================================
// 8. ENHANCED PRODUCT CARD INTERACTIONS
// ============================================

function enhanceProductCards() {
    if (window.innerWidth > 768) return;

    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        // Remove click from add to cart button
        const addBtn = card.querySelector('.add-to-cart-btn, .menu-add-to-cart-btn');
        if (addBtn) {
            addBtn.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        }

        // Open quick view on card click
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
            if (e.target.closest('.add-to-cart-btn, .menu-add-to-cart-btn')) return;

            // Get product ID from data attribute or from button
            const productId = card.dataset.productId ||
                             addBtn?.getAttribute('onclick')?.match(/\d+/)?.[0];

            if (productId) {
                showProductQuickView(parseInt(productId));
            }
        });
    });
}

// ============================================
// 9. SCROLL HINT ANIMATIONS
// ============================================

function addScrollHints() {
    if (window.innerWidth > 768) return;

    const scrollContainers = document.querySelectorAll('.products-grid, .categories-grid');

    scrollContainers.forEach(container => {
        if (container.scrollWidth > container.clientWidth) {
            const hint = document.createElement('div');
            hint.className = 'scroll-hint';
            hint.innerHTML = '<span>Swipe to see more</span><i class="fas fa-arrow-right"></i>';

            container.parentNode.insertBefore(hint, container.nextSibling);

            // Hide hint after first scroll
            container.addEventListener('scroll', () => {
                hint.style.display = 'none';
            }, { once: true });
        }
    });
}

// ============================================
// 10. INITIALIZE ALL MOBILE FEATURES
// ============================================

function initMobileEnhancements() {
    // Only run on mobile
    if (window.innerWidth > 768) return;

    console.log('Initializing mobile enhancements...');

    // Initialize horizontal scroll only for tabs (products/categories now use grid)
    initHorizontalScroll('.product-tabs');

    // Initialize sticky cart bar
    createStickyCartBar();
    updateStickyCartBar();

    // Initialize mobile filters (menu page only)
    initMobileFilters();

    // Initialize vertical carousel
    initVerticalCarousel();

    // Enhance product cards with quick view
    enhanceProductCards();

    // Update sticky cart on storage change
    window.addEventListener('storage', updateStickyCartBar);

    // Re-enhance product cards when content changes
    const observer = new MutationObserver(() => {
        enhanceProductCards();
    });

    const grids = document.querySelectorAll('.products-grid, .menu-products-grid');
    grids.forEach(grid => {
        observer.observe(grid, { childList: true, subtree: true });
    });

    console.log('Mobile enhancements initialized!');
}

// ============================================
// 11. LISTEN FOR CART UPDATES
// ============================================

// Override addToCart to update sticky bar
if (typeof addToCart !== 'undefined') {
    const originalAddToCart = window.addToCart;
    window.addToCart = function(...args) {
        originalAddToCart.apply(this, args);
        updateStickyCartBar();
    };
}

// ============================================
// RUN ON DOM READY
// ============================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileEnhancements);
} else {
    initMobileEnhancements();
}

// Re-initialize on window resize (orientation change)
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (window.innerWidth <= 768) {
            initMobileEnhancements();
        }
    }, 250);
});
