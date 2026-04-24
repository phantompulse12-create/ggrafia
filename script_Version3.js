// ===============================
// POLSKA NOWOCZESNA - SCRIPTS
// ===============================

document.addEventListener('DOMContentLoaded', function() {
    initializeHamburger();
    initializeSmoothScroll();
    initializeScrollAnimations();
    initializeCounterAnimation();
    console.log('✅ Polska Nowoczesna - Script loaded');
});

// ===============================
// HAMBURGER MENU
// ===============================

function initializeHamburger() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when link is clicked
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// ===============================
// SMOOTH SCROLL
// ===============================

function initializeSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===============================
// SCROLL ANIMATIONS
// ===============================

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements
    const elementsToObserve = document.querySelectorAll(
        '.stat-card, .city-card, .struktura-item, .timeline-item, .metrics-list'
    );
    
    elementsToObserve.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.6s ease-out';
        observer.observe(element);
    });
}

// ===============================
// COUNTER ANIMATION (for numbers)
// ===============================

function initializeCounterAnimation() {
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                animateNumbers(entry.target);
                entry.target.dataset.animated = 'true';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.motyw-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

function animateNumbers(container) {
    const numberElements = container.querySelectorAll('.stat-number');
    
    numberElements.forEach(element => {
        const text = element.textContent;
        
        // Extract numeric value
        let numericValue = parseInt(text.replace(/[^\d]/g, ''));
        const suffix = text.replace(/\d/g, '').trim();
        
        if (!isNaN(numericValue)) {
            const increment = Math.ceil(numericValue / 40);
            let current = 0;
            
            const interval = setInterval(() => {
                current += increment;
                if (current >= numericValue) {
                    current = numericValue;
                    clearInterval(interval);
                }
                
                element.textContent = current.toLocaleString('pl-PL') + suffix;
            }, 30);
        }
    });
}

// ===============================
// ACTIVE NAVIGATION LINK
// ===============================

window.addEventListener('scroll', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = 'var(--text-light)';
        const href = link.getAttribute('href');
        if (href === `#${current}`) {
            link.style.color = 'var(--accent)';
        }
    });
});

// ===============================
// NAVBAR SHADOW ON SCROLL
// ===============================

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.borderBottomColor = 'rgba(0, 217, 255, 0.3)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 217, 255, 0.1)';
    } else {
        navbar.style.borderBottomColor = 'rgba(0, 217, 255, 0.1)';
        navbar.style.boxShadow = 'none';
    }
});

// ===============================
// PERFORMANCE & CLEANUP
// ===============================

window.addEventListener('load', () => {
    console.log('🚀 Polska Nowoczesna - Full load complete');
});