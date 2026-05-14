#!/usr/bin/env python3
"""
Script para optimizar todas las imágenes de perros a WebP
Requiere: pip install Pillow
"""

import os
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    print("ERROR: Pillow no está instalado.")
    print("Instala con: pip install Pillow")
    exit(1)

IMG_DIR = Path(__file__).parent / "img"
QUALITY = 85  # Calidad WebP (0-100)
SUPPORTED_FORMATS = {'.jpg', '.jpeg', '.png', '.bmp'}  # Solo formatos que PIL puede manejar

def convert_to_webp(image_path):
    """Convierte una imagen a WebP"""
    try:
        # Abrir solo formatos soportados
        img = Image.open(image_path)
        
        # Convertir RGBA a RGB si es necesario
        if img.mode in ('RGBA', 'LA', 'P'):
            rgb_img = Image.new('RGB', img.size, (255, 255, 255))
            if img.mode == 'RGBA':
                rgb_img.paste(img, mask=img.split()[-1])
            else:
                rgb_img.paste(img)
            img = rgb_img
        elif img.mode not in ('RGB', 'L'):
            img = img.convert('RGB')
        
        webp_path = image_path.with_suffix('.webp')
        img.save(webp_path, 'WEBP', quality=QUALITY, method=4)  # method=4 es más rápido
        
        try:
            original_size = image_path.stat().st_size / 1024
            webp_size = webp_path.stat().st_size / 1024
            savings = ((original_size - webp_size) / original_size) * 100
            print(f"  ✓ {image_path.name} ({original_size:.0f}KB → {webp_size:.0f}KB, -{savings:.0f}%)")
        except:
            print(f"  ✓ {image_path.name} → {webp_path.name}")
        return True
    except Exception as e:
        print(f"  ✗ {image_path.name}: {type(e).__name__}")
        return False

if __name__ == "__main__":
    if not IMG_DIR.exists():
        print(f"ERROR: La carpeta {IMG_DIR} no existe")
        exit(1)
    
    print("🖼️  Optimizando imágenes de perros a WebP...\n")
    
    total_converted = 0
    total_skipped = 0
    
    # Convertir todas las imágenes en subcarpetas
    for folder in sorted(IMG_DIR.iterdir()):
        if not folder.is_dir():
            continue
        
        files_to_process = []
        for image_file in folder.glob('*'):
            if image_file.is_file():
                ext = image_file.suffix.lower()
                if ext in SUPPORTED_FORMATS:
                    files_to_process.append(image_file)
        
        if files_to_process:
            print(f"📁 {folder.name}")
            for image_file in files_to_process:
                if convert_to_webp(image_file):
                    total_converted += 1
                else:
                    total_skipped += 1
    
    print(f"\n✅ Optimización completada!")
    print(f"   Convertidas: {total_converted}")
    print(f"   Errores: {total_skipped}")

