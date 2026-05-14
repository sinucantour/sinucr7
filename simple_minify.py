#!/usr/bin/env python3
import re

css_file = 'css/styles.css'
output_file = 'css/styles.min.css'

with open(css_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Remover comentarios
content = re.sub(r'/\*[\s\S]*?\*/', '', content)
# Remover espacios
content = re.sub(r'\s+', ' ', content)
# Remover espacios alrededor de caracteres especiales
content = re.sub(r'\s*([{}:;,>+~])\s*', r'\1', content)

with open(output_file, 'w', encoding='utf-8') as f:
    f.write(content)

print(f"✅ CSS minificado: {len(content)} bytes")
