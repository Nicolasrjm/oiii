document.addEventListener("DOMContentLoaded", () => {
    // ==========================================================================
    // 1. MOTOR DE CORAZONES FLOTANTES
    // ==========================================================================
    const contenedorCorazones = document.getElementById("contenedor-corazones");
    const emojisCorazon = ["❤️", "💖", "💕", "💗", "💘", "💝", "🌸"];
    const imagenesAdd = ["artes/adds 1.png", "artes/ADDS2.png"];
    const MAX_CORAZONES = 45; // Evitar sobrecargar el DOM
    
    function crearCorazon() {
        if (contenedorCorazones.children.length >= MAX_CORAZONES) return;

        // 40% de probabilidad de crear una imagen flotante (Hello Kitty / Corazones adicionales)
        // 60% de probabilidad de crear un emoji tradicional
        const esImagen = Math.random() < 0.40;
        let elemento;
        let tamano;

        if (esImagen) {
            elemento = document.createElement("img");
            elemento.classList.add("corazon-flotante");
            elemento.src = imagenesAdd[Math.floor(Math.random() * imagenesAdd.length)];
            elemento.alt = "decoración";
            
            // Aumentamos considerablemente el tamaño de las imágenes para que se aprecien bien (Hello Kitty y corazones de fondo)
            tamano = Math.random() * 80 + 140; // Entre 140px y 220px de ancho para que se vean bien grandes
        } else {
            elemento = document.createElement("span");
            elemento.classList.add("corazon-flotante");
            elemento.textContent = emojisCorazon[Math.floor(Math.random() * emojisCorazon.length)];
            tamano = Math.random() * 18 + 14; // Entre 14px y 32px
        }
        
        // Parámetros aleatorios
        const posX = Math.random() * 100;
        const duracion = Math.random() * 6 + 5; // Entre 5 y 11 segundos
        const retraso = Math.random() * 2; // Hasta 2 segundos
        const opacidadMax = Math.random() * 0.45 + 0.4; // Entre 0.4 y 0.85
        const oscilacionX = (Math.random() * 160 - 80); // Oscilación de -80px a 80px
        const rotacion = (Math.random() * 180 - 90); // Rotación de -90deg a 90deg

        // Asignar variables CSS personalizadas
        elemento.style.setProperty("--posicion-x", `${posX}%`);
        elemento.style.setProperty("--duracion", `${duracion}s`);
        elemento.style.setProperty("--retraso", `${retraso}s`);
        elemento.style.setProperty("--tamano", `${tamano}px`);
        elemento.style.setProperty("--opacidad-max", opacidadMax);
        elemento.style.setProperty("--oscilacion-x", `${oscilacionX}px`);
        elemento.style.setProperty("--rotacion", `${rotacion}deg`);

        // Añadir al contenedor
        contenedorCorazones.appendChild(elemento);

        // Limpiar el elemento cuando termine la animación
        elemento.addEventListener("animationend", () => {
            elemento.remove();
        });
    }

    // Generar corazones iniciales de forma progresiva
    for(let i = 0; i < 15; i++) {
        setTimeout(crearCorazon, Math.random() * 2000);
    }
    // Mantener flujo continuo de corazones
    setInterval(crearCorazon, 350);

    // ==========================================================================
    // 2. BOTÓN DE EVASIÓN "NO" (INTERACTIVIDAD DIVERTIDA)
    // ==========================================================================
    const btnNo = document.getElementById("btn-no");
    const frasesNo = [
        "Piénsalo bien",
        "No puedes decir que no",
        "Intenta otra vez",
        "Yo sé que quieres decir sí",
        "¿Estás segura? 🥺",
        "¡Respuesta incorrecta! ❌",
        "Inténtalo de nuevo 😏",
        "El Sí está más bonito",
        "Sé que me amas, di Sí ❤️",
        "Anda, di que sí por fis 👉👈",
        "¿Un besito si dices que sí? 😘",
        "No seas tímida 🤭",
        "¡Uy, casi le das! 🎯",
        "Ni lo pienses jaja 😜"
    ];
    let fraseActualIndex = -1;
    let cooldownEvasion = false;

    function moverBotonNo(e) {
        if (cooldownEvasion) return;
        cooldownEvasion = true;

        // Temporizador de enfriamiento para evitar bucles durante la transición
        setTimeout(() => {
            cooldownEvasion = false;
        }, 150);

        // Al escapar por primera vez, lo movemos al body para evitar
        // interferencias de transform en sus contenedores padres.
        if (!btnNo.classList.contains("escapado")) {
            const startRect = btnNo.getBoundingClientRect();
            // Ya no fijamos width y height para que el botón se autoajuste al texto y quepa en una sola línea
            btnNo.style.left = `${startRect.left}px`;
            btnNo.style.top = `${startRect.top}px`;
            btnNo.classList.add("escapado");
            document.body.appendChild(btnNo);
        }

        const rect = btnNo.getBoundingClientRect();
        const anchoBoton = rect.width;
        const altoBoton = rect.height;
        
        const centroX = rect.left + anchoBoton / 2;
        const centroY = rect.top + altoBoton / 2;

        // Obtener la posición del cursor o toque
        let cursorX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
        let cursorY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0);

        if (!cursorX || !cursorY) {
            // Fallback si no hay coordenadas
            cursorX = centroX;
            cursorY = centroY + 40;
        }

        // Calcular el vector de empuje (del cursor hacia el botón)
        let dx = centroX - cursorX;
        let dy = centroY - cursorY;
        let dist = Math.hypot(dx, dy);

        if (dist === 0) {
            dx = 1;
            dy = 1;
            dist = 1.414;
        }

        // Normalizar dirección
        const ux = dx / dist;
        const uy = dy / dist;

        // Distancia moderada de empuje (desplazamiento suave)
        const pushDist = 130 + Math.random() * 70;

        let nuevoX = rect.left + ux * pushDist;
        let nuevoY = rect.top + uy * pushDist;

        // Límites seguros en la pantalla
        const margen = 40;
        const anchoMax = window.innerWidth - anchoBoton - margen;
        const altoMax = window.innerHeight - altoBoton - margen;

        // Comprobar si se sale de la pantalla
        const seSaleDePantalla = (nuevoX < margen || nuevoX > anchoMax || nuevoY < margen || nuevoY > altoMax);

        if (seSaleDePantalla) {
            // Si se arrincona contra los bordes, salta a un punto aleatorio seguro lejos del puntero
            let intentos = 0;
            let safeX, safeY, safeDist;
            do {
                safeX = margen + Math.random() * (anchoMax - margen);
                safeY = margen + Math.random() * (altoMax - margen);
                safeDist = Math.hypot(safeX + anchoBoton/2 - cursorX, safeY + altoBoton/2 - cursorY);
                intentos++;
            } while (safeDist < 200 && intentos < 12);

            nuevoX = safeX;
            nuevoY = safeY;
        } else {
            // Clampear para mayor seguridad
            nuevoX = Math.max(margen, Math.min(nuevoX, anchoMax));
            nuevoY = Math.max(margen, Math.min(nuevoY, altoMax));
        }

        // Aplicar la nueva posición
        btnNo.style.left = `${nuevoX}px`;
        btnNo.style.top = `${nuevoY}px`;

        // Cambiar el texto a una frase aleatoria
        let nuevoIndex;
        do {
            nuevoIndex = Math.floor(Math.random() * frasesNo.length);
        } while (nuevoIndex === fraseActualIndex);

        fraseActualIndex = nuevoIndex;
        btnNo.textContent = frasesNo[nuevoIndex];
    }

    // Escuchar movimiento del cursor a nivel global
    document.addEventListener("mousemove", (e) => {
        if (btnNo.style.display === "none" || btnNo.parentElement !== document.body) {
            // Si no ha escapado o ya se ocultó, omitimos la detección de distancia global
            if (btnNo.style.display === "none") return;
            
            // Si aún no ha escapado, comprobamos la colisión simple sobre él
            const rect = btnNo.getBoundingClientRect();
            const distancia = Math.hypot(e.clientX - (rect.left + rect.width/2), e.clientY - (rect.top + rect.height/2));
            if (distancia < 70) {
                moverBotonNo(e);
            }
            return;
        }
        
        const rect = btnNo.getBoundingClientRect();
        const centroX = rect.left + rect.width / 2;
        const centroY = rect.top + rect.height / 2;
        
        const distancia = Math.hypot(e.clientX - centroX, e.clientY - centroY);
        
        // Umbral de proximidad para iniciar la evasión (65px desde el centro)
        if (distancia < 65) {
            moverBotonNo(e);
        }
    });

    // Hover directo
    btnNo.addEventListener("mouseenter", moverBotonNo);

    // Compatibilidad móvil (touchstart)
    btnNo.addEventListener("touchstart", (e) => {
        e.preventDefault();
        moverBotonNo(e);
    });

    // Impedir clics directos
    btnNo.addEventListener("click", (e) => {
        e.preventDefault();
        moverBotonNo(e);
    });

    // ==========================================================================
    // 3. TRANSICIÓN A LA PANTALLA FINAL ("SÍ")
    // ==========================================================================
    const btnSi = document.getElementById("btn-si");
    const pantallaInicial = document.getElementById("pantalla-inicial");
    const pantallaFinal = document.getElementById("pantalla-final");

    btnSi.addEventListener("click", () => {
        // Lanzar una explosión inicial de corazones extra para celebrar
        lanzarExplosionCorazones();
        
        // Eliminar el botón No de la pantalla para que no se quede flotando
        if (btnNo) {
            btnNo.remove();
        }

        // Mostrar el fondo de pantalla especial (wallpaper) al aceptar
        const bgOverlay = document.getElementById("background-overlay");
        if (bgOverlay) {
            bgOverlay.classList.add("mostrar");
        }
        
        // Transición suave de pantallas
        pantallaInicial.classList.remove("activa");
        
        setTimeout(() => {
            pantallaInicial.style.display = "none";
            pantallaFinal.style.display = "flex";
            // Forzar reflow para que la animación funcione
            pantallaFinal.offsetHeight;
            pantallaFinal.classList.add("activa");
            
            // Iniciar carrusel una vez que se muestra
            iniciarAutoplayCarrusel();
        }, 800);
    });

    function lanzarExplosionCorazones() {
        for (let i = 0; i < 25; i++) {
            setTimeout(() => {
                const corazon = document.createElement("span");
                corazon.classList.add("corazon-flotante");
                corazon.textContent = "❤️";
                
                // Forzar salida explosiva rápida desde el centro inferior
                const posX = 40 + Math.random() * 20; // Concentrados en el centro
                const duracion = Math.random() * 3 + 2; // Rápida flotación (2-5 segundos)
                const tamano = Math.random() * 25 + 15;
                const oscilacionX = (Math.random() * 300 - 150); // Oscilación más ancha
                
                corazon.style.setProperty("--posicion-x", `${posX}%`);
                corazon.style.setProperty("--duracion", `${duracion}s`);
                corazon.style.setProperty("--retraso", "0s");
                corazon.style.setProperty("--tamano", `${tamano}px`);
                corazon.style.setProperty("--opacidad-max", "0.9");
                corazon.style.setProperty("--oscilacion-x", `${oscilacionX}px`);
                corazon.style.setProperty("--rotacion", `${Math.random() * 360 - 180}deg`);
                
                contenedorCorazones.appendChild(corazon);
                corazon.addEventListener("animationend", () => corazon.remove());
            }, i * 40);
        }
    }

    // ==========================================================================
    // 4. CARRUSEL INTERACTIVO CON AUTOPLAY Y GESTOS TÁCTILES
    // ==========================================================================
    const diapositivas = document.getElementById("carrusel-diapositivas");
    const items = document.querySelectorAll(".carrusel-item");
    const btnPrev = document.getElementById("carrusel-btn-prev");
    const btnNext = document.getElementById("carrusel-btn-next");
    const contenedorIndicadores = document.getElementById("carrusel-indicadores");
    
    const totalSlides = items.length; // 8 diapositivas
    let slideIndex = 0;
    let autoplayInterval;

    // Generar dots dinámicamente según el número de imágenes
    items.forEach((_, index) => {
        const dot = document.createElement("span");
        dot.classList.add("dot");
        if (index === 0) dot.classList.add("activa");
        
        dot.addEventListener("click", () => {
            irADiapositiva(index);
            reiniciarAutoplay();
        });
        contenedorIndicadores.appendChild(dot);
    });

    const dots = document.querySelectorAll(".dot");

    function actualizarCarrusel() {
        // Desplazamiento en base a porcentaje: index * (100% / total de diapositivas)
        // Como el contenedor mide 800% de ancho, para ver la i-ésima foto nos desplazamos i * 12.5%
        const desplazamiento = slideIndex * (100 / totalSlides);
        diapositivas.style.transform = `translateX(-${desplazamiento}%)`;
        
        // Actualizar estado activo de los dots
        dots.forEach((dot, idx) => {
            if (idx === slideIndex) {
                dot.classList.add("activa");
            } else {
                dot.classList.remove("activa");
            }
        });
    }

    function irADiapositiva(index) {
        if (index >= totalSlides) {
            slideIndex = 0;
        } else if (index < 0) {
            slideIndex = totalSlides - 1;
        } else {
            slideIndex = index;
        }
        actualizarCarrusel();
    }

    function siguienteDiapositiva() {
        irADiapositiva(slideIndex + 1);
    }

    function anteriorDiapositiva() {
        irADiapositiva(slideIndex - 1);
    }

    // Controladores de eventos de botones
    btnNext.addEventListener("click", () => {
        siguienteDiapositiva();
        reiniciarAutoplay();
    });

    btnPrev.addEventListener("click", () => {
        anteriorDiapositiva();
        reiniciarAutoplay();
    });

    // Funciones de Autoplay
    function iniciarAutoplayCarrusel() {
        if (autoplayInterval) clearInterval(autoplayInterval);
        autoplayInterval = setInterval(siguienteDiapositiva, 3000); // 3 segundos
    }

    function reiniciarAutoplay() {
        clearInterval(autoplayInterval);
        iniciarAutoplayCarrusel();
    }

    // ==========================================================================
    // 5. COMPATIBILIDAD CON GESTOS TÁCTILES (SWIPE DE IMÁGENES)
    // ==========================================================================
    let touchStartX = 0;
    let touchEndX = 0;

    const carruselPantalla = document.querySelector(".carrusel-pantalla");

    carruselPantalla.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carruselPantalla.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        evaluarDesplazamiento();
    }, { passive: true });

    function evaluarDesplazamiento() {
        const umbral = 40; // Desplazamiento mínimo en píxeles para gatillar el cambio
        if (touchStartX - touchEndX > umbral) {
            // Deslizó hacia la izquierda -> Siguiente foto
            siguienteDiapositiva();
            reiniciarAutoplay();
        } else if (touchEndX - touchStartX > umbral) {
            // Deslizó hacia la derecha -> Foto anterior
            anteriorDiapositiva();
            reiniciarAutoplay();
        }
    }
});
