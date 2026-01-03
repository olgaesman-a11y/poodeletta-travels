/**
 * Wanderlust Poodles - Interactive JavaScript
 * Handles smooth scrolling, scroll animations, and form interactions
 */

// ===========================
// Smooth Scroll for Navigation
// ===========================

document.querySelectorAll('a.smooth-scroll').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// Scroll-based Fade-in Animations
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: Unobserve after animation to improve performance
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with fade-in-scroll class
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in-scroll');
    fadeElements.forEach(element => {
        observer.observe(element);
    });
});

// ===========================
// Staggered Animation for Product Cards
// ===========================

const productCards = document.querySelectorAll('.product-card');
productCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
});

// ===========================
// Newsletter Form Handling
// ===========================

const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const emailInput = this.querySelector('input[type="email"]');
        const submitButton = this.querySelector('button[type="submit"]');
        const email = emailInput.value;

        // Basic email validation
        if (!isValidEmail(email)) {
            showFormMessage('Please enter a valid email address', 'error');
            return;
        }

        // Disable button and show loading state
        submitButton.disabled = true;
        const originalButtonText = submitButton.textContent;
        submitButton.textContent = 'Subscribing...';

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            showFormMessage('Thank you for subscribing! Check your email for exclusive designs.', 'success');
            emailInput.value = '';
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        }, 1500);
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormMessage(message, type) {
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const messageElement = document.createElement('p');
    messageElement.className = `form-message form-message-${type}`;
    messageElement.textContent = message;
    messageElement.style.cssText = `
        margin-top: 1rem;
        padding: 0.75rem;
        border-radius: 4px;
        text-align: center;
        font-size: 0.9rem;
        background-color: ${type === 'success' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 100, 100, 0.2)'};
        color: white;
        animation: fadeIn 0.3s ease;
    `;

    newsletterForm.appendChild(messageElement);

    setTimeout(() => {
        messageElement.style.opacity = '0';
        messageElement.style.transition = 'opacity 0.3s ease';
        setTimeout(() => messageElement.remove(), 300);
    }, 5000);
}

// ===========================
// Product Card Interaction
// ===========================

document.querySelectorAll('.product-card .btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const productCard = this.closest('.product-card');
        const productTitle = productCard.querySelector('.product-title').textContent;
        const productPrice = productCard.querySelector('.product-price').textContent;

        // Show product details (can be replaced with modal or navigation)
        alert(`Product: ${productTitle}\nPrice: ${productPrice}\n\nThis would open a product detail page or add to cart.`);
    });
});

// Optional: Click anywhere on card to view details
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', function(e) {
        // Don't trigger if button was clicked
        if (e.target.closest('.btn-secondary')) return;

        const productTitle = this.querySelector('.product-title').textContent;
        console.log(`Clicked on: ${productTitle}`);
        // Could trigger a modal or navigation here
    });
});

// ===========================
// Parallax Effect for Hero Pattern (Optional)
// ===========================

const heroPattern = document.querySelector('.hero-pattern');
if (heroPattern) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;
        heroPattern.style.transform = `translateY(${rate}px)`;
    });
}

// ===========================
// Add Hover Effect to Social Links
// ===========================

document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.1)';
    });

    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===========================
// Performance: Lazy Loading for Images
// ===========================

// If real images are added later, implement lazy loading
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    // Observe all images with data-src attribute
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===========================
// Header Scroll Effect (Optional Enhancement)
// ===========================

let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow to header when scrolled (if header is added)
    const header = document.querySelector('header');
    if (header) {
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    lastScroll = currentScroll;
});

// ===========================
// Accessibility: Focus Management
// ===========================

// Add visible focus indicators for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// ===========================
// Console Welcome Message
// ===========================

console.log('%c🐩 Welcome to Wanderlust Poodles! 🗺️', 'font-size: 16px; color: #C9A997; font-weight: bold;');
console.log('%cExplore the world through art and creativity', 'font-size: 12px; color: #666;');
