#!/usr/bin/env python3
from PIL import Image, ImageOps
from pathlib import Path

IMG_DIR = Path("img")

print("Aplicando orientación correcta a imagenes WebP...")
count = 0
errors = 0

for folder in sorted(IMG_DIR.iterdir()):
    if not folder.is_dir():
        continue
    
    for img_file in folder.glob("*.webp"):
        try:
            img = Image.open(img_file)
            # Corregir orientación EXIF automáticamente
            img_corrected = ImageOps.exif_transpose(img)
            
            if img_corrected is not None:
                img_corrected.save(img_file, "WEBP", quality=85)
                count += 1
                print(f"  [OK] {folder.name}/{img_file.name}")
            else:
                print(f"  [SKIP] {folder.name}/{img_file.name} (sin rotacion necesaria)")
                
        except Exception as e:
            errors += 1
            print(f"  [ERROR] {folder.name}/{img_file.name}")

print(f"\n[RESULTADO]")
print(f"  Corregidas: {count}")
print(f"  Errores: {errors}")
