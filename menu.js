// Belle Food Restaurant - Menu Page JavaScript

// Load products from localStorage (managed by admin) or use default database
let products = [];

// Check if products exist in localStorage, otherwise load from default
if (localStorage.getItem('belleFood_products')) {
    products = JSON.parse(localStorage.getItem('belleFood_products'));
} else if (typeof PRODUCTS_DB !== 'undefined') {
    // Use centralized products database
    products = [...PRODUCTS_DB];
} else {
    // Fallback: Nigerian Food Products Database (Default)
    products = [
    // SWALLOWS (Staple Foods)
    { id: 1, name: "Pounded Yam", category: "swallows", price: 800, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 2, name: "Eba (Garri)", category: "swallows", price: 500, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 3, name: "Amala", category: "swallows", price: 600, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 4, name: "Semo", category: "swallows", price: 600, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 5, name: "Fufu", category: "swallows", price: 700, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 6, name: "Wheat", category: "swallows", price: 600, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 7, name: "Tuwo Shinkafa", category: "swallows", price: 700, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 8, name: "Lafun", category: "swallows", price: 650, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 9, name: "Plantain Fufu", category: "swallows", price: 750, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 10, name: "Cocoyam Fufu", category: "swallows", price: 700, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },

    // SOUPS & STEWS
    { id: 11, name: "Egusi Soup", category: "soups", price: 1500, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 12, name: "Ogbono Soup", category: "soups", price: 1500, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 13, name: "Efo Riro", category: "soups", price: 1500, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 14, name: "Edikang Ikong", category: "soups", price: 1800, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 15, name: "Afang Soup", category: "soups", price: 1800, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 16, name: "Okra Soup", category: "soups", price: 1200, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 17, name: "Oha Soup", category: "soups", price: 1700, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 18, name: "Nsala (White Soup)", category: "soups", price: 1600, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 19, name: "Bitterleaf Soup", category: "soups", price: 1600, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 20, name: "Groundnut Soup", category: "soups", price: 1400, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 21, name: "Banga Soup", category: "soups", price: 2000, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 22, name: "Atama Soup", category: "soups", price: 1700, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 23, name: "Gbegiri Soup", category: "soups", price: 1300, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 24, name: "Ewedu Soup", category: "soups", price: 1000, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 25, name: "Tomato Stew", category: "stew", price: 1000, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 26, name: "Ofada Sauce (Ayamase)", category: "stew", price: 1500, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 27, name: "Pepper Sauce", category: "stew", price: 800, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },

    // RICE DISHES
    { id: 28, name: "Jollof Rice", category: "grains", price: 1500, image: "https://images.unsplash.com/photo-1604329758481-1f9c1f9a40ae?w=500", inStock: true },
    { id: 29, name: "Fried Rice", category: "grains", price: 1500, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500", inStock: true },
    { id: 30, name: "Coconut Rice", category: "grains", price: 1500, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500", inStock: true },
    { id: 31, name: "Native Rice", category: "grains", price: 1400, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500", inStock: true },
    { id: 32, name: "Ofada Rice", category: "grains", price: 1600, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500", inStock: true },
    { id: 33, name: "Rice & Stew Combo", category: "grains", price: 1800, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500", inStock: true },
    { id: 34, name: "Rice & Beans", category: "grains", price: 1400, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500", inStock: true },

    // PROTEINS
    { id: 35, name: "Goat Meat (Asun)", category: "protein", price: 2000, image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=500", inStock: true },
    { id: 36, name: "Beef", category: "protein", price: 1500, image: "https://images.unsplash.com/photo-1588347818036-8e6c6c01109e?w=500", inStock: true },
    { id: 37, name: "Grilled Chicken", category: "protein", price: 1800, image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500", inStock: true },
    { id: 38, name: "Fried Chicken", category: "protein", price: 1700, image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500", inStock: true },
    { id: 39, name: "Peppered Turkey", category: "protein", price: 2500, image: "https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=500", inStock: true },
    { id: 40, name: "Snail", category: "protein", price: 2200, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true },
    { id: 41, name: "Catfish", category: "protein", price: 2000, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500", inStock: true },
    { id: 42, name: "Croaker Fish", category: "protein", price: 1800, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500", inStock: true },
    { id: 43, name: "Tilapia Fish", category: "protein", price: 1500, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500", inStock: true },
    { id: 44, name: "Shaki (Tripe)", category: "protein", price: 1200, image: "https://images.unsplash.com/photo-1588347818036-8e6c6c01109e?w=500", inStock: true },
    { id: 45, name: "Ponmo (Cow Skin)", category: "protein", price: 800, image: "https://images.unsplash.com/photo-1588347818036-8e6c6c01109e?w=500", inStock: true },
    { id: 46, name: "Assorted Meat", category: "protein", price: 2000, image: "https://images.unsplash.com/photo-1588347818036-8e6c6c01109e?w=500", inStock: true },
    { id: 47, name: "Suya (Beef Skewers)", category: "protein", price: 1500, image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=500", inStock: true },

    // SNACKS
    { id: 48, name: "Puff Puff", category: "snacks", price: 300, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500", inStock: true },
    { id: 49, name: "Chin Chin", category: "snacks", price: 500, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500", inStock: true },
    { id: 50, name: "Meat Pie", category: "snacks", price: 500, image: "https://images.unsplash.com/photo-1604329758481-1f9c1f9a40ae?w=500", inStock: true },
    { id: 51, name: "Fish Pie", category: "snacks", price: 500, image: "https://images.unsplash.com/photo-1604329758481-1f9c1f9a40ae?w=500", inStock: true },
    { id: 52, name: "Sausage Roll", category: "snacks", price: 500, image: "https://images.unsplash.com/photo-1604329758481-1f9c1f9a40ae?w=500", inStock: true },
    { id: 53, name: "Egg Roll", category: "snacks", price: 400, image: "https://images.unsplash.com/photo-1604329758481-1f9c1f9a40ae?w=500", inStock: true },
    { id: 54, name: "Doughnut", category: "snacks", price: 300, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500", inStock: true },
    { id: 55, name: "Plantain Chips", category: "snacks", price: 400, image: "https://images.unsplash.com/photo-1587334207919-067d06bc8e2e?w=500", inStock: true },
    { id: 56, name: "Akara (Bean Cake)", category: "snacks", price: 300, image: "https://images.unsplash.com/photo-1604329758481-1f9c1f9a40ae?w=500", inStock: true },
    { id: 57, name: "Moi Moi", category: "snacks", price: 400, image: "https://images.unsplash.com/photo-1604329758481-1f9c1f9a40ae?w=500", inStock: true },
    { id: 58, name: "Samosa", category: "snacks", price: 400, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500", inStock: true },
    { id: 59, name: "Spring Roll", category: "snacks", price: 400, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500", inStock: true },
    { id: 60, name: "Small Chops Platter", category: "snacks", price: 2500, image: "https://images.unsplash.com/photo-1604329758481-1f9c1f9a40ae?w=500", inStock: true },

    // TUBER / BREAKFAST
    { id: 61, name: "Fried Yam", category: "tuber", price: 1000, image: "https://images.unsplash.com/photo-1577234286642-fc512a5f8f11?w=500", inStock: true },
    { id: 62, name: "Boiled Yam", category: "tuber", price: 800, image: "https://images.unsplash.com/photo-1577234286642-fc512a5f8f11?w=500", inStock: true },
    { id: 63, name: "Yam & Egg Sauce", category: "tuber", price: 1200, image: "https://images.unsplash.com/photo-1577234286642-fc512a5f8f11?w=500", inStock: true },
    { id: 64, name: "Plantain & Egg", category: "tuber", price: 1000, image: "https://images.unsplash.com/photo-1587334207919-067d06bc8e2e?w=500", inStock: true },
    { id: 65, name: "Sweet Potato & Stew", category: "tuber", price: 900, image: "https://images.unsplash.com/photo-1520218992392-d98356b09f01?w=500", inStock: true },
    { id: 66, name: "Bread & Akara", category: "tuber", price: 600, image: "https://images.unsplash.com/photo-1604329758481-1f9c1f9a40ae?w=500", inStock: true },
    { id: 67, name: "Pap & Akara", category: "tuber", price: 700, image: "https://images.unsplash.com/photo-1604329758481-1f9c1f9a40ae?w=500", inStock: true },
    { id: 68, name: "Indomie Noodles", category: "tuber", price: 800, image: "https://images.unsplash.com/photo-1604329758481-1f9c1f9a40ae?w=500", inStock: true },

    // DRINKS
    { id: 69, name: "Chapman", category: "drinks", price: 1000, image: "https://images.unsplash.com/photo-1546548970-71785318a17b?w=500", inStock: true },
    { id: 70, name: "Zobo", category: "drinks", price: 500, image: "https://images.unsplash.com/photo-1546548970-71785318a17b?w=500", inStock: true },
    { id: 71, name: "Fresh Orange Juice", category: "drinks", price: 800, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500", inStock: true },
    { id: 72, name: "Pineapple Juice", category: "drinks", price: 800, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500", inStock: true },
    { id: 73, name: "Watermelon Juice", category: "drinks", price: 700, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500", inStock: true },
    { id: 74, name: "Mango Juice", category: "drinks", price: 800, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500", inStock: true },
    { id: 75, name: "Smoothie", category: "drinks", price: 1200, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500", inStock: true },
    { id: 76, name: "Soft Drink", category: "drinks", price: 300, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500", inStock: true },
    { id: 77, name: "Bottled Water", category: "drinks", price: 200, image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500", inStock: true },
    { id: 78, name: "Palm Wine", category: "drinks", price: 600, image: "https://images.unsplash.com/photo-1546548970-71785318a17b?w=500", inStock: true },
    { id: 79, name: "Tiger Nut Drink (Kunu)", category: "drinks", price: 500, image: "https://images.unsplash.com/photo-1546548970-71785318a17b?w=500", inStock: true },

    // SALAD
    { id: 80, name: "Coleslaw", category: "salad", price: 800, image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500", inStock: true },
    { id: 81, name: "Garden Salad", category: "salad", price: 1000, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500", inStock: true },
    { id: 82, name: "Caesar Salad", category: "salad", price: 1200, image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500", inStock: true },

    // ICE CREAM & DESSERTS
    { id: 83, name: "Vanilla Ice Cream", category: "ice-cream", price: 1000, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500", inStock: true },
    { id: 84, name: "Chocolate Ice Cream", category: "ice-cream", price: 1000, image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500", inStock: true },
    { id: 85, name: "Strawberry Ice Cream", category: "ice-cream", price: 1000, image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=500", inStock: true },
    { id: 86, name: "Cake Slice", category: "desserts", price: 1500, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500", inStock: true },
    ];
}

// State variables
let filteredProducts = [...products];
let currentCategory = 'all';
let currentSort = 'default';
let searchTerm = '';
let inStockOnly = false;
let minPrice = null;
let maxPrice = null;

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

    // Search input
    document.getElementById('searchInput').addEventListener('input', function(e) {
        searchTerm = e.target.value.toLowerCase();
        applyFilters();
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
