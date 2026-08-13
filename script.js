document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const videos = document.querySelectorAll(".video-item video");

    // 1. Control del Menú Hamburguesa
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

    // 2. Sincronizador de Bloque Infinito para los Videos
    // Esto fuerza a que todos inicien exactamente iguales al cargar la página
    let videosCargados = 0;

    videos.forEach(video => {
        video.addEventListener("canplaythrough", () => {
            videosCargados++;
            // Cuando todos estén listos en memoria, se reproducen en simultáneo
            if (videosCargados === videos.length) {
                videos.forEach(v => v.play());
            }
        });
        
        // Si el navegador ya los tenía en caché y no dispara el evento anterior:
        if (video.readyState >= 3) {
            video.play();
        }
    });
});
