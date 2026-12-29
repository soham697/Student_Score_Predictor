
document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // INTRO LOADING SCREEN
    // =================================

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {
        if (loader) {
            setTimeout(() => {
                loader.classList.add("hide");
            }, 900);
        }
    });

    // =================================
    // REVEAL SECTIONS ON SCROLL
    // =================================

    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    sections.forEach(section => {
        section.classList.add("reveal");
        observer.observe(section);
    });

    // =================================
    // PREMIUM CUSTOM CURSOR
    // =================================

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

        window.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            cursorDot.style.left = mouseX + "px";
            cursorDot.style.top = mouseY + "px";
        });

        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.18;
            outlineY += (mouseY - outlineY) * 0.18;

            cursorOutline.style.left = outlineX + "px";
            cursorOutline.style.top = outlineY + "px";

            requestAnimationFrame(animateCursor);
        }

        animateCursor();

        document.querySelectorAll("a, button").forEach((element) => {

            element.addEventListener("mouseenter", () => {
                cursorOutline.classList.add("hover");
            });

            element.addEventListener("mouseleave", () => {
                cursorOutline.classList.remove("hover");
            });

        });

    }

});
