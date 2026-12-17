
// =====================================================
// PORTAFOLIO JOSE ESCOBAR
// VERSION FINAL - 3.0
// ARCHIVO: 1.JS
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

    // CONFIGURACION

    const destinationEmail = "escobar.tu20@gmail.com";

    const menuToggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav");
    const navLinks = document.querySelectorAll(".nav-link");

    const themeToggle = document.getElementById("theme-toggle");
    const backToTop = document.getElementById("back-to-top");
    const progressBar = document.getElementById("scroll-progress");

    const contactForm = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");

    const modal = document.getElementById("project-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalDescription = document.getElementById("modal-description");
    const modalClose = document.getElementById("modal-close");
    const modalOk = document.getElementById("modal-ok");

    const typingElement = document.getElementById("typing-text");

    // ================================================
    // MENU DE NAVEGACION
    // ================================================

    function closeMenu() {
        nav.classList.remove("open");
        menuToggle.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = nav.classList.toggle("open");

        menuToggle.classList.toggle("open", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú" : "Abrir menú"
        );
    });

    navLinks.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {

        if (
            !nav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 780) {
            closeMenu();
        }
    });

    // ================================================
    // TEMA OSCURO Y CLARO
    // ================================================

    function updateThemeButton() {

        const isLight =
            document.body.classList.contains("light-theme");

        themeToggle.textContent = isLight ? "☾" : "☀";

        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Activar tema oscuro" : "Activar tema claro"
        );

        themeToggle.setAttribute("aria-pressed", String(isLight));
    }

    try {
        const savedTheme = localStorage.getItem("portfolio-theme");

        if (savedTheme === "light") {
            document.body.classList.add("light-theme");
        }
    } catch (error) {
        console.warn("No se pudo recuperar el tema guardado.");
    }

    updateThemeButton();

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const isLight =
            document.body.classList.contains("light-theme");

        try {
            localStorage.setItem(
                "portfolio-theme",
                isLight ? "light" : "dark"
            );
        } catch (error) {
            console.warn("No se pudo guardar la preferencia.");
        }

        updateThemeButton();
    });

    // ================================================
    // AÑO AUTOMATICO
    // ================================================

    document.getElementById("year").textContent =
        new Date().getFullYear();

    // ================================================
    // TEXTO ANIMADO
    // ================================================

    const phrases = [
        "Desarrollo de Sistemas",
        "programación web",
        "creación de proyectos"
    ];

    let phraseIndex = 0;
    let characterIndex = phrases[0].length;
    let deleting = true;
    let typingTimer;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function typeEffect() {

        const currentPhrase = phrases[phraseIndex];

        if (deleting) {
            characterIndex--;

            typingElement.textContent =
                currentPhrase.substring(0, characterIndex);

        } else {
            characterIndex++;

            typingElement.textContent =
                currentPhrase.substring(0, characterIndex);
        }

        let delay = deleting ? 45 : 85;

        if (
            !deleting &&
            characterIndex === currentPhrase.length
        ) {
            deleting = true;
            delay = 1500;

        } else if (
            deleting &&
            characterIndex === 0
        ) {
            deleting = false;

            phraseIndex =
                (phraseIndex + 1) % phrases.length;

            delay = 350;
        }

        typingTimer = window.setTimeout(typeEffect, delay);
    }

    if (!reducedMotion) {
        typingTimer = window.setTimeout(typeEffect, 1800);
    }

    // ================================================
    // ANIMACIONES DE APARICION
    // ================================================

    const revealElements =
        document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && !reducedMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });

            },
            { threshold: 0.12 }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }

    // ================================================
    // PROGRESO DE DESPLAZAMIENTO
    // ================================================

    const sections =
        document.querySelectorAll("main section[id]");

    function handleScroll() {

        const scrollableHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        progressBar.style.width = `${progress}%`;

        backToTop.classList.toggle(
            "show",
            window.scrollY > 450
        );

        let currentSection = "inicio";

        sections.forEach(section => {

            if (window.scrollY >= section.offsetTop - 180) {
                currentSection = section.id;
            }
        });

        navLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") === `#${currentSection}`;

            link.classList.toggle("active", isActive);
        });
    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    window.addEventListener("resize", handleScroll);

    handleScroll();

    // ================================================
    // VOLVER ARRIBA
    // ================================================

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth"
        });
    });

    // ================================================
    // MODAL DE PROYECTOS
    // ================================================

    let previousFocus = null;

    function openModal(button) {

        previousFocus = button;

        modalTitle.textContent = button.dataset.title || "Proyecto";

        modalDescription.textContent =
            button.dataset.description || "";

        modal.classList.add("open");

        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        modalClose.focus();
    }

    function closeModal() {

        modal.classList.remove("open");

        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (previousFocus) {
            previousFocus.focus();
            previousFocus = null;
        }
    }

    document.querySelectorAll(".project-details").forEach(button => {

        button.addEventListener("click", () => {
            openModal(button);
        });
    });

    modalClose.addEventListener("click", closeModal);
    modalOk.addEventListener("click", closeModal);

    modal.querySelectorAll("[data-close-modal]").forEach(element => {

        element.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            modal.classList.contains("open")
        ) {
            closeModal();
        }
    });

    // ================================================
    // FORMULARIO DE CONTACTO POR CORREO
    // ================================================

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const message =
            document.getElementById("message").value.trim();

        if (!name || !email || !message) {

            feedback.textContent =
                "Completa todos los campos antes de continuar.";

            feedback.style.color = "#ff7777";

            return;
        }

        if (!destinationEmail) {

            feedback.textContent =
                "El correo de destino no está configurado.";

            feedback.style.color = "#ff7777";

            return;
        }

        const subject = encodeURIComponent(
            `Mensaje desde mi portafolio - ${name}`
        );

        const body = encodeURIComponent(
            `Hola José,\n\n${message}\n\nNombre: ${name}\nCorreo de respuesta: ${email}`
        );

        const mailto =
            `mailto:${destinationEmail}?subject=${subject}&body=${body}`;

        feedback.textContent =
            "Preparando tu mensaje. Se abrirá tu aplicación de correo.";

        feedback.style.color = "#43d69b";

        window.location.href = mailto;
    });

    // ================================================
    // FINALIZACION
    // ================================================

    console.log(
        "Portafolio de José Escobar cargado correctamente."
    );

});
