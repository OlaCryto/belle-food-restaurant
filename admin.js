// Belle Food Admin Panel JavaScript

// Load products from localStorage or use default database
let products = JSON.parse(localStorage.getItem('belleFood_products')) || [...PRODUCTS_DB];

// Initialize admin panel
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateStats();
});

// Update statistics
function updateStats() {
    const totalProducts = products.length;
    const inStockProducts = products.filter(p => p.inStock).length;
    const outOfStockProducts = products.filter(p => !p.inStock).length;
    const featuredProducts = products.filter(p => p.featured).length;

    document.getElementById('totalProducts').textContent = totalProducts;
    document.getElementById('inStockProducts').textContent = inStockProducts;
    document.getElementById('outOfStockProducts').textContent = outOfStockProducts;
    document.getElementById('featuredProducts').textContent = featuredProducts;
}

// Load and display products
function loadProducts() {
    const tbody = document.getElementById('productsTableBody');
    tbody.innerHTML = products.map(product => `
        <tr>
            <td><img src="${product.image}" alt="${product.name}" class="product-img"></td>
            <td><strong>${product.name}</strong></td>
            <td>${capitalize(product.category)}</td>
            <td>₦${product.price.toLocaleString()}</td>
            <td>
                <span class="stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                    ${product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
            </td>
            <td>
                ${product.featured ? '<span class="badge featured">Featured</span>' : ''}
                ${product.bestSeller ? '<span class="badge bestseller">Best Seller</span>' : ''}
                ${product.onSale ? '<span class="badge sale">Sale</span>' : ''}
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-toggle" onclick="toggleStock(${product.id})" title="Toggle Stock">
                        <i class="fas fa-${product.inStock ? 'toggle-on' : 'toggle-off'}"></i>
                    </button>
                    <button class="btn-edit" onclick="editProduct(${product.id})" title="Edit Product">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-delete" onclick="deleteProduct(${product.id})" title="Delete Product">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Filter products based on search and filters
function filterProducts() {
    const searchTerm = document.getElementById('searchProducts').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const stockFilter = document.getElementById('stockFilter').value;

    const tbody = document.getElementById('productsTableBody');

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryFilter || product.category === categoryFilter;
        const matchesStock = !stockFilter ||
            (stockFilter === 'in-stock' && product.inStock) ||
            (stockFilter === 'out-of-stock' && !product.inStock);

        return matchesSearch && matchesCategory && matchesStock;
    });

    tbody.innerHTML = filteredProducts.map(product => `
        <tr>
            <td><img src="${product.image}" alt="${product.name}" class="product-img"></td>
            <td><strong>${product.name}</strong></td>
            <td>${capitalize(product.category)}</td>
            <td>₦${product.price.toLocaleString()}</td>
            <td>
                <span class="stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                    ${product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
            </td>
            <td>
                ${product.featured ? '<span class="badge featured">Featured</span>' : ''}
                ${product.bestSeller ? '<span class="badge bestseller">Best Seller</span>' : ''}
                ${product.onSale ? '<span class="badge sale">Sale</span>' : ''}
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-toggle" onclick="toggleStock(${product.id})" title="Toggle Stock">
                        <i class="fas fa-${product.inStock ? 'toggle-on' : 'toggle-off'}"></i>
                    </button>
                    <button class="btn-edit" onclick="editProduct(${product.id})" title="Edit Product">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-delete" onclick="deleteProduct(${product.id})" title="Delete Product">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');

    if (filteredProducts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 40px;">No products found</td></tr>';
    }
}

// Toggle stock status
function toggleStock(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        product.inStock = !product.inStock;
        saveToLocalStorage();
        loadProducts();
        updateStats();
        syncProducts();
    }
}

// Open add product modal
function openAddProductModal() {
    document.getElementById('modalTitle').textContent = 'Add New Product';
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    document.getElementById('productInStock').checked = true;
    document.getElementById('productModal').classList.add('active');
}

// Edit product
function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        document.getElementById('modalTitle').textContent = 'Edit Product';
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productImage').value = product.image;
        document.getElementById('productInStock').checked = product.inStock;
        document.getElementById('productFeatured').checked = product.featured;
        document.getElementById('productBestSeller').checked = product.bestSeller;
        document.getElementById('productOnSale').checked = product.onSale;
        document.getElementById('productModal').classList.add('active');
    }
}

// Save product (add or update)
function saveProduct(event) {
    event.preventDefault();

    const productId = document.getElementById('productId').value;
    const productData = {
        name: document.getElementById('productName').value,
        category: document.getElementById('productCategory').value,
        price: parseInt(document.getElementById('productPrice').value),
        image: document.getElementById('productImage').value,
        inStock: document.getElementById('productInStock').checked,
        featured: document.getElementById('productFeatured').checked,
        bestSeller: document.getElementById('productBestSeller').checked,
        onSale: document.getElementById('productOnSale').checked
    };

    if (productId) {
        // Update existing product
        const index = products.findIndex(p => p.id === parseInt(productId));
        if (index !== -1) {
            products[index] = { ...products[index], ...productData };
        }
    } else {
        // Add new product
        const newId = Math.max(...products.map(p => p.id)) + 1;
        products.push({ id: newId, ...productData });
    }

    saveToLocalStorage();
    loadProducts();
    updateStats();
    closeProductModal();
    syncProducts();

    alert('Product saved successfully!');
}

// Delete product
function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        products = products.filter(p => p.id !== productId);
        saveToLocalStorage();
        loadProducts();
        updateStats();
        syncProducts();
    }
}

// Close product modal
function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
}

// Save products to localStorage
function saveToLocalStorage() {
    localStorage.setItem('belleFood_products', JSON.stringify(products));
}

// Sync products to menu.js and index.html
function syncProducts() {
    // This will update the products in other pages when they load
    // The products are loaded from localStorage in menu.js and index.html
    console.log('Products synced to localStorage. Refresh menu and home pages to see changes.');
}

// Utility: Capitalize first letter
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
