/* ============================================
   BELLE FOOD - SCROLL ANIMATIONS
   Elements fade/slide in when scrolling into view
   Modern Intersection Observer API (2025)
   ============================================ */

(function() {
    'use strict';

    // ============================================
    // CONFIGURATION
    // ============================================

    const config = {
        // When to trigger (0 = as soon as visible, 1 = fully visible)
        threshold: 0.1,

        // Trigger once or every time?
        triggerOnce: false, // false = animates when scrolling back up too

        // Root margin (trigger slightly before element enters viewport)
        rootMargin: '0px 0px -50px 0px'
    };

    // ============================================
    // INTERSECTION OBSERVER
    // ============================================

    const observerOptions = {
        threshold: config.threshold,
        rootMargin: config.rootMargin
    };

    // Create observer
    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    // Callback function
    function handleIntersection(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Element is visible - add 'visible' class
                entry.target.classList.add('visible');

                // If triggerOnce is true, stop observing this element
                if (config.triggerOnce) {
                    observer.unobserve(entry.target);
                }
            } else {
                // Element is not visible - remove 'visible' class
                // This makes it animate again when scrolling back up
                if (!config.triggerOnce) {
                    entry.target.classList.remove('visible');
                }
            }
        });
    }

    // ============================================
    // INITIALIZE ANIMATIONS
    // ============================================

    function initScrollAnimations() {
        // Select all elements with animation classes
        const animatedElements = document.querySelectorAll(
            '.fade-in-on-scroll, .slide-in-left, .slide-in-right, .scale-in, .stagger-item'
        );

        // Observe each element
        animatedElements.forEach((element, index) => {
            // Add stagger delay for .stagger-item elements
            if (element.classList.contains('stagger-item')) {
                const delay = index * 0.1; // 0.1s delay between each item
                element.style.transitionDelay = `${delay}s`;
            }

            observer.observe(element);
        });

        console.log(`🎬 Scroll animations initialized: ${animatedElements.length} elements`);
    }

    // ============================================
    // AUTO-DETECT AND ANIMATE SECTIONS
    // ============================================

    function autoDetectSections() {
        // Automatically add animation classes to common sections
        const sections = document.querySelectorAll('section:not(.hero)');

        sections.forEach((section, index) => {
            // Don't add if already has animation class
            if (!section.classList.contains('fade-in-on-scroll')) {
                section.classList.add('fade-in-on-scroll');
            }
        });

        // Auto-detect product/category cards
        const cards = document.querySelectorAll(
            '.product-card:not(.visible), .menu-product-card:not(.visible), .category-card:not(.visible)'
        );

        cards.forEach((card, index) => {
            if (!card.classList.contains('stagger-item')) {
                card.classList.add('stagger-item');
            }
        });

        // Auto-detect feature cards, mission cards, value items
        const specialCards = document.querySelectorAll(
            '.feature-card, .mission-card, .value-item'
        );

        specialCards.forEach((card, index) => {
            if (!card.classList.contains('stagger-item')) {
                card.classList.add('stagger-item');
            }
        });
    }

    // ============================================
    // CUSTOM ANIMATIONS FOR SPECIFIC ELEMENTS
    // ============================================

    function addCustomAnimations() {
        // Products section title - slide from left
        const productsTitles = document.querySelectorAll('.products-title, .categories-title');
        productsTitles.forEach(title => {
            if (!title.classList.contains('slide-in-left')) {
                title.classList.add('slide-in-left');
            }
        });

        // Products subtitle - slide from right
        const productsSubtitles = document.querySelectorAll('.products-subtitle, .categories-subtitle');
        productsSubtitles.forEach(subtitle => {
            if (!subtitle.classList.contains('slide-in-right')) {
                subtitle.classList.add('slide-in-right');
            }
        });

        // Section labels (About page)
        const sectionLabels = document.querySelectorAll('.section-label');
        sectionLabels.forEach(label => {
            if (!label.classList.contains('fade-in-on-scroll')) {
                label.classList.add('fade-in-on-scroll');
            }
        });

        // Story stats (About page)
        const statItems = document.querySelectorAll('.stat-item');
        statItems.forEach(item => {
            if (!item.classList.contains('scale-in')) {
                item.classList.add('scale-in');
            }
        });

        // Footer sections
        const footerSections = document.querySelectorAll('.footer-brand, .footer-section, .footer-instagram');
        footerSections.forEach((section, index) => {
            if (!section.classList.contains('stagger-item')) {
                section.classList.add('stagger-item');
            }
        });
    }

    // ============================================
    // NAVBAR SHOW/HIDE ON SCROLL
    // ============================================

    let lastScrollY = window.scrollY;
    const navbar = document.querySelector('.navbar');

    function handleNavbarScroll() {
        const currentScrollY = window.scrollY;

        if (navbar) {
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                // Scrolling down - hide navbar
                navbar.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up - show navbar
                navbar.style.transform = 'translateY(0)';
            }
        }

        lastScrollY = currentScrollY;
    }

    // Throttle scroll event for performance
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleNavbarScroll();
                ticking = false;
            });
            ticking = true;
        }
    });

    // ============================================
    // PARALLAX EFFECT (OPTIONAL)
    // ============================================

    function initParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');

        function updateParallax() {
            parallaxElements.forEach(element => {
                const speed = element.dataset.parallax || 0.5;
                const yPos = -(window.scrollY * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        }

        if (parallaxElements.length > 0) {
            window.addEventListener('scroll', () => {
                if (!ticking) {
                    window.requestAnimationFrame(() => {
                        updateParallax();
                        ticking = false;
                    });
                    ticking = true;
                }
            });
        }
    }

    // ============================================
    // SCROLL PROGRESS INDICATOR
    // ============================================

    function createScrollProgressBar() {
        // Create progress bar element
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress-bar';
        progressBar.innerHTML = '<div class="scroll-progress-fill"></div>';
        document.body.appendChild(progressBar);

        // Update on scroll
        function updateScrollProgress() {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;

            const fill = document.querySelector('.scroll-progress-fill');
            if (fill) {
                fill.style.width = scrolled + '%';
            }
        }

        window.addEventListener('scroll', updateScrollProgress);
        updateScrollProgress();
    }

    // Add CSS for progress bar
    function addProgressBarStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .scroll-progress-bar {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 3px;
                background: rgba(0, 0, 0, 0.1);
                z-index: 9999;
                pointer-events: none;
            }
            .scroll-progress-fill {
                height: 100%;
                background: linear-gradient(90deg, var(--primary-red) 0%, var(--primary-orange) 100%);
                width: 0%;
                transition: width 0.2s ease-out;
            }
            .navbar {
                transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
        `;
        document.head.appendChild(style);
    }

    // ============================================
    // INITIALIZE EVERYTHING
    // ============================================

    function init() {
        // Check if Intersection Observer is supported
        if (!('IntersectionObserver' in window)) {
            console.warn('⚠️ Intersection Observer not supported. Scroll animations disabled.');
            // Fallback: make all elements visible immediately
            document.querySelectorAll('.fade-in-on-scroll, .slide-in-left, .slide-in-right, .scale-in, .stagger-item')
                .forEach(el => el.classList.add('visible'));
            return;
        }

        // Run initialization
        autoDetectSections();
        addCustomAnimations();
        initScrollAnimations();
        initParallax();
        createScrollProgressBar();
        addProgressBarStyles();

        console.log('✅ Scroll animations ready!');
    }

    // ============================================
    // RUN ON DOM READY
    // ============================================

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Re-initialize when new content is added (for dynamic content)
    window.reinitScrollAnimations = function() {
        autoDetectSections();
        addCustomAnimations();
        initScrollAnimations();
    };

})();
