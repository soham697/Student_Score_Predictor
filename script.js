/* =========================================
   SG — IMMERSIVE EDITORIAL 6.5
   Interaction + motion engine
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const isMobile = window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;

    const gsapReady = typeof window.gsap !== "undefined";
    const scrollTriggerReady = gsapReady && typeof window.ScrollTrigger !== "undefined";

    if (gsapReady && scrollTriggerReady) {
        gsap.registerPlugin(ScrollTrigger);
    }

    /* Toast helper */
    const toastEl = document.getElementById("toast");
    let toastTimer = 0;
    const showToast = (msg) => {
        if (!toastEl) return;
        toastEl.textContent = msg;
        toastEl.classList.add("show");
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toastEl.classList.remove("show"), 1800);
    };

    /* 1. SMOOTH SCROLL */
    let lenis = null;
    if (!prefersReducedMotion && typeof window.Lenis !== "undefined") {
        lenis = new Lenis({
            duration: 1.15,
            smoothWheel: true,
            wheelMultiplier: 0.9,
            touchMultiplier: 1.25,
            lerp: 0.09
        });

        if (scrollTriggerReady) {
            lenis.on("scroll", ScrollTrigger.update);
            gsap.ticker.add((time) => lenis.raf(time * 1000));
            gsap.ticker.lagSmoothing(0);
        } else {
            const raf = (time) => {
                lenis.raf(time);
                requestAnimationFrame(raf);
            };
            requestAnimationFrame(raf);
        }
    }

    /* 2. LOADER + HERO INTRO */
    const loader = document.getElementById("loader");
    const hero = document.querySelector(".hero");
    let introStarted = false;

    function startHeroAnimation() {
        if (introStarted) return;
        introStarted = true;

        if (loader) loader.classList.add("hide");
        if (!gsapReady || prefersReducedMotion) return;

        const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
        timeline
            .from(".hero-topline", { y: -18, opacity: 0, duration: 0.75 })
            .from(".eyebrow", { y: 18, opacity: 0, duration: 0.65 }, "-=0.35")
            .from(".hero-line > span", { yPercent: 115, rotate: 2, duration: 1.05, stagger: 0.13 }, "-=0.25")
            .from(".hero-description", { y: 22, opacity: 0, duration: 0.7 }, "-=0.55")
            .from(".discover", { y: 18, opacity: 0, duration: 0.65 }, "-=0.45")
            .from(".hero-visual", { y: 55, opacity: 0, scale: 0.96, duration: 1.1 }, "-=0.9")
            .from(".hero-bottom", { y: 12, opacity: 0, duration: 0.6 }, "-=0.45");
    }

    window.addEventListener("load", startHeroAnimation, { once: true });
    window.setTimeout(startHeroAnimation, 2600);

    /* 3. SCROLL REVEALS + PROGRESS + HUD */
    const hudEl = document.getElementById("section-hud");
    const hudSections = Array.from(document.querySelectorAll("[data-hud]"));
    const syncHud = () => {
        if (!hudEl || !hudSections.length) return;
        const mid = window.innerHeight * 0.42;
        let current = hudSections[0].dataset.hud;
        for (const sec of hudSections) {
            const r = sec.getBoundingClientRect();
            if (r.top <= mid) current = sec.dataset.hud;
        }
        hudEl.textContent = current;
    };
    window.addEventListener("scroll", syncHud, { passive: true });
    syncHud();

    if (gsapReady && scrollTriggerReady && !prefersReducedMotion) {
        gsap.utils.toArray("[data-reveal]").forEach((element) => {
            gsap.fromTo(element,
                { y: 42, opacity: 0, filter: "blur(5px)" },
                {
                    y: 0,
                    opacity: 1,
                    filter: "blur(0px)",
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: { trigger: element, start: "top 88%", once: true }
                }
            );
        });

        gsap.to(".scroll-progress span", {
            width: "100%",
            ease: "none",
            scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.25 }
        });

        gsap.to(".portrait-image-wrap img", {
            yPercent: 9,
            scale: 1.12,
            ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.7 }
        });

        gsap.to(".hero-orbit-one", {
            rotate: 22,
            ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
        });

        gsap.fromTo(".contact-heading em",
            { x: -22 },
            { x: 18, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom top", scrub: 1 } }
        );
    } else if (gsapReady && scrollTriggerReady) {
        ScrollTrigger.refresh();
    }

    /* 4. CUSTOM CURSOR + CONTEXT LABELS */
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");
    const cursorLabel = document.getElementById("cursor-label");
    const cursorGlow = document.querySelector(".cursor-glow");

    if (hasFinePointer) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let outlineX = mouseX;
        let outlineY = mouseY;
        let cursorFrame = 0;

        const updateCursor = () => {
            outlineX += (mouseX - outlineX) * 0.17;
            outlineY += (mouseY - outlineY) * 0.17;
            if (cursorOutline) {
                cursorOutline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`;
            }
            cursorFrame = requestAnimationFrame(updateCursor);
        };

        if (cursorDot) cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
        updateCursor();

        window.addEventListener("mousemove", (event) => {
            mouseX = event.clientX;
            mouseY = event.clientY;
            if (cursorDot) cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
            if (cursorGlow) {
                cursorGlow.style.setProperty("--mouse-x", `${mouseX}px`);
                cursorGlow.style.setProperty("--mouse-y", `${mouseY}px`);
            }
        }, { passive: true });

        document.querySelectorAll("a, button, .project-card, .interest-item, .brt-card").forEach((element) => {
            const label = element.dataset.cursor || "";
            element.addEventListener("mouseenter", () => {
                cursorOutline?.classList.add("hover");
                if (label && cursorLabel && cursorOutline) {
                    cursorLabel.textContent = label;
                    cursorOutline.classList.add("has-label");
                }
            });
            element.addEventListener("mouseleave", () => {
                cursorOutline?.classList.remove("hover", "has-label");
                if (cursorLabel) cursorLabel.textContent = "";
            });
        });

        window.addEventListener("pagehide", () => cancelAnimationFrame(cursorFrame), { once: true });
    }

    /* 5. MAGNETIC INTERACTIONS */
    if (hasFinePointer && gsapReady && !prefersReducedMotion) {
        document.querySelectorAll(".magnetic").forEach((element) => {
            element.addEventListener("mousemove", (event) => {
                const rect = element.getBoundingClientRect();
                const x = event.clientX - rect.left - rect.width / 2;
                const y = event.clientY - rect.top - rect.height / 2;
                gsap.to(element, { x: x * 0.12, y: y * 0.16, duration: 0.45, ease: "power3.out" });
            });
            element.addEventListener("mouseleave", () => {
                gsap.to(element, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.45)" });
            });
        });
    }

    /* 6. HERO 3D PARALLAX + TYPE RESPONSE */
    const heroVisual = document.querySelector(".hero-visual");
    const heroTitle = document.querySelector(".hero-title");
    if (hasFinePointer && !prefersReducedMotion && hero) {
        hero.addEventListener("mousemove", (event) => {
            const rect = hero.getBoundingClientRect();
            const px = (event.clientX - rect.left) / rect.width;
            const py = (event.clientY - rect.top) / rect.height;
            const rotateY = (px - 0.5) * 8;
            const rotateX = (0.5 - py) * 6;
            if (heroVisual && gsapReady) gsap.to(heroVisual, { rotateX, rotateY, transformPerspective: 1100, duration: 0.8, ease: "power3.out", overwrite: "auto" });
            if (heroTitle && gsapReady) gsap.to(heroTitle, { x: (px - 0.5) * 10, y: (py - 0.5) * 7, duration: 0.8, ease: "power3.out", overwrite: "auto" });
        }, { passive: true });

        hero.addEventListener("mouseleave", () => {
            if (gsapReady) gsap.to([heroVisual, heroTitle].filter(Boolean), { rotateX: 0, rotateY: 0, x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.55)" });
        });
    }

    /* 7. PROJECT CARD 3D TILT */
    if (hasFinePointer && gsapReady && !prefersReducedMotion) {
        document.querySelectorAll(".project-card").forEach((card) => {
            const visual = card.querySelector(".project-visual");
            if (!visual) return;
            card.addEventListener("mousemove", (event) => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                gsap.to(visual, { rotateY: x * 7, rotateX: -y * 7, transformPerspective: 900, scale: 0.985, duration: 0.5, ease: "power2.out", overwrite: "auto" });
            });
            card.addEventListener("mouseleave", () => {
                gsap.to(visual, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.85, ease: "elastic.out(1, 0.5)" });
            });
        });
    }

    /* 8. INTEREST ROW MICRO-INTERACTION */
    document.querySelectorAll(".interest-item").forEach((item) => {
        const heading = item.querySelector("h3");
        if (!heading || !gsapReady || prefersReducedMotion) return;
        item.addEventListener("mouseenter", () => gsap.to(heading, { x: 12, duration: 0.45, ease: "power3.out" }));
        item.addEventListener("mouseleave", () => gsap.to(heading, { x: 0, duration: 0.45, ease: "power3.out" }));
    });

    /* 9. MOBILE NAVIGATION */
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    if (menuButton && navLinks) {
        const closeMenu = () => {
            navLinks.classList.remove("mobile-open");
            menuButton.setAttribute("aria-expanded", "false");
        };
        menuButton.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("mobile-open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
        });
        navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
        window.addEventListener("resize", () => { if (window.innerWidth > 760) closeMenu(); });
    }

    /* 10. MARQUEE + CURRENT YEAR */
    const marquee = document.querySelector(".marquee-track");
    if (marquee && !prefersReducedMotion) {
        marquee.addEventListener("mouseenter", () => { marquee.style.animationPlayState = "paused"; });
        marquee.addEventListener("mouseleave", () => { marquee.style.animationPlayState = "running"; });
    }
    const year = document.getElementById("current-year");
    if (year) year.textContent = String(new Date().getFullYear());

    /* 11. INTERACTIVE PARTICLE UNIVERSE */
    const canvas = document.getElementById("particle-canvas");
    const ctx = canvas ? canvas.getContext("2d", { alpha: true }) : null;
    if (canvas && ctx && !prefersReducedMotion) {
        const pointer = { x: -1000, y: -1000, active: false };
        let particles = [];
        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        let animationId = 0;
        let lastFrame = 0;
        const frameInterval = isMobile ? 1000 / 30 : 1000 / 50;
        const particleCount = isMobile ? 25 : 66;
        const connectionDistance = isMobile ? 78 : 118;
        const mouseRadius = isMobile ? 0 : 145;

        class Particle {
            constructor(initial = false) {
                this.x = Math.random() * width;
                this.y = initial ? Math.random() * height : height + 8;
                this.vx = (Math.random() - 0.5) * 0.32;
                this.vy = (Math.random() - 0.5) * 0.32;
                this.radius = Math.random() * 1.25 + 0.45;
                this.alpha = Math.random() * 0.38 + 0.16;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (pointer.active && mouseRadius > 0) {
                    const dx = this.x - pointer.x;
                    const dy = this.y - pointer.y;
                    const distance = Math.hypot(dx, dy);
                    if (distance < mouseRadius && distance > 0.1) {
                        const force = (mouseRadius - distance) / mouseRadius;
                        this.x += (dx / distance) * force * 1.45;
                        this.y += (dy / distance) * force * 1.45;
                    }
                }
                if (this.x < -8) this.x = width + 8;
                if (this.x > width + 8) this.x = -8;
                if (this.y < -8) this.y = height + 8;
                if (this.y > height + 8) this.y = -8;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(200, 55, 50, ${this.alpha})`;
                ctx.fill();
            }
        }

        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            particles = Array.from({ length: particleCount }, () => new Particle(true));
        }

        function drawConnections() {
            for (let i = 0; i < particles.length; i += 1) {
                for (let j = i + 1; j < particles.length; j += 1) {
                    const a = particles[i];
                    const b = particles[j];
                    const distance = Math.hypot(a.x - b.x, a.y - b.y);
                    if (distance < connectionDistance) {
                        const alpha = (1 - distance / connectionDistance) * 0.13;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.strokeStyle = `rgba(200, 55, 50, ${alpha})`;
                        ctx.lineWidth = 0.65;
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles(timestamp = 0) {
            animationId = requestAnimationFrame(animateParticles);
            if (timestamp - lastFrame < frameInterval) return;
            lastFrame = timestamp;
            ctx.clearRect(0, 0, width, height);
            particles.forEach((particle) => { particle.update(); particle.draw(); });
            drawConnections();
        }

        window.addEventListener("mousemove", (event) => {
            pointer.x = event.clientX;
            pointer.y = event.clientY;
            pointer.active = true;
        }, { passive: true });
        window.addEventListener("mouseout", (event) => { if (!event.relatedTarget) pointer.active = false; });
        window.addEventListener("resize", resizeCanvas, { passive: true });
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) cancelAnimationFrame(animationId);
            else { lastFrame = 0; cancelAnimationFrame(animationId); animationId = requestAnimationFrame(animateParticles); }
        });

        resizeCanvas();
        animateParticles();
    }

    /* 12. REFRESH SCROLL TRIGGERS */
    if (scrollTriggerReady) {
        window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
        window.setTimeout(() => ScrollTrigger.refresh(), 500);
    }

    /* 13. BIRATNAGAR LIVE CLOCK */
    const brtClock = document.getElementById("brt-clock");
    if (brtClock) {
        const updateClock = () => {
            const time = new Intl.DateTimeFormat("en-US", {
                timeZone: "Asia/Kathmandu",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true
            }).format(new Date());
            brtClock.textContent = `BIRATNAGAR, NP · ${time}`;
        };
        updateClock();
        window.setInterval(updateClock, 1000);
    }

    /* Deep-linkable photo mode & drawer state */
    const syncStateParam = (key, value) => {
        try {
            const url = new URL(window.location.href);
            if (value) url.searchParams.set(key, value);
            else url.searchParams.delete(key);
            window.history.replaceState({}, "", url);
        } catch {
            /* ignore history errors on restricted origins */
        }
    };

    /* 14. BIRATNAGAR MODE SWITCHER, SHUTTER FLASH, LANDMARKS & LIGHTBOX */
    const brtGrid = document.getElementById("brt-grid");
    const shutter = document.getElementById("brt-shutter");
    const setFilterMode = (mode, syncUrl = true) => {
        document.querySelectorAll(".brt-mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
        if (brtGrid) brtGrid.setAttribute("data-mode", mode);
        if (shutter && !prefersReducedMotion) {
            shutter.classList.add("flash");
            window.setTimeout(() => shutter.classList.remove("flash"), 140);
        }
        if (syncUrl) syncStateParam("mode", mode === "golden" ? "" : mode);
        showToast(`PHOTO MODE: ${mode.toUpperCase()}`);
    };
    document.querySelectorAll(".brt-mode-btn").forEach((btn) => {
        btn.addEventListener("click", () => setFilterMode(btn.dataset.mode));
    });

    const brtNote = document.getElementById("brt-note");
    document.querySelectorAll(".brt-pin").forEach((pin) => {
        pin.addEventListener("click", () => {
            document.querySelectorAll(".brt-pin").forEach((p) => p.classList.remove("active"));
            pin.classList.add("active");
            if (brtNote) brtNote.textContent = pin.dataset.note || "";
        });
    });

    const cards = Array.from(document.querySelectorAll(".brt-card"));
    const lightbox = document.getElementById("brt-lightbox");
    const lightboxImg = document.getElementById("brt-lightbox-img");
    const lightboxTitle = document.getElementById("brt-lightbox-title");
    const lightboxCoord = document.getElementById("brt-lightbox-coord");
    const lightboxClose = document.getElementById("brt-lightbox-close");
    let activeCardIndex = 0;

    const showCard = (index) => {
        activeCardIndex = (index + cards.length) % cards.length;
        const card = cards[activeCardIndex];
        const img = card.querySelector("img");
        if (!lightbox || !img) return;
        lightboxImg.src = img.src;
        lightboxTitle.textContent = card.dataset.title || "";
        lightboxCoord.textContent = card.dataset.coord || "";
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        lightboxClose?.focus();
    };

    cards.forEach((card, i) => {
        const media = card.querySelector(".brt-media");
        if (hasFinePointer && gsapReady && !prefersReducedMotion && media) {
            card.addEventListener("mousemove", (event) => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                gsap.to(media, { rotateY: x * 8, rotateX: -y * 8, transformPerspective: 900, duration: 0.45, ease: "power2.out", overwrite: "auto" });
            });
            card.addEventListener("mouseleave", () => {
                gsap.to(media, { rotateX: 0, rotateY: 0, duration: 0.85, ease: "elastic.out(1, 0.5)" });
            });
        }
        card.addEventListener("click", () => showCard(i));
    });

    const closeLightbox = () => {
        if (!lightbox) return;
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
    };
    lightboxClose?.addEventListener("click", closeLightbox);
    document.getElementById("brt-prev")?.addEventListener("click", () => showCard(activeCardIndex - 1));
    document.getElementById("brt-next")?.addEventListener("click", () => showCard(activeCardIndex + 1));
    lightbox?.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

    /* 15. INTEREST FLOATING CURSOR BADGE */
    const interestFloat = document.getElementById("interest-float");
    const interestFloatLabel = document.getElementById("interest-float-label");
    if (hasFinePointer && interestFloat) {
        window.addEventListener("mousemove", (e) => {
            interestFloat.style.left = `${e.clientX}px`;
            interestFloat.style.top = `${e.clientY}px`;
        }, { passive: true });
        document.querySelectorAll(".interest-item").forEach((item) => {
            const num = item.querySelector(".interest-number")?.textContent || "↗";
            item.addEventListener("mouseenter", () => {
                if (interestFloatLabel) interestFloatLabel.textContent = num;
                interestFloat.classList.add("show");
            });
            item.addEventListener("mouseleave", () => interestFloat.classList.remove("show"));
        });
    }

    /* 16. DARK / LIGHT THEME TOGGLE */
    const themeToggle = document.getElementById("theme-toggle");
    const syncThemeButton = () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        themeToggle?.setAttribute("aria-pressed", String(isDark));
    };
    if (localStorage.getItem("sg-theme") === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    }
    syncThemeButton();

    const toggleTheme = () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        if (isDark) {
            document.documentElement.removeAttribute("data-theme");
            localStorage.setItem("sg-theme", "light");
            showToast("THEME: EDITORIAL LIGHT");
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem("sg-theme", "dark");
            showToast("THEME: NOIR DARK");
        }
        syncThemeButton();
    };
    themeToggle?.addEventListener("click", toggleTheme);

    /* 17. SECTION WIPE TRANSITION */
    const pageWipe = document.getElementById("page-wipe");
    const jumpToSection = (selector) => {
        const target = document.querySelector(selector);
        if (!target) return;
        if (!pageWipe || prefersReducedMotion) {
            target.scrollIntoView({ behavior: "auto" });
            return;
        }
        pageWipe.classList.remove("exit");
        pageWipe.classList.add("active");
        window.setTimeout(() => {
            if (lenis) lenis.scrollTo(target, { immediate: true });
            else target.scrollIntoView({ behavior: "auto" });
            pageWipe.classList.remove("active");
            pageWipe.classList.add("exit");
            syncHud();
        }, 420);
        window.setTimeout(() => pageWipe.classList.remove("exit"), 950);
    };

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
            const targetId = anchor.getAttribute("href");
            if (!targetId || targetId === "#") return;
            if (!document.querySelector(targetId) || !pageWipe || prefersReducedMotion) return;
            e.preventDefault();
            jumpToSection(targetId);
        });
    });

    /* 18. COPY EMAIL */
    const copyBtn = document.getElementById("copy-email-btn");
    copyBtn?.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText("gsoham164@gmail.com");
            copyBtn.textContent = "COPIED ✓";
            copyBtn.classList.add("copied");
            showToast("EMAIL COPIED TO CLIPBOARD");
            window.setTimeout(() => {
                copyBtn.textContent = "COPY ADDRESS";
                copyBtn.classList.remove("copied");
            }, 1800);
        } catch {
            copyBtn.textContent = "gsoham164@gmail.com";
        }
    });

    /* 19. PROJECT CASE-STUDY DRAWER */
    const caseData = {
        portfolio: {
            tag: "01 / PERSONAL UNIVERSE",
            title: "Personal Portfolio",
            summary: "Editorial layout combining GSAP scroll choreography, Lenis smooth scrolling, a Biratnagar street showcase, and persistent dark mode.",
            notes: "Built around a cream/ink/red print grid with custom cursor labels, shutter-flash photo modes, and zero-framework JavaScript.",
            meta: ["Stack: HTML, CSS, Vanilla JS, GSAP, Lenis", "Location: Biratnagar, Nepal", "Hosting: GitHub Pages + .np domain"],
            url: "https://sohamgoyal.com.np"
        },
        predictor: {
            tag: "02 / MACHINE LEARNING",
            title: "Student Score Predictor",
            summary: "Exploratory data and modeling project predicting student academic performance from study features.",
            notes: "Next iteration: add feature-importance charts, train/test split comparisons, and cleaner missing-value handling in the notebook.",
            meta: ["Stack: Python, Notebook, Data Analysis", "Repository: soham697/Student_Score_Predictor", "Status: Active Archive"],
            url: "https://github.com/soham697/Student_Score_Predictor"
        },
        pygame: {
            tag: "03 / ARCADE EXPERIMENTS",
            title: "Pygame Experiments",
            summary: "Small Python arcade and loop studies exploring collision logic, frame timing, and retro UI feedback.",
            notes: "Focused on tight input responsiveness and clean state resets before moving ideas to the browser.",
            meta: ["Stack: Python, Pygame", "Focus: Game Loops & Mechanics", "Status: Lab Archive"],
            url: "https://github.com/soham697"
        }
    };

    const drawer = document.getElementById("case-drawer");
    let lastDrawerTrigger = null;

    const openDrawer = (key, triggerEl = null) => {
        const item = caseData[key];
        if (!item || !drawer) return;
        lastDrawerTrigger = triggerEl || document.activeElement;
        document.getElementById("case-tag").textContent = item.tag;
        document.getElementById("case-title").textContent = item.title;
        document.getElementById("case-summary").textContent = item.summary;
        document.getElementById("case-notes").textContent = item.notes;
        document.getElementById("case-meta").innerHTML = item.meta.map((m) => `<li>${m}</li>`).join("");
        document.getElementById("case-cta").href = item.url;
        drawer.classList.add("open");
        drawer.setAttribute("aria-hidden", "false");
        syncStateParam("case", key);
        document.getElementById("case-drawer-close")?.focus();
    };
    const closeDrawer = () => {
        if (!drawer?.classList.contains("open")) return;
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
        syncStateParam("case", "");
        if (lastDrawerTrigger && typeof lastDrawerTrigger.focus === "function") {
            lastDrawerTrigger.focus();
            lastDrawerTrigger = null;
        }
    };

    document.querySelectorAll(".project-card[data-case]").forEach((card) => {
        card.addEventListener("click", () => openDrawer(card.dataset.case, card));
    });
    document.getElementById("case-drawer-close")?.addEventListener("click", closeDrawer);
    document.getElementById("case-drawer-backdrop")?.addEventListener("click", closeDrawer);

    /* 20. COMMAND PALETTE (CTRL+K / CMD+K) */
    const cmdModal = document.getElementById("cmd-modal");
    const cmdInput = document.getElementById("cmd-input");
    const cmdList = document.getElementById("cmd-list");

    const commands = [
        { label: "Jump to About", hint: "#about", run: () => jumpToSection("#about") },
        { label: "Jump to Biratnagar Showcase", hint: "#location", run: () => jumpToSection("#location") },
        { label: "Jump to Selected Work", hint: "#work", run: () => jumpToSection("#work") },
        { label: "Jump to Contact", hint: "#contact", run: () => jumpToSection("#contact") },
        { label: "Toggle Dark / Light Mode", hint: "Theme", run: toggleTheme },
        { label: "Photo Mode: Golden Hour", hint: "Biratnagar", run: () => setFilterMode("golden") },
        { label: "Photo Mode: 90s Flash", hint: "Biratnagar", run: () => setFilterMode("flash") },
        { label: "Photo Mode: Monsoon Noir", hint: "Biratnagar", run: () => setFilterMode("noir") },
        { label: "Open GitHub Profile", hint: "External", run: () => window.open("https://github.com/soham697", "_blank", "noopener,noreferrer") }
    ];

    const renderCommands = (filter = "") => {
        if (!cmdList) return;
        const q = filter.trim().toLowerCase();
        const matches = commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
        cmdList.innerHTML = "";
        matches.forEach((cmd) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "cmd-item";
            btn.innerHTML = `<span>${cmd.label}</span><span>${cmd.hint}</span>`;
            btn.addEventListener("click", () => {
                closeCmd();
                cmd.run();
            });
            cmdList.appendChild(btn);
        });
    };

    const openCmd = () => {
        if (!cmdModal) return;
        cmdModal.classList.add("open");
        cmdModal.setAttribute("aria-hidden", "false");
        renderCommands("");
        if (cmdInput) { cmdInput.value = ""; cmdInput.focus(); }
    };
    const closeCmd = () => {
        cmdModal?.classList.remove("open");
        cmdModal?.setAttribute("aria-hidden", "true");
    };

    document.getElementById("cmd-trigger")?.addEventListener("click", openCmd);
    cmdInput?.addEventListener("input", () => renderCommands(cmdInput.value));
    cmdModal?.addEventListener("click", (e) => { if (e.target === cmdModal) closeCmd(); });

    document.addEventListener("keydown", (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            cmdModal?.classList.contains("open") ? closeCmd() : openCmd();
            return;
        }
        if (e.key === "Escape") {
            closeLightbox();
            closeDrawer();
            closeCmd();
            navLinks?.classList.remove("mobile-open");
            menuButton?.setAttribute("aria-expanded", "false");
        }
        if (lightbox?.classList.contains("open")) {
            if (e.key === "ArrowLeft") showCard(activeCardIndex - 1);
            if (e.key === "ArrowRight") showCard(activeCardIndex + 1);
        }
    });

    /* Deep-link initialization */
    const params = new URLSearchParams(window.location.search);
    const initialMode = params.get("mode");
    if (initialMode && ["golden", "flash", "noir"].includes(initialMode)) {
        setFilterMode(initialMode, false);
    }
    const initialCase = params.get("case");
    if (initialCase && caseData[initialCase]) {
        window.setTimeout(() => openDrawer(initialCase), 450);
    }

    window.sgLenis = lenis;
});
