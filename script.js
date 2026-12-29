/* =========================================
   SG — IMMERSIVE EDITORIAL 6.2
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

    /* =====================================
       1. SMOOTH SCROLL
    ===================================== */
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

    /* =====================================
       2. LOADER + HERO INTRO
    ===================================== */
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

    /* =====================================
       3. SCROLL REVEALS + PROGRESS
    ===================================== */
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
                    scrollTrigger: {
                        trigger: element,
                        start: "top 88%",
                        once: true
                    }
                }
            );
        });

        gsap.to(".scroll-progress span", {
            width: "100%",
            ease: "none",
            scrollTrigger: {
                trigger: document.documentElement,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.25
            }
        });

        gsap.to(".portrait-image-wrap img", {
            yPercent: 9,
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 0.7
            }
        });

        gsap.to(".hero-orbit-one", {
            rotate: 22,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 1
            }
        });

        gsap.fromTo(".contact-heading em",
            { x: -22 },
            {
                x: 18,
                ease: "none",
                scrollTrigger: {
                    trigger: ".contact",
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            }
        );
    } else if (gsapReady && scrollTriggerReady) {
        ScrollTrigger.refresh();
    }

    /* =====================================
       4. CUSTOM CURSOR + SPOTLIGHT
    ===================================== */
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");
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

        if (cursorDot) {
            cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
        }
        updateCursor();

        window.addEventListener("mousemove", (event) => {
            mouseX = event.clientX;
            mouseY = event.clientY;

            if (cursorDot) {
                cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
            }
            if (cursorGlow) {
                cursorGlow.style.setProperty("--mouse-x", `${mouseX}px`);
                cursorGlow.style.setProperty("--mouse-y", `${mouseY}px`);
            }
        }, { passive: true });

        document.querySelectorAll("a, button, .project-card, .interest-item, .brt-card").forEach((element) => {
            element.addEventListener("mouseenter", () => cursorOutline?.classList.add("hover"));
            element.addEventListener("mouseleave", () => cursorOutline?.classList.remove("hover"));
        });

        window.addEventListener("pagehide", () => cancelAnimationFrame(cursorFrame), { once: true });
    }

    /* =====================================
       5. MAGNETIC INTERACTIONS
    ===================================== */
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

    /* =====================================
       6. HERO 3D PARALLAX + TYPE RESPONSE
    ===================================== */
    const heroVisual = document.querySelector(".hero-visual");
    const heroTitle = document.querySelector(".hero-title");

    if (hasFinePointer && !prefersReducedMotion && hero) {
        hero.addEventListener("mousemove", (event) => {
            const rect = hero.getBoundingClientRect();
            const px = (event.clientX - rect.left) / rect.width;
            const py = (event.clientY - rect.top) / rect.height;
            const rotateY = (px - 0.5) * 8;
            const rotateX = (0.5 - py) * 6;

            if (heroVisual && gsapReady) {
                gsap.to(heroVisual, {
                    rotateX,
                    rotateY,
                    transformPerspective: 1100,
                    duration: 0.8,
                    ease: "power3.out",
                    overwrite: "auto"
                });
            }
            if (heroTitle && gsapReady) {
                gsap.to(heroTitle, {
                    x: (px - 0.5) * 10,
                    y: (py - 0.5) * 7,
                    duration: 0.8,
                    ease: "power3.out",
                    overwrite: "auto"
                });
            }
        }, { passive: true });

        hero.addEventListener("mouseleave", () => {
            if (gsapReady) {
                gsap.to([heroVisual, heroTitle].filter(Boolean), {
                    rotateX: 0,
                    rotateY: 0,
                    x: 0,
                    y: 0,
                    duration: 1,
                    ease: "elastic.out(1, 0.55)"
                });
            }
        });
    }

    /* =====================================
       7. PROJECT CARD 3D TILT
    ===================================== */
    if (hasFinePointer && gsapReady && !prefersReducedMotion) {
        document.querySelectorAll(".project-card").forEach((card) => {
            const visual = card.querySelector(".project-visual");
            if (!visual) return;

            card.addEventListener("mousemove", (event) => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;

                gsap.to(visual, {
                    rotateY: x * 7,
                    rotateX: -y * 7,
                    transformPerspective: 900,
                    scale: 0.985,
                    duration: 0.5,
                    ease: "power2.out",
                    overwrite: "auto"
                });
            });

            card.addEventListener("mouseleave", () => {
                gsap.to(visual, {
                    rotateX: 0,
                    rotateY: 0,
                    scale: 1,
                    duration: 0.85,
                    ease: "elastic.out(1, 0.5)"
                });
            });
        });
    }

    /* =====================================
       8. INTEREST ROW MICRO-INTERACTION
    ===================================== */
    document.querySelectorAll(".interest-item").forEach((item) => {
        const heading = item.querySelector("h3");
        if (!heading || !gsapReady || prefersReducedMotion) return;

        item.addEventListener("mouseenter", () => {
            gsap.to(heading, { x: 12, duration: 0.45, ease: "power3.out" });
        });
        item.addEventListener("mouseleave", () => {
            gsap.to(heading, { x: 0, duration: 0.45, ease: "power3.out" });
        });
    });

    /* =====================================
       9. MOBILE NAVIGATION
    ===================================== */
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
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closeMenu();
        });
        window.addEventListener("resize", () => {
            if (window.innerWidth > 760) closeMenu();
        });
    }

    /* =====================================
       10. MARQUEE + CURRENT YEAR
    ===================================== */
    const marquee = document.querySelector(".marquee-track");
    if (marquee && !prefersReducedMotion) {
        marquee.addEventListener("mouseenter", () => { marquee.style.animationPlayState = "paused"; });
        marquee.addEventListener("mouseleave", () => { marquee.style.animationPlayState = "running"; });
    }

    const year = document.getElementById("current-year");
    if (year) year.textContent = String(new Date().getFullYear());

    /* =====================================
       11. INTERACTIVE PARTICLE UNIVERSE
    ===================================== */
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
            particles.forEach((particle) => {
                particle.update();
                particle.draw();
            });
            drawConnections();
        }

        window.addEventListener("mousemove", (event) => {
            pointer.x = event.clientX;
            pointer.y = event.clientY;
            pointer.active = true;
        }, { passive: true });

        window.addEventListener("mouseout", (event) => {
            if (!event.relatedTarget) pointer.active = false;
        });

        window.addEventListener("resize", resizeCanvas, { passive: true });
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                cancelAnimationFrame(animationId);
            } else if (!animationId || document.visibilityState === "visible") {
                lastFrame = 0;
                cancelAnimationFrame(animationId);
                animationId = requestAnimationFrame(animateParticles);
            }
        });

        resizeCanvas();
        animateParticles();
    }

    /* =====================================
       12. REFRESH SCROLL TRIGGERS
    ===================================== */
    if (scrollTriggerReady) {
        window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
        window.setTimeout(() => ScrollTrigger.refresh(), 500);
    }

    /* =====================================
       13. BIRATNAGAR LIVE CLOCK
    ===================================== */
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

    /* =====================================
       14. BIRATNAGAR MODE SWITCHER & 3D TILT
    ===================================== */
    const brtGrid = document.getElementById("brt-grid");
    document.querySelectorAll(".brt-mode-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".brt-mode-btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            if (brtGrid) brtGrid.setAttribute("data-mode", btn.dataset.mode);
        });
    });

    const lightbox = document.getElementById("brt-lightbox");
    const lightboxImg = document.getElementById("brt-lightbox-img");
    const lightboxTitle = document.getElementById("brt-lightbox-title");
    const lightboxCoord = document.getElementById("brt-lightbox-coord");
    const lightboxClose = document.getElementById("brt-lightbox-close");

    document.querySelectorAll(".brt-card").forEach((card) => {
        const media = card.querySelector(".brt-media");
        const img = card.querySelector("img");

        if (hasFinePointer && gsapReady && !prefersReducedMotion && media) {
            card.addEventListener("mousemove", (event) => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                gsap.to(media, {
                    rotateY: x * 8,
                    rotateX: -y * 8,
                    transformPerspective: 900,
                    duration: 0.45,
                    ease: "power2.out",
                    overwrite: "auto"
                });
            });
            card.addEventListener("mouseleave", () => {
                gsap.to(media, { rotateX: 0, rotateY: 0, duration: 0.85, ease: "elastic.out(1, 0.5)" });
            });
        }

        card.addEventListener("click", () => {
            if (!lightbox || !img) return;
            lightboxImg.src = img.src;
            lightboxTitle.textContent = card.dataset.title || "";
            lightboxCoord.textContent = card.dataset.coord || "";
            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
        });
    });

    const closeLightbox = () => {
        if (!lightbox) return;
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
    };
    lightboxClose?.addEventListener("click", closeLightbox);
    lightbox?.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

    /* =====================================
       15. INTEREST FLOATING CURSOR BADGE
    ===================================== */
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
            item.addEventListener("mouseleave", () => {
                interestFloat.classList.remove("show");
            });
        });
    }

    /* =====================================
       16. DARK / LIGHT THEME TOGGLE
    ===================================== */
    const themeToggle = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("sg-theme");

    if (savedTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    }

    themeToggle?.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        if (isDark) {
            document.documentElement.removeAttribute("data-theme");
            localStorage.setItem("sg-theme", "light");
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem("sg-theme", "dark");
        }
    });

    /* =====================================
       17. SECTION WIPE TRANSITION
    ===================================== */
    const pageWipe = document.getElementById("page-wipe");
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
            const targetId = anchor.getAttribute("href");
            if (!targetId || targetId === "#") return;
            const target = document.querySelector(targetId);
            if (!target || !pageWipe || prefersReducedMotion) return;

            e.preventDefault();
            pageWipe.classList.remove("exit");
            pageWipe.classList.add("active");

            window.setTimeout(() => {
                if (lenis) {
                    lenis.scrollTo(target, { immediate: true });
                } else {
                    target.scrollIntoView({ behavior: "auto" });
                }
                pageWipe.classList.remove("active");
                pageWipe.classList.add("exit");
            }, 420);

            window.setTimeout(() => {
                pageWipe.classList.remove("exit");
            }, 950);
        });
    });

    /* Keep Lenis available for browser debugging if needed. */
    window.sgLenis = lenis;
});
