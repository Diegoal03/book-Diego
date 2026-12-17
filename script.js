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
// Nombre visible de una categoría de fotos (el valor de la carpeta con inicial mayúscula)
function nombreCategoriaFoto(cat) {
    return cat.charAt(0).toUpperCase() + cat.slice(1);
}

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
            const nombre = nombreCategoriaFoto(categoria.cat);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'filter-btn';
            btn.setAttribute('data-filter', categoria.cat);
            btn.setAttribute('data-es', nombre);
            btn.setAttribute('data-en', nombre);
            btn.textContent = nombre;
            contenedor.appendChild(btn);
        });
    }
}

// =========================================================
// 3. PÁGINA DE FOTOGRAFÍA (fotografia.html): MOSAICO POR CATEGORÍA
// =========================================================
// Todas las fotos de cada carpeta se muestran en un mosaico de 4 columnas
// (una fila tras otra, sin espacios). Al hacer clic en una foto se abre el
// visor de pantalla completa con las fotos de esa categoría.
let lineaCategoriaFotos = 'all';
let fotosVisor = [];

function fotosDeCategoria(cat) {
    if (cat === 'all') return misFotos.slice();
    return misFotos.filter(foto => foto.cat === cat);
}

function cargarGaleria() {
    const mosaicos = document.getElementById('photo-mosaics');
    if (!mosaicos) return;

    mosaicos.innerHTML = '';
    fotosVisor = [];

    // Agrupar las fotos por carpeta conservando el orden de CATEGORIAS_ACTIVAS
    const categorias = (typeof CATEGORIAS_ACTIVAS !== 'undefined')
        ? CATEGORIAS_ACTIVAS.map(c => c.cat)
        : [...new Set(misFotos.map(f => f.cat))];

    categorias.forEach(cat => {
        const fotos = misFotos.filter(f => f.cat === cat);
        if (fotos.length === 0) return;

        const grupo = document.createElement('section');
        grupo.className = 'mosaic-group';
        grupo.dataset.cat = cat;

        const titulo = document.createElement('h2');
        titulo.className = 'mosaic-group-title';
        titulo.textContent = nombreCategoriaFoto(cat);
        grupo.appendChild(titulo);

        const grid = document.createElement('div');
        grid.className = 'photo-grid';

        fotos.forEach(foto => {
            const index = misFotos.indexOf(foto);
            // Cada foto es un botón con la misma imagen del mosaico: al pulsarla se
            // abre en pantalla completa sin salir de la página.
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `mosaic-item photo-item ${foto.cat}`;
            btn.dataset.cat = foto.cat;
            btn.setAttribute('aria-label', `Ver foto de ${foto.cat} en pantalla completa`);

            const img = document.createElement('img');
            img.src = foto.src;
            img.alt = `Fotografía de ${foto.cat} por Diego Alvarado`;
            img.loading = 'lazy';
            img.decoding = 'async';
            btn.appendChild(img);

            btn.addEventListener('click', () => openViewer(index));
            grid.appendChild(btn);
        });

        grupo.appendChild(grid);
        mosaicos.appendChild(grupo);
    });

    // Al cargar por primera vez, mostramos "Todo"
    filterSelection('all');
}

// =========================================================
// 4. FILTRADO LÓGICO (Todo o por categoría)
// =========================================================
function filterSelection(c) {
    // Si el visor está abierto y cambia el filtro, cerrarlo
    closeViewer();

    lineaCategoriaFotos = c;
    fotosVisor = fotosDeCategoria(c);

    const items = document.querySelectorAll('.photo-item');
    for (let i = 0; i < items.length; i++) {
        const mostrar = c === 'all' || items[i].dataset.cat === c;
        items[i].classList.toggle('show', mostrar);
    }

    // Mostrar solo los bloques de categoría que tienen fotos visibles
    document.querySelectorAll('.mosaic-group').forEach(grupo => {
        grupo.hidden = !(c === 'all' || grupo.dataset.cat === c);
    });

    // Actualizar estilo de botones (comparando el valor real del filtro, no el texto:
    // antes fallaba si el idioma activo era inglés)
    document.querySelectorAll('#filter-container .filter-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.filter === c);
    });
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
// 5. VISOR DE PANTALLA COMPLETA DE LAS FOTOGRAFÍAS
// =========================================================
// Muestra una foto llena de pantalla sobre fondo oscuro, con flechas para
// pasar a las demás de la misma categoría (también con teclado y swipe).
let visorAbierto = false;

function actualizarVisor() {
    const modal = document.getElementById('image-viewer');
    if (!modal) return;
    const contenido = document.getElementById('slideshow-content');
    const flechaPrev = document.getElementById('viewer-prev');
    const flechaNext = document.getElementById('viewer-next');
    if (!contenido) return;

    // Quitar la foto anterior del visor
    contenido.querySelectorAll('.viewer-photo').forEach(el => el.remove());

    if (!visorAbierto || fotosVisor.length === 0) return;

    // Asegurar el índice dentro del rango
    if (slideIndex < 0) slideIndex = fotosVisor.length - 1;
    if (slideIndex >= fotosVisor.length) slideIndex = 0;

    const foto = fotosVisor[slideIndex];
    const img = document.createElement('img');
    img.className = 'viewer-photo';
    img.src = foto.src;
    img.alt = `Fotografía de ${foto.cat} por Diego Alvarado, vista ampliada`;
    contenido.insertBefore(img, contenido.firstChild);

    const hayVarias = fotosVisor.length > 1;
    if (flechaPrev) flechaPrev.hidden = !hayVarias;
    if (flechaNext) flechaNext.hidden = !hayVarias;
}

// Abre el visor en la foto indicada (índice dentro de misFotos)
function openViewer(indice) {
    const modal = document.getElementById('image-viewer');
    if (!modal || fotosVisor.length === 0) return;

    const foto = misFotos[indice];
    if (!foto) return;

    // Posición de esa foto dentro de la lista visible (categoría activa)
    slideIndex = fotosVisor.findIndex(f => f.src === foto.src);
    if (slideIndex < 0) slideIndex = 0;

    visorAbierto = true;
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    actualizarVisor();
    const closeBtn = document.getElementById('viewer-close');
    if (closeBtn) closeBtn.focus();
}

function closeViewer() {
    const modal = document.getElementById('image-viewer');
    if (!modal) return;
    if (!visorAbierto && modal.style.display !== 'flex') return;
    visorAbierto = false;
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    const contenido = document.getElementById('slideshow-content');
    if (contenido) contenido.querySelectorAll('.viewer-photo').forEach(el => el.remove());
}

function plusSlides(n) {
    if (!visorAbierto || fotosVisor.length === 0) return;
    slideIndex = (slideIndex + n + fotosVisor.length) % fotosVisor.length;
    actualizarVisor();
}

// Controles del visor (botones con listeners en vez de onclick inline)
const viewerCloseBtn = document.getElementById('viewer-close');
if (viewerCloseBtn) viewerCloseBtn.addEventListener('click', closeViewer);
const viewerPrevBtn = document.getElementById('viewer-prev');
if (viewerPrevBtn) viewerPrevBtn.addEventListener('click', (e) => { e.stopPropagation(); plusSlides(-1); });
const viewerNextBtn = document.getElementById('viewer-next');
if (viewerNextBtn) viewerNextBtn.addEventListener('click', (e) => { e.stopPropagation(); plusSlides(1); });

// Clic en el fondo (fuera de la foto) cierra el visor
const viewerModal = document.getElementById('image-viewer');
if (viewerModal) {
    viewerModal.addEventListener('click', (e) => {
        if (e.target === viewerModal) closeViewer();
    });
}

// Swipe táctil para pasar de foto dentro del visor
let visorTouchStartX = 0;
let visorTouchEndX = 0;

if (viewerModal) {
    viewerModal.addEventListener('touchstart', (e) => {
        visorTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    viewerModal.addEventListener('touchend', (e) => {
        visorTouchEndX = e.changedTouches[0].screenX;
        const diferencia = visorTouchStartX - visorTouchEndX;
        if (diferencia > 50) plusSlides(1);
        else if (diferencia < -50) plusSlides(-1);
    }, { passive: true });
}

// Soporte para flechas del teclado y Escape
document.addEventListener('keydown', (e) => {
    const viewer = document.getElementById('image-viewer');
    if (viewer && viewer.style.display === 'flex') {
        if (e.key === 'ArrowLeft') plusSlides(-1);
        if (e.key === 'ArrowRight') plusSlides(1);
        if (e.key === 'Escape') closeViewer();
    }
});

// =========================================================
// 5.5. PÁGINA DE VIDEO (video.html) - LINKS DE YOUTUBE
// =========================================================
// Los videos se definen en videos-youtube.js (VIDEOS_YOUTUBE): una lista de
// temas, cada uno con sus links de YouTube. Aquí se pinta la lista horizontal
// de temas y, para el tema seleccionado, las tarjetas con el reproductor
// embebido de YouTube (solo se carga el iframe; no hay archivos locales).
let lineaCategoriaVideos = 'all';

// Saca el ID de un link de YouTube en cualquiera de sus formatos:
// watch?v=ID, youtu.be/ID, youtube.com/embed/ID, /shorts/ID
function youtubeId(url) {
    if (!url) return '';
    const m = String(url).match(/(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : '';
}

function videosDeCategoria(cat) {
    const temas = (typeof VIDEOS_YOUTUBE !== 'undefined') ? VIDEOS_YOUTUBE : [];
    const lista = [];
    temas.forEach(tema => {
        if (cat !== 'all' && tema.cat !== cat) return;
        (tema.videos || []).forEach(video => {
            const id = youtubeId(video.url);
            if (!id) return; // link inválido: se ignora sin romper la página
            lista.push({
                cat: tema.cat,
                nombre: idiomaActual === 'es' ? tema.es : tema.en,
                titulo: video.titulo || '',
                id
            });
        });
    });
    return lista;
}

function categoriasPorCat(cat) {
    const temas = (typeof VIDEOS_YOUTUBE !== 'undefined') ? VIDEOS_YOUTUBE : [];
    return temas.find(t => t.cat === cat) || { es: cat, en: cat };
}

function generarBotonesTemaVideos() {
    const contenedor = document.getElementById('video-filter-container');
    if (!contenedor || typeof VIDEOS_YOUTUBE === 'undefined') return;

    contenedor.innerHTML = '';

    const btnTodo = document.createElement('button');
    btnTodo.type = 'button';
    btnTodo.className = 'filter-btn active';
    btnTodo.dataset.tema = 'all';
    btnTodo.setAttribute('data-es', 'Todo');
    btnTodo.setAttribute('data-en', 'All');
    btnTodo.textContent = 'Todo';
    contenedor.appendChild(btnTodo);

    VIDEOS_YOUTUBE.forEach(tema => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-btn';
        btn.dataset.tema = tema.cat;
        btn.setAttribute('data-es', tema.es);
        btn.setAttribute('data-en', tema.en);
        btn.textContent = tema.es;
        contenedor.appendChild(btn);
    });
}

function filtrarVideos(cat) {
    lineaCategoriaVideos = cat;
    document.querySelectorAll('#video-filter-container .filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tema === cat);
    });
    renderizarVideos();
}

function renderizarVideos() {
    const grid = document.getElementById('video-grid');
    if (!grid) return;

    const lista = videosDeCategoria(lineaCategoriaVideos);
    grid.innerHTML = '';

    if (lista.length === 0) {
        const categoria = lineaCategoriaVideos === 'all' ? null : categoriasPorCat(lineaCategoriaVideos);
        const tema = categoria ? (idiomaActual === 'es' ? ` de ${categoria.es}` : ` for ${categoria.en}`) : '';
        const emptyEs = `Aún no hay videos${tema}. Muy pronto voy a compartir mis videos de YouTube.`;
        const emptyEn = `No videos${tema} yet. My YouTube videos are coming soon.`;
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

        const frame = document.createElement('iframe');
        frame.src = `https://www.youtube-nocookie.com/embed/${video.id}?rel=0`;
        frame.title = video.titulo || `Video de ${video.nombre} por Diego Alvarado`;
        frame.loading = 'lazy';
        frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        frame.setAttribute('allowfullscreen', '');
        frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        card.appendChild(frame);

        const caption = document.createElement('figcaption');
        caption.className = 'video-name';
        caption.textContent = video.titulo || video.nombre;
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

window.onload = () => {
    // Página de fotografía (fotografia.html)
    if (document.getElementById('filter-container') && document.getElementById('photo-mosaics')) {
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


