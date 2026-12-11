# trazo® — Marketing con intención

Landing page para un estudio de marketing independiente. Proyecto estático construido con **HTML**, **CSS** y **JavaScript vanilla**, sin framework ni proceso de compilación.

> Marca, textos, clientes y datos de contacto son ficticios y se usan como demostración.

---

## Cómo verlo

Se puede ver desde `https://lucasdvillegas.github.io/marketing-landing/`

---

## Características

- Diseño editorial con paleta azul acero, hueso y lima.
- Tipografías **Manrope**, **Instrument Serif** e **IBM Plex Mono**.
- Header fijo con progreso de lectura, cambio de fondo al hacer scroll y navegación activa según la sección.
- Menú móvil a pantalla completa con focus trap, `inert`, cierre con `Esc` y restauración de foco.
- Hero con orbe animado, líneas que aparecen, insignia circular giratoria y botones magnéticos.
- Franja de clientes, sección de estudio con tres métricas animadas (count-up) y marquesina.
- Tres servicios con fotografía, etiquetas y CTA que preselecciona el servicio en el formulario.
- Sección de método en tres pasos y testimonio con métricas de resultado.
- Formulario de contacto con validación en cliente, campo honeypot y estado de éxito enfocable.
- Animaciones de aparición al hacer scroll con `IntersectionObserver`, respetando `prefers-reduced-motion`.
- Enlace «saltar al contenido», landmarks, foco visible y etiquetas ARIA.
- Imágenes locales en JPG + WebP con `<picture>`, `loading="lazy"` y dimensiones declaradas.
- Metadatos Open Graph/Twitter, JSON-LD (`ProfessionalService`), canonical, `robots.txt` y `sitemap.xml`.

---

## Estructura

```
marketing-landing/
├── index.html              # Página completa (secciones, metadatos y JSON-LD)
├── robots.txt              # Indexación para producción
├── sitemap.xml             # Sitemap de una sola página
└── assets/
    ├── css/
    │   └── styles.css      # Sistema de diseño, componentes, animaciones y responsive
    ├── js/
    │   └── main.js         # Header, menú, reveals, contadores, formulario y botones magnéticos
    └── img/
        ├── strategy.jpg
        ├── strategy.webp
        ├── content.jpg
        ├── content.webp
        ├── performance.jpg
        ├── performance.webp
        ├── portrait.jpg
        ├── portrait.webp
        ├── favicon.svg
        └── CREDITS.md      # Créditos y origen de las fotografías
```

---

## Antes de publicar

- El formulario es **solo front-end**: no envía datos. Conéctalo a un endpoint, CRM o servicio de email.
- Sustituye las fotografías de Unsplash y los logotipos de clientes por material propio (ver `assets/img/CREDITS.md`).
- Actualiza la URL canónica, las etiquetas `og:url`/`og:image` y el `sitemap.xml` si el dominio final no es `trazo.studio`.
