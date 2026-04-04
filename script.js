/* ============================================================
   MAHARAT (מהרט) — script.js
   Funciones: navbar scroll, FAQ accordion, menú móvil, AOS
   ============================================================ */

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');

if (navbar) {
    let ticking = false;
    const syncNavbarState = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(syncNavbarState);
            ticking = true;
        }
    }, { passive: true });
    syncNavbarState();
}

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (!item) return;

        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach((faqItem) => faqItem.classList.remove('active'));
        if (!isActive) item.classList.add('active');
    });
});

// ===== MENÚ MÓVIL =====
const menuToggle = document.getElementById('menuToggle');
const navLinks   = document.getElementById('navLinks');
const heroVisualStack = document.querySelector('.hero-visual-stack');
const revealSections = document.querySelectorAll('.section, .stats-section, .coverage-strip, .footer');
const isMobileViewport = window.matchMedia('(max-width: 768px)').matches;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const cinematicMode = !isMobileViewport && !prefersReducedMotion;
let lenis = null;

if (menuToggle && navLinks) {
    const closeMobileMenu = () => {
        navLinks.classList.remove('open');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.setAttribute('aria-expanded', 'false');

    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (event) => {
        const clickInsideNav = navLinks.contains(event.target) || menuToggle.contains(event.target);
        if (!clickInsideNav && navLinks.classList.contains('open')) {
            closeMobileMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navLinks.classList.contains('open')) {
            closeMobileMenu();
        }
    });
}

// ===== LENIS (Smooth Scroll + subtle motion) =====
const syncSectionReveal = () => {
    if (!revealSections.length) return;
    const viewportH = window.innerHeight || document.documentElement.clientHeight;

    revealSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const focalPoint = rect.top + (rect.height * 0.33);
        const distance = Math.abs(focalPoint - (viewportH * 0.56));
        const normalized = Math.max(0, 1 - (distance / (viewportH * 0.92)));
        const eased = cinematicMode ? Math.pow(normalized, 1.72) : normalized;
        section.style.setProperty('--reveal', eased.toFixed(3));
    });
};

if (window.Lenis) {
    lenis = new window.Lenis({
        autoRaf: true,
        smoothWheel: true,
        syncTouch: !isMobileViewport,
        wheelMultiplier: 1,
        touchMultiplier: isMobileViewport ? 1 : 1.08,
        duration: cinematicMode ? 1.22 : 0.95,
    });

    lenis.on('scroll', ({ animatedScroll }) => {
        if (!heroVisualStack) return;
        // Parallax sutil para dar profundidad al hero sin distraer
        const y = Math.min(cinematicMode ? 38 : 24, animatedScroll * (cinematicMode ? 0.06 : 0.045));
        const scale = cinematicMode ? 1 + Math.min(0.03, animatedScroll * 0.00008) : 1;
        heroVisualStack.style.transform = `translateY(${y}px) scale(${scale.toFixed(3)})`;
        syncSectionReveal();
    });
}

if (!lenis) {
    window.addEventListener('scroll', syncSectionReveal, { passive: true });
}
window.addEventListener('resize', syncSectionReveal);
window.addEventListener('load', syncSectionReveal);
syncSectionReveal();

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            if (lenis) {
                lenis.scrollTo(target, {
                    offset: isMobileViewport ? -72 : -82,
                    duration: cinematicMode ? 1.05 : 0.9,
                });
            } else {
                window.scrollTo({
                    top: target.getBoundingClientRect().top + window.scrollY - (isMobileViewport ? 70 : 80),
                    behavior: 'smooth',
                });
            }
        }
    });
});

// ===== AOS — Animate On Scroll (blur + fade + slide) =====
const aosSelectors = [
    '.reason-card',
    '.service-card',
    '.testimonial-card',
    '.step',
    '.stat-item',
    '.sl-feature',
    '.quote-wrap',
    '.quote-form-card',
    '.faq-item',
    '.section-header',
    '.cta-card',
    '.coverage-inner',
    '.inline-cta',
    '.product-card',
    '.video-player-card',
];

const aosElements = document.querySelectorAll(aosSelectors.join(','));

if ('IntersectionObserver' in window) {
    const aosObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-visible');
                aosObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    aosElements.forEach((el) => {
        if (!el.classList.contains('aos')) {
            el.classList.add('aos');
            // Stagger delay por posición dentro del grupo
            const siblings = el.parentElement
                ? [...el.parentElement.children].filter((child) => child.tagName === el.tagName)
                : [];
            const idx = siblings.indexOf(el);
            if (idx > 0 && idx <= 5) {
                el.classList.add(`aos-delay-${idx}`);
            }
        }
        aosObserver.observe(el);
    });
} else {
    // Fallback: mostrar elementos si el navegador no soporta IntersectionObserver
    aosElements.forEach((el) => el.classList.add('aos-visible'));
}

// ===== QUICK QUOTE (WhatsApp prefilled) =====
const quickQuoteForm = document.getElementById('quickQuoteForm');

if (quickQuoteForm) {
    quickQuoteForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const service = document.getElementById('quoteService')?.value.trim();
        const city = document.getElementById('quoteCity')?.value.trim();
        const urgency = document.getElementById('quoteUrgency')?.value.trim();

        if (!service || !city || !urgency) return;

        const message = [
            'שלום מהרט, אשמח להצעת מחיר ראשונית:',
            `שירות: ${service}`,
            `עיר/אזור: ${city}`,
            `דחיפות: ${urgency}`,
            'תודה!'
        ].join('\n');

        const whatsappUrl = `https://wa.me/9720504303939?text=${encodeURIComponent(message)}`;
        const openedWindow = window.open(whatsappUrl, '_blank', 'noopener');
        if (!openedWindow) {
            window.location.href = whatsappUrl;
        }
    });
}
