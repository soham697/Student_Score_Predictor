
document.addEventListener("DOMContentLoaded", () => {

    gsap.registerPlugin(ScrollTrigger);

    /* =====================================
       1. LENIS SMOOTH SCROLL
    ===================================== */

    const lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.5
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);


    /* =====================================
       2. CINEMATIC LOADER
    ===================================== */

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            if (loader) loader.classList.add("hide");
            startHeroAnimation();
        }, 1000);
    });


    /* =====================================
       3. HERO ANIMATION
    ===================================== */

    function startHeroAnimation() {

        const heroTimeline = gsap.timeline({
            defaults: { ease: "power4.out" }
        });

        heroTimeline
            .from(".hero-topline", {
                y: -25, opacity: 0, duration: 0.8
            })
            .from(".eyebrow", {
                y: 25, opacity: 0, duration: 0.8
            }, "-=0.3")
            .from(".hero h1", {
                y: 100,
                opacity: 0,
                filter: "blur(12px)",
                duration: 1.2
            }, "-=0.45")
            .from(".hero-description", {
                y: 35, opacity: 0, duration: 0.8
            }, "-=0.6")
            .from(".discover", {
                y: 25, opacity: 0, duration: 0.7
            }, "-=0.5")
            .from(".hero-visual", {
                y: 80,
                scale: 0.92,
                opacity: 0,
                duration: 1.3
            }, "-=1")
            .from(".hero-bottom", {
                opacity: 0, y: 20, duration: 0.7
            }, "-=0.5");
    }


    /* =====================================
       4. SCROLL REVEALS
    ===================================== */

    gsap.utils.toArray(".section").forEach((section) => {

        gsap.from(section.querySelectorAll(
            ".section-label, h2, .interest-item, .project-card, .about-bottom"
        ), {
            scrollTrigger: {
                trigger: section,
                start: "top 78%",
                once: true
            },
            y: 65,
            opacity: 0,
            filter: "blur(5px)",
            duration: 1,
            stagger: 0.12,
            ease: "power3.out"
        });

    });


    /* =====================================
       5. SCROLL PROGRESS
    ===================================== */

    gsap.to(".scroll-progress", {
        width: "100%",
        ease: "none",
        scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3
        }
    });


    /* =====================================
       6. PARALLAX PORTRAIT
    ===================================== */

    gsap.to(".portrait-frame img", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });


    /* =====================================
       7. CUSTOM MAGNETIC CURSOR
    ===================================== */

    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    if (
        window.matchMedia("(pointer: fine)").matches &&
        cursorDot &&
        cursorOutline
    ) {

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;

        let outlineX = mouseX;
        let outlineY = mouseY;

        window.addEventListener("mousemove", (event) => {
            mouseX = event.clientX;
            mouseY = event.clientY;

            gsap.set(cursorDot, {
                x: mouseX,
                y: mouseY
            });
        });

        gsap.ticker.add(() => {
            outlineX += (mouseX - outlineX) * 0.18;
            outlineY += (mouseY - outlineY) * 0.18;

            gsap.set(cursorOutline, {
                x: outlineX,
                y: outlineY
            });
        });

        document.querySelectorAll("a, button, .project-card").forEach((item) => {

            item.addEventListener("mouseenter", () => {
                cursorOutline.classList.add("hover");
            });

            item.addEventListener("mouseleave", () => {
                cursorOutline.classList.remove("hover");
            });

        });
    }


    /* =====================================
       8. MAGNETIC BUTTONS
    ===================================== */

    if (window.matchMedia("(pointer: fine)").matches) {

        document.querySelectorAll(
            ".nav-cta, .contact-link, .discover"
        ).forEach((button) => {

            button.addEventListener("mousemove", (event) => {

                const rect = button.getBoundingClientRect();

                const x = event.clientX - rect.left - rect.width / 2;
                const y = event.clientY - rect.top - rect.height / 2;

                gsap.to(button, {
                    x: x * 0.15,
                    y: y * 0.15,
                    duration: 0.4,
                    ease: "power2.out"
                });

            });

            button.addEventListener("mouseleave", () => {

                gsap.to(button, {
                    x: 0,
                    y: 0,
                    duration: 0.7,
                    ease: "elastic.out(1, 0.4)"
                });

            });

        });
    }


    /* =====================================
       9. INTEREST HOVER EFFECT
    ===================================== */

    document.querySelectorAll(".interest-item").forEach((item) => {

        const heading = item.querySelector("h3");
        if (!heading) return;

        item.addEventListener("mouseenter", () => {
            gsap.to(heading, {
                x: 15,
                duration: 0.4,
                ease: "power3.out"
            });
        });

        item.addEventListener("mouseleave", () => {
            gsap.to(heading, {
                x: 0,
                duration: 0.4,
                ease: "power3.out"
            });
        });

    });


    /* =====================================
       10. PROJECT CARD TILT
    ===================================== */

    if (window.matchMedia("(pointer: fine)").matches) {

        document.querySelectorAll(".project-card").forEach((card) => {

            const visual = card.querySelector(".project-visual");
            if (!visual) return;

            card.addEventListener("mousemove", (event) => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateY = ((x / rect.width) - 0.5) * 8;
                const rotateX = ((0.5 - y / rect.height)) * 8;

                gsap.to(visual, {
                    rotateX,
                    rotateY,
                    duration: 0.5,
                    ease: "power2.out",
                    transformPerspective: 800
                });

            });

            card.addEventListener("mouseleave", () => {

                gsap.to(visual, {
                    rotateX: 0,
                    rotateY: 0,
                    duration: 0.8,
                    ease: "elastic.out(1, 0.5)"
                });

            });

        });
    }


    /* =====================================
       11. MOBILE NAVIGATION
    ===================================== */

    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuButton && navLinks) {

        menuButton.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("mobile-open");

            menuButton.setAttribute("aria-expanded", String(isOpen));

        });

        navLinks.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", () => {
                navLinks.classList.remove("mobile-open");
                menuButton.setAttribute("aria-expanded", "false");
            });

        });
    }


    /* =====================================
       12. MARQUEE SPEED ON HOVER
    ===================================== */

    const marquee = document.querySelector(".marquee-track");

    if (marquee) {

        marquee.addEventListener("mouseenter", () => {
            marquee.style.animationPlayState = "paused";
        });

        marquee.addEventListener("mouseleave", () => {
            marquee.style.animationPlayState = "running";
        });
    }


    /* =====================================
       13. PARTICLE UNIVERSE
    ===================================== */

    const canvas = document.getElementById("particle-canvas");
    const ctx = canvas ? canvas.getContext("2d") : null;
    const glow = document.querySelector(".cursor-glow");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const isMobile = window.matchMedia(
        "(max-width: 768px), (pointer: coarse)"
    ).matches;

    if (canvas && ctx && !reducedMotion) {

        const pointer = {
            x: -1000,
            y: -1000,
            active: false
        };

        let particles = [];
        let width = 0;
        let height = 0;

        const PARTICLE_COUNT = isMobile ? 32 : 75;
        const CONNECTION_DISTANCE = isMobile ? 85 : 125;
        const MOUSE_RADIUS = isMobile ? 0 : 150;

        class Particle {

            constructor() {
                this.reset(true);
            }

            reset(initial = false) {

                this.x = Math.random() * width;
                this.y = initial
                    ? Math.random() * height
                    : height + 10;

                this.vx = (Math.random() - 0.5) * 0.35;
                this.vy = (Math.random() - 0.5) * 0.35;

                this.radius = Math.random() * 1.5 + 0.5;
                this.alpha = Math.random() * 0.45 + 0.2;
            }

            update() {

                this.x += this.vx;
                this.y += this.vy;

                if (pointer.active && MOUSE_RADIUS > 0) {

                    const dx = this.x - pointer.x;
                    const dy = this.y - pointer.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < MOUSE_RADIUS && distance > 0) {

                        const force =
                            (MOUSE_RADIUS - distance) / MOUSE_RADIUS;

                        this.x += (dx / distance) * force * 1.8;
                        this.y += (dy / distance) * force * 1.8;
                    }
                }

                if (this.x < -10) this.x = width + 10;
                if (this.x > width + 10) this.x = -10;
                if (this.y < -10) this.y = height + 10;
                if (this.y > height + 10) this.y = -10;
            }

            draw() {

                ctx.beginPath();

                ctx.arc(
                    this.x,
                    this.y,
                    this.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle =
                    `rgba(200, 55, 50, ${this.alpha})`;

                ctx.fill();
            }
        }


        function resizeCanvas() {

            const dpr = Math.min(
                window.devicePixelRatio || 1,
                1.5
            );

            width = window.innerWidth;
            height = window.innerHeight;

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);

            canvas.style.width = width + "px";
            canvas.style.height = height + "px";

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            particles = Array.from(
                { length: PARTICLE_COUNT },
                () => new Particle()
            );
        }


        function drawConnections() {

            for (let i = 0; i < particles.length; i++) {

                for (let j = i + 1; j < particles.length; j++) {

                    const a = particles[i];
                    const b = particles[j];

                    const dx = a.x - b.x;
                    const dy = a.y - b.y;

                    const distance = Math.sqrt(
                        dx * dx + dy * dy
                    );

                    if (distance < CONNECTION_DISTANCE) {

                        const opacity =
                            (1 - distance / CONNECTION_DISTANCE) * 0.16;

                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);

                        ctx.strokeStyle =
                            `rgba(200, 55, 50, ${opacity})`;

                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                    }
                }
            }
        }


        function animateParticles() {

            ctx.clearRect(0, 0, width, height);

            particles.forEach((particle) => {
                particle.update();
                particle.draw();
            });

            drawConnections();

            requestAnimationFrame(animateParticles);
        }


        function movePointer(event) {

            pointer.x = event.clientX;
            pointer.y = event.clientY;
            pointer.active = true;

            if (glow) {
                glow.style.setProperty(
                    "--mouse-x",
                    pointer.x + "px"
                );

                glow.style.setProperty(
                    "--mouse-y",
                    pointer.y + "px"
                );
            }
        }


        window.addEventListener("mousemove", movePointer);

        window.addEventListener("mouseout", (event) => {

            if (!event.relatedTarget) {
                pointer.active = false;
            }

        });

        window.addEventListener("resize", resizeCanvas);

        resizeCanvas();
        animateParticles();
    }


    /* =====================================
       14. REFRESH SCROLL TRIGGERS
    ===================================== */

    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

});
