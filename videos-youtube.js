// =========================================================
// VIDEOS (multiplataforma)
// =========================================================
// Aquí van los videos que aparecen en la página Video.
// CÓMO AGREGAR UN VIDEO:
// 1. Copia el enlace del video de CUALQUIERA de estas plataformas:
//    - YouTube       https://www.youtube.com/watch?v=ID  /  https://youtu.be/ID
//    - Vimeo         https://vimeo.com/123456789
//    - Dailymotion   https://www.dailymotion.com/video/x7abcde
//    - TikTok        https://www.tiktok.com/@usuario/video/1234567890123456789
//    - Facebook      https://www.facebook.com/.../videos/123456 (o /watch/?v=...)
//    - Instagram     https://www.instagram.com/reel/ABC123/
//    - Twitch        https://www.twitch.tv/usuario  o  https://clips.twitch.tv/ID
//    - Video propio   https://tu-sitio.com/videos/mi-video.mp4  (o .webm/.mov)
//    - Cualquier otro link: se muestra como botón "abrir en la plataforma original".
// 2. Agrega una línea dentro del tema correspondiente:
//      { titulo: "Tour por la ciudad", url: "https://youtu.be/ABC123" }
// 3. Guarda y recarga la página (F5). No necesitas tocar nada más.
//
// El script detecta la plataforma sola (por la URL) y usa su reproductor
// embebido con autoplay. El título es opcional.
//
// ★ Nota sobre el autoplay: los navegadores solo permiten que un video
//   empiece a sonar solo si está SILENCIADO (muted). Por eso los reproductores
//   arrancan en mute: el visitante ve la imagen en movimiento y puede activar
//   el sonido con el botón del propio reproductor.

const VIDEOS_YOUTUBE = [
  {
    cat: "turismo",
    es: "Turismo",
    en: "Tourism",
    fr: "Tourisme",
    videos: [
      { titulo: "Aruba, Silent Vlog", url: "https://youtu.be/JjTmaey31JM" },
      // { titulo: "Ciudad de noche", url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
      // { titulo: "Tour en Vimeo", url: "https://vimeo.com/123456789" },
    ],
  },
  {
    cat: "hospedaje",
    es: "Hospedaje",
    en: "Hospitality",
    fr: "Hébergement",
    videos: [
      { titulo: "Yoteguengue, Miraflores", url: "https://youtu.be/A8CgVhw2kcc" },
      // { titulo: "Suite con vista", url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
    ],
  },
  {
    cat: "deportes",
    es: "Deportes",
    en: "Sports",
    fr: "Sport",
    videos: [
      // { titulo: "Partido en la montaña", url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
    ],
  },
  {
    cat: "estilo-de-vida",
    es: "Estilo de vida",
    en: "Lifestyle",
    fr: "Art de vivre",
    videos: [
      // { titulo: "Mañana de café", url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
    ],
  },
];

console.log("✅ Videos de YouTube:", VIDEOS_YOUTUBE.length, "temas");
