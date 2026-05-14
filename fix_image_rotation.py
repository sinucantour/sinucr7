#!/usr/bin/env python3
"""
Script para corregir la rotación de imágenes basada en EXIF
Aplica la orientación EXIF y guarda la imagen correctamente rotada
"""

from PIL import Image
from PIL.ExifTags import TAGS
import os
import sys
from pathlib import Path

def get_image_orientation(image_path):
    """Obtiene la orientación EXIF de una imagen"""
    try:
        image = Image.open(image_path)
        exif_data = image._getexif()
        if exif_data is None:
            return None
        for tag_id, value in exif_data.items():
            tag_name = TAGS.get(tag_id, tag_id)
            if tag_name == "Orientation":
                return value
    except Exception as e:
        # Ignorar errores de lectura de EXIF
        return None
    return None

def rotate_image_by_exif(image_path):
    """Rota la imagen según su orientación EXIF"""
    try:
        image = Image.open(image_path)
        
        # Aplicar rotación automática según EXIF
        try:
            from PIL import ImageOps
            image_rotated = ImageOps.exif_transpose(image)
            if image_rotated is not None:
                # Guardar la imagen rotada
                image_rotated.save(image_path, quality=95, optimize=False)
                return True
        except (AttributeError, ImportError):
            # Para versiones anteriores de PIL
            orientation = get_image_orientation(image_path)
            if orientation is None:
                return False
                
            rotations = {
                3: 180,
                6: 270,
                8: 90
            }
            
            if orientation in rotations:
                image = image.rotate(rotations[orientation], expand=True)
                image.save(image_path, quality=95, optimize=False)
                return True
        
        return False
    except Exception as e:
        # Ignorar errores de procesamiento
        return False

def process_dog_folders(base_dir):
    """Procesa todas las carpetas de perros"""
    dog_folders = [
        "alis y teo", "apolo", "arad", "aurora", "balu", "bambi y petunia",
        "blue", "bruno", "edy", "jacob", "luna", "lupe", "makena", "nala",
        "ozy", "peache y kiara", "skype", "thor", "toto", "trio-makarena", "zymba"
    ]
    
    total_fixed = 0
    errors = 0
    
    for dog_folder in dog_folders:
        folder_path = os.path.join(base_dir, dog_folder)
        if not os.path.exists(folder_path):
            print(f"⚠️  No existe: {folder_path}")
            continue
        
        print(f"\n📁 Procesando: {dog_folder}")
        
        for filename in os.listdir(folder_path):
            if filename.lower().endswith(('.webp', '.jpg', '.jpeg', '.png')):
                file_path = os.path.join(folder_path, filename)
                try:
                    orientation = get_image_orientation(file_path)
                    
                    if orientation and orientation in [3, 6, 8]:
                        print(f"   🔄 Rotando: {filename} (EXIF: {orientation})")
                        if rotate_image_by_exif(file_path):
                            total_fixed += 1
                            print(f"   ✅ Corregida")
                        else:
                            print(f"   ❌ Error al corregir")
                            errors += 1
                except Exception as e:
                    print(f"   ⚠️  Error procesando {filename}: {str(e)[:50]}")
                    errors += 1
    
    print(f"\n✨ Total de imágenes corregidas: {total_fixed}")
    if errors > 0:
        print(f"⚠️  Errores durante el proceso: {errors}")

if __name__ == "__main__":
    base_dir = r"c:\Users\tomokisan\Desktop\sinucan\img"
    
    if not os.path.exists(base_dir):
        print(f"Error: La carpeta {base_dir} no existe")
        sys.exit(1)
    
    print("🐾 Iniciando corrección de rotación EXIF...")
    process_dog_folders(base_dir)
    print("\n✅ ¡Proceso completado!")
