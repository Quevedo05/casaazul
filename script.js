// ======================== MENU TABS ========================
document.addEventListener('DOMContentLoaded', function() {
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuCategories = document.querySelectorAll('.menu-category');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const category = this.getAttribute('data-category');

            // Remove active class from all tabs
            menuTabs.forEach(t => t.classList.remove('active'));

            // Remove active class from all categories
            menuCategories.forEach(cat => cat.classList.remove('active'));

            // Add active class to clicked tab
            this.classList.add('active');

            // Add active class to corresponding category
            document.querySelector(`.menu-category[data-category="${category}"]`).classList.add('active');
        });
    });
});

// ======================== SCROLL ANIMATIONS ========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation on scroll
document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = document.querySelectorAll(
        '.section-title, .about__content, .promo-card, .pastry-item, .menu-item, .contact-item'
    );

    elementsToAnimate.forEach(el => {
        const rect = el.getBoundingClientRect();
        // Si el elemento está visible en el viewport inicial, no lo animes
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.style.opacity = '1';
        } else {
            // Si no está visible, prepáralo para animar
            el.style.opacity = '0';
            observer.observe(el);
        }
    });
});

// ======================== SMOOTH SCROLL ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offset = 80;
            const targetPosition = target.offsetTop - offset;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ======================== HEADER SCROLL EFFECT ========================
let lastScrollPosition = 0;

window.addEventListener('scroll', function() {
    lastScrollPosition = window.scrollY;
});

// ======================== LAZY LOAD OPTIMIZATION ========================
if ('IntersectionObserver' in window) {
    const imageElements = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.src = entry.target.dataset.src;
                entry.target.removeAttribute('data-src');
                observer.unobserve(entry.target);
            }
        });
    });

    imageElements.forEach(img => imageObserver.observe(img));
}


// ======================== MENU ITEM HOVER EFFECTS ========================
window.addEventListener('load', function() {
    // Asegurar que los elementos visibles al cargar estén con opacity correcta
    document.querySelectorAll('.section-title, .about__content, .promo-card, .pastry-item, .menu-item, .contact-item').forEach(el => {
        if (!el.style.opacity || el.style.opacity === '') {
            el.style.opacity = '1';
        }
    });
});
