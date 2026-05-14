"""
Script para optimizar imágenes a WebP (formato de menor tamaño)
Requiere: pip install Pillow

Este script convierte todas las imágenes PNG y JPG a WebP manteniendo las originales.
Uso: python optimize_images.py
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
SUPPORTED_FORMATS = {'.png', '.jpg', '.jpeg', '.bmp'}

def convert_to_webp(image_path):
    """Convierte una imagen a WebP"""
    try:
        img = Image.open(image_path)
        
        # Convertir RGBA a RGB si es necesario
        if img.mode in ('RGBA', 'LA', 'P'):
            rgb_img = Image.new('RGB', img.size, (255, 255, 255))
            rgb_img.paste(img, mask=img.split()[-1] if img.mode == 'RGBA' else None)
            img = rgb_img
        
        webp_path = image_path.with_suffix('.webp')
        img.save(webp_path, 'WEBP', quality=QUALITY, method=6)
        
        original_size = image_path.stat().st_size / 1024
        webp_size = webp_path.stat().st_size / 1024
        savings = ((original_size - webp_size) / original_size) * 100
        
        print(f"✓ {image_path.name} → {webp_path.name}")
        print(f"  {original_size:.1f}KB → {webp_size:.1f}KB (ahorró {savings:.1f}%)\n")
        return True
    except Exception as e:
        print(f"✗ Error procesando {image_path.name}: {e}\n")
        return False

if __name__ == "__main__":
    if not IMG_DIR.exists():
        print(f"ERROR: La carpeta {IMG_DIR} no existe")
        exit(1)
    
    print("🖼️  Optimizando imágenes a WebP...\n")
    
    image_files = []
    for ext in SUPPORTED_FORMATS:
        image_files.extend(IMG_DIR.glob(f"*{ext}"))
    
    if not image_files:
        print("⚠️  No se encontraron imágenes para optimizar")
        exit(0)
    
    converted = 0
    for image_file in sorted(image_files):
        if convert_to_webp(image_file):
            converted += 1
    
    print(f"\n✅ Optimización completada: {converted}/{len(image_files)} imágenes convertidas")
    print("\n💡 Nota: Las imágenes WebP ya están referencias en el HTML con <picture>")
