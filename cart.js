// Belle Food - Shopping Cart System

// Cart state
let cart = JSON.parse(localStorage.getItem('belleFood_cart')) || [];

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartUI();
    updateCartCount();
});

// Add item to cart
function addToCart(productId) {
    // Find product from menu.js products array
    const product = typeof products !== 'undefined' ? products.find(p => p.id === productId) : null;

    if (!product) {
        alert('Product not found');
        return;
    }

    if (!product.inStock) {
        alert('Sorry, this item is currently out of stock');
        return;
    }

    // Check if item already in cart
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            quantity: 1
        });
    }

    // Save to localStorage
    saveCart();
    updateCartUI();
    updateCartCount();

    // Open cart sidebar
    openCart();

    // Show success feedback
    showNotification(`${product.name} added to cart!`);
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    updateCartCount();
}

// Update item quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);

    if (item) {
        item.quantity += change;

        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
            updateCartCount();
        }
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('belleFood_cart', JSON.stringify(cart));
}

// Update cart count badge
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cartCount, .cart-count');

    cartCountElements.forEach(el => {
        el.textContent = totalItems;
        el.style.display = totalItems > 0 ? 'flex' : 'none';
    });
}

// Update cart UI
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');

    if (!cartItemsContainer) return; // Not on a page with cart

    if (cart.length === 0) {
        cartEmpty.style.display = 'flex';
        cartFooter.style.display = 'none';
        cartItemsContainer.innerHTML = '';
        return;
    }

    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'block';

    // Render cart items
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p class="cart-item-category">${item.category}</p>
                <p class="cart-item-price">₦${item.price.toLocaleString()}</p>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, -1)" class="qty-btn">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" class="qty-btn">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <button onclick="removeFromCart(${item.id})" class="remove-btn" title="Remove item">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');

    // Update totals
    updateCartTotals();
}

// Update cart totals
function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = 500; // Fixed delivery fee
    const total = subtotal + delivery;

    const subtotalEl = document.getElementById('cartSubtotal');
    const deliveryEl = document.getElementById('cartDelivery');
    const totalEl = document.getElementById('cartTotal');

    if (subtotalEl) subtotalEl.textContent = `₦${subtotal.toLocaleString()}`;
    if (deliveryEl) deliveryEl.textContent = `₦${delivery.toLocaleString()}`;
    if (totalEl) totalEl.textContent = `₦${total.toLocaleString()}`;
}

// Open cart sidebar
function openCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');

    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close cart sidebar
function closeCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');

    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Go to checkout
function goToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }

    // Create WhatsApp order message
    const orderMessage = createWhatsAppOrder();
    const whatsappURL = `https://wa.me/2349137421838?text=${encodeURIComponent(orderMessage)}`;

    // Open WhatsApp
    window.open(whatsappURL, '_blank');
}

// Create WhatsApp order message
function createWhatsAppOrder() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = 500;
    const total = subtotal + delivery;

    let message = `🍽️ *NEW ORDER FROM BELLE FOOD WEBSITE*\n\n`;
    message += `📦 *Order Details:*\n`;
    message += `${'='.repeat(35)}\n\n`;

    cart.forEach((item, index) => {
        message += `${index + 1}. *${item.name}*\n`;
        message += `   Category: ${item.category}\n`;
        message += `   Price: ₦${item.price.toLocaleString()}\n`;
        message += `   Quantity: ${item.quantity}\n`;
        message += `   Subtotal: ₦${(item.price * item.quantity).toLocaleString()}\n\n`;
    });

    message += `${'='.repeat(35)}\n`;
    message += `💰 *Order Summary:*\n`;
    message += `   Subtotal: ₦${subtotal.toLocaleString()}\n`;
    message += `   Delivery: ₦${delivery.toLocaleString()}\n`;
    message += `   *Total: ₦${total.toLocaleString()}*\n\n`;
    message += `📍 Please provide your delivery address to complete this order.`;

    return message;
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => notification.classList.add('show'), 10);

    // Hide and remove notification
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Clear cart (for testing)
function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        updateCartUI();
        updateCartCount();
    }
}
