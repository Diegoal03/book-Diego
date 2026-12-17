// =========================================================
// VIDEOS DE YOUTUBE
// =========================================================
// Aquí van los videos que aparecen en la página Video.
// CÓMO AGREGAR UN VIDEO:
// 1. Copia el enlace del video de YouTube (basta la URL normal,
//    la de "youtu.be" o la de "embed"; el script saca el ID solo).
// 2. Agrega una línea dentro del tema correspondiente:
//      { titulo: "Tour por la ciudad", url: "https://www.youtube.com/watch?v=ABC123" }
// 3. Guarda y recarga la página (F5). No necesitas tocar nada más.
//
// ★ No necesitas crear carpetas ni usar YouTube Shorts "inválidos":
//   cualquier link de youtube.com o youtu.be funciona.
//   El título es opcional; si no lo pones se muestra el nombre del tema.

const VIDEOS_YOUTUBE = [
  {
    cat: "turismo",
    es: "Turismo",
    en: "Tourism",
    videos: [
      // { titulo: "Ciudad de noche", url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
    ],
  },
  {
    cat: "hospedaje",
    es: "Hospedaje",
    en: "Hospitality",
    videos: [
      // { titulo: "Suite con vista", url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
    ],
  },
  {
    cat: "deportes",
    es: "Deportes",
    en: "Sports",
    videos: [
      // { titulo: "Partido en la montaña", url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
    ],
  },
  {
    cat: "estilo-de-vida",
    es: "Estilo de vida",
    en: "Lifestyle",
    videos: [
      // { titulo: "Mañana de café", url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
    ],
  },
];

console.log("✅ Videos de YouTube:", VIDEOS_YOUTUBE.length, "temas");
