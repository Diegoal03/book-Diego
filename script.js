// =========================================================
// 1. INVENTARIO DE FOTOGRAFÍAS - AUTO DETECTADO
// =========================================================
// INSTRUCCIONES:
// 1. Asegúrate que Node.js esté instalado
// 2. Ejecuta en terminal: node generate-inventory.js
// 3. Esto genera automáticamente inventario-auto.js
// 4. Cada vez que agregues fotos nuevas, ejecuta el comando de nuevo

const misFotos = [];

// Cargar inventario automático si existe, si no usar fallback
function cargarInventario() {
    // Intenta usar el inventario auto-generado
    if (typeof CATEGORIAS_ACTIVAS !== 'undefined') {
        console.log('✅ Usando inventario auto-generado');
        CATEGORIAS_ACTIVAS.forEach(categoria => {
            categoria.archivos.forEach(archivo => {
                misFotos.push({
                    src: `fotografias/${categoria.cat}/${archivo}`,
                    cat: categoria.cat
                });
            });
        });
    } else {
        console.warn('⚠️ Inventario automático no encontrado. Ejecuta: node generate-inventory.js');
    }
    return misFotos;
}

// Inicializar inventario
cargarInventario();

// =========================================================
// 2. DICCIONARIO BILINGÜE
// =========================================================
const traducciones = {
    es: {
        bio: "Diego Alvarado captura la energía pura de la vida a través del lente — desde la vulnerabilidad íntima del retrato hasta la libertad rugiente de la cultura del motor, el pulso de las calles urbanas hasta la poesía silenciosa de la naturaleza. Con un ojo cinematográfico y alma de artista, Diego crea imágenes que no solo documentan momentos — sino que los sienten. Cada fotograma es una narrativa compuesta de luz, sombra y emoción humana auténtica.",
    },
    en: {
        bio: "Diego Alvarado captures the raw energy of life through the lens — from the intimate vulnerability of portrait work to the roaring freedom of motorcycle culture, the pulse of urban streets to the silent poetry of nature. With a cinematic eye and an artist's soul, Diego crafts images that don't just document moments — they feel them. Every frame is a narrative composed of light, shadow, and authentic human emotion.",
    }
};

// =========================================================
// NÚMERO DE WHATSAPP
// =========================================================
// Escribe aquí tu número con código de país, sin espacios, signos ni "+".
// Ejemplo Colombia: "573001234567"  |  Ejemplo Canadá: "14165551234"
// Mientras esté vacío, el botón de WhatsApp permanece oculto en la web.
const WHATSAPP_NUMBER = "573122838220";

let idiomaActual = 'es';
let slideIndex = 1; // Para el visor de pantalla completa
let categoriaActual = 'all'; // Rastrear la categoría actual para resetear el modal

// =========================================================
// 2.5. GENERAR BOTONES DE FILTRO DINÁMICAMENTE
// =========================================================
function generarBotonesFiltro() {
    const contenedor = document.getElementById('filter-container');
    contenedor.innerHTML = '';

    // Crear botón "Todo"
    const btnTodo = document.createElement('button');
    btnTodo.className = 'filter-btn active';
    btnTodo.type = 'button';
    btnTodo.setAttribute('data-es', 'Todo');
    btnTodo.setAttribute('data-en', 'All');
    btnTodo.textContent = 'Todo';
    btnTodo.dataset.filter = 'all';
    contenedor.appendChild(btnTodo);

    // Crear botones para cada categoría que tenga fotos
    if (typeof CATEGORIAS_ACTIVAS !== 'undefined') {
        CATEGORIAS_ACTIVAS.forEach(categoria => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'filter-btn';
            btn.setAttribute('data-filter', categoria.cat);
            btn.setAttribute('data-es', categoria.cat.charAt(0).toUpperCase() + categoria.cat.slice(1));
            btn.setAttribute('data-en', categoria.cat.charAt(0).toUpperCase() + categoria.cat.slice(1));
            btn.textContent = categoria.cat.charAt(0).toUpperCase() + categoria.cat.slice(1);
            contenedor.appendChild(btn);
        });
    }
}

// =========================================================
// 3. CARGA DEL CARRUSEL Y DEL VISOR DE PANTALLA COMPLETA
// =========================================================
function cargarGaleria() {
    const contenedor = document.getElementById('main-gallery');
    contenedor.innerHTML = '';
    const modalContent = document.getElementById('slideshow-content');
    // Limpiar slides antiguos, pero mantener botones prev/next
    const oldSlides = modalContent.querySelectorAll('.mySlides');
    oldSlides.forEach(slide => slide.remove());

    misFotos.forEach((foto, index) => {
        // Generar la diapositiva del carrusel horizontal
        const divCarrusel = document.createElement('div');
        divCarrusel.className = `carousel-slide ${foto.cat}`;
        divCarrusel.dataset.cat = foto.cat;
        divCarrusel.setAttribute('data-cat-label', foto.cat.charAt(0).toUpperCase() + foto.cat.slice(1));
        divCarrusel.innerHTML = `<img src="${foto.src}" alt="Fotografía de ${foto.cat} por Diego Alvarado" loading="lazy" decoding="async">`;
        contenedor.appendChild(divCarrusel);

        // Generar las diapositivas del visor de pantalla completa (SIN cargar la imagen todavía;
        // solo se descarga cuando el usuario realmente la abre, para no saturar la carga inicial)
        const divSlide = document.createElement('div');
        divSlide.className = `mySlides ${foto.cat}`;
        divSlide.innerHTML = `<img data-src="${foto.src}" alt="Fotografía de ${foto.cat} por Diego Alvarado, vista ampliada">`;

        // Buscar el último elemento .mySlides para insertarlo después, o al inicio del contenedor
        const lastSlide = modalContent.querySelector('.mySlides:last-of-type');
        if (lastSlide) {
            lastSlide.parentNode.insertBefore(divSlide, lastSlide.nextSibling);
        } else {
            modalContent.insertBefore(divSlide, modalContent.firstChild);
        }
    });

    // Al cargar por primera vez, mostramos "Todo"
    filterSelection('all');

    // Añadir el evento click a las fotos del carrusel DESPUÉS de cargarlas
    const carruselImgs = contenedor.querySelectorAll('.carousel-slide img');
    carruselImgs.forEach(img => {
        img.addEventListener('click', () => {
            const src = img.getAttribute('src');
            openViewer(src);
        });
    });
}

// =========================================================
// 4. FILTRADO LÓGICO (Todo o por categoría)
// =========================================================
function filterSelection(c) {
    // Si el modal está abierto y cambia el filtro, cerrarlo
    const modal = document.getElementById("image-viewer");
    if (modal && modal.style.display === "flex") {
        closeViewer();
    }

    // Si la categoría cambió, reiniciar slideIndex
    if (categoriaActual !== c) {
        slideIndex = 1;
        categoriaActual = c;
    }

    const items = document.getElementsByClassName("carousel-slide");
    const slides = document.getElementsByClassName("mySlides");
    const btns = document.getElementsByClassName("filter-btn");

    // Mostrar diapositivas del carrusel según filtro
    for (let i = 0; i < items.length; i++) {
        items[i].classList.remove("show");
        if (c === 'all' || items[i].dataset.cat === c) {
            items[i].classList.add("show");
        }
    }

    // Filtrar también las diapositivas del visor de pantalla completa
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("filtrado-activo");
        if (c === 'all') {
            slides[i].classList.add("filtrado-activo");
        } else if (slides[i].classList.contains(c)) {
            slides[i].classList.add("filtrado-activo");
        }
    }

    // Actualizar estilo de botones (comparando el valor real del filtro, no el texto:
    // antes fallaba si el idioma activo era inglés)
    for (let b of btns) {
        b.classList.remove("active");
        if (b.dataset.filter === c) {
            b.classList.add("active");
        }
    }

    // Reiniciar el carrusel con el nuevo subconjunto de fotos visibles
    iniciarCarrusel();
}

// Botones de filtro: un solo listener delegado en vez de onclick inline
const filtroContenedor = document.getElementById('filter-container');
if (filtroContenedor) {
    filtroContenedor.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn || !btn.dataset.filter) return;
        filterSelection(btn.dataset.filter);
    });
}

// =========================================================
// 4.5. CARRUSEL AUTOMÁTICO DE FOTOGRAFÍAS
// =========================================================
// Ventana fija de 4 fotos: la 2ª de izquierda a derecha es siempre la
// resaltada. Se mueve con "transform" sobre .carousel-track — NUNCA con
// scrollIntoView ni con el scroll del documento — por eso el movimiento del
// carrusel jamás interfiere con la parte de la página en la que estés.
let carruselIntervalId = null;
let carruselSlides = [];
let carruselInicio = 0;
let carruselPausado = false;
let carruselReanudarTimeout = null;
let carruselListenersListos = false;
let carruselResizeTimeout = null;

function detenerCarrusel() {
    if (carruselIntervalId) clearInterval(carruselIntervalId);
    carruselIntervalId = null;
}

function medirPasoCarrusel(track) {
    if (carruselSlides.length === 0) return 0;
    const anchoSlide = carruselSlides[0].getBoundingClientRect().width;
    const estilos = getComputedStyle(track);
    const gapPx = parseFloat(estilos.columnGap || estilos.gap || '0') || 0;
    return anchoSlide + gapPx;
}

function posicionarCarrusel() {
    const track = document.getElementById('main-gallery');
    if (!track || carruselSlides.length === 0) return;
    const paso = medirPasoCarrusel(track);
    track.style.transform = `translateX(-${carruselInicio * paso}px)`;
}

function avanzarVentanaCarrusel(direccion) {
    if (carruselSlides.length === 0) return;
    // Cuántas posiciones de inicio son válidas para que siempre quepan 3 fotos
    const totalPosiciones = Math.max(1, carruselSlides.length - 2);
    carruselInicio = (carruselInicio + direccion + totalPosiciones) % totalPosiciones;
    posicionarCarrusel();
}

function iniciarCarrusel() {
    detenerCarrusel();
    const track = document.getElementById('main-gallery');
    if (!track) return;

    carruselSlides = Array.from(track.querySelectorAll('.carousel-slide.show'));
    carruselInicio = 0;
    if (carruselSlides.length === 0) return;

    posicionarCarrusel();

    if (carruselSlides.length > 3) {
        carruselIntervalId = setInterval(() => {
            if (carruselPausado) return;
            avanzarVentanaCarrusel(1);
        }, 2000);
    }

    inicializarInteraccionCarrusel();
}

function irASlideCarrusel(direccion) {
    avanzarVentanaCarrusel(direccion);
    carruselPausado = true;
    if (carruselReanudarTimeout) clearTimeout(carruselReanudarTimeout);
    carruselReanudarTimeout = setTimeout(() => { carruselPausado = false; }, 10000);
}

// Escuchar arrastre/swipe y pausar el avance automático 10s tras cualquier
// interacción manual. Se registra UNA sola vez (no en cada cambio de filtro).
function inicializarInteraccionCarrusel() {
    if (carruselListenersListos) return;
    const track = document.getElementById('main-gallery');
    const viewport = track ? track.parentElement : null;
    if (!viewport) return;

    const pausarTemporal = () => {
        carruselPausado = true;
        if (carruselReanudarTimeout) clearTimeout(carruselReanudarTimeout);
        carruselReanudarTimeout = setTimeout(() => { carruselPausado = false; }, 10000);
    };

    let touchStartX = 0;
    // Arrastre con mouse / touch: al soltar, si el recorrido supera 40px
    // se avanza o retrocede. Solo se registra en el arrastre (y no en el click)
    // si el puntero se movió, para que hacer clic en una foto siga abriendo el visor.
    let arrastrando = false;
    let dragStartX = 0;
    let dragMoved = false;

    viewport.addEventListener('wheel', pausarTemporal, { passive: true });
    viewport.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        arrastrando = true;
        dragMoved = false;
        dragStartX = e.clientX;
        pausarTemporal();
    });
    viewport.addEventListener('pointermove', (e) => {
        if (!arrastrando) return;
        if (Math.abs(e.clientX - dragStartX) > 6) dragMoved = true;
    });
    const soltarArrastre = (e) => {
        if (!arrastrando) return;
        arrastrando = false;
        const diferencia = dragStartX - e.clientX;
        if (Math.abs(diferencia) > 40) {
            // Esperar un tick a que terminen los handlers de click antes de
            // bloquearlos: si fue arrastre no debe abrirse el visor.
            pausarTemporal();
            setTimeout(() => {
                arrastrando = dragMoved = false;
                avanzarVentanaCarrusel(diferencia > 0 ? 1 : -1);
            }, 0);
            viewport.dataset.arrastre = '1';
        } else {
            viewport.dataset.arrastre = '';
            arrastrando = false;
        }
    };
    viewport.addEventListener('pointerup', soltarArrastre);
    viewport.addEventListener('pointercancel', () => { arrastrando = false; });
    // Si se arrastró, el click no debe abrir el visor
    viewport.addEventListener('click', (e) => {
        if (viewport.dataset.arrastre === '1') {
            e.stopPropagation();
            e.preventDefault();
            viewport.dataset.arrastre = '';
        }
    }, true);

    // Swipe táctil (fallback por si pointer events no cubren el gesto)
    viewport.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        pausarTemporal();
    }, { passive: true });
    viewport.addEventListener('touchend', (e) => {
        const diferencia = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diferencia) > 40) {
            avanzarVentanaCarrusel(diferencia > 0 ? 1 : -1);
        }
    }, { passive: true });

    carruselListenersListos = true;
}

// Recalcular la posición si cambia el tamaño de ventana (los anchos de las
// fotos son responsive), sin reiniciar el índice ni el temporizador
window.addEventListener('resize', () => {
    if (carruselResizeTimeout) clearTimeout(carruselResizeTimeout);
    carruselResizeTimeout = setTimeout(posicionarCarrusel, 150);
});

// =========================================================
// 5. LÓGICA DEL VISOR DE PANTALLA COMPLETA
// =========================================================

// Activa la carga real de la imagen (data-src -> src) solo cuando la diapositiva
// se necesita, en vez de descargar las 44 fotos completas al abrir la página
function activarImagenSlide(slide) {
    if (!slide) return;
    const img = slide.querySelector('img');
    if (img && !img.getAttribute('src') && img.dataset.src) {
        img.src = img.dataset.src;
    }
}

function openViewer(src) {
    const modal = document.getElementById("image-viewer");
    if (!modal) return;
    modal.style.display = "flex";
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    // Encontrar el índice de la foto que se hizo click dentro de los slides filtrados
    const currentSlides = document.querySelectorAll('.mySlides.filtrado-activo');
    let targetIndex = 1;
    currentSlides.forEach((slide, index) => {
        if (slide.querySelector('img').getAttribute('src') === src) {
            targetIndex = index + 1;
        }
    });

    console.log('🖼️ openViewer - Total slides filtrados:', currentSlides.length, 'Target index:', targetIndex);

    // Reiniciar el slideIndex a la foto que se hizo click
    slideIndex = 1;
    currentSlide(targetIndex);
}

function closeViewer() {
    const modal = document.getElementById("image-viewer");
    if (!modal) return;
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "auto"; // Restaurar scroll
}

// Controles del visor (botones con listeners en vez de onclick inline)
const viewerCloseBtn = document.getElementById('viewer-close');
if (viewerCloseBtn) viewerCloseBtn.addEventListener('click', closeViewer);
const viewerPrevBtn = document.getElementById('viewer-prev');
if (viewerPrevBtn) viewerPrevBtn.addEventListener('click', () => plusSlides(-1));
const viewerNextBtn = document.getElementById('viewer-next');
if (viewerNextBtn) viewerNextBtn.addEventListener('click', () => plusSlides(1));

// =========================================================
// SOPORTE PARA GESTOS DE SWIPE EN MÓVIL
// =========================================================
let touchStartX = 0;
let touchEndX = 0;

const modal = document.getElementById("image-viewer");

if (modal) {
    modal.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, false);

    modal.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        detectarSwipe();
    }, false);
}

function detectarSwipe() {
    const diferencia = touchStartX - touchEndX;
    const umbral = 50; // Mínima distancia para detectar swipe

    if (diferencia > umbral) {
        // Swipe hacia la izquierda = siguiente foto
        plusSlides(1);
    } else if (diferencia < -umbral) {
        // Swipe hacia la derecha = foto anterior
        plusSlides(-1);
    }
}

// Controles del Carrusel
function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    // Solo operamos sobre las diapositivas que pasaron el filtro activo
    const slides = document.querySelectorAll('.mySlides.filtrado-activo');
    if (slides.length === 0) return; // Si no hay fotos de esa categoría, no hacer nada

    // Validar y ajustar el índice
    if (n > slides.length) { slideIndex = 1; }
    if (n < 1) { slideIndex = slides.length; }

    console.log('📊 showSlides - slideIndex:', slideIndex, 'Total slides filtrados:', slides.length);

    // PRIMERO: Ocultar TODOS los slides (sin excepción)
    const allSlides = document.querySelectorAll('.mySlides');
    console.log('🔍 Total slides en el DOM:', allSlides.length);
    allSlides.forEach(slide => {
        slide.style.display = "none";
    });

    // SEGUNDA: Mostrar SOLO el slide actual del conjunto filtrado
    if (slideIndex > 0 && slideIndex <= slides.length) {
        slides[slideIndex - 1].style.display = "block";
        activarImagenSlide(slides[slideIndex - 1]);
        // Precargar la siguiente para que el avance se sienta instantáneo
        activarImagenSlide(slides[slideIndex % slides.length]);
        console.log('✅ Mostrando slide:', slideIndex, 'de', slides.length);
    }
}

// Soporte para flechas del teclado
document.addEventListener('keydown', (e) => {
    const viewer = document.getElementById("image-viewer");
    if (viewer && viewer.style.display === "flex") {
        if (e.key === "ArrowLeft") plusSlides(-1);
        if (e.key === "ArrowRight") plusSlides(1);
        if (e.key === "Escape") closeViewer();
    }
});

// =========================================================
// 5.5. PÁGINA DE VIDEO (video.html)
// =========================================================
// Los videos van en carpetas de la web: videos/turismo, videos/hospedaje,
// videos/deportes y videos/estilo-de-vida. generate-videos.py las escanea y
// genera videos-auto.js (VIDEO_CATEGORIAS). Aquí se pinta la lista horizontal
// de temas y la grilla de videos del tema seleccionado.
let lineaCategoriaVideos = 'all';

function videosDeCategoria(cat) {
    const categorias = (typeof VIDEO_CATEGORIAS !== 'undefined') ? VIDEO_CATEGORIAS : [];
    const lista = [];
    categorias.forEach(categoria => {
        if (cat !== 'all' && categoria.cat !== cat) return;
        (categoria.archivos || []).forEach(video => {
            const archivo = typeof video === 'string' ? video : video.archivo;
            const portada = typeof video === 'string' ? '' : (video.portada || '');
            lista.push({
                cat: categoria.cat,
                nombre: idiomaActual === 'es' ? categoria.es : categoria.en,
                src: `videos/${categoria.cat}/${archivo}`,
                portada: portada ? `videos/${categoria.cat}/${portada}` : '',
                archivo
            });
        });
    });
    return lista;
}

function categoriasPorCat(cat) {
    const categorias = (typeof VIDEO_CATEGORIAS !== 'undefined') ? VIDEO_CATEGORIAS : [];
    return categorias.find(c => c.cat === cat) || { es: cat, en: cat };
}

function generarBotonesTemaVideos() {
    const contenedor = document.getElementById('video-filter-container');
    if (!contenedor || typeof VIDEO_CATEGORIAS === 'undefined') return;

    contenedor.innerHTML = '';

    const btnTodo = document.createElement('button');
    btnTodo.type = 'button';
    btnTodo.className = 'filter-btn active';
    btnTodo.dataset.tema = 'all';
    btnTodo.setAttribute('data-es', 'Todo');
    btnTodo.setAttribute('data-en', 'All');
    btnTodo.textContent = 'Todo';
    contenedor.appendChild(btnTodo);

    VIDEO_CATEGORIAS.forEach(categoria => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-btn';
        btn.dataset.tema = categoria.cat;
        btn.setAttribute('data-es', categoria.es);
        btn.setAttribute('data-en', categoria.en);
        btn.textContent = categoria.es;
        contenedor.appendChild(btn);
    });
}

function filtrarVideos(cat) {
    lineaCategoriaVideos = cat;
    document.querySelectorAll('#video-filter-container .filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tema === cat);
    });
    renderizarVideos();
    // La tarjeta vacía usa data-es/data-en: traducirla al idioma activo
    document.querySelectorAll('#video-grid [data-es]').forEach(el => {
        const valor = el.getAttribute(`data-${idiomaActual}`);
        if (valor !== null) el.textContent = valor;
    });
}

function renderizarVideos() {
    const grid = document.getElementById('video-grid');
    if (!grid) return;

    const lista = videosDeCategoria(lineaCategoriaVideos);
    grid.innerHTML = '';

    if (lista.length === 0) {
        const categoria = lineaCategoriaVideos === 'all' ? null : categoriasPorCat(lineaCategoriaVideos);
        const tema = categoria ? (idiomaActual === 'es' ? ` de ${categoria.es}` : ` for ${categoria.en}`) : '';
        const emptyEs = `Aún no hay videos${tema}. Muy pronto voy a compartir mis mejores clips de Instagram.`;
        const emptyEn = `No videos${tema} yet. My best Instagram clips are coming soon.`;
        const btnEs = 'Ver en Instagram';
        const btnEn = 'View on Instagram';
        grid.innerHTML = `
            <div class="video-empty">
                <p data-es="${emptyEs}" data-en="${emptyEn}">${idiomaActual === 'es' ? emptyEs : emptyEn}</p>
                <a href="https://www.instagram.com/dieguito.rak/" target="_blank" rel="noopener" class="btn btn-ghost" data-es="${btnEs}" data-en="${btnEn}">${idiomaActual === 'es' ? btnEs : btnEn}</a>
            </div>`;
        return;
    }

    lista.forEach(video => {
        const card = document.createElement('figure');
        card.className = 'video-card';

        const elVideo = document.createElement('video');
        elVideo.src = video.src;
        elVideo.controls = true;
        elVideo.preload = 'metadata';
        elVideo.playsInline = true;
        elVideo.setAttribute('playsinline', '');
        if (video.portada) elVideo.poster = video.portada;
        elVideo.addEventListener('play', () => {
            // Solo un video suena a la vez
            document.querySelectorAll('#video-grid video').forEach(v => {
                if (v !== elVideo) v.pause();
            });
        });
        card.appendChild(elVideo);

        const caption = document.createElement('figcaption');
        caption.className = 'video-name';
        caption.textContent = video.nombre;
        card.appendChild(caption);

        grid.appendChild(card);
    });
}

// Lista horizontal de temas: un solo listener delegado
const filtroVideosContenedor = document.getElementById('video-filter-container');
if (filtroVideosContenedor) {
    filtroVideosContenedor.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn || !btn.dataset.tema) return;
        filtrarVideos(btn.dataset.tema);
    });
}

// =========================================================
// 6. TRADUCCIÓN COMPLETA
// =========================================================
function cambiarIdioma() {
    idiomaActual = (idiomaActual === 'es') ? 'en' : 'es';
    document.documentElement.lang = idiomaActual;
    document.getElementById('lang-switch').innerText = (idiomaActual === 'es') ? 'EN' : 'ES';

    document.querySelectorAll('[data-es]').forEach(el => {
        const valor = el.getAttribute(`data-${idiomaActual}`);
        if (valor === null) return;
        // El <meta name="description"> guarda su texto en content, no en el body
        if (el.tagName === 'META') {
            el.setAttribute('content', valor);
        } else {
            el.innerHTML = valor;
        }
    });

    // Traducir Placeholders del Formulario
    document.querySelectorAll('input, textarea').forEach(el => {
        if (el.hasAttribute(`data-${idiomaActual}-placeholder`)) {
            el.placeholder = el.getAttribute(`data-${idiomaActual}-placeholder`);
        }
    });

    const bioTextEl = document.getElementById('bio-text');
    if (bioTextEl) bioTextEl.innerText = traducciones[idiomaActual].bio;

    // La grilla de video y los botones generados dinámicamente no tienen
    // data-es/data-en en el HTML: se vuelven a pintar en el idioma activo.
    if (document.getElementById('video-filter-container')) {
        const temaActivo = lineaCategoriaVideos;
        generarBotonesTemaVideos();
        // Escribir el idioma nuevo directamente (idiomaActual ya cambió, así
        // que leer data-es/data-en volvería a dejar el texto anterior).
        document.querySelectorAll('#video-filter-container .filter-btn').forEach(btn => {
            const texto = btn.getAttribute(`data-${idiomaActual}`);
            if (texto !== null) btn.textContent = texto;
        });
        filtrarVideos(temaActivo);
    }

    actualizarWhatsapp();
}

// =========================================================
// 6.3. BOTÓN(ES) DE WHATSAPP
// =========================================================
function actualizarWhatsapp() {
    if (!WHATSAPP_NUMBER) return; // Sin número configurado, los botones quedan ocultos

    document.querySelectorAll('#whatsapp-float, #whatsapp-social-link').forEach(el => {
        const mensaje = idiomaActual === 'es'
            ? (el.getAttribute('data-msg-es') || 'Hola Diego, vi tu portafolio y me gustaría hablar sobre una colaboración.')
            : (el.getAttribute('data-msg-en') || 'Hi Diego, I saw your portfolio and would like to talk about a collaboration.');
        el.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
        el.hidden = false;
    });
}

// =========================================================
// 6.4. ENVÍO DEL FORMULARIO DE CONTACTO (sin salir de la página)
// =========================================================
function inicializarFormularioContacto() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = document.getElementById('form-submit');
        const successBox = document.getElementById('form-success');
        const errorBox = document.getElementById('form-error');
        const textoOriginal = submitBtn.innerText;
        if (errorBox) errorBox.hidden = true;
        submitBtn.disabled = true;
        submitBtn.innerText = idiomaActual === 'es' ? 'Enviando...' : 'Sending...';

        try {
            const respuesta = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            });

            if (respuesta.ok) {
                form.hidden = true;
                if (successBox) successBox.hidden = false;
            } else {
                throw new Error('Formspree respondió con error');
            }
        } catch (err) {
            submitBtn.disabled = false;
            submitBtn.innerText = textoOriginal;
            if (errorBox) {
                errorBox.hidden = false;
            } else {
                alert(idiomaActual === 'es'
                    ? 'Hubo un problema al enviar el mensaje. Intenta de nuevo o escríbeme directo por Instagram o WhatsApp.'
                    : 'There was a problem sending your message. Please try again or message me directly on Instagram or WhatsApp.');
            }
        }
    });
}

// =========================================================
// 6.5. MENÚ HAMBURGUESA (móvil)
// =========================================================
function cerrarMenuMovil() {
    const navRight = document.getElementById('nav-right');
    const navToggle = document.getElementById('nav-toggle');
    const backdrop = document.getElementById('nav-backdrop');
    if (!navRight || !navToggle) return;
    navRight.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.innerText = '☰';
    if (backdrop) backdrop.classList.remove('show');
    document.body.style.overflow = '';
}

(function inicializarMenuMovil() {
    const navToggle = document.getElementById('nav-toggle');
    const navRight = document.getElementById('nav-right');
    const backdrop = document.getElementById('nav-backdrop');
    if (!navToggle || !navRight) return;

    navToggle.addEventListener('click', () => {
        const abrira = !navRight.classList.contains('open');
        navRight.classList.toggle('open', abrira);
        navToggle.setAttribute('aria-expanded', abrira ? 'true' : 'false');
        navToggle.innerText = abrira ? '✕' : '☰';
        if (backdrop) backdrop.classList.toggle('show', abrira);
        document.body.style.overflow = abrira ? 'hidden' : '';
    });

    if (backdrop) backdrop.addEventListener('click', cerrarMenuMovil);
    navRight.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', cerrarMenuMovil);
    });
})();

// =========================================================
// 7. INICIALIZACIÓN
// =========================================================
const langSwitchBtn = document.getElementById('lang-switch');
if (langSwitchBtn) langSwitchBtn.addEventListener('click', cambiarIdioma);

const carruselPrevBtn = document.getElementById('carousel-prev');
const carruselNextBtn = document.getElementById('carousel-next');
if (carruselPrevBtn) carruselPrevBtn.addEventListener('click', () => irASlideCarrusel(-1));
if (carruselNextBtn) carruselNextBtn.addEventListener('click', () => irASlideCarrusel(1));

window.onload = () => {
    // La galería solo existe en la página principal (index.html)
    if (document.getElementById('filter-container') && document.getElementById('main-gallery')) {
        generarBotonesFiltro(); // Generar botones dinámicos solo para carpetas con fotos
        cargarGaleria();
    }

    const bioEl = document.getElementById('bio-text');
    if (bioEl) bioEl.innerText = traducciones.es.bio;

    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.innerText = new Date().getFullYear();

    actualizarWhatsapp();
    inicializarFormularioContacto();
    renderizarMosaicoInicio();

    // Página de video (video.html)
    if (document.getElementById('video-grid') && document.getElementById('video-filter-container')) {
        generarBotonesTemaVideos();
        filtrarVideos('all');
    }
};

// =========================================================
// 6.7. MOSAICO DE INICIO (4 fotos por fila, una fila por categoría)
// =========================================================
// Toma las 4 primeras fotos de cada carpeta (CATEGORIAS_ACTIVAS) y las
// coloca en filas de 4, centradas y sin espacios. Al hacer clic, la foto se
// amplía en pantalla completa (la misma foto abre el visor en esta página).
function renderizarMosaicoInicio() {
    const mosaic = document.getElementById('home-mosaic');
    if (!mosaic || typeof CATEGORIAS_ACTIVAS === 'undefined') return;

    mosaic.innerHTML = '';
    CATEGORIAS_ACTIVAS.forEach(categoria => {
        categoria.archivos.slice(0, 4).forEach(archivo => {
            const src = `fotografias/${categoria.cat}/${archivo}`;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'mosaic-item';
            btn.setAttribute('aria-label', `Ver foto de ${categoria.cat} en pantalla completa`);

            const img = document.createElement('img');
            img.src = src;
            img.alt = `Foto de ${categoria.cat} por Diego Alvarado`;
            img.loading = 'lazy';
            img.decoding = 'async';

            btn.appendChild(img);
            btn.addEventListener('click', () => openLightbox(src));
            mosaic.appendChild(btn);
        });
    });
}

// =========================================================
// 6.8. VISOR DE PANTALLA COMPLETA EN EL INICIO
// =========================================================
// Abre la foto del mosaico sin salir de la página: fondo oscuro, la foto
// centrada a tamaño completo y botón de cerrar (también con Escape o clic fuera).
function openLightbox(src) {
    let overlay = document.getElementById('lightbox');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'lightbox';
        overlay.className = 'lightbox';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Foto ampliada');

        const img = document.createElement('img');
        img.id = 'lightbox-img';
        img.alt = 'Foto ampliada de Diego Alvarado';

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.id = 'lightbox-close';
        closeBtn.className = 'lightbox-close';
        closeBtn.setAttribute('aria-label', 'Cerrar foto');
        closeBtn.innerHTML = '&times;';
        closeBtn.addEventListener('click', closeLightbox);

        overlay.appendChild(img);
        overlay.appendChild(closeBtn);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeLightbox();
        });
        document.body.appendChild(overlay);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('open')) closeLightbox();
        });
    }

    const img = document.getElementById('lightbox-img');
    img.src = src;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('lightbox-close').focus();
}

function closeLightbox() {
    const overlay = document.getElementById('lightbox');
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}


