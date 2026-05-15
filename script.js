// ===== DOM ELEMENTS =====
const preloader = document.getElementById('preloader');
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('back-to-top');
const typingText = document.getElementById('typing-text');
const contactForm = document.getElementById('contact-form');
const modal = document.getElementById('certificate-modal');
const modalImage = document.getElementById('modal-image');
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

// ===== PRELOADER =====
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1300);
});

// ===== CUSTOM CURSOR =====
let cursorX = 0, cursorY = 0;
let outlineX = 0, outlineY = 0;

document.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
    if (cursorDot) {
        cursorDot.style.left = cursorX + 'px';
        cursorDot.style.top = cursorY + 'px';
    }
});

function animateCursor() {
    outlineX += (cursorX - outlineX) * 0.15;
    outlineY += (cursorY - outlineY) * 0.15;
    if (cursorOutline) {
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';
    }
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effects
document.querySelectorAll('a, button, .btn, .project-card, .certificate-card, .skill-pill').forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (cursorOutline) {
            cursorOutline.style.width = '52px';
            cursorOutline.style.height = '52px';
            cursorOutline.style.borderColor = 'rgba(99, 102, 241, 0.6)';
        }
    });
    el.addEventListener('mouseleave', () => {
        if (cursorOutline) {
            cursorOutline.style.width = '36px';
            cursorOutline.style.height = '36px';
            cursorOutline.style.borderColor = 'rgba(99, 102, 241, 0.4)';
        }
    });
});

// ===== TYPING EFFECT =====
const typingWords = [
    'Computer Science Student',
    'Full-Stack Developer',
    'Problem Solver'
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeEffect() {
    const currentWord = typingWords[wordIndex];

    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 40;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 90;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2200;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % typingWords.length;
        typeSpeed = 400;
    }

    setTimeout(typeEffect, typeSpeed);
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeEffect, 800);
});

// ===== NAVBAR SCROLL =====
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===== MOBILE MENU =====
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 120;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// ===== BACK TO TOP =====
window.addEventListener('scroll', () => {
    if (backToTop) {
        if (window.pageYOffset > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
});

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== SCROLL REVEAL (Intersection Observer) =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');

            // Animate skill levels
            if (entry.target.closest('.skills')) {
                animateSkillLevels();
            }

            // Animate counter
            const counter = entry.target.querySelector('[data-count]');
            if (counter) {
                animateCounter(counter);
            }
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up').forEach(el => {
    revealObserver.observe(el);
});

// ===== SKILL LEVEL ANIMATION =====
function animateSkillLevels() {
    document.querySelectorAll('.skill-level').forEach(bar => {
        const level = bar.getAttribute('data-level');
        bar.style.setProperty('--level-width', level + '%');
        bar.classList.add('animated');
    });
}

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'));
    const duration = 1500;
    const start = performance.now();

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ===== CERTIFICATE MODAL =====
function openModal(imageSrc) {
    if (!modal || !modalImage) return;
    modalImage.src = imageSrc;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
            closeModal();
        }
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
        closeModal();
    }
});

// ===== CONTACT FORM WITH EMAILJS =====
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');

    let isValid = true;

    if (!name.trim()) {
        showError('name', 'Please enter your name');
        isValid = false;
    } else {
        clearError('name');
    }

    if (!email.trim() || !isValidEmail(email)) {
        showError('email', 'Please enter a valid email');
        isValid = false;
    } else {
        clearError('email');
    }

    if (!subject.trim()) {
        showError('subject', 'Please enter a subject');
        isValid = false;
    } else {
        clearError('subject');
    }

    if (!message.trim()) {
        showError('message', 'Please enter your message');
        isValid = false;
    } else {
        clearError('message');
    }

    if (isValid) {
        const btn = document.querySelector('.btn-submit');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span>Sending…</span><i class="fas fa-spinner fa-spin"></i>';
        btn.disabled = true;

        const serviceID = 'service_zxrmc3a';
        const templateID = 'template_dkai69n';

        const templateParams = {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message,
            to_name: 'Gageesha Sanuri'
        };

        emailjs.send(serviceID, templateID, templateParams, "5vEpyBDxv-bvdEdCp")
            .then(() => {
                btn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
                btn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
                contactForm.reset();

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            })
            .catch((error) => {
                console.error('EmailJS Error:', error);
                btn.innerHTML = '<span>Failed to Send</span><i class="fas fa-times"></i>';
                btn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            });
    }
});

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = field.nextElementSibling;
    field.style.borderColor = '#ef4444';
    if (errorElement && errorElement.classList.contains('form-error')) {
        errorElement.textContent = message;
    }
}

function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = field.nextElementSibling;
    field.style.borderColor = '';
    if (errorElement && errorElement.classList.contains('form-error')) {
        errorElement.textContent = '';
    }
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== PARTICLES =====
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const count = 40;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 3 + 1;
        const colors = [
            'rgba(99, 102, 241, ' + (Math.random() * 0.4 + 0.1) + ')',
            'rgba(34, 211, 238, ' + (Math.random() * 0.3 + 0.1) + ')',
            'rgba(167, 139, 250, ' + (Math.random() * 0.3 + 0.1) + ')'
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];

        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: particleFloat ${Math.random() * 12 + 10}s linear infinite;
            animation-delay: ${Math.random() * 6}s;
            pointer-events: none;
        `;
        container.appendChild(particle);
    }
}

// Add particle animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particleFloat {
        0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
        }
        10% { opacity: 1; }
        90% { opacity: 0.8; }
        100% {
            transform: translateY(-100vh) translateX(${Math.random() * 80 - 40}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

document.addEventListener('DOMContentLoaded', createParticles);

// ===== CERTIFICATES TOGGLE =====
let certsExpanded = false;

function toggleCertificates() {
    const hiddenCards = document.querySelectorAll('.cert-hidden');
    const btn = document.getElementById('toggle-certs-btn');

    certsExpanded = !certsExpanded;

    hiddenCards.forEach((card, index) => {
        if (certsExpanded) {
            card.classList.add('cert-visible');
            card.style.animationDelay = (index * 0.12) + 's';
        } else {
            card.classList.remove('cert-visible');
        }
    });

    if (certsExpanded) {
        btn.querySelector('span').textContent = 'Show Less';
        btn.classList.add('expanded');
    } else {
        btn.querySelector('span').textContent = 'View More';
        btn.classList.remove('expanded');
        // Scroll back to certificates section top
        document.getElementById('certificates').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ===== INITIAL STATE =====
document.addEventListener('DOMContentLoaded', () => {
    highlightNavLink();
});

