
/* =====================================
   AFTERHOURS - WEBSITE INTERACTIONS
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION MENU

    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    function closeMenu() {
        if (!menuButton || !navLinks) return;

        menuButton.classList.remove("open");
        navLinks.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute(
            "aria-label",
            "Open navigation menu"
        );
    }

    if (menuButton && navLinks) {

        menuButton.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("open");

            menuButton.classList.toggle("open", isOpen);

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuButton.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });
    }


    // SCROLL REVEAL ANIMATIONS

    const revealElements = document.querySelectorAll(".reveal");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reducedMotion) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.1
        });

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }


    // GALLERY IMAGE VIEWER

    const galleryButtons = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const closeButton = document.querySelector(".lightbox-close");

    let previousFocus = null;

    function closeLightbox() {

        if (!lightbox) return;

        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (lightboxImage) {
            lightboxImage.removeAttribute("src");
        }

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    if (lightbox && lightboxImage && closeButton) {

        galleryButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const image = button.querySelector("img");

                if (!image) return;

                previousFocus = document.activeElement;

                lightboxImage.src = image.src;
                lightboxImage.alt = image.alt;

                lightbox.classList.add("open");
                lightbox.setAttribute("aria-hidden", "false");

                document.body.style.overflow = "hidden";

                closeButton.focus();

            });

        });

        closeButton.addEventListener("click", closeLightbox);

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });

        document.addEventListener("keydown", function (event) {

            if (!lightbox.classList.contains("open")) return;

            if (event.key === "Escape") {
                closeLightbox();
            }

            if (event.key === "Tab") {
                event.preventDefault();
                closeButton.focus();
            }

        });
    }


    // BACK TO TOP BUTTON

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        function updateBackToTop() {

            backToTop.classList.toggle(
                "visible",
                window.scrollY > 450
            );

        }

        window.addEventListener("scroll", updateBackToTop, {
            passive: true
        });

        updateBackToTop();

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "auto" : "smooth"
            });

        });

    }


    // CLOSE MOBILE MENU WITH ESCAPE

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    // AUTOMATIC COPYRIGHT YEAR

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    // CONTACT FORM

    const contactForm = document.querySelector(".contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            formStatus.classList.add("show");
            contactForm.reset();
        });
    }
});
