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
// 2. DICCIONARIO TRILINGÜE (español, inglés, francés)
// =========================================================
const traducciones = {
    es: {
        bio: "Diego Alvarado captura la energía pura de la vida a través del lente — desde la vulnerabilidad íntima del retrato hasta la libertad rugiente de la cultura del motor, el pulso de las calles urbanas hasta la poesía silenciosa de la naturaleza. Con un ojo cinematográfico y alma de artista, Diego crea imágenes que no solo documentan momentos — sino que los sienten. Cada fotograma es una narrativa compuesta de luz, sombra y emoción humana auténtica.",
    },
    en: {
        bio: "Diego Alvarado captures the raw energy of life through the lens — from the intimate vulnerability of portrait work to the roaring freedom of motorcycle culture, the pulse of urban streets to the silent poetry of nature. With a cinematic eye and an artist's soul, Diego crafts images that don't just document moments — they feel them. Every frame is a narrative composed of light, shadow, and authentic human emotion.",
    },
    fr: {
        bio: "Diego Alvarado capture l'énergie brute de la vie à travers son objectif — de la vulnérabilité intime du portrait à la liberté rugissante de la culture moto, du pouls des rues urbaines à la poésie silencieuse de la nature. Avec un œil cinématographique et une âme d'artiste, Diego crée des images qui ne se contentent pas de documenter des instants — elles les ressentent. Chaque image est un récit composé de lumière, d'ombre et d'émotion humaine authentique.",
    }
};

// Idiomas disponibles en orden: el botón de la barra rota ES → EN → FR → ES
const IDIOMAS = ['es', 'en', 'fr'];
const ETIQUETAS_IDIOMA = { es: 'EN', en: 'FR', fr: 'ES' };

// Textos de interfaz que no están en el HTML (los genera script.js)
const TEXTOS_UI = {
    es: {
        todo: 'Todo',
        enviando: 'Enviando...',
        errorEnvio: 'Hubo un problema al enviar el mensaje. Intenta de nuevo o escríbeme directo por Instagram o WhatsApp.',
        sinVideos: (tema) => `Aún no hay videos${tema}. Muy pronto voy a compartir mis videos de YouTube.`,
        sinVideosTema: (tema) => ` de ${tema}`,
        verInstagram: 'Ver en Instagram',
        videoTitulo: (tema) => `Video de ${tema} por Diego Alvarado`,
        fotoAlt: (cat) => `Fotografía de ${cat} por Diego Alvarado`,
        fotoAltAmpliada: (cat) => `Fotografía de ${cat} por Diego Alvarado, vista ampliada`,
        verFoto: (cat) => `Ver foto de ${cat} en pantalla completa`,
        numero: (n) => `Foto ${n}`,
        reproducir: 'Reproducir video',
        abrirExterno: 'Abrir video en la plataforma original',
    },
    en: {
        todo: 'All',
        enviando: 'Sending...',
        errorEnvio: 'There was a problem sending your message. Please try again or message me directly on Instagram or WhatsApp.',
        sinVideos: (tema) => `No videos${tema} yet. My YouTube videos are coming soon.`,
        sinVideosTema: (tema) => ` for ${tema}`,
        verInstagram: 'View on Instagram',
        videoTitulo: (tema) => `Video of ${tema} by Diego Alvarado`,
        fotoAlt: (cat) => `Photograph of ${cat} by Diego Alvarado`,
        fotoAltAmpliada: (cat) => `Photograph of ${cat} by Diego Alvarado, enlarged view`,
        verFoto: (cat) => `View ${cat} photo full screen`,
        numero: (n) => `Photo ${n}`,
        reproducir: 'Play video',
        abrirExterno: 'Open video on the original platform',
    },
    fr: {
        todo: 'Tout',
        enviando: 'Envoi en cours...',
        errorEnvio: 'Un problème est survenu lors de l\'envoi. Réessayez ou écrivez-moi directement sur Instagram ou WhatsApp.',
        sinVideos: (tema) => `Aucune vidéo${tema} pour le moment. Mes vidéos YouTube arrivent bientôt.`,
        sinVideosTema: (tema) => ` dans la catégorie ${tema}`,
        verInstagram: 'Voir sur Instagram',
        videoTitulo: (tema) => `Vidéo de ${tema} par Diego Alvarado`,
        fotoAlt: (cat) => `Photographie de ${cat} par Diego Alvarado`,
        fotoAltAmpliada: (cat) => `Photographie de ${cat} par Diego Alvarado, vue agrandie`,
        verFoto: (cat) => `Voir la photo ${cat} en plein écran`,
        numero: (n) => `Photo ${n}`,
        reproducir: 'Lire la vidéo',
        abrirExterno: 'Ouvrir la vidéo sur la plateforme d\'origine',
    },
};

// Devuelve el objeto de textos del idioma activo
function t() {
    return TEXTOS_UI[idiomaActual] || TEXTOS_UI.es;
}

// Textos de accesibilidad del visor de fotos del inicio
const ETIQUETAS_ACCESIBLES = {
    es: { fotoAmpliada: 'Foto ampliada', fotoAmpliadaAlt: 'Foto ampliada de Diego Alvarado', cerrarFoto: 'Cerrar foto' },
    en: { fotoAmpliada: 'Enlarged photo', fotoAmpliadaAlt: 'Enlarged photo by Diego Alvarado', cerrarFoto: 'Close photo' },
    fr: { fotoAmpliada: 'Photo agrandie', fotoAmpliadaAlt: 'Photo agrandie de Diego Alvarado', cerrarFoto: 'Fermer la photo' },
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
// Nombres de las categorías de fotos en los 3 idiomas (la clave es el nombre
// de la carpeta). Si aparece una carpeta nueva sin traducción, se usa el
// nombre de la carpeta con inicial mayúscula.
const NOMBRES_CATEGORIA_FOTO = {
    motor:       { es: 'Motor',       en: 'Motor',       fr: 'Moto' },
    naturaleza:  { es: 'Naturaleza',  en: 'Nature',      fr: 'Nature' },
    retrato:     { es: 'Retrato',     en: 'Portrait',    fr: 'Portrait' },
    urbano:      { es: 'Urbano',      en: 'Urban',       fr: 'Urbain' },
};

function nombreCategoriaFoto(cat, idioma) {
    const id = idioma || idiomaActual;
    const mapa = NOMBRES_CATEGORIA_FOTO[cat];
    if (mapa && mapa[id]) return mapa[id];
    return cat.charAt(0).toUpperCase() + cat.slice(1);
}

function generarBotonesFiltro() {
    const contenedor = document.getElementById('filter-container');
    if (!contenedor) return;
    contenedor.innerHTML = '';

    const ui = t();
    // Crear botón "Todo / All / Tout"
    const btnTodo = document.createElement('button');
    btnTodo.className = 'filter-btn active';
    btnTodo.type = 'button';
    btnTodo.setAttribute('data-es', TEXTOS_UI.es.todo);
    btnTodo.setAttribute('data-en', TEXTOS_UI.en.todo);
    btnTodo.setAttribute('data-fr', TEXTOS_UI.fr.todo);
    btnTodo.textContent = ui.todo;
    btnTodo.dataset.filter = 'all';
    contenedor.appendChild(btnTodo);

    // Crear botones para cada categoría que tenga fotos
    if (typeof CATEGORIAS_ACTIVAS !== 'undefined') {
        CATEGORIAS_ACTIVAS.forEach(categoria => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'filter-btn';
            btn.setAttribute('data-filter', categoria.cat);
            btn.setAttribute('data-es', nombreCategoriaFoto(categoria.cat, 'es'));
            btn.setAttribute('data-en', nombreCategoriaFoto(categoria.cat, 'en'));
            btn.setAttribute('data-fr', nombreCategoriaFoto(categoria.cat, 'fr'));
            btn.textContent = nombreCategoriaFoto(categoria.cat, idiomaActual);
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
        titulo.setAttribute('data-cat-nombre', cat);
        titulo.setAttribute('data-es', nombreCategoriaFoto(cat, 'es'));
        titulo.setAttribute('data-en', nombreCategoriaFoto(cat, 'en'));
        titulo.setAttribute('data-fr', nombreCategoriaFoto(cat, 'fr'));
        titulo.textContent = nombreCategoriaFoto(cat, idiomaActual);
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
            btn.setAttribute('aria-label', t().verFoto(nombreCategoriaFoto(foto.cat)));

            const img = document.createElement('img');
            img.src = foto.src;
            img.alt = t().fotoAlt(nombreCategoriaFoto(foto.cat));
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
    img.alt = t().fotoAltAmpliada(nombreCategoriaFoto(foto.cat));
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
// 5.5. PÁGINA DE VIDEO (video.html) - MULTIPLATAFORMA
// =========================================================
// Los videos se definen en videos-youtube.js (VIDEOS_YOUTUBE, el nombre del
// archivo se mantiene por compatibilidad): una lista de temas, cada uno con
// links de CUALQUIER plataforma que permita incrustar: YouTube, Vimeo,
// Dailymotion, TikTok, Facebook, Instagram, Twitch o un archivo .mp4/.webm.
// Aquí se pinta la lista horizontal de temas y, para el tema seleccionado,
// las tarjetas con el reproductor embebido correspondiente.
let lineaCategoriaVideos = 'all';

// Saca el ID de un link de YouTube en cualquiera de sus formatos:
// watch?v=ID, youtu.be/ID, youtube.com/embed/ID, /shorts/ID
function youtubeId(url) {
    if (!url) return '';
    const m = String(url).match(/(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : '';
}

// ---------------------------------------------------------
// Detección de plataforma: a partir de un link cualquiera devuelve
//   { tipo, id, embed } → embed = URL del reproductor a incrustar
//   tipo = 'youtube' | 'vimeo' | 'dailymotion' | 'tiktok' | 'facebook' |
//          'instagram' | 'twitch' | 'archivo' | 'externo' | 'invalido'
// ---------------------------------------------------------
function detectarVideo(url) {
    if (!url) return { tipo: 'invalido' };
    const u = String(url).trim();
    let m;

    // YouTube (watch, youtu.be, embed, shorts, live)
    const yid = youtubeId(u);
    if (yid) return { tipo: 'youtube', id: yid, embed: youtubeEmbedUrl(yid) };

    // Vimeo: vimeo.com/123456789 y player.vimeo.com/video/123456789
    m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return { tipo: 'vimeo', id: m[1], embed: `https://player.vimeo.com/video/${m[1]}?dnt=1&autoplay=1&muted=1` };

    // Dailymotion: dailymotion.com/video/x7abcde o dai.ly/x7abcde
    m = u.match(/(?:dailymotion\.com\/video\/|dai\.ly\/)([a-zA-Z0-9]+)/);
    if (m) return { tipo: 'dailymotion', id: m[1], embed: `https://www.dailymotion.com/embed/video/${m[1]}?autoplay=1&mute=1` };

    // TikTok: tiktok.com/@usuario/video/1234567890123456789
    m = u.match(/tiktok\.com\/(?:@[^/]+\/)?video\/(\d+)/);
    if (m) return { tipo: 'tiktok', id: m[1], embed: `https://www.tiktok.com/embed/v2/${m[1]}?autoplay=1` };

    // Facebook (video o reel): facebook.com/.../videos/123456 o facebook.com/watch/?v=123456
    if (/facebook\.com|fb\.watch/.test(u)) {
        const embedFb = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(u)}&show_text=false&autoplay=true&mute=1`;
        return { tipo: 'facebook', id: u, embed: embedFb };
    }

    // Instagram (reel, post, tv): instagram.com/reel/ABC123/
    m = u.match(/instagram\.com\/(?:reel|p|tv)\/([^/?#]+)/);
    if (m) return { tipo: 'instagram', id: m[1], embed: `https://www.instagram.com/reel/${m[1]}/embed/` };

    // Twitch (canal o clip)
    m = u.match(/twitch\.tv\/(?:videos\/)?(\d+|[A-Za-z0-9_]+)/);
    if (/clips\.twitch\.tv/.test(u)) {
        const clip = u.match(/clips\.twitch\.tv\/([A-Za-z0-9_-]+)/);
        if (clip) return { tipo: 'twitch', id: clip[1], embed: `https://clips.twitch.tv/embed?clip=${clip[1]}&autoplay=true&parent=${location.hostname}` };
    }
    if (m && /twitch\.tv\/(videos|\d+)/.test(u)) {
        const v = u.match(/twitch\.tv\/videos\/(\d+)/);
        if (v) return { tipo: 'twitch', id: v[1], embed: `https://player.twitch.tv/?video=${v[1]}&parent=${location.hostname}&autoplay=true` };
    }
    m = u.match(/twitch\.tv\/([A-Za-z0-9_]+)/);
    if (m && !/twitch\.tv\/(videos|directory|\?)/.test(u)) {
        return { tipo: 'twitch', id: m[1], embed: `https://player.twitch.tv/?channel=${m[1]}&parent=${location.hostname}&autoplay=true` };
    }

    // Archivo de video directo (.mp4, .webm, .ogv, .mov) → reproductor nativo
    if (/\.(mp4|webm|ogv|mov)(\?.*)?$/i.test(u)) {
        return { tipo: 'archivo', id: u, embed: u };
    }

    // Cualquier otro link: se muestra como enlace externo (no se incrusta)
    if (/^https?:\/\//.test(u)) return { tipo: 'externo', id: u, embed: u };

    return { tipo: 'invalido' };
}

// Nombre del tema de video en el idioma activo (fr cae a en si no está)
function nombreTemaVideo(tema, idioma) {
    const id = idioma || idiomaActual;
    return tema[id] || tema.en || tema.es || tema.cat;
}

function videosDeCategoria(cat) {
    const temas = (typeof VIDEOS_YOUTUBE !== 'undefined') ? VIDEOS_YOUTUBE : [];
    const lista = [];
    temas.forEach(tema => {
        if (cat !== 'all' && tema.cat !== cat) return;
        (tema.videos || []).forEach(video => {
            const info = detectarVideo(video.url);
            if (info.tipo === 'invalido') return; // link inválido: se ignora sin romper la página
            lista.push({
                cat: tema.cat,
                nombre: nombreTemaVideo(tema),
                titulo: video.titulo || '',
                url: video.url,
                tipo: info.tipo,
                id: info.id,
                embed: info.embed
            });
        });
    });
    return lista;
}

function categoriasPorCat(cat) {
    const temas = (typeof VIDEOS_YOUTUBE !== 'undefined') ? VIDEOS_YOUTUBE : [];
    const tema = temas.find(x => x.cat === cat);
    return tema || { es: cat, en: cat, fr: cat };
}

function generarBotonesTemaVideos() {
    const contenedor = document.getElementById('video-filter-container');
    if (!contenedor || typeof VIDEOS_YOUTUBE === 'undefined') return;

    contenedor.innerHTML = '';
    const ui = t();

    const btnTodo = document.createElement('button');
    btnTodo.type = 'button';
    btnTodo.className = 'filter-btn active';
    btnTodo.dataset.tema = 'all';
    btnTodo.setAttribute('data-es', TEXTOS_UI.es.todo);
    btnTodo.setAttribute('data-en', TEXTOS_UI.en.todo);
    btnTodo.setAttribute('data-fr', TEXTOS_UI.fr.todo);
    btnTodo.textContent = ui.todo;
    contenedor.appendChild(btnTodo);

    VIDEOS_YOUTUBE.forEach(tema => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-btn';
        btn.dataset.tema = tema.cat;
        btn.setAttribute('data-es', nombreTemaVideo(tema, 'es'));
        btn.setAttribute('data-en', nombreTemaVideo(tema, 'en'));
        btn.setAttribute('data-fr', nombreTemaVideo(tema, 'fr'));
        btn.textContent = nombreTemaVideo(tema);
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

    const ui = t();

    if (lista.length === 0) {
        const categoria = lineaCategoriaVideos === 'all' ? null : categoriasPorCat(lineaCategoriaVideos);
        const nombreTema = categoria ? nombreTemaVideo(categoria) : '';
        const textos = {};
        IDIOMAS.forEach(id => {
            const nombre = categoria ? nombreTemaVideo(categoria, id) : '';
            textos[id] = {
                empty: TEXTOS_UI[id].sinVideos(categoria ? TEXTOS_UI[id].sinVideosTema(nombre) : ''),
                btn: TEXTOS_UI[id].verInstagram
            };
        });
        grid.innerHTML = `
            <div class="video-empty">
                <p data-es="${textos.es.empty}" data-en="${textos.en.empty}" data-fr="${textos.fr.empty}">${ui.sinVideos(nombreTema ? ui.sinVideosTema(nombreTema) : '')}</p>
                <a href="https://www.instagram.com/dieguito.rak/" target="_blank" rel="noopener" class="btn btn-ghost" data-es="${textos.es.btn}" data-en="${textos.en.btn}" data-fr="${textos.fr.btn}">${ui.verInstagram}</a>
            </div>`;
        return;
    }

    // Solo un video se reproduce a la vez: al arrancar un reproductor se pausan
    // (o se recogan) los anteriores de la grilla.
    const pausarOtros = (actual) => {
        grid.querySelectorAll('video, iframe').forEach(el => {
            if (el === actual) return;
            if (el.tagName === 'VIDEO') {
                try { el.pause(); } catch (e) {}
            } else if (el.dataset.videoTipo) {
                // Los iframes de terceros no se pueden pausar desde fuera:
                // se vuelven a mostrar como fachada para que dejen de sonar.
                colapsarVideoFachada(el);
            }
        });
    };

    lista.forEach(video => {
        const card = document.createElement('figure');
        card.className = 'video-card';

        if (video.tipo === 'archivo') {
            // Video propio (.mp4/.webm): reproductor nativo con autoplay silenciado
            const el = document.createElement('video');
            el.src = video.embed;
            el.controls = true;
            el.autoplay = true;
            el.muted = true;
            el.loop = true;
            el.playsInline = true;
            el.setAttribute('playsinline', '');
            el.preload = 'metadata';
            el.title = video.titulo || ui.videoTitulo(video.nombre);
            el.addEventListener('play', () => pausarOtros(el));
            card.appendChild(el);
        } else if (video.tipo === 'externo') {
            // Plataforma sin reproductor incrustable: tarjeta con enlace
            const link = document.createElement('a');
            link.className = 'video-external';
            link.href = video.embed;
            link.target = '_blank';
            link.rel = 'noopener';
            link.textContent = ui.abrirExterno;
            link.setAttribute('aria-label', `${ui.abrirExterno}: ${video.titulo || video.nombre}`);
            card.appendChild(link);
        } else {
            // YouTube, Vimeo, Dailymotion, TikTok, Facebook, Instagram, Twitch:
            // miniatura ("fachada") con botón de play → al pulsar se inyecta el
            // reproductor con autoplay (muted donde la plataforma lo permite).
            const facade = document.createElement('button');
            facade.type = 'button';
            facade.className = 'video-facade';
            facade.dataset.embed = video.embed;
            facade.dataset.videoTipo = video.tipo;
            facade.dataset.titulo = video.titulo || video.nombre;
            facade.setAttribute('aria-label', `${ui.reproducir}: ${video.titulo || video.nombre}`);

            // Miniatura según plataforma (YouTube: thumbnail directo)
            const thumbUrl = miniaturaVideo(video);
            if (thumbUrl) {
                const thumb = document.createElement('img');
                thumb.src = thumbUrl;
                thumb.alt = '';
                thumb.loading = 'lazy';
                thumb.decoding = 'async';
                facade.appendChild(thumb);
            } else {
                facade.classList.add('video-facade--plain');
                const nombre = document.createElement('span');
                nombre.className = 'video-facade-name';
                nombre.textContent = video.titulo || video.nombre;
                facade.appendChild(nombre);
            }

            const play = document.createElement('span');
            play.className = 'video-play';
            play.setAttribute('aria-hidden', 'true');
            facade.appendChild(play);

            facade.addEventListener('click', () => {
                // Si la página se abrió con file:// YouTube no recibe origen
                // válido y devuelve el error 153: avisamos en vez de mostrar
                // el reproductor roto.
                if (video.tipo === 'youtube' && !/^https?:$/.test(location.protocol)) {
                    mostrarAvisoLocal(video);
                    return;
                }
                reproducirVideoFachada(facade, video);
            });

            card.appendChild(facade);
        }

        const caption = document.createElement('figcaption');
        caption.className = 'video-name';
        caption.textContent = video.titulo || video.nombre;
        card.appendChild(caption);

        grid.appendChild(card);
    });
}

// Miniatura de cada plataforma (null si no hay manera fiable de obtenerla)
function miniaturaVideo(video) {
    if (video.tipo === 'youtube') return `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
    if (video.tipo === 'vimeo') return `https://vumbnail.com/${video.id}.jpg`;
    if (video.tipo === 'dailymotion') return `https://www.dailymotion.com/thumbnail/video/${video.id}`;
    return null;
}

// Convierte la fachada en el reproductor real (iframe o video) y arranca el
// video automáticamente. Los iframes se marcan con data-video-tipo para poder
// colapsarlos de nuevo si el usuario reproduce otro de la grilla.
function reproducirVideoFachada(facade, video) {
    const grid = document.getElementById('video-grid');
    if (grid) {
        grid.querySelectorAll('video, iframe').forEach(el => {
            if (el.tagName === 'VIDEO') { try { el.pause(); } catch (e) {} }
            else if (el.dataset.videoTipo) colapsarVideoFachada(el);
        });
    }

    const frame = document.createElement('iframe');
    frame.src = video.embed;
    frame.title = video.titulo || t().videoTitulo(video.nombre);
    frame.loading = 'eager';
    frame.dataset.videoTipo = video.tipo;
    frame.dataset.embed = video.embed;
    frame.dataset.titulo = video.titulo || video.nombre;
    frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    frame.setAttribute('allowfullscreen', '');
    frame.setAttribute('webkitallowfullscreen', '');
    frame.setAttribute('mozallowfullscreen', '');
    frame.setAttribute('scrolling', 'no');
    frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share');
    facade.replaceWith(frame);
    frame.focus();
}

// Vuelve a dejar un iframe como fachada (detiene la reproducción de terceros)
function colapsarVideoFachada(frame) {
    const facade = document.createElement('button');
    facade.type = 'button';
    facade.className = 'video-facade video-facade--plain';
    facade.dataset.embed = frame.dataset.embed || '';
    facade.dataset.videoTipo = frame.dataset.videoTipo || '';
    facade.dataset.titulo = frame.dataset.titulo || '';
    facade.setAttribute('aria-label', `${t().reproducir}: ${frame.dataset.titulo || ''}`);

    const nombre = document.createElement('span');
    nombre.className = 'video-facade-name';
    nombre.textContent = frame.dataset.titulo || '';
    facade.appendChild(nombre);

    const play = document.createElement('span');
    play.className = 'video-play';
    play.setAttribute('aria-hidden', 'true');
    facade.appendChild(play);

    facade.addEventListener('click', () => {
        reproducirVideoFachada(facade, {
            tipo: facade.dataset.videoTipo,
            embed: facade.dataset.embed,
            titulo: facade.dataset.titulo
        });
    });

    frame.replaceWith(facade);
}

// URL del reproductor embebido de YouTube.
// IMPORTANTE (error 153): el reproductor SOLO arranca si puede saber desde qué
// sitio se incrusta. Eso llega por el header Referer del navegador (la política
// "strict-origin-when-cross-origin" envía el origen http(s)://dominio) y por el
// parámetro origin. Si la página se abre con file:// no existe origen, así que
// hay que servirla desde un servidor local (ver README / video.html).
function youtubeEmbedUrl(id) {
    const params = new URLSearchParams({
        rel: '0',
        modestbranding: '1',
        playsinline: '1',
        // Arranca solo al abrir la tarjeta; muted es obligatorio para que los
        // navegadores permitan el autoplay sin interacción del usuario.
        autoplay: '1',
        mute: '1'
    });
    const esHttp = /^https?:$/.test(location.protocol);
    if (esHttp) {
        params.set('origin', location.origin);
    }
    return `https://www.youtube.com/embed/${id}?${params.toString()}`;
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

// Aviso que se muestra al intentar reproducir un video desde file://
// (YouTube responde con error 153 porque no hay origen válido).
function mostrarAvisoLocal(video) {
    const tips = {
        es: 'El video no se puede reproducir abriendo el archivo directamente (file://).\nEjecuta un servidor local en la carpeta del sitio y abre http://localhost:8000/video.html:\n\npython3 -m http.server 8000   (o en Windows: python -m http.server 8000)\n\nMientras tanto puedes verlo en YouTube:\nhttps://www.youtube.com/watch?v=' + video.id,
        en: 'This video cannot be played when opening the file directly (file://).\nRun a local server in the site folder and open http://localhost:8000/video.html:\n\npython3 -m http.server 8000\n\nYou can also watch it on YouTube:\nhttps://www.youtube.com/watch?v=' + video.id,
        fr: 'La vidéo ne peut pas être lue en ouvrant le fichier directement (file://).\nLancez un serveur local dans le dossier du site et ouvrez http://localhost:8000/video.html :\n\npython3 -m http.server 8000\n\nVous pouvez aussi la regarder sur YouTube :\nhttps://www.youtube.com/watch?v=' + video.id,
    };
    alert(tips[idiomaActual] || tips.es);
}

// =========================================================
// 6. TRADUCCIÓN COMPLETA
// =========================================================
// Aplica el idioma indicado (es / en / fr) a toda la página: atributos del
// documento, textos con data-es/data-en/data-fr, placeholders, biografía,
// contenido dinámico (fotos, videos) y botones de WhatsApp.
function aplicarIdioma(idioma) {
    if (!IDIOMAS.includes(idioma)) idioma = 'es';
    idiomaActual = idioma;
    document.documentElement.lang = idioma;
    try { localStorage.setItem('idioma', idioma); } catch (e) { /* sin almacenamiento */ }

    const btnIdioma = document.getElementById('lang-switch');
    if (btnIdioma) {
        btnIdioma.innerText = ETIQUETAS_IDIOMA[idioma];
        btnIdioma.setAttribute('aria-label', `Idioma: ${idioma.toUpperCase()}`);
    }

    document.querySelectorAll('[data-es]').forEach(el => {
        const valor = el.getAttribute(`data-${idioma}`);
        if (valor === null) return;
        // El <meta name="description"> guarda su texto en content, no en el body
        if (el.tagName === 'META') {
            el.setAttribute('content', valor);
        } else {
            el.innerHTML = valor;
        }
    });

    // Traducir placeholders del formulario
    document.querySelectorAll('input, textarea').forEach(el => {
        if (el.hasAttribute(`data-${idioma}-placeholder`)) {
            el.placeholder = el.getAttribute(`data-${idioma}-placeholder`);
        }
    });

    // Biografía (SOBRE MÍ)
    const bioTextEl = document.getElementById('bio-text');
    if (bioTextEl) bioTextEl.innerText = traducciones[idioma].bio;

    // Página de inicio: alt/aria del mosaico (la foto ampliada se reescribe al abrir)
    document.querySelectorAll('#home-mosaic .mosaic-item').forEach(btn => {
        const cat = nombreCategoriaFoto(btn.dataset.cat || '');
        if (!btn.dataset.cat) return;
        btn.setAttribute('aria-label', t().verFoto(cat));
        const img = btn.querySelector('img');
        if (img) img.alt = t().fotoAlt(cat);
    });
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        const acc = ETIQUETAS_ACCESIBLES[idioma];
        lightbox.setAttribute('aria-label', acc.fotoAmpliada);
        const lbImg = document.getElementById('lightbox-img');
        if (lbImg) lbImg.alt = acc.fotoAmpliadaAlt;
        const lbClose = document.getElementById('lightbox-close');
        if (lbClose) lbClose.setAttribute('aria-label', acc.cerrarFoto);
    }

    // Página de fotografía: títulos de categoría, alt/aria de cada foto y botones
    if (document.getElementById('photo-mosaics')) {
        const filtroActivo = lineaCategoriaFotos;
        generarBotonesFiltro();
        document.querySelectorAll('#filter-container .filter-btn').forEach(btn => {
            const texto = btn.getAttribute(`data-${idioma}`);
            if (texto !== null) btn.textContent = texto;
        });
        document.querySelectorAll('.mosaic-group-title').forEach(h => {
            const cat = h.dataset.catNombre;
            if (cat) h.textContent = nombreCategoriaFoto(cat);
        });
        document.querySelectorAll('.photo-item').forEach(btn => {
            const cat = nombreCategoriaFoto(btn.dataset.cat);
            btn.setAttribute('aria-label', t().verFoto(cat));
            const img = btn.querySelector('img');
            if (img) img.alt = t().fotoAlt(cat);
        });
        filterSelection(filtroActivo);
    }

    // Página de vídeo: temas y tarjetas generados dinámicamente
    if (document.getElementById('video-filter-container')) {
        const temaActivo = lineaCategoriaVideos;
        generarBotonesTemaVideos();
        document.querySelectorAll('#video-filter-container .filter-btn').forEach(btn => {
            const texto = btn.getAttribute(`data-${idioma}`);
            if (texto !== null) btn.textContent = texto;
        });
        renderizarVideos();
    }

    aplicarAria(idioma);
    actualizarWhatsapp();
}

// Etiquetas de accesibilidad (aria-label) que en el HTML están fijas en español
const ARIA = {
    es: { menu: 'Abrir menú', ig: 'Instagram de Diego Alvarado', whats: 'Escríbeme por WhatsApp', cerrarVisor: 'Cerrar visor', ant: 'Foto anterior', sig: 'Foto siguiente', temas: 'Temas de video' },
    en: { menu: 'Open menu', ig: 'Diego Alvarado on Instagram', whats: 'Message me on WhatsApp', cerrarVisor: 'Close viewer', ant: 'Previous photo', sig: 'Next photo', temas: 'Video topics' },
    fr: { menu: 'Ouvrir le menu', ig: 'Instagram de Diego Alvarado', whats: 'Écrire sur WhatsApp', cerrarVisor: 'Fermer le visionneur', ant: 'Photo précédente', sig: 'Photo suivante', temas: 'Thèmes vidéo' },
};

function aplicarAria(idioma) {
    const e = ARIA[idioma] || ARIA.es;
    const set = (sel, val) => document.querySelectorAll(sel).forEach(el => el.setAttribute('aria-label', val));
    set('#nav-toggle', e.menu);
    set('.nav-social', e.ig);
    set('#whatsapp-float', e.whats);
    set('#viewer-close', e.cerrarVisor);
    set('#viewer-prev', e.ant);
    set('#viewer-next', e.sig);
}

// El botón de la barra rota el idioma: ES → EN → FR → ES
function cambiarIdioma() {
    const i = IDIOMAS.indexOf(idiomaActual);
    const siguiente = IDIOMAS[(i + 1) % IDIOMAS.length];
    aplicarIdioma(siguiente);
}

// =========================================================
// 6.3. BOTÓN(ES) DE WHATSAPP
// =========================================================
function actualizarWhatsapp() {
    if (!WHATSAPP_NUMBER) return; // Sin número configurado, los botones quedan ocultos

    const mensajesPorDefecto = {
        es: 'Hola Diego, vi tu portafolio y me gustaría hablar sobre una colaboración.',
        en: 'Hi Diego, I saw your portfolio and would like to talk about a collaboration.',
        fr: 'Bonjour Diego, j\'ai vu votre portfolio et j\'aimerais discuter d\'une collaboration.'
    };

    document.querySelectorAll('#whatsapp-float, #whatsapp-social-link').forEach(el => {
        const mensaje = el.getAttribute(`data-msg-${idiomaActual}`) || el.getAttribute('data-msg-es') || mensajesPorDefecto[idiomaActual] || mensajesPorDefecto.es;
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
        submitBtn.innerText = t().enviando;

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
                alert(t().errorEnvio);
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
    if (bioEl) bioEl.innerText = traducciones[idiomaActual].bio;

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

    // Idioma guardado por el usuario o el del navegador (solo si es uno de los 3)
    let idiomInitial = 'es';
    try {
        const guardado = localStorage.getItem('idioma');
        const navegador = (navigator.language || '').slice(0, 2).toLowerCase();
        if (IDIOMAS.includes(guardado)) idiomInitial = guardado;
        else if (IDIOMAS.includes(navegador)) idiomInitial = navegador;
    } catch (e) { /* localStorage puede estar bloqueado */ }
    if (idiomInitial !== 'es') aplicarIdioma(idiomInitial);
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
            btn.dataset.cat = categoria.cat;
            btn.setAttribute('aria-label', t().verFoto(nombreCategoriaFoto(categoria.cat)));

            const img = document.createElement('img');
            img.src = src;
            img.alt = t().fotoAlt(nombreCategoriaFoto(categoria.cat));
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
        overlay.setAttribute('aria-label', ETIQUETAS_ACCESIBLES[idiomaActual].fotoAmpliada);

        const img = document.createElement('img');
        img.id = 'lightbox-img';
        img.alt = ETIQUETAS_ACCESIBLES[idiomaActual].fotoAmpliadaAlt;

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.id = 'lightbox-close';
        closeBtn.className = 'lightbox-close';
        closeBtn.setAttribute('aria-label', ETIQUETAS_ACCESIBLES[idiomaActual].cerrarFoto);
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


