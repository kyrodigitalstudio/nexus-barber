
document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS PRINCIPALES
    const menuToggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav");
    const navLinks = document.querySelectorAll(".nav a");
    const whatsappButton = document.getElementById("whatsapp-button");

    // MENÚ PARA DISPOSITIVOS MÓVILES
    if (menuToggle && nav) {

        menuToggle.addEventListener("click", () => {

            const isOpen = nav.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Cerrar menú" : "Abrir menú"
            );

        });

        // CERRAR MENÚ AL SELECCIONAR UNA SECCIÓN
        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                nav.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute("aria-label", "Abrir menú");

            });

        });

        // CERRAR MENÚ AL CAMBIAR A PANTALLA GRANDE
        window.addEventListener("resize", () => {

            if (window.innerWidth > 760) {

                nav.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute("aria-label", "Abrir menú");

            }

        });

    }

    // RESERVACIONES POR WHATSAPP
    // Número de demostración pendiente de sustituir
    // por el número autorizado del negocio.

    const numeroWhatsApp = "";

    if (whatsappButton) {

        whatsappButton.addEventListener("click", (event) => {

            event.preventDefault();

            if (!numeroWhatsApp) {

                alert(
                    "NEXUS BARBER: el sistema de reservaciones está pendiente de configuración. Esta es una página de demostración de KYRO DIGITAL STUDIO."
                );

                return;

            }

            const mensaje = encodeURIComponent(
                "Hola, quiero reservar una cita en NEXUS BARBER."
            );

            const url = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;

            window.open(url, "_blank", "noopener,noreferrer");

        });

    }

});
