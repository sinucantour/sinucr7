#!/usr/bin/env python3
import json
from pathlib import Path
from collections import defaultdict

IMG_DIR = Path("img")
OUTPUT_FILE = Path("js/galleryData.js")

print("Regenerando galleryData.js con nombres sincronizados...")

gallery_data = defaultdict(list)
perro_count = 0
image_count = 0

# Escanear directorio de imágenes
for folder in sorted(IMG_DIR.iterdir()):
    if not folder.is_dir():
        continue
    
    # Usar el nombre de la carpeta exactamente como está
    dog_name = folder.name
    
    # Recolectar SOLO archivos WebP
    webp_files = sorted(folder.glob("*.webp"))
    
    if not webp_files:
        print(f"  [SKIP] {dog_name} (sin imágenes .webp)")
        continue
    
    perro_count += 1
    
    # Agregar archivos a los datos
    for webp in webp_files:
        gallery_data[dog_name].append(webp.name)
        image_count += 1
        print(f"  [OK] {dog_name}/{webp.name}")

# Generar JavaScript
js_content = "const galleryData = " + json.dumps(gallery_data, indent=4, ensure_ascii=False) + ";"

OUTPUT_FILE.write_text(js_content, encoding="utf-8")

print(f"\n[RESULTADO]")
print(f"  Total perros: {perro_count}")
print(f"  Total imagenes: {image_count}")
print(f"  Archivo: {OUTPUT_FILE}")
