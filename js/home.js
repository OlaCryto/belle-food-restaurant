/**
 * ============================================
 * BELLE FOOD - HOMEPAGE FUNCTIONALITY
 * Handles product rendering for homepage tabs
 * ============================================
 */

(function() {
    'use strict';

    // State
    let products = [];

    /**
     * Initialize homepage products
     * Load from localStorage (admin-managed) or use default database
     */
    function initializeProducts() {
        try {
            const storedProducts = localStorage.getItem('belleFood_products');

            if (storedProducts) {
                const parsed = JSON.parse(storedProducts);

                if (Array.isArray(parsed) && parsed.length > 0) {
                    products = parsed;
                } else {
                    console.warn('Invalid products data in localStorage, using default database');
                    loadDefaultProducts();
                }
            } else {
                loadDefaultProducts();
            }
        } catch (error) {
            console.error('Error loading products from localStorage:', error);
            loadDefaultProducts();
        }
    }

    /**
     * Load default products from PRODUCTS_DB
     */
    function loadDefaultProducts() {
        if (typeof PRODUCTS_DB !== 'undefined' && Array.isArray(PRODUCTS_DB)) {
            products = [...PRODUCTS_DB];
        } else {
            console.error('PRODUCTS_DB is not available');
            products = [];
        }
    }

    /**
     * Render Best Sellers tab
     * Shows products marked as bestSeller or falls back to first 8 in-stock
     */
    function renderBestSellers() {
        const grid = document.getElementById('bestSellersGrid');
        if (!grid) return;

        const bestSellers = products
            .filter(p => p.bestSeller && p.inStock)
            .slice(0, 8);

        if (bestSellers.length === 0) {
            // Fallback: Show first 8 in-stock products
            const fallbackProducts = products
                .filter(p => p.inStock)
                .slice(0, 8);
            grid.innerHTML = renderProductCards(fallbackProducts);
        } else {
            grid.innerHTML = renderProductCards(bestSellers);
        }
    }

    /**
     * Render Featured Products tab
     * Shows products marked as featured
     */
    function renderFeaturedProducts() {
        const grid = document.getElementById('featuredGrid');
        if (!grid) return;

        const featured = products
            .filter(p => p.featured && p.inStock)
            .slice(0, 8);

        if (featured.length === 0) {
            grid.innerHTML = '<p class="coming-soon">No featured products available at the moment.</p>';
        } else {
            grid.innerHTML = renderProductCards(featured);
        }
    }

    /**
     * Render Sale Products tab
     * Shows products marked as onSale
     */
    function renderSaleProducts() {
        const grid = document.getElementById('saleGrid');
        if (!grid) return;

        const sale = products
            .filter(p => p.onSale && p.inStock)
            .slice(0, 8);

        if (sale.length === 0) {
            grid.innerHTML = '<p class="coming-soon">No sale products available at the moment.</p>';
        } else {
            grid.innerHTML = renderProductCards(sale);
        }
    }

    /**
     * Render product cards HTML
     * @param {Array} productList - Array of product objects
     * @returns {string} HTML string of product cards
     */
    function renderProductCards(productList) {
        return productList.map(product => `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}"
                         alt="${product.name}"
                         loading="lazy">
                    ${!product.inStock ? '<span class="stock-badge out">Out of Stock</span>' : ''}
                </div>
                <div class="product-info">
                    <h3 class="product-name">${escapeHtml(product.name)}</h3>
                    <p class="product-category">${capitalize(product.category)}</p>
                    <p class="product-price">₦${product.price.toLocaleString()}</p>
                    <button class="add-to-cart-btn"
                            ${!product.inStock ? 'disabled' : ''}
                            onclick="addToCart(${product.id})"
                            aria-label="Add ${escapeHtml(product.name)} to cart">
                        ${product.inStock ? 'Add To Cart' : 'Out of Stock'}
                    </button>
                </div>
            </div>
        `).join('');
    }

    /**
     * Capitalize first letter of string
     * @param {string} str - String to capitalize
     * @returns {string} Capitalized string
     */
    function capitalize(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    /**
     * Escape HTML to prevent XSS
     * @param {string} unsafe - Unsafe HTML string
     * @returns {string} Escaped HTML string
     */
    function escapeHtml(unsafe) {
        if (!unsafe) return '';
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    /**
     * Initialize on DOM ready
     */
    function init() {
        initializeProducts();
        renderBestSellers();
        renderFeaturedProducts();
        renderSaleProducts();
    }

    // Auto-initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expose products to global scope for cart functionality
    window.products = products;

})();
