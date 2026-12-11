document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // ---- EmailJS Init ----
    if (typeof emailjs !== 'undefined') {
        emailjs.init('uFwZ8lwDLP2WKTe-w');
    }

    // ---- Theme Toggle ----
    const themeBtn = document.getElementById('theme-toggle');
    if (localStorage.getItem('theme') === 'light') {
        root.classList.add('light-mode');
    }
    themeBtn?.addEventListener('click', () => {
        root.classList.toggle('light-mode');
        localStorage.setItem('theme', root.classList.contains('light-mode') ? 'light' : 'dark');
    });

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

        navLinks.forEach(link => link.addEventListener('click', closeMenu));
        navMenu.addEventListener('click', (e) => {
            if (e.target === navMenu) closeMenu();
        });
    }

    // ---- Lenis Smooth Scroll + GSAP Integration ----
    let lenis = null;
    if (typeof Lenis !== 'undefined' && !prefersReducedMotion) {
        lenis = new Lenis({
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        if (typeof gsap !== 'undefined') {
            if (typeof ScrollTrigger !== 'undefined') {
                gsap.registerPlugin(ScrollTrigger);
                lenis.on('scroll', ScrollTrigger.update);
            }
            gsap.ticker.add((time) => lenis.raf(time * 1000));
            gsap.ticker.lagSmoothing(0);
        } else {
            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        }
    } else if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    function scrollToTarget(targetEl) {
        if (!targetEl) return;
        const headerOffset = 90;
        if (lenis) {
            lenis.scrollTo(targetEl, { offset: -headerOffset });
        } else {
            const top = targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') {
                e.preventDefault();
                return;
            }
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                scrollToTarget(targetEl);
            }
        });
    });

    document.getElementById('back-to-top')?.addEventListener('click', () => {
        if (lenis) {
            lenis.scrollTo(0);
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    // ---- GSAP Choreographed Animations ----
    if (typeof gsap !== 'undefined' && !prefersReducedMotion) {
        gsap.from('.hero-stagger', {
            y: 24,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
        });

        gsap.from('.portrait-stage', {
            scale: 0.94,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
        });

        gsap.to('.tag-top', {
            y: -7,
            duration: 2.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });

        gsap.to('.tag-bottom', {
            y: 7,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });

        if (typeof ScrollTrigger !== 'undefined') {
            gsap.utils.toArray('.gs-reveal').forEach((el) => {
                gsap.from(el, {
                    y: 28,
                    opacity: 0,
                    duration: 0.7,
                    ease: 'power2.out',
                    clearProps: 'transform,opacity',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 88%',
                        once: true,
                    },
                });
            });
        }
    }

    // ---- Spotlight Hover Glow + Magnetic Buttons (Desktop Pointer) ----
    if (isFinePointer && !prefersReducedMotion) {
        document.querySelectorAll('.spotlight-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                card.style.setProperty('--my', `${e.clientY - rect.top}px`);
            }, { passive: true });
        });

        document.querySelectorAll('.magnetic').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
                const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
                btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    // ---- Live Kolkata IST Clock ----
    const istTimeEl = document.getElementById('ist-time');
    function updateClock() {
        if (!istTimeEl) return;
        try {
            istTimeEl.textContent = new Intl.DateTimeFormat('en-IN', {
                timeZone: 'Asia/Kolkata',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
            }).format(new Date());
        } catch {
            istTimeEl.textContent = 'Kolkata, IN';
        }
    }
    updateClock();
    setInterval(updateClock, 30000);

    // ---- Bento Tech Stack Switcher ----
    const stackData = {
        mobile: {
            pills: ['Flutter', 'Dart', 'Kotlin', 'Android SDK', 'SQLite', 'Material 3'],
            note: 'Production Android & cross-platform apps backed by pure-Dart engines and native Kotlin bridges.',
        },
        backend: {
            pills: ['Firebase Auth', 'Cloud Firestore', 'FCM Push', 'REST APIs', 'SharedPreferences', 'Git / Actions'],
            note: 'Secure real-time backends, offline-first caching, cloud sync, and automated release workflows.',
        },
        web: {
            pills: ['HTML5', 'Modern CSS', 'JavaScript', 'GSAP', 'Lenis', 'Technical SEO'],
            note: 'Fast static sites, smooth scroll motion, structured JSON-LD metadata, and responsive UI.',
        },
    };

    const stackTabs = document.querySelectorAll('.stack-tab');
    const stackPillsEl = document.getElementById('stack-pills');
    const stackNoteEl = document.getElementById('stack-note');

    stackTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const key = tab.getAttribute('data-stack');
            const entry = stackData[key];
            if (!entry || !stackPillsEl || !stackNoteEl) return;

            stackTabs.forEach(t => {
                const isSelected = t === tab;
                t.classList.toggle('active', isSelected);
                t.setAttribute('aria-selected', String(isSelected));
            });

            stackPillsEl.innerHTML = '';
            entry.pills.forEach(name => {
                const span = document.createElement('span');
                span.className = 'stack-pill';
                span.textContent = name;
                stackPillsEl.appendChild(span);
            });
            stackNoteEl.textContent = entry.note;
        });
    });

    // ---- Interactive YT Flow Phone Tabs ----
    const phoneTabs = document.querySelectorAll('.phone-pill');
    phoneTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('data-phone-tab');
            phoneTabs.forEach(t => t.classList.toggle('active', t === tab));
            document.querySelectorAll('.phone-panel').forEach(panel => {
                panel.classList.toggle('active', panel.id === targetId);
            });
        });
    });

    // ---- Interactive Mini Pro Calculator Preview ----
    const calcModes = {
        sci: { expr: 'sin(45°) + √(144)', ans: '= 12.7071' },
        conv: { expr: '12.5 GB → Megabytes', ans: '= 12,800 MB' },
        fin: { expr: '₹5,00,000 · 9% · 3 yrs', ans: '₹15,900 / mo' },
    };
    const miniTabs = document.querySelectorAll('.mini-tab');
    const calcScreen = document.getElementById('mini-calc-screen');

    miniTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const mode = calcModes[tab.getAttribute('data-calc')];
            if (!mode || !calcScreen) return;
            miniTabs.forEach(t => t.classList.toggle('active', t === tab));
            calcScreen.querySelector('.calc-expr').textContent = mode.expr;
            calcScreen.querySelector('.calc-ans').textContent = mode.ans;
        });
    });

    // ---- Project Filter ----
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('[data-category]');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterBtns.forEach(b => b.classList.toggle('active', b === btn));
            projectItems.forEach(item => {
                const match = filter === 'all' || item.getAttribute('data-category') === filter;
                item.classList.toggle('is-hidden', !match);
            });
            if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
        });
    });

    // ---- Toast Notification ----
    function showToast(message, isError = false) {
        document.querySelector('.toast-notification')?.remove();
        const toast = document.createElement('div');
        toast.className = isError ? 'toast-notification error' : 'toast-notification';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 350);
        }, 3200);
    }

    // ---- One-Click Email Copy ----
    const copyEmailBtn = document.getElementById('copy-email-quick');
    copyEmailBtn?.addEventListener('click', async () => {
        const email = copyEmailBtn.getAttribute('data-email') || 'ashishkhardah@gmail.com';
        try {
            await navigator.clipboard.writeText(email);
            showToast('Email copied: ' + email);
        } catch {
            showToast(email);
        }
    });

    // ---- Slide-Over Architecture Drawer ----
    const drawerData = {
        'yt-flow': {
            eyebrow: 'Flagship Android App · v1.9.9',
            title: 'YT Flow',
            summary: 'Lightweight (<20 MB), ad-free Android video & audio downloader and background music player built for speed and clean storage.',
            points: [
                'Flutter UI paired with native Kotlin integration, NewPipeExtractor, and OkHttp networking.',
                'Muxes high-resolution streams via Android MediaMuxer & MediaCodec and encodes MP3s with LAME MP3 + ID3 tags.',
                'Includes MediaStyle background music player, sleep timer, earphone auto-pause, and multi-audio track selector.',
                'Organizes downloads cleanly into Download/YT Flow/{Video, Music, Images} with in-app updates.',
            ],
            stack: ['Flutter', 'Kotlin', 'NewPipeExtractor', 'MediaMuxer', 'MediaCodec', 'LAME MP3'],
            links: [
                { label: 'Official Website', href: 'https://itx-ashu-5k.github.io/yt-flow/', primary: true },
                { label: 'View on GitHub', href: 'https://github.com/itx-ashu-5k/yt-flow', primary: false },
            ],
        },
        'pro-calc': {
            eyebrow: 'Material 3 Utility App · v1.0.0',
            title: 'Pro Calculator',
            summary: 'Multi-mode Android calculator combining scientific evaluation, real-time unit conversion, and Indian GST/EMI financial calculators.',
            points: [
                'Custom pure-Dart Shunting-yard expression tokenizer and evaluator (math_engine.dart) with live preview.',
                'Reactive ChangeNotifier controller with memory slots (MC/MR/M+/M-/MS), haptic feedback, and SharedPreferences history.',
                'Six-category bidirectional unit converter (Length, Weight, Temperature, Storage, Speed, Area).',
                'Built-in Loan EMI, GST slab (5%/12%/18%/28% inclusive & exclusive), and Discount suite.',
            ],
            stack: ['Flutter', 'Dart', 'Material 3', 'ChangeNotifier', 'SharedPreferences'],
            links: [
                { label: 'Ask About App on Telegram', href: 'https://t.me/Developer_ashish_007', primary: true },
            ],
        },
        'portfolio-cv': {
            eyebrow: 'Custom Domain Web · devloperashish.cv',
            title: 'Developer Portfolio',
            summary: 'Zero-build static portfolio crafted for instant loading, GSAP + Lenis motion choreography, and strong Google Search visibility.',
            points: [
                'Custom Sunset Obsidian & Warm Alabaster theme system with zero flash before first paint.',
                'Optimized WebP/JPEG asset pipeline keeping full visual payload under 300 KB.',
                'Verified on Google Search Console with canonical metadata, sitemap.xml, and Person/ProfilePage JSON-LD.',
                'Direct EmailJS contact integration with client-side validation and Telegram quick reach.',
            ],
            stack: ['HTML5', 'CSS3', 'GSAP', 'Lenis', 'EmailJS', 'JSON-LD SEO'],
            links: [
                { label: 'View Repository', href: 'https://github.com/itx-ashu-5k/CV', primary: true },
            ],
        },
    };

    const drawerBackdrop = document.getElementById('project-drawer');
    const closeDrawerBtn = document.getElementById('close-drawer');
    let lastFocusedEl = null;

    function openDrawer(key) {
        const data = drawerData[key];
        if (!data || !drawerBackdrop) return;
        lastFocusedEl = document.activeElement;

        document.getElementById('drawer-eyebrow').textContent = data.eyebrow;
        document.getElementById('drawer-title').textContent = data.title;
        document.getElementById('drawer-summary').textContent = data.summary;

        const pointsEl = document.getElementById('drawer-points');
        pointsEl.innerHTML = '';
        data.points.forEach(pt => {
            const li = document.createElement('li');
            li.textContent = pt;
            pointsEl.appendChild(li);
        });

        const stackEl = document.getElementById('drawer-stack');
        stackEl.innerHTML = '';
        data.stack.forEach(s => {
            const span = document.createElement('span');
            span.textContent = s;
            stackEl.appendChild(span);
        });

        const linksEl = document.getElementById('drawer-links');
        linksEl.innerHTML = '';
        data.links.forEach(lnk => {
            const a = document.createElement('a');
            a.href = lnk.href;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.className = lnk.primary ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm';
            a.textContent = lnk.label;
            linksEl.appendChild(a);
        });

        drawerBackdrop.hidden = false;
        document.body.style.overflow = 'hidden';
        if (lenis) lenis.stop();
        closeDrawerBtn?.focus();
    }

    function closeDrawer() {
        if (!drawerBackdrop || drawerBackdrop.hidden) return;
        drawerBackdrop.hidden = true;
        document.body.style.overflow = '';
        if (lenis) lenis.start();
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
            lastFocusedEl.focus();
            lastFocusedEl = null;
        }
    }

    document.querySelectorAll('.open-drawer-btn').forEach(btn => {
        btn.addEventListener('click', () => openDrawer(btn.getAttribute('data-drawer')));
    });

    closeDrawerBtn?.addEventListener('click', closeDrawer);
    drawerBackdrop?.addEventListener('click', (e) => {
        if (e.target === drawerBackdrop) closeDrawer();
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (drawerBackdrop && !drawerBackdrop.hidden) {
                closeDrawer();
            } else if (navMenu?.classList.contains('active')) {
                closeMenu();
                hamburger?.focus();
            }
            return;
        }

        if (e.key === 'Tab' && drawerBackdrop && !drawerBackdrop.hidden) {
            const focusable = drawerBackdrop.querySelectorAll(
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
                showToast('Contact service unavailable. Please email or message on Telegram directly.', true);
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

    // ---- Scroll Progress & Active Nav State ----
    const progressBar = document.querySelector('.scroll-progress');
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section[id]');

    function onScroll() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;

        if (progressBar) {
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            progressBar.style.width = scrollHeight > 0 ? `${(scrollTop / scrollHeight) * 100}%` : '0%';
        }

        header?.classList.toggle('scrolled', scrollTop > 40);

        const scrollPos = scrollTop + 120;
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
});
