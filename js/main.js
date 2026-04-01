/* =====================================================
   OG AUTOMOTIVE — JAVASCRIPT & ANIMATIONS
   ===================================================== */

// ===== INITIALIZATION =====
gsap.registerPlugin(ScrollTrigger);
if (typeof ScrollToPlugin !== 'undefined') {
    gsap.registerPlugin(ScrollToPlugin);
}

// Check for prefers-reduced-motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== CUSTOM CURSOR =====
const initCursor = () => {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');

    // Only initialize on non-touch devices
    if (!window.matchMedia('(pointer: coarse)').matches) {
        let mx = 0, my = 0;
        let rx = 0, ry = 0;

        document.addEventListener('mousemove', (e) => {
            mx = e.clientX;
            my = e.clientY;
            cursorDot.style.left = mx + 'px';
            cursorDot.style.top = my + 'px';
        });

        const loop = () => {
            rx += (mx - rx) * 0.12;
            ry += (my - ry) * 0.12;
            cursorRing.style.left = rx + 'px';
            cursorRing.style.top = ry + 'px';
            requestAnimationFrame(loop);
        };
        loop();

        // Expand ring on interactive element hover
        const interactiveElements = document.querySelectorAll(
            'button, a, input, select, textarea'
        );

        interactiveElements.forEach((el) => {
            el.addEventListener('mouseenter', () => {
                cursorRing.classList.add('active');
            });
            el.addEventListener('mouseleave', () => {
                cursorRing.classList.remove('active');
            });
        });
    }
};

// ===== NAVIGATION SCROLL BEHAVIOR =====
const initNavScroll = () => {
    const nav = document.querySelector('.nav');
    let lastScrollY = 0;

    const updateNav = () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 80) {
            if (!nav.classList.contains('scrolled')) {
                nav.classList.add('scrolled');
            }
        } else {
            if (nav.classList.contains('scrolled')) {
                nav.classList.remove('scrolled');
            }
        }

        lastScrollY = currentScroll;
    };

    window.addEventListener('scroll', updateNav, { passive: true });
};

// ===== HERO ANIMATIONS =====
const initHeroAnimations = () => {
    if (prefersReducedMotion) {
        // Show all hero elements immediately for reduced motion
        gsap.set([
            '.hero-eyebrow',
            '.word-reveal',
            '.hero-description',
            '.hero-ctas',
            '.hero-scroll-hint'
        ], { opacity: 1, y: 0 });
        return;
    }

    const tl = gsap.timeline();

    // Eyebrow
    tl.from('.hero-eyebrow', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: 'power3.out'
    }, 0.2);

    // Title words clip-reveal (staggered)
    tl.from('.word-reveal', {
        y: '110%',
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.08
    }, 0.2);

    // Description (overlaps title)
    tl.from('.hero-description', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.4');

    // CTA buttons (overlaps description)
    tl.from('.hero-ctas', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.4');

    // Scroll hint
    tl.from('.hero-scroll-hint', {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
    }, '-=0.2');

    // Parallax on hero background
    gsap.to('.hero::before', {
        yPercent: 25,
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom center',
            scrub: true,
            markers: false
        }
    });
};

// ===== SCROLL-TRIGGERED REVEALS =====
const initScrollReveals = () => {
    const revealElements = document.querySelectorAll(
        '.about-text, .about-image, .service-card, .why-text, .why-stack, .contact-info, .booking-form, .testimonial-card'
    );

    revealElements.forEach((el) => {
        if (prefersReducedMotion) {
            gsap.set(el, { opacity: 1, y: 0 });
        } else {
            ScrollTrigger.create({
                trigger: el,
                onEnter: () => {
                    gsap.fromTo(
                        el,
                        { opacity: 0, y: 36 },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.85,
                            ease: 'power3.out',
                            overwrite: 'auto'
                        }
                    );
                },
                once: true,
                start: 'top 88%'
            });
        }
    });
};

// ===== STATS COUNTER ANIMATIONS =====
const initStatCounters = () => {
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach((el) => {
        const targetValue = parseInt(el.dataset.value, 10);
        const isPercentage = el.textContent.includes('%');
        const isCommaNumber = el.dataset.value >= 1000;

        if (prefersReducedMotion) {
            if (isPercentage) {
                el.textContent = targetValue + '%';
            } else if (isCommaNumber) {
                el.textContent = targetValue.toLocaleString() + '+';
            } else {
                el.textContent = targetValue + '+';
            }
        } else {
            ScrollTrigger.create({
                trigger: el,
                onEnter: () => {
                    gsap.to(
                        { val: 0 },
                        {
                            val: targetValue,
                            duration: 1.8,
                            ease: 'power2.out',
                            onUpdate: function () {
                                const rounded = Math.round(this.targets()[0].val);
                                if (isPercentage) {
                                    el.textContent = rounded + '%';
                                } else if (isCommaNumber) {
                                    el.textContent = rounded.toLocaleString() + '+';
                                } else {
                                    el.textContent = rounded + '+';
                                }
                            }
                        }
                    );
                },
                once: true,
                start: 'top 88%'
            });
        }
    });
};

// ===== TESTIMONIALS SLIDER =====
const initTestimonialSlider = () => {
    const track = document.querySelector('.testimonials-track');
    const cards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.testimonials-prev');
    const nextBtn = document.querySelector('.testimonials-next');

    let currentIndex = 0;
    let autoPlayInterval;

    const cardWidth = window.innerWidth > 1024 ? window.innerWidth * 0.5 : window.innerWidth * 0.9;
    const gap = window.innerWidth > 1024 ? 40 : 24;

    const updateSlide = () => {
        const offset = currentIndex * (cardWidth + gap);
        gsap.to(track, {
            x: -offset,
            duration: 0.75,
            ease: 'power3.inOut'
        });
    };

    const nextSlide = () => {
        currentIndex = (currentIndex + 1) % cards.length;
        updateSlide();
    };

    const prevSlide = () => {
        currentIndex = (currentIndex - 1 + cards.length) % cards.length;
        updateSlide();
    };

    const startAutoPlay = () => {
        if (!prefersReducedMotion) {
            autoPlayInterval = setInterval(nextSlide, 5000);
        }
    };

    const stopAutoPlay = () => {
        clearInterval(autoPlayInterval);
    };

    // Event listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
        stopAutoPlay();
        startAutoPlay();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        stopAutoPlay();
        startAutoPlay();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
    });

    // Start auto-play on load
    startAutoPlay();

    // Update on window resize
    window.addEventListener('resize', () => {
        const newCardWidth = window.innerWidth > 1024 ? window.innerWidth * 0.5 : window.innerWidth * 0.9;
        const newGap = window.innerWidth > 1024 ? 40 : 24;
        updateSlide();
    });
};

// ===== FORM SUBMISSION =====
const initFormSubmission = () => {
    const form = document.getElementById('contact-form');
    const submitBtn = form.querySelector('.btn-submit');
    const originalText = submitBtn.textContent;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Gather form data
        const formData = new FormData(form);
        const data = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            phone: formData.get('phone'),
            vehicle: formData.get('vehicle'),
            service: formData.get('service'),
            details: formData.get('details'),
            timestamp: new Date().toISOString()
        };

        try {
            // For v1, we'll just show success state (can integrate FormSpree/EmailJS later)
            // Example: await fetch('https://formspree.io/f/YOUR_ID', { method: 'POST', body: JSON.stringify(data) })

            // Show success state
            submitBtn.textContent = 'Request Sent ✓';
            submitBtn.classList.add('form-success');

            // Reset after 3 seconds
            setTimeout(() => {
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.classList.remove('form-success');
            }, 3000);

            // Log for development
            console.log('Form submitted:', data);
        } catch (error) {
            console.error('Form submission error:', error);
            submitBtn.textContent = 'Error - Try Again';
            setTimeout(() => {
                submitBtn.textContent = originalText;
            }, 2000);
        }
    });
};

// ===== ANCHOR LINK NAVIGATION =====
const initAnchorNavigation = () => {
    const links = document.querySelectorAll('a[href^="#"], button[data-scroll]');

    links.forEach((link) => {
        const href = link.getAttribute('href') || link.dataset.scroll;
        if (!href || href === '#') return;

        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                gsap.to(window, {
                    scrollTo: {
                        y: target,
                        offsetY: 80 // Account for fixed nav
                    },
                    duration: 0.8,
                    ease: 'power3.inOut'
                });
            }
        });
    });
};

// ===== SERVICE CARD HOVER ANIMATIONS =====
const initServiceCardHovers = () => {
    const cards = document.querySelectorAll('.service-card');

    cards.forEach((card) => {
        // Hover handled mostly by CSS, but we can add GSAP for more control if needed
        // CSS already handles the bar animation with ::before
    });
};

// ===== PAGE LOAD SETUP =====
const initPage = () => {
    // Disable GSAP ScrollTrigger animations if prefers-reduced-motion
    if (prefersReducedMotion) {
        ScrollTrigger.normalizeScroll(false);
    }

    initCursor();
    initNavScroll();
    initHeroAnimations();
    initScrollReveals();
    initStatCounters();
    initTestimonialSlider();
    initFormSubmission();
    initAnchorNavigation();
    initServiceCardHovers();

    // Refresh ScrollTrigger on page load
    ScrollTrigger.refresh();
};

// Run on DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    initPage();
}

// Refresh ScrollTrigger on window resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// Handle dynamic content updates
window.addEventListener('load', () => {
    ScrollTrigger.refresh();
});
