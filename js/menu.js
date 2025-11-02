// Belle Food Restaurant - Menu Page JavaScript

// Load products from localStorage (managed by admin) or use default database
let products = [];

// Check if products exist in localStorage, otherwise load from default
try {
    const storedProducts = localStorage.getItem('belleFood_products');
    if (storedProducts) {
        const parsed = JSON.parse(storedProducts);
        if (Array.isArray(parsed) && parsed.length > 0) {
            products = parsed;
        } else {
            console.warn('Invalid products data in localStorage, using default');
            throw new Error('Invalid format');
        }
    } else if (typeof PRODUCTS_DB !== 'undefined') {
        // Use centralized products database
        products = [...PRODUCTS_DB];
    } else {
        throw new Error('No products source available');
    }
} catch (e) {
    console.error('Error loading products:', e);
    // Fallback to centralized products database
    if (typeof PRODUCTS_DB !== 'undefined') {
        products = [...PRODUCTS_DB];
    } else {
        console.error('PRODUCTS_DB not loaded! Make sure products-db.js is included before menu.js');
        products = []; // Empty array fallback
    }
}

// State variables
let filteredProducts = [...products];
let currentCategory = 'all';
let currentSort = 'default';
let searchTerm = '';
let inStockOnly = false;
let minPrice = null;
let maxPrice = null;
let searchDebounceTimer = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check for category in URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');

    if (categoryParam) {
        currentCategory = categoryParam;
        // Update filter button to active
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.category === categoryParam) {
                btn.classList.add('active');
            }
        });
    }

    setupEventListeners();
    applyFilters(); // Apply filters after checking URL params
});

// Setup Event Listeners
function setupEventListeners() {
    // Category filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.dataset.category;
            applyFilters();
        });
    });

    // Mobile category links
    document.querySelectorAll('.filter-category').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.dataset.category;
            currentCategory = category;

            // Update desktop filter buttons
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            const targetBtn = document.querySelector(`.filter-btn[data-category="${category}"]`);
            if (targetBtn) targetBtn.classList.add('active');

            applyFilters();
            closeMobileMenu();

            // Scroll to products
            document.querySelector('.menu-section').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Search input with debounce
    document.getElementById('searchInput').addEventListener('input', function(e) {
        const value = e.target.value.toLowerCase();

        // Clear existing timer
        if (searchDebounceTimer) {
            clearTimeout(searchDebounceTimer);
        }

        // Set new timer - wait 300ms after user stops typing
        searchDebounceTimer = setTimeout(() => {
            searchTerm = value;
            applyFilters();
        }, 300);
    });

    // Sort select
    document.getElementById('sortSelect').addEventListener('change', function(e) {
        currentSort = e.target.value;
        applyFilters();
    });

    // In stock checkbox
    document.getElementById('inStockOnly').addEventListener('change', function(e) {
        inStockOnly = e.target.checked;
        applyFilters();
    });
}

// Apply all filters
function applyFilters() {
    filteredProducts = [...products];

    // Filter by category
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }

    // Filter by search term
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(searchTerm)
        );
    }

    // Filter by stock
    if (inStockOnly) {
        filteredProducts = filteredProducts.filter(p => p.inStock);
    }

    // Filter by price range
    if (minPrice !== null) {
        filteredProducts = filteredProducts.filter(p => p.price >= minPrice);
    }
    if (maxPrice !== null) {
        filteredProducts = filteredProducts.filter(p => p.price <= maxPrice);
    }

    // Apply sorting
    sortProducts();

    // Display filtered products
    displayProducts(filteredProducts);
}

// Sort products
function sortProducts() {
    switch (currentSort) {
        case 'name-asc':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        default:
            // Keep original order
            break;
    }
}

// Display products
function displayProducts(productsToDisplay) {
    const grid = document.getElementById('menuProductsGrid');
    const noResults = document.getElementById('noResults');
    const resultCount = document.getElementById('resultCount');

    // Update result count
    resultCount.textContent = productsToDisplay.length;

    if (productsToDisplay.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    grid.innerHTML = productsToDisplay.map(product => `
        <div class="menu-product-card" data-product-id="${product.id}">
            <div class="menu-product-image">
                <img src="${product.image}" alt="${product.name}">
                <span class="menu-stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                    ${product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
            </div>
            <div class="menu-product-info">
                <p class="menu-product-category">${product.category}</p>
                <h3 class="menu-product-name">${product.name}</h3>
                <p class="menu-product-price">₦${product.price.toLocaleString()}</p>
                <button class="menu-add-to-cart-btn" ${!product.inStock ? 'disabled' : ''} onclick="addToCart(${product.id})">
                    ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
            </div>
        </div>
    `).join('');
}

// Apply price filter
function applyPriceFilter() {
    const minInput = document.getElementById('minPrice').value;
    const maxInput = document.getElementById('maxPrice').value;

    minPrice = minInput ? parseInt(minInput) : null;
    maxPrice = maxInput ? parseInt(maxInput) : null;

    applyFilters();
}
