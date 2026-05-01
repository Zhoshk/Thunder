// ===== FAQ Toggle Functionality =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle current item
        item.classList.toggle('active');
    });
});

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Button Click Handlers =====
const tryFreeButtons = document.querySelectorAll('.btn-try-free');
const primaryButtons = document.querySelectorAll('.btn-primary');
const loginBtn = document.querySelector('.btn-login');
const outlineBtn = document.querySelector('.btn-outline');

tryFreeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        handleTryFree();
    });
});

primaryButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        handleGetStarted();
    });
});

if (loginBtn) {
    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        handleLogin();
    });
}

if (outlineBtn) {
    outlineBtn.addEventListener('click', (e) => {
        e.preventDefault();
        handleSeeDetails();
    });
}

// Action Handler Functions
function handleTryFree() {
    console.log('Try Free clicked');
    // Scroll to newsletter section
    const newsletter = document.getElementById('newsletter');
    if (newsletter) {
        newsletter.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function handleGetStarted() {
    console.log('Get Started clicked');
    // Open signup modal or redirect
    showNotification('Redirecting to signup page...');
}

function handleLogin() {
    console.log('Login clicked');
    showNotification('Redirecting to login page...');
}

function handleSeeDetails() {
    console.log('See Details clicked');
    // Scroll to features section
    const features = document.getElementById('features');
    if (features) {
        features.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ===== Testimonial Navigation =====
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        showNotification('Loading previous testimonial...');
    });

    nextBtn.addEventListener('click', () => {
        showNotification('Loading next testimonial...');
    });
}

// ===== Newsletter Form Handler =====
const newsletterForm = document.querySelector('.newsletter-form');
const newsletterInput = document.querySelector('.newsletter-input');
const newsletterBtn = document.querySelector('.newsletter-btn');

if (newsletterForm && newsletterBtn) {
    newsletterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const email = newsletterInput.value.trim();
        
        if (email === '') {
            showNotification('Please enter your email address', 'error');
        } else if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
        } else {
            showNotification('Thank you for subscribing!', 'success');
            newsletterInput.value = '';
        }
    });

    // Allow Enter key to submit
    newsletterInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            newsletterBtn.click();
        }
    });
}

// ===== Helper Functions =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#dc2626' : type === 'success' ? '#16a34a' : '#2563eb'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        z-index: 10000;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===== Add Animation Keyframes =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ===== Intersection Observer for Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards and other elements
document.querySelectorAll('.feature-card, .faq-item, .planning-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ===== Active Navigation Link Indicator =====
const navLinks = document.querySelectorAll('.nav-menu a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== Navbar Sticky Effect =====
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    lastScrollTop = scrollTop;
});

// ===== Mobile Menu Toggle (Optional) =====
function addMobileMenuToggle() {
    const navbar = document.querySelector('.navbar-container');
    const navMenu = document.querySelector('.nav-menu');

    if (window.innerWidth <= 768 && !document.querySelector('.menu-toggle')) {
        const menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '☰';
        menuToggle.style.cssText = `
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #333;
            display: flex;
            align-items: center;
            padding: 0.5rem;
        `;

        menuToggle.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        });

        navbar.insertBefore(menuToggle, navMenu);
    }
}

// Add mobile menu on load and resize
window.addEventListener('load', addMobileMenuToggle);
window.addEventListener('resize', addMobileMenuToggle);

// ===== Lazy Loading Images =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== Debounce Function for Performance =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== Window Resize Handler =====
const handleResize = debounce(() => {
    // Handle responsive behavior
    addMobileMenuToggle();
}, 250);

window.addEventListener('resize', handleResize);

// ===== Initialize Page =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('Thunder Landing Page Loaded Successfully');
    
    // Add any initialization code here
    setupAccessibility();
    setupFormValidation();
});

// ===== Accessibility =====
function setupAccessibility() {
    // Add focus styles
    const style = document.createElement('style');
    style.textContent = `
        a:focus, button:focus, input:focus {
            outline: 2px solid #2563eb;
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(style);
}

// ===== Form Validation =====
function setupFormValidation() {
    const inputs = document.querySelectorAll('input');
    
    inputs.forEach(input => {
        input.addEventListener('blur', (e) => {
            if (input.type === 'email' && input.value) {
                if (!isValidEmail(input.value)) {
                    input.style.borderColor = '#dc2626';
                } else {
                    input.style.borderColor = '#16a34a';
                }
            }
        });

        input.addEventListener('focus', (e) => {
            input.style.borderColor = '#2563eb';
        });
    });
}

// ===== Track User Analytics (Optional) =====
function trackEvent(eventName, eventData = {}) {
    console.log(`Event: ${eventName}`, eventData);
    // Add your analytics code here (Google Analytics, Mixpanel, etc.)
}

// Track page view
trackEvent('page_view', {
    page: document.title,
    url: window.location.href
});

// Track button clicks
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', (e) => {
        trackEvent('button_click', {
            buttonText: button.textContent,
            buttonClass: button.className
        });
    });
});
