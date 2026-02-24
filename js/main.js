// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }

    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mobileMenu) {
                mobileMenu.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav') && navMenu && navMenu.classList.contains('active')) {
            if (mobileMenu) {
                mobileMenu.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (header) {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
        }
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed header
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Savings Calculator
function updateCalculator() {
    const avgPrice = parseFloat(document.getElementById('avgPrice')?.value || 0);
    const tripsMonth = parseInt(document.getElementById('tripsMonth')?.value || 0);
    const avgPassengers = parseInt(document.getElementById('avgPassengers')?.value || 0);
    const competitorFee = parseFloat(document.getElementById('competitorFee')?.value || 0);
    
    // Calculate annual totals
    const tripsPerYear = tripsMonth * 12;
    const totalPassengersPerYear = tripsPerYear * avgPassengers;
    const annualRevenue = tripsPerYear * avgPrice;
    
    // Calculate fees
    const currentAnnualFees = annualRevenue * competitorFee;
    const gofishAnnualFees = totalPassengersPerYear * 1.50;
    const annualSavings = currentAnnualFees - gofishAnnualFees;
    
    // Format and display results
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(Math.max(0, amount));
    };
    
    const currentFeesEl = document.getElementById('currentFees');
    const gofishFeesEl = document.getElementById('gofishFees');
    const totalSavingsEl = document.getElementById('totalSavings');
    
    if (currentFeesEl) currentFeesEl.textContent = formatCurrency(currentAnnualFees);
    if (gofishFeesEl) gofishFeesEl.textContent = formatCurrency(gofishAnnualFees);
    if (totalSavingsEl) totalSavingsEl.textContent = formatCurrency(annualSavings);
    
    // Add positive/negative styling
    if (totalSavingsEl) {
        if (annualSavings > 0) {
            totalSavingsEl.style.color = '#059669';
        } else {
            totalSavingsEl.style.color = '#dc2626';
        }
    }
}

// Initialize calculator on page load and add event listeners
document.addEventListener('DOMContentLoaded', function() {
    const calcInputs = ['avgPrice', 'tripsMonth', 'avgPassengers', 'competitorFee'];
    
    calcInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', updateCalculator);
            element.addEventListener('change', updateCalculator);
        }
    });
    
    // Initial calculation
    updateCalculator();
});

// Form handling and validation
const demoForm = document.getElementById('demo-form');
if (demoForm) {
    demoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const formObject = {};
        formData.forEach((value, key) => {
            formObject[key] = value;
        });

        // Basic validation
        if (!formObject.businessName || !formObject.captainName || !formObject.email || !formObject.boatType) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formObject.email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }

        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Starting Your Trial...';
        submitBtn.disabled = true;

        // Check if form has actual action URL configured
        const formAction = this.getAttribute('action');
        if (this.hasAttribute('netlify')) {
            // Netlify forms - let it submit normally
            showNotification('Starting your free trial...', 'info');
            this.submit();
            return;
        }
        
        // Demo mode - simulate form submission
        setTimeout(() => {
            showNotification('🎣 Success! Check your email for trial setup instructions. Our team will contact you within 24 hours to get you started.', 'success');
            demoForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Reset form labels
            const labels = demoForm.querySelectorAll('label');
            labels.forEach(label => {
                label.style.top = '1rem';
                label.style.fontSize = '1rem';
                label.style.color = '#64748b';
                label.style.background = 'transparent';
                label.style.padding = '0';
            });
        }, 2000);

        // In production, this would integrate with their actual signup system
        console.log('Demo form submitted:', formObject);
    });
}

// Form label animations
document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(field => {
    field.addEventListener('focus', function() {
        const label = this.nextElementSibling;
        if (label && label.tagName === 'LABEL') {
            animateLabel(label, true);
        }
    });

    field.addEventListener('blur', function() {
        const label = this.nextElementSibling;
        if (label && label.tagName === 'LABEL' && !this.value) {
            animateLabel(label, false);
        }
    });

    // Check if field has value on load
    field.addEventListener('input', function() {
        const label = this.nextElementSibling;
        if (label && label.tagName === 'LABEL') {
            if (this.value) {
                animateLabel(label, true);
            }
        }
    });
});

function animateLabel(label, active) {
    if (active) {
        label.style.top = '-10px';
        label.style.left = '15px';
        label.style.fontSize = '0.8rem';
        label.style.color = '#0ea5e9';
        label.style.background = 'white';
        label.style.padding = '0 8px';
    } else {
        label.style.top = '1rem';
        label.style.left = '1rem';
        label.style.fontSize = '1rem';
        label.style.color = '#64748b';
        label.style.background = 'transparent';
        label.style.padding = '0';
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    // Add styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                z-index: 10000;
                max-width: 400px;
                background: white;
                border-radius: 12px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
                transform: translateX(100%);
                transition: transform 0.3s ease;
                border-left: 4px solid #3b82f6;
            }
            
            .notification.show {
                transform: translateX(0);
            }
            
            .notification-success {
                border-left-color: #059669;
            }
            
            .notification-error {
                border-left-color: #dc2626;
            }
            
            .notification-info {
                border-left-color: #0ea5e9;
            }
            
            .notification-content {
                display: flex;
                align-items: flex-start;
                justify-content: space-between;
                padding: 1rem 1.5rem;
                gap: 1rem;
            }
            
            .notification-message {
                color: #1f2937;
                font-size: 0.9rem;
                line-height: 1.5;
                flex: 1;
            }
            
            .notification-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                color: #9ca3af;
                cursor: pointer;
                padding: 0;
                line-height: 1;
                flex-shrink: 0;
            }
            
            .notification-close:hover {
                color: #374151;
            }
            
            @media (max-width: 768px) {
                .notification {
                    right: 10px;
                    left: 10px;
                    max-width: none;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Add to page
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Handle close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', function() {
        hideNotification(notification);
    });

    // Auto hide after 8 seconds for success messages, 5 seconds for others
    const autoHideDelay = type === 'success' ? 8000 : 5000;
    setTimeout(() => {
        hideNotification(notification);
    }, autoHideDelay);
}

function hideNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = document.querySelectorAll('.feature-card, .testimonial-card, .problem-card, .calc-container, .comparison-table');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
});

// Add CSS animation styles
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .feature-card,
    .testimonial-card,
    .problem-card,
    .calc-container,
    .comparison-table {
        opacity: 0;
        transform: translateY(40px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    .feature-card.animate-in,
    .testimonial-card.animate-in,
    .problem-card.animate-in,
    .calc-container.animate-in,
    .comparison-table.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .feature-card {
        transition-delay: 0.1s;
    }
    
    .feature-card:nth-child(2) {
        transition-delay: 0.2s;
    }
    
    .feature-card:nth-child(3) {
        transition-delay: 0.3s;
    }
    
    .feature-card:nth-child(4) {
        transition-delay: 0.4s;
    }
    
    .feature-card:nth-child(5) {
        transition-delay: 0.5s;
    }
    
    .feature-card:nth-child(6) {
        transition-delay: 0.6s;
    }
    
    .testimonial-card:nth-child(2) {
        transition-delay: 0.2s;
    }
    
    .testimonial-card:nth-child(3) {
        transition-delay: 0.4s;
    }
    
    .problem-card:nth-child(2) {
        transition-delay: 0.2s;
    }
    
    .problem-card:nth-child(3) {
        transition-delay: 0.4s;
    }
`;
document.head.appendChild(animationStyles);

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    }
    
    updateCounter();
}

// Trigger counter animations when hero stats come into view
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate any counter elements in hero stats
                const counters = entry.target.querySelectorAll('[data-count]');
                counters.forEach(counter => {
                    const target = parseInt(counter.dataset.count);
                    animateCounter(counter, target);
                });
                
                // Only animate once
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statsObserver.observe(heroStats);
}

// Add loading states and preload critical images
function preloadImages() {
    const criticalImages = [
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5',
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e'
    ];

    criticalImages.forEach(imageSrc => {
        const img = new Image();
        img.src = imageSrc;
    });
}

// Performance optimization: Lazy load non-critical images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    // Apply lazy loading to images with data-src attribute
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add enhanced analytics tracking
function trackEvent(eventName, eventData = {}) {
    // Google Analytics 4 Event Tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
    
    // Console log for development
    console.log('Analytics Event:', eventName, eventData);
}

// Track important user interactions
document.addEventListener('DOMContentLoaded', function() {
    // Track demo form starts
    const demoInputs = document.querySelectorAll('#demo-form input, #demo-form select, #demo-form textarea');
    demoInputs.forEach(input => {
        input.addEventListener('focus', function() {
            trackEvent('demo_form_started', {
                field_name: this.name
            });
        }, { once: true });
    });
    
    // Track calculator usage
    const calcInputs = document.querySelectorAll('#calculator input, #calculator select');
    let calculatorUsed = false;
    calcInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (!calculatorUsed) {
                trackEvent('calculator_used');
                calculatorUsed = true;
            }
        });
    });
    
    // Track CTA button clicks
    document.querySelectorAll('.btn-primary').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const btnText = this.textContent.trim();
            trackEvent('cta_clicked', {
                button_text: btnText,
                button_location: this.closest('section')?.className || 'unknown'
            });
        });
    });
    
    // Track scroll depth
    let maxScroll = 0;
    const scrollMilestones = [25, 50, 75, 100];
    const scrolledMilestones = new Set();
    
    window.addEventListener('scroll', function() {
        const scrollPercent = Math.round((window.scrollY + window.innerHeight) / document.body.scrollHeight * 100);
        maxScroll = Math.max(maxScroll, scrollPercent);
        
        scrollMilestones.forEach(milestone => {
            if (scrollPercent >= milestone && !scrolledMilestones.has(milestone)) {
                scrolledMilestones.add(milestone);
                trackEvent('scroll_depth', {
                    scroll_percent: milestone
                });
            }
        });
    });
});

// Initialize everything on page load
document.addEventListener('DOMContentLoaded', function() {
    preloadImages();
    
    // Add smooth reveal for hero section
    setTimeout(() => {
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.classList.add('loaded');
        }
    }, 300);
    
    // Initialize tooltips or other interactive elements
    initializeInteractiveElements();
});

function initializeInteractiveElements() {
    // Add hover effects to pricing table rows
    const tableRows = document.querySelectorAll('.table-row');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f0f9ff';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });
    });
    
    // Add interactive demo to hero booking overlay
    const bookingDemo = document.querySelector('.booking-demo');
    if (bookingDemo) {
        bookingDemo.addEventListener('click', function() {
            this.style.transform = 'scale(1.05)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    }
}

// Add loading state styles
const loadingStyles = document.createElement('style');
loadingStyles.textContent = `
    .lazy {
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    .lazy.loaded {
        opacity: 1;
    }
    
    .hero {
        opacity: 0;
        transition: opacity 1s ease;
    }
    
    .hero.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(loadingStyles);

// Service Worker for PWA capabilities (optional)
if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobile-menu');
        const navMenu = document.querySelector('.nav-menu');
        if (mobileMenu && navMenu && navMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
        
        // ESC key also closes notifications
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(notification => {
            hideNotification(notification);
        });
    }
});