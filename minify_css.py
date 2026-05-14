"""
Script para minificar CSS
Requiere: pip install rcssmin (opcional, sino usa método básico)

Uso: python minify_css.py
"""

import os
import re

CSS_FILE = 'css/styles.css'
OUTPUT_FILE = 'css/styles.min.css'

def minify_css_basic(css_content):
    """Minificación básica de CSS sin dependencias"""
    # Remover comentarios
    css_content = re.sub(r'/\*[\s\S]*?\*/', '', css_content)
    
    # Remover espacios en blanco innecesarios
    css_content = re.sub(r'\s+', ' ', css_content)
    css_content = re.sub(r'\s*([{}:;,>+~])\s*', r'\1', css_content)
    
    # Remover espacios después de url()
    css_content = re.sub(r'url\(\s+', 'url(', css_content)
    css_content = re.sub(r'\s+\)', ')', css_content)
    
    # Remover punto y coma al final de los bloques
    css_content = re.sub(r';}', '}', css_content)
    
    # Remover espacios alrededor de valores hexadecimales
    css_content = re.sub(r':\s*(#[0-9a-f]{3,6})', r':\1', css_content, flags=re.IGNORECASE)
    
    return css_content.strip()

def minify_css():
    """Minificar el archivo CSS"""
    if not os.path.exists(CSS_FILE):
        print(f"ERROR: {CSS_FILE} no encontrado")
        return False
    
    with open(CSS_FILE, 'r', encoding='utf-8') as f:
        original_css = f.read()
    
    # Intentar con rcssmin si está disponible
    try:
        import rcssmin
        minified = rcssmin.cssminify(original_css)
        print("✓ Minificación con rcssmin")
    except ImportError:
        minified = minify_css_basic(original_css)
        print("✓ Minificación básica (instala rcssmin para mejor compresión)")
    
    # Guardar archivo minificado
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        f.write(minified)
    
    # Calcular ahorro
    original_size = len(original_css) / 1024
    minified_size = len(minified) / 1024
    savings = ((original_size - minified_size) / original_size) * 100
    
    print(f"\n✅ CSS Minificado")
    print(f"   Original: {original_size:.2f}KB")
    print(f"   Minificado: {minified_size:.2f}KB")
    print(f"   Ahorro: {savings:.1f}%")
    print(f"\n💡 Actualiza index.html para usar: <link rel=\"stylesheet\" href=\"css/styles.min.css\">")
    
    return True

if __name__ == "__main__":
    minify_css()
