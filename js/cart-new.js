/* ============================================
   BELLE FOOD - PROFESSIONAL CART SYSTEM
   Modern, fixed cart with perfect UX
   ============================================ */

(function() {
    'use strict';

    // Cart state
    let cart = [];
    const STORAGE_KEY = 'belleFood_cart';

    // Initialize cart from localStorage
    function initCart() {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                // Validate cart structure
                if (Array.isArray(parsed)) {
                    cart = parsed.filter(item =>
                        item &&
                        typeof item.id === 'number' &&
                        typeof item.quantity === 'number' &&
                        item.quantity > 0
                    );
                } else {
                    console.warn('Invalid cart data format, resetting cart');
                    cart = [];
                }
            } catch (e) {
                console.error('Failed to parse cart data:', e);
                cart = [];
                // Clear corrupted data
                localStorage.removeItem(STORAGE_KEY);
            }
        }
        updateCartUI();
        updateCartCount();
    }

    // Save cart to localStorage
    function saveCart() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        } catch (e) {
            console.error('Failed to save cart:', e);
            // Handle quota exceeded or other storage errors
            if (e.name === 'QuotaExceededError') {
                Toastify({
                    text: "⚠️ Storage full. Cart may not be saved.",
                    duration: 3000,
                    gravity: "top",
                    position: "right",
                    style: { background: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)" }
                }).showToast();
            }
        }
    }

    // Add item to cart
    window.addToCart = function(productId) {
        const product = typeof products !== 'undefined' ? products.find(p => p.id === productId) : null;

        if (!product) {
            Toastify({
                text: "❌ Product not found",
                duration: 3000,
                gravity: "top",
                position: "right",
                style: { background: "linear-gradient(135deg, #dc2626 0%, #ef4444 100%)" }
            }).showToast();
            return;
        }

        if (!product.inStock) {
            Toastify({
                text: "⚠️ Out of stock",
                duration: 3000,
                gravity: "top",
                position: "right",
                style: { background: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)" }
            }).showToast();
            return;
        }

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

        saveCart();
        updateCartUI();
        updateCartCount();

        Toastify({
            text: `✓ ${product.name} added!`,
            duration: 2000,
            gravity: "top",
            position: "right",
            style: { background: "linear-gradient(135deg, #10b981 0%, #34d399 100%)" }
        }).showToast();
    };

    // Remove item from cart
    window.removeFromCart = function(productId) {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        updateCartUI();
        updateCartCount();

        Toastify({
            text: "Item removed",
            duration: 1500,
            gravity: "top",
            position: "right",
            style: { background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)" }
        }).showToast();
    };

    // Update quantity
    window.updateQuantity = function(productId, change) {
        const item = cart.find(item => item.id === productId);
        if (!item) return;

        item.quantity += change;

        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }

        saveCart();
        updateCartUI();
        updateCartCount();
    };

    // Clear entire cart
    window.clearCart = function() {
        cart = [];
        saveCart();
        updateCartUI();
        updateCartCount();

        Toastify({
            text: "Cart cleared",
            duration: 2000,
            gravity: "top",
            position: "right",
            style: { background: "linear-gradient(135deg, #6b7280 0%, #4b5563 100%)" }
        }).showToast();
    };

    // Update cart count badge
    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const badges = document.querySelectorAll('.cart-count');
        badges.forEach(badge => {
            badge.textContent = totalItems;
            badge.style.display = totalItems > 0 ? 'flex' : 'none';
        });

        updateMobileCartFloat(totalItems);
    }

    function updateMobileCartFloat(totalItems) {
        const floatBadge = document.getElementById('mobileCartFloat');
        if (!floatBadge) return;

        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        document.getElementById('mobileCartCount').textContent = totalItems;
        document.getElementById('mobileCartItems').textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
        document.getElementById('mobileCartTotal').textContent = `₦${totalPrice.toLocaleString()}`;

        if (totalItems > 0) {
            floatBadge.classList.add('visible');
            floatBadge.classList.add('pulse');
            setTimeout(() => floatBadge.classList.remove('pulse'), 400);
        } else {
            floatBadge.classList.remove('visible');
        }

        floatBadge.onclick = () => toggleCart();
    }

    // Update cart UI
    function updateCartUI() {
        const cartItemsContainer = document.getElementById('cartItems');
        const cartEmpty = document.getElementById('cartEmpty');
        const cartFooter = document.getElementById('cartFooter');

        if (!cartItemsContainer) return;

        if (cart.length === 0) {
            cartItemsContainer.style.display = 'none';
            if (cartEmpty) cartEmpty.style.display = 'flex';
            if (cartFooter) cartFooter.style.display = 'none';
            return;
        }

        cartItemsContainer.style.display = 'block';
        if (cartEmpty) cartEmpty.style.display = 'none';
        if (cartFooter) cartFooter.style.display = 'block';

        // Render cart items
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">₦${item.price.toLocaleString()}</p>
                    <div class="cart-item-controls">
                        <button onclick="updateQuantity(${item.id}, -1)" class="qty-btn" aria-label="Decrease quantity">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="qty-display">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" class="qty-btn" aria-label="Increase quantity">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <button onclick="removeFromCart(${item.id})" class="cart-item-remove" aria-label="Remove item">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        // Update totals
        updateCartTotals();
    }

    // Update cart totals
    function updateCartTotals() {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const delivery = subtotal > 0 ? 500 : 0;
        const total = subtotal + delivery;

        const subtotalEl = document.getElementById('cartSubtotal');
        const deliveryEl = document.getElementById('cartDelivery');
        const totalEl = document.getElementById('cartTotal');

        if (subtotalEl) subtotalEl.textContent = `₦${subtotal.toLocaleString()}`;
        if (deliveryEl) deliveryEl.textContent = `₦${delivery.toLocaleString()}`;
        if (totalEl) totalEl.textContent = `₦${total.toLocaleString()}`;
    }

    // Open cart
    window.openCart = function() {
        const sidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('cartOverlay');
        const body = document.body;

        if (sidebar && overlay) {
            sidebar.classList.add('active');
            overlay.classList.add('active');
            body.style.overflow = 'hidden';
            body.style.position = 'fixed';
            body.style.width = '100%';
        }
    };

    // Close cart
    window.closeCart = function() {
        const sidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('cartOverlay');
        const body = document.body;

        if (sidebar && overlay) {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            body.style.overflow = '';
            body.style.position = '';
            body.style.width = '';
        }
    };

    // Checkout via WhatsApp
    window.goToCheckout = function() {
        if (cart.length === 0) {
            Toastify({
                text: "🛒 Cart is empty!",
                duration: 3000,
                gravity: "top",
                position: "right",
                style: { background: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)" }
            }).showToast();
            return;
        }

        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const delivery = 500;
        const total = subtotal + delivery;

        let message = "*🍽️ Belle Food Order*%0A%0A";
        message += "*Items:*%0A";

        cart.forEach(item => {
            message += `• ${item.name}%0A`;
            message += `  Qty: ${item.quantity} × ₦${item.price.toLocaleString()}%0A`;
            message += `  Subtotal: ₦${(item.price * item.quantity).toLocaleString()}%0A%0A`;
        });

        message += `*Subtotal:* ₦${subtotal.toLocaleString()}%0A`;
        message += `*Delivery:* ₦${delivery.toLocaleString()}%0A`;
        message += `*Total:* ₦${total.toLocaleString()}%0A%0A`;
        message += "_Please confirm my order. Thank you!_";

        const whatsappURL = `https://wa.me/2349137421838?text=${message}`;
        window.open(whatsappURL, '_blank');
    };

    // Initialize on page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCart);
    } else {
        initCart();
    }

})();
