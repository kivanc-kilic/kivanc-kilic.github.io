/* ========================================
   UNIQUE PORTFOLIO - INTERACTIVE JAVASCRIPT
   ======================================== */

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initLanguage();
    initDarkMode();
    initCustomCursor();
    initMobileMenu();
    initSmoothScroll();
    initScrollReveal();
    initContactForm();
    initMagneticButtons();
    initTextScramble();
    setActiveNavLink();
    addFloatingShapes();
    initReadingProgress();
    initPageTransitions();
    initAnimatedStats();
    initAtlasLayers();
});

/* ========================================
   LANGUAGE TOGGLE (TR / EN)
   ======================================== */
function text(tr, en) {
    return document.documentElement.lang === 'en' ? en : tr;
}

function initLanguage() {
    const root = document.documentElement;
    const button = document.getElementById('langToggle');

    function apply(lang) {
        root.lang = lang;
        document.title = document.body.getAttribute('data-title-' + lang);
        button.textContent = lang === 'tr' ? 'EN' : 'TR';
        button.setAttribute('aria-label', lang === 'tr' ? 'Switch to English' : "Türkçe'ye geç");
        document.querySelectorAll('[data-ph-tr]').forEach(el => {
            el.placeholder = el.getAttribute('data-ph-' + lang);
        });
        try { localStorage.setItem('lang', lang); } catch (e) {}
    }

    apply(root.lang === 'en' ? 'en' : 'tr');
    button.addEventListener('click', () => {
        apply(root.lang === 'tr' ? 'en' : 'tr');
        // Validation messages are in the previous language.
        document.querySelectorAll('.error-message.visible').forEach(el => el.classList.remove('visible'));
        const formMessage = document.getElementById('formMessage');
        if (formMessage) formMessage.className = 'form-message';
    });
}

/* ========================================
   ANATOMY ATLAS LAYERS
   ======================================== */
function initAtlasLayers() {
    const images = document.querySelectorAll('.atlas-stage img');
    const buttons = document.querySelectorAll('.atlas-layers button');

    buttons.forEach((button, i) => button.addEventListener('click', () => {
        images.forEach((img, k) => img.classList.toggle('on', i === k));
        buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(i === k)));
    }));
}

/* ========================================
   DARK MODE TOGGLE
   ======================================== */
function initDarkMode() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    html.setAttribute('data-theme', currentTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
}

/* ========================================
   CUSTOM CURSOR
   ======================================== */
function initCustomCursor() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const cursor = document.createElement('div');
    const cursorDot = document.createElement('div');
    cursor.className = 'cursor';
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursor);
    document.body.appendChild(cursorDot);
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });
    
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    const hoverElements = document.querySelectorAll('a, button, .bento-card, .project-card, .info-card, .about-card, .value-card, .contact-card');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
}

/* ========================================
   FLOATING BACKGROUND SHAPES
   ======================================== */
function addFloatingShapes() {
    const shapesContainer = document.createElement('div');
    shapesContainer.className = 'bg-shapes';
    shapesContainer.innerHTML = `
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
    `;
    document.body.prepend(shapesContainer);
}

/* ========================================
   MOBILE MENU
   ======================================== */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (!hamburger || !navLinks) return;
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', navLinks.classList.contains('active'));
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
}

/* ========================================
   SET ACTIVE NAV LINK
   ======================================== */
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/* ========================================
   SMOOTH SCROLL
   ======================================== */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ========================================
   SCROLL REVEAL ANIMATIONS
   ======================================== */
function initScrollReveal() {
    if (reducedMotion) return;

    const revealElements = [...document.querySelectorAll('.bento-card, .project-card, .info-card, .about-card, .value-card, .contact-card, .skill-item, .cv-section, .about-content, .contact-form-container')]
        // Content already on screen is shown at once; only what is below the fold animates in.
        .filter(el => el.getBoundingClientRect().top > window.innerHeight);
    
    revealElements.forEach(el => {
        el.classList.add('reveal');
    });
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => observer.observe(el));
}

/* ========================================
   MAGNETIC BUTTONS EFFECT
   ======================================== */
function initMagneticButtons() {
    if (reducedMotion) return;
    const magneticElements = document.querySelectorAll('.bento-card, .submit-btn, .nav-links a');
    
    magneticElements.forEach(el => {
        el.classList.add('magnetic');
        
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            el.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0, 0)';
        });
    });
}

/* ========================================
   TEXT SCRAMBLE EFFECT
   ======================================== */
function initTextScramble() {
    const heroTitle = document.querySelector('.hero h1');
    if (!heroTitle || reducedMotion) return;
    
    const originalText = heroTitle.innerHTML;
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    let iterations = 0;
    const textContent = heroTitle.textContent;
    
    setTimeout(() => {
        const interval = setInterval(() => {
            heroTitle.innerHTML = textContent.split('').map((char, index) => {
                if (char === ' ') return ' ';
                if (index < iterations) {
                    return char;
                }
                return chars[Math.floor(Math.random() * chars.length)];
            }).join('');
            
            if (iterations >= textContent.length) {
                clearInterval(interval);
                heroTitle.innerHTML = originalText;
            }
            
            iterations += 1/2;
        }, 30);
    }, 500);
}

/* ========================================
   CONTACT FORM VALIDATION
   ======================================== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    const nameInput = document.getElementById('name');
    const messageInput = document.getElementById('message');
    const formMessage = document.getElementById('formMessage');
    
    if (nameInput) {
        nameInput.addEventListener('blur', () => validateField(nameInput, validateName));
        nameInput.addEventListener('input', () => clearError(nameInput));
    }
    
    if (messageInput) {
        messageInput.addEventListener('blur', () => validateField(messageInput, validateMessage));
        messageInput.addEventListener('input', () => clearError(messageInput));
    }
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isNameValid = validateField(nameInput, validateName);
        const isMessageValid = validateField(messageInput, validateMessage);
        
        if (isNameValid && isMessageValid) {
            // The site has no server: open the visitor's email app with the message filled in.
            const subject = text('Portfolyo sitesinden mesaj: ', 'Message from your portfolio: ') + nameInput.value.trim();
            window.location.href = 'mailto:kilic.kivanc321@gmail.com?subject=' + encodeURIComponent(subject) +
                '&body=' + encodeURIComponent(messageInput.value.trim());
            showFormMessage('success', text(
                'E-posta uygulaman açılıyor. Mesajı oradan gönderebilirsin.',
                'Your email app is opening. Send the message from there.'
            ));
        } else {
            showFormMessage('error', text('Lütfen iki alanı da doldur.', 'Please fill in both fields.'));
            form.style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                form.style.animation = '';
                hideFormMessage();
            }, 3000);
        }
    });
    
    function validateName(value) {
        if (!value.trim()) {
            return text('Adını yaz.', 'Enter your name.');
        }
        if (value.trim().length < 2) {
            return text('Ad en az 2 karakter olmalı.', 'Name must be at least 2 characters.');
        }
        return null;
    }
    
    function validateMessage(value) {
        if (!value.trim()) {
            return text('Mesajını yaz.', 'Write your message.');
        }
        if (value.trim().length < 10) {
            return text('Mesaj en az 10 karakter olmalı.', 'Message must be at least 10 characters.');
        }
        return null;
    }
    
    function validateField(input, validatorFn) {
        if (!input) return true;
        
        const error = validatorFn(input.value);
        const errorElement = input.parentElement.querySelector('.error-message');
        
        if (error) {
            input.classList.add('error');
            if (errorElement) {
                errorElement.textContent = error;
                errorElement.classList.add('visible');
            }
            return false;
        } else {
            input.classList.remove('error');
            if (errorElement) {
                errorElement.classList.remove('visible');
            }
            return true;
        }
    }
    
    function clearError(input) {
        if (!input) return;
        
        input.classList.remove('error');
        const errorElement = input.parentElement.querySelector('.error-message');
        if (errorElement) {
            errorElement.classList.remove('visible');
        }
    }
    
    function showFormMessage(type, message) {
        if (!formMessage) return;
        
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
    }
    
    function hideFormMessage() {
        if (!formMessage) return;
        
        formMessage.className = 'form-message';
        formMessage.textContent = '';
    }
}

/* ========================================
   SCROLL EFFECTS (Parallax & Navbar)
   ======================================== */
window.addEventListener('scroll', throttle(() => {
    const scrolled = window.pageYOffset;
    const navbar = document.querySelector('.navbar');
    const shapes = document.querySelectorAll('.shape');
    
    // Navbar shadow effect
    if (navbar) {
        navbar.style.boxShadow = scrolled > 100 ? '0 4px 30px rgba(0, 0, 0, 0.1)' : 'none';
    }
    
    // Parallax effect for shapes
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.05;
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
}, 10));

/* ========================================
   READING PROGRESS INDICATOR
   ======================================== */
function initReadingProgress() {
    const progressBar = document.getElementById('readingProgress');
    if (!progressBar) return;
    
    function updateProgress() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollableHeight = documentHeight - windowHeight;
        const progress = scrollableHeight > 0 ? (scrollTop / scrollableHeight) * 100 : 0;
        
        progressBar.style.width = Math.min(progress, 100) + '%';
    }
    
    window.addEventListener('scroll', throttle(updateProgress, 10));
    updateProgress();
}

/* ========================================
   PAGE TRANSITIONS
   ======================================== */
function initPageTransitions() {
    if (document.body.style.opacity === '') {
        document.body.style.opacity = '0';
        requestAnimationFrame(() => {
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 50);
        });
    }
    
    // Restore the page when the visitor returns with the back button.
    window.addEventListener('pageshow', () => document.body.classList.remove('page-transitioning'));

    document.querySelectorAll('a[href$=".html"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            
            if (href.startsWith('http') || href.startsWith('#') || href === currentPage) {
                return;
            }
            
            e.preventDefault();
            document.body.classList.add('page-transitioning');
            setTimeout(() => {
                window.location.href = href;
            }, 300);
        });
    });
}

/* ========================================
   ANIMATED STATS
   ======================================== */
function initAnimatedStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statNumbers.length === 0 || reducedMotion) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const animateValue = (element, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentValue = Math.floor(progress * (end - start) + start);
            element.textContent = currentValue + (element.dataset.suffix || '');
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.textContent = end + (element.dataset.suffix || '');
            }
        };
        window.requestAnimationFrame(step);
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const targetValue = parseInt(element.dataset.target || element.textContent);
                const suffix = element.dataset.suffix || '';
                
                element.textContent = '0' + suffix;
                animateValue(element, 0, targetValue, 2000);
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => observer.observe(stat));
}

/* ========================================
   ADD SHAKE ANIMATION KEYFRAMES
   ======================================== */
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

/* ========================================
   UTILITY FUNCTIONS
   ======================================== */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
