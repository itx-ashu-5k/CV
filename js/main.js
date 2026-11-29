// ---- Preloader ----
(function initPreloader() {
    document.body.classList.add('loading');
    const preloader = document.getElementById('preloader');
    if (!preloader) {
        document.body.classList.remove('loading');
        return;
    }

    let hidden = false;
    function hidePreloader() {
        if (hidden) return;
        hidden = true;
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.classList.remove('loading');
            preloader.addEventListener('transitionend', () => preloader.remove(), { once: true });
        }, 250);
    }

    if (document.readyState !== 'loading') {
        hidePreloader();
    } else {
        document.addEventListener('DOMContentLoaded', hidePreloader, { once: true });
        setTimeout(hidePreloader, 2000);
    }
})();

document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;

    // ---- Theme Toggle ----
    const themeBtn = document.getElementById('theme-toggle');
    if (localStorage.getItem('theme') === 'light') {
        root.classList.add('light-mode');
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            root.classList.toggle('light-mode');
            const isLight = root.classList.contains('light-mode');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        });
    }

    // ---- Mobile Menu ----
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    function closeMenu() {
        if (!hamburger || !navMenu) return;
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isActive = hamburger.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', String(isActive));
            navMenu.classList.toggle('active', isActive);
            document.body.style.overflow = isActive ? 'hidden' : '';
        });

        navLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        navMenu.addEventListener('click', (e) => {
            if (e.target === navMenu) closeMenu();
        });
    }

    // ---- Smooth Scroll with Fixed Header Offset ----
    const header = document.querySelector('.header');

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') {
                e.preventDefault();
                return;
            }

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const currentHeaderHeight = header ? header.offsetHeight : 70;
                const top = targetElement.getBoundingClientRect().top + window.pageYOffset - currentHeaderHeight - 10;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ---- Toast Notification ----
    function showToast(message, isError = false) {
        const existing = document.querySelector('.toast-notification');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = isError ? 'toast-notification error' : 'toast-notification';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    }

    // ---- Contact Form (Validation + EmailJS) ----
    const form = document.getElementById('contact-form');
    if (form) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameField = form.querySelector('#user_name');
            const emailField = form.querySelector('#user_email');
            const messageField = form.querySelector('#message');

            const nameVal = nameField?.value.trim() || '';
            const emailVal = emailField?.value.trim() || '';
            const messageVal = messageField?.value.trim() || '';

            if (nameVal.length < 2) {
                showToast('Please enter your name (at least 2 characters).', true);
                nameField?.focus();
                return;
            }
            if (!emailRegex.test(emailVal)) {
                showToast('Please enter a valid email address.', true);
                emailField?.focus();
                return;
            }
            if (messageVal.length < 5) {
                showToast('Please enter a short message (at least 5 characters).', true);
                messageField?.focus();
                return;
            }

            if (typeof emailjs === 'undefined') {
                showToast('Contact service unavailable. Please email or WhatsApp directly.', true);
                return;
            }

            const btn = form.querySelector('button[type="submit"]');
            const submitTextEl = btn?.querySelector('.submit-text');
            const originalLabel = submitTextEl ? submitTextEl.textContent : 'Send Message';

            if (submitTextEl) submitTextEl.textContent = 'Sending...';
            if (btn) btn.disabled = true;

            emailjs.sendForm('service_irwc2yh', 'template_3ukozeb', form)
                .then(() => {
                    showToast('Message sent successfully! ✓');
                    form.reset();
                }, (error) => {
                    showToast('Failed to send. Please try again.', true);
                    console.error('EmailJS Error:', error);
                })
                .finally(() => {
                    if (submitTextEl) submitTextEl.textContent = originalLabel;
                    if (btn) btn.disabled = false;
                });
        });
    }

    // ---- Scroll Animations (IntersectionObserver) ----
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('active'));
    }

    // ---- Skill Progress Bars ----
    const progressFills = document.querySelectorAll('.progress-fill');
    if (progressFills.length > 0) {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const fill = entry.target;
                    const targetWidth = fill.getAttribute('data-width') || '0';
                    const siblings = Array.from(fill.closest('.skill-bars')?.querySelectorAll('.progress-fill') || [fill]);
                    const delay = siblings.indexOf(fill) * 150;
                    setTimeout(() => {
                        fill.style.width = targetWidth + '%';
                        setTimeout(() => fill.classList.add('animated'), 300);
                    }, delay);
                    skillObserver.unobserve(fill);
                }
            });
        }, { threshold: 0.3 });

        progressFills.forEach(fill => skillObserver.observe(fill));
    }

    // ---- 3D Tilt Card Effect ----
    const tiltCards = document.querySelectorAll('.tilt-card');
    const MAX_TILT = 12;

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        tiltCards.forEach(card => {
            const glare = card.querySelector('.tilt-glare');

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const dx = (e.clientX - cx) / (rect.width / 2);
                const dy = (e.clientY - cy) / (rect.height / 2);

                const rotX = (-dy * MAX_TILT).toFixed(2);
                const rotY = (dx * MAX_TILT).toFixed(2);

                card.classList.remove('reset');
                card.style.transform =
                    `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.03,1.03,1.03)`;

                if (glare) {
                    const glareX = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
                    const glareY = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
                    glare.style.background =
                        `radial-gradient(circle at ${glareX}% ${glareY}%,
                            rgba(255,255,255,0.15) 0%,
                            rgba(255,255,255,0) 60%)`;
                }
            }, { passive: true });

            card.addEventListener('mouseleave', () => {
                card.classList.add('reset');
                card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
                if (glare) {
                    glare.style.background =
                        `radial-gradient(circle at 50% 50%,
                            rgba(255,255,255,0.12) 0%,
                            rgba(255,255,255,0) 60%)`;
                }
                setTimeout(() => card.classList.remove('reset'), 500);
            });
        });
    }

    // ---- Modals (Case Studies & Articles) ----
    const modalBtns = document.querySelectorAll('.read-more-btn');
    const closeBtns = document.querySelectorAll('.close-modal');
    let activeModal = null;
    let lastFocusedEl = null;

    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        lastFocusedEl = document.activeElement;
        activeModal = modal;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        modal.querySelector('.close-modal')?.focus();
    }

    function closeModal(modal) {
        if (!modal) return;
        modal.style.display = 'none';
        document.body.style.overflow = '';
        activeModal = null;
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
            lastFocusedEl.focus();
            lastFocusedEl = null;
        }
    }

    modalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(btn.getAttribute('data-modal'));
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            closeModal(btn.closest('.modal'));
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList?.contains('modal')) {
            closeModal(e.target);
        }
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (activeModal) {
                closeModal(activeModal);
            } else if (navMenu?.classList.contains('active')) {
                closeMenu();
                hamburger?.focus();
            }
            return;
        }

        if (e.key === 'Tab' && activeModal) {
            const focusable = activeModal.querySelectorAll(
                'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
            );
            if (focusable.length === 0) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });

    // ---- Scroll Progress, Header Shadow & Active Nav ----
    const progressBar = document.querySelector('.scroll-progress');
    const sections = document.querySelectorAll('section[id]');

    function onScroll() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;

        if (progressBar) {
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            progressBar.style.width = scrollHeight > 0 ? (scrollTop / scrollHeight * 100) + '%' : '0%';
        }

        if (header) {
            header.classList.toggle('scrolled', scrollTop > 50);
        }

        const currentHeaderHeight = header ? header.offsetHeight : 70;
        const scrollPos = scrollTop + currentHeaderHeight + 20;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                link.classList.toggle('active', scrollPos >= top && scrollPos < top + height);
            }
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---- Typing Text Animation ----
    const typingText = document.querySelector('.typing-text');
    const cursor = document.querySelector('.cursor');

    if (typingText && cursor) {
        const textArray = ['Flutter Developer', 'App Developer', 'Web Designer', 'UI/UX Enthusiast'];
        const typingDelay = 100;
        const erasingDelay = 50;
        const newTextDelay = 2000;
        let textArrayIndex = 0;
        let charIndex = textArray[0].length;
        typingText.textContent = textArray[0];

        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                cursor.classList.add('typing');
                typingText.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, typingDelay);
            } else {
                cursor.classList.remove('typing');
                setTimeout(erase, newTextDelay);
            }
        }

        function erase() {
            if (charIndex > 0) {
                cursor.classList.add('typing');
                typingText.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, erasingDelay);
            } else {
                cursor.classList.remove('typing');
                textArrayIndex = (textArrayIndex + 1) % textArray.length;
                setTimeout(type, typingDelay + 500);
            }
        }

        setTimeout(erase, newTextDelay);
    }
});
