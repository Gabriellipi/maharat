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
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.update();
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

// ===== GSAP & SCROLLTRIGGER ANIMATIONS =====
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Hero Timeline
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl.from(".badge", { y: -20, opacity: 0, duration: 0.6, delay: 0.2 })
          .from(".hero-brand-logo", { scale: 0.8, opacity: 0, rotation: -15, duration: 0.8 }, "-=0.4")
          .from(".hero-title", { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
          .from(".hero-sub", { y: 20, opacity: 0, duration: 0.6 }, "-=0.6")
          .from(".hero-ctas > *", { y: 20, opacity: 0, stagger: 0.1, duration: 0.5 }, "-=0.4")
          .from(".hero-trust .trust-item", { x: -20, opacity: 0, stagger: 0.1, duration: 0.5 }, "-=0.3")
          .from(".hero-visual-stack > *", { 
              x: 40, opacity: 0, stagger: 0.2, duration: 1, ease: "back.out(1.2)" 
          }, "-=1");

    // Parallax for glows
    gsap.to(".hero-glow-1", {
        yPercent: 30, xPercent: -20,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to(".hero-glow-2", {
        yPercent: -30, xPercent: 20,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });

    // 2. CSS Lock Pins Animation
    if (document.querySelector(".tech-lock-cylinder")) {
        const lockTrigger = {
            trigger: ".tech-lock-cylinder",
            start: "top 80%",
            toggleActions: "play none none reverse"
        };
        gsap.from(".pin", {
            y: -15,
            opacity: 0,
            stagger: 0.1,
            duration: 0.5,
            ease: "back.out(2)",
            scrollTrigger: lockTrigger
        });
        gsap.from(".crosshair", {
            scale: 0,
            rotation: 90,
            stagger: 0.1,
            duration: 0.6,
            scrollTrigger: lockTrigger
        });
    }

    // 3. Magnetic Hover Buttons
    if (window.matchMedia("(hover: hover)").matches) {
        const magneticButtons = document.querySelectorAll('.btn-shiny, .btn-accent, .nav-cta, .btn-whatsapp');
        magneticButtons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = (e.clientX - rect.left) - rect.width / 2;
                const y = (e.clientY - rect.top) - rect.height / 2;
                gsap.to(btn, {
                    x: x * 0.2,
                    y: y * 0.2,
                    duration: 0.2,
                    ease: "power2.out"
                });
            });
            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, {
                    x: 0,
                    y: 0,
                    duration: 0.5,
                    ease: "elastic.out(1, 0.3)"
                });
            });
        });
    }

    // 4. Staggered reveal for Cards
    const staggerSelectors = [
        ".service-card",
        ".sl-feature",
        ".testimonial-card",
        ".faq-item",
        ".quote-wrap"
    ];

    staggerSelectors.forEach(selector => {
        if (document.querySelectorAll(selector).length > 0) {
            ScrollTrigger.batch(selector, {
                onEnter: batch => gsap.fromTo(batch, 
                    { opacity: 0, y: 40, scale: 0.95 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.15, ease: "back.out(1.2)", overwrite: true }
                ),
                start: "top 85%"
            });
        }
    });

    // 5. Map Coverage Reveal
    if (document.querySelector(".cities-cloud")) {
        gsap.from(".city-pill", {
            opacity: 0,
            scale: 0.5,
            y: 20,
            stagger: 0.05,
            duration: 0.5,
            ease: "back.out(1.5)",
            scrollTrigger: {
                trigger: ".cities-cloud",
                start: "top 85%"
            }
        });
    }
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
