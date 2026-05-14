#!/usr/bin/env python3
from PIL import Image, ImageOps
from pathlib import Path

IMG_DIR = Path("img")

print("Reconvirtiendo imagenes WebP con orientacion correcta...")
count = 0
errors = 0

for folder in sorted(IMG_DIR.iterdir()):
    if not folder.is_dir():
        continue
    
    # Buscar archivos JPG originales
    for jpg_file in list(folder.glob("*.jpg")) + list(folder.glob("*.jpeg")):
        try:
            # Abrir JPG y corregir orientación EXIF
            img = Image.open(jpg_file)
            img = ImageOps.exif_transpose(img)
            
            # Determinar nombre del WebP
            webp_file = jpg_file.with_suffix(".webp")
            
            # Guardar como WebP
            img.save(webp_file, "WEBP", quality=85)
            count += 1
            print(f"  [OK] {folder.name}/{jpg_file.name} -> {webp_file.name}")
            
        except Exception as e:
            errors += 1
            print(f"  [SKIP] {folder.name}/{jpg_file.name}: {str(e)[:40]}")

print(f"\n[RESULTADO]")
print(f"  Procesadas: {count}")
print(f"  Errores: {errors}")
