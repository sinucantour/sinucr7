#!/usr/bin/env python3
import os
import json
from pathlib import Path

IMG_DIR = Path("img")
output = {}

# Renombrar carpeta con caracteres especiales
old_folder = IMG_DIR / "makarena,lilo ,alaska ,"
new_folder = IMG_DIR / "trio-makarena"
if old_folder.exists() and not new_folder.exists():
    old_folder.rename(new_folder)
    print(f"✓ Renombrada carpeta: {old_folder.name} → trio-makarena")

# Recolectar todas las imágenes WebP
for folder in sorted(IMG_DIR.iterdir()):
    if not folder.is_dir():
        continue
    
    webp_files = sorted([f.name for f in folder.glob("*.webp")])
    if webp_files:
        # Crear nombre limpio para el perro
        dog_name = folder.name
        output[dog_name] = webp_files

# Generar JavaScript
js_code = "const galleryData = " + json.dumps(output, indent=4, ensure_ascii=False) + ";"

with open("js/galleryData.js", "w", encoding="utf-8") as f:
    f.write(js_code)

print("✅ galleryData.js actualizado")
print(f"   Total perros: {len(output)}")
for dog, images in output.items():
    print(f"   {dog}: {len(images)} fotos")
