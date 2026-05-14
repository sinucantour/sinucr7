#!/usr/bin/env python3
import os
import json
from pathlib import Path

IMG_DIR = Path("img")
output = {}

# Recolectar todas las imágenes WebP
for folder in sorted(IMG_DIR.iterdir()):
    if not folder.is_dir():
        continue
    
    webp_files = []
    for f in folder.glob("*.webp"):
        # Solo agregar si el archivo existe
        if f.exists():
            webp_files.append(f.name)
    
    webp_files.sort()
    
    # Solo agregar si tiene imágenes
    if webp_files:
        dog_name = folder.name
        output[dog_name] = webp_files

# Generar JavaScript - verifica cada archivo
print("Verificando imagenes...")
total_images = 0
for dog, images in output.items():
    total_images += len(images)
    folder = IMG_DIR / dog
    print(f"  {dog}: {len(images)} fotos")

# Generar galleryData.js
js_code = "const galleryData = " + json.dumps(output, indent=4, ensure_ascii=False) + ";"

with open("js/galleryData.js", "w", encoding="utf-8") as f:
    f.write(js_code)

print(f"\n[OK] Galeria actualizada:")
print(f"   Total perros: {len(output)}")
print(f"   Total imagenes: {total_images}")
print(f"   galleryData.js guardado")

