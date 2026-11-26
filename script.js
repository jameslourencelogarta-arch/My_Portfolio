
document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. DARK / LIGHT MODE
    ===================================== */

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const themeText = document.getElementById("themeText");

    const THEME_KEY = "portfolio-theme";

    // Apply saved theme
    const savedTheme = localStorage.getItem(THEME_KEY);

    document.body.classList.toggle(
        "light-theme",
        savedTheme === "light"
    );

    function updateThemeButton() {
        const isLight = document.body.classList.contains("light-theme");

        if (themeIcon) {
            themeIcon.textContent = isLight ? "☾" : "☀";
        }

        if (themeText) {
            themeText.textContent = isLight ? "Dark Mode" : "Light Mode";
        }

        if (themeToggle) {
            themeToggle.setAttribute(
                "aria-label",
                isLight ? "Switch to dark mode" : "Switch to light mode"
            );
        }
    }

    updateThemeButton();

    themeToggle?.addEventListener("click", () => {
        const isLight = document.body.classList.toggle("light-theme");

        localStorage.setItem(
            THEME_KEY,
            isLight ? "light" : "dark"
        );

        updateThemeButton();
    });


    /* =====================================
       2. MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

    }


    /* =====================================
       3. CASA RUBIO IMAGE LIGHTBOX
    ===================================== */

    const lightbox = document.getElementById("imageLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    if (lightbox && lightboxImage && lightboxClose) {

        function closeLightbox() {
            lightbox.classList.remove("show");
            lightbox.setAttribute("aria-hidden", "true");

            document.body.classList.remove("lightbox-open");

            lightboxImage.src = "";
            lightboxImage.alt = "";

            if (lightboxCaption) {
                lightboxCaption.textContent = "";
            }
        }

        document.querySelectorAll(".image-preview-link").forEach(link => {

            link.addEventListener("click", event => {
                event.preventDefault();

                const image = link.querySelector("img");

                if (!image) return;

                lightboxImage.src = link.href;
                lightboxImage.alt = image.alt;

                if (lightboxCaption) {
                    lightboxCaption.textContent = image.alt;
                }

                lightbox.classList.add("show");
                lightbox.setAttribute("aria-hidden", "false");

                document.body.classList.add("lightbox-open");
            });

        });

        lightboxClose.addEventListener("click", closeLightbox);

        lightbox.addEventListener("click", event => {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener("keydown", event => {
            if (
                event.key === "Escape" &&
                lightbox.classList.contains("show")
            ) {
                closeLightbox();
            }
        });

    }

});
