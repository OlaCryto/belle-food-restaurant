// Belle Food Restaurant - Carousel Functionality

let currentSlideIndex = 0;
let autoSlideInterval;

// Initialize carousel when page loads
document.addEventListener('DOMContentLoaded', function() {
    showSlide(currentSlideIndex);
    startAutoSlide();

    // Pause auto-slide when user hovers over carousel
    const carousel = document.querySelector('.featured-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopAutoSlide);
        carousel.addEventListener('mouseleave', startAutoSlide);
    }
});

// Move to next or previous slide
function moveSlide(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    currentSlideIndex += direction;

    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    }
    if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }

    showSlide(currentSlideIndex);
}

// Go to specific slide
function currentSlide(index) {
    currentSlideIndex = index;
    showSlide(currentSlideIndex);
}

// Display the current slide
function showSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dots .dot');

    // Remove active class from all slides and dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Add active class to current slide and dot
    if (slides[index]) {
        slides[index].classList.add('active');
    }
    if (dots[index]) {
        dots[index].classList.add('active');
    }
}

// Auto-slide functionality
function startAutoSlide() {
    stopAutoSlide(); // Clear any existing interval
    autoSlideInterval = setInterval(() => {
        moveSlide(1);
    }, 5000); // Change slide every 5 seconds
}

function stopAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
    }
}

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
        moveSlide(-1);
    } else if (event.key === 'ArrowRight') {
        moveSlide(1);
    }
});

// Touch/Swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(event) {
    touchStartX = event.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', function(event) {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;

    if (touchEndX < touchStartX - swipeThreshold) {
        // Swiped left
        moveSlide(1);
    }

    if (touchEndX > touchStartX + swipeThreshold) {
        // Swiped right
        moveSlide(-1);
    }
}

// Product Tabs Functionality
function switchTab(tabName) {
    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Remove active class from all tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Add active class to clicked button
    event.target.classList.add('active');

    // Add active class to corresponding content
    document.getElementById(tabName).classList.add('active');
}

// Mobile Menu Functionality
function openMobileMenu() {
    document.getElementById('mobileMenuDrawer').classList.add('active');
    document.getElementById('mobileMenuOverlay').classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
}

function closeMobileMenu() {
    document.getElementById('mobileMenuDrawer').classList.remove('active');
    document.getElementById('mobileMenuOverlay').classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

function switchMobileTab(tabName) {
    // Remove active class from all mobile tab buttons
    document.querySelectorAll('.mobile-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Remove active class from all mobile tab content
    document.querySelectorAll('.mobile-tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Add active class to clicked button
    event.target.classList.add('active');

    // Add active class to corresponding content
    if (tabName === 'menu') {
        document.getElementById('menu-tab').classList.add('active');
    } else if (tabName === 'categories') {
        document.getElementById('categories-tab').classList.add('active');
    }
}

// Close mobile menu when clicking on a link
document.addEventListener('DOMContentLoaded', function() {
    const menuLinks = document.querySelectorAll('.mobile-menu-list a, .mobile-categories-list a');
    menuLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
});
