# 🚀 UPLOAD RÁPIDO - SINUCAN

## Archivos para Subir a Hosting

```
COPIAR ESTOS ARCHIVOS AL SERVIDOR:

📂 RAIZ (/)
├── index.html                 ✅ Principal
├── .htaccess                  ✅ Configuración servidor
├── manifest.json              ✅ PWA
└── sw.js                      ✅ Service Worker

📂 css/
└── styles.css                 ✅ Estilos

📂 js/
├── main.js                    ✅ Lógica principal
├── galleryData.js             ✅ Galería dinámica
└── performance.js             ✅ Optimizaciones

📂 img/
├── banner_1.webp              ✅
├── banner_2.webp              ✅
├── banner_3.webp              ✅
├── banner_4.webp              ✅
├── banner_5.webp              ✅
├── sinucan_food.webp          ✅
├── gallery_dogs.webp          ✅
├── gallery_dog_1.webp         ✅
└── [perros]/                  ✅ (todas las carpetas con fotos WebP)
    ├── alis\ y\ teo/
    ├── arad/
    ├── aurora/
    ├── balu/
    ├── bambi\ y\ petunia/
    ├── blue/
    ├── bruno/
    ├── edy/
    ├── jacob/
    ├── luna/
    ├── Lupe/
    ├── makena/
    ├── nala/
    ├── ozy/
    ├── peache\ y\ kiara/
    ├── skype/
    ├── thor/
    ├── toto/
    └── zymba/
```

## Método 1: Via FTP (Más Fácil)

```
1. Abrir FileZilla o similar
2. Conectar con datos de hosting:
   - Host: (ask your provider)
   - User: (tu usuario FTP)
   - Pass: (tu contraseña)
   - Puerto: 21 (o el que te indiquen)

3. Navegar a /public_html/ o /www/

4. Arrastrar y soltar carpetas:
   - css/
   - js/
   - img/
   - index.html
   - .htaccess
   - manifest.json
   - sw.js

5. Esperar a que termine
```

## Método 2: Via Git (Recomendado)

```bash
cd c:\Users\tomokisan\Desktop\sinucan

git init
git add .
git commit -m "Versión producción - 12/05/2026"
git remote add origin https://github.com/TU_USUARIO/sinucan.git
git push -u origin main

# En el servidor:
git clone https://github.com/TU_USUARIO/sinucan.git /public_html/
```

## Método 3: Via SSH (Terminal)

```bash
# En tu computadora:
scp -r . usuario@servidor.com:/public_html/

# Luego via SSH:
ssh usuario@servidor.com
cd /public_html
chmod 755 .
```

## Verificación Post-Upload

Visita tu dominio y verifica:

```
✅ Página carga completamente
✅ Imágenes visibles (preferiblemente WebP)
✅ Banner con slider funcionando
✅ Galería de perros cargando
✅ Botones WhatsApp funcionales
✅ Responsive en móvil
✅ Sin errores en console (F12)
```

## Troubleshooting

### Imágenes no cargan
- Verificar permisos de carpeta `img/` (755)
- Verificar rutas relativas en HTML (img/nombre/)

### Formulario no envía
- Verificar URL de WhatsApp en index.html
- Probar en navegador diferentes

### PWA no instala
- Verificar manifest.json accesible
- Verificar HTTPS configurado
- Verificar sw.js registrado

### Performance lento
- Verificar gzip activado en .htaccess
- Verificar cache headers configurados
- Ejecutar Lighthouse audit

---

**¡La página está lista!** 🎉
Sube los archivos y disfruta de tu sitio profesional.
