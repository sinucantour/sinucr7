#!/usr/bin/env python3
import os
from pathlib import Path
from PIL import Image

IMG_DIR = Path(__file__).parent / "img"
QUALITY = 82

for folder in IMG_DIR.iterdir():
    if not folder.is_dir():
        continue
    for file in folder.glob("*.jpg"):
        try:
            img = Image.open(file)
            if img.mode != "RGB":
                img = img.convert("RGB")
            img.save(file.with_suffix(".webp"), "WEBP", quality=QUALITY, method=3)
        except:
            pass
    for file in folder.glob("*.jpeg"):
        try:
            img = Image.open(file)
            if img.mode != "RGB":
                img = img.convert("RGB")
            img.save(file.with_suffix(".webp"), "WEBP", quality=QUALITY, method=3)
        except:
            pass

print("✅ Optimización completada!")
