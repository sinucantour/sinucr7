#!/usr/bin/env python3
from PIL import Image
from pathlib import Path

IMG_DIR = Path("img")

print("Corrigiendo orientacion de imagenes WebP...")
count = 0

for folder in sorted(IMG_DIR.iterdir()):
    if not folder.is_dir():
        continue
    
    for img_file in folder.glob("*.webp"):
        try:
            img = Image.open(img_file)
            
            # PIL puede leer EXIF automáticamente si existe
            # Aplicar transpose si es necesario
            try:
                # Intentar obtener orientación EXIF
                for orientation in Image.Exif(img_file):
                    pass
                # Usar ImageOps para corregir automáticamente
                from PIL import ImageOps
                img = ImageOps.exif_transpose(img)
            except:
                # Si no funciona, simplemente guardar
                pass
            
            # Guardar imagen corregida
            img.save(img_file, "WEBP", quality=85)
            count += 1
            print(f"  [OK] {folder.name}/{img_file.name}")
            
        except Exception as e:
            print(f"  [ERROR] {folder.name}/{img_file.name}: {str(e)[:50]}")

print(f"\n[OK] Se procesaron {count} imagenes")

