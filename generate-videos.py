#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generador automático de inventario de videos
Escanea las carpetas de /videos (turismo, hospedaje, deportes, estilo-de-vida)
y genera videos-auto.js, que es lo que lee video.html.

Uso: python3 generate-videos.py
"""

import os
import json
import re
from pathlib import Path

# Carpetas de temas en el orden en que se muestran los filtros
TEMAS = [
    ("turismo", "Turismo", "Tourism"),
    ("hospedaje", "Hospedaje", "Hospitality"),
    ("deportes", "Deportes", "Sports"),
    ("estilo-de-vida", "Estilo de vida", "Lifestyle"),
]

EXTENSIONES_VIDEO = {'.mp4', '.webm', '.mov', '.m4v'}
EXTENSIONES_PORTADA = {'.jpg', '.jpeg', '.png', '.webp'}


def orden_natural(nombre):
    """Ordena 'video (2).mp4' antes que 'video (10).mp4'"""
    return [int(n) if n.isdigit() else n.lower() for n in re.findall(r'\d+|\D+', nombre)]


def obtener_videos(ruta_carpeta):
    """Lista los videos de una carpeta (ignorando ocultos y archivos de macOS)"""
    try:
        archivos = os.listdir(ruta_carpeta)
    except Exception as e:
        print(f"⚠️ Error leyendo {ruta_carpeta}: {e}")
        return []
    return sorted(
        [
            f for f in archivos
            if os.path.isfile(os.path.join(ruta_carpeta, f))
            and not f.startswith('.')
            and os.path.splitext(f)[1].lower() in EXTENSIONES_VIDEO
        ],
        key=orden_natural,
    )


def buscar_portada(ruta_carpeta, archivo_video):
    """Portada opcional: imagen con el mismo nombre que el video (ej. playa-1.jpg)"""
    base = os.path.splitext(archivo_video)[0]
    for ext in ('.jpg', '.jpeg', '.png', '.webp'):
        candidato = base + ext
        if os.path.isfile(os.path.join(ruta_carpeta, candidato)):
            return candidato
    return ""


def generar_inventario():
    raiz = Path(__file__).parent
    ruta_videos = raiz / 'videos'
    temas = []

    if not ruta_videos.exists():
        print(f"❌ No se encontró la carpeta: {ruta_videos}")
        return

    for carpeta, es, en in TEMAS:
        ruta_tema = ruta_videos / carpeta
        videos = obtener_videos(str(ruta_tema)) if ruta_tema.exists() else []
        temas.append({
            "cat": carpeta,
            "es": es,
            "en": en,
            "archivos": [
                {"archivo": v, "portada": buscar_portada(str(ruta_tema), v)}
                for v in videos
            ],
        })
        print(f"✅ {es}: {len(videos)} videos")

    contenido = f"""// Auto-generado por generate-videos.py
// NO EDITAR MANUALMENTE - ejecuta: python3 generate-videos.py

const VIDEO_CATEGORIAS = {json.dumps(temas, indent=4, ensure_ascii=False)};

console.log('✅ Inventario de videos cargado:', VIDEO_CATEGORIAS.length, 'temas');
"""

    ruta_salida = raiz / 'videos-auto.js'
    with open(ruta_salida, 'w', encoding='utf-8') as f:
        f.write(contenido)

    print(f"\n✅ Archivo generado: {ruta_salida}")


if __name__ == '__main__':
    generar_inventario()
