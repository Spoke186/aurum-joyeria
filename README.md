# AURUM · Joyería Fina — Sitio demo

Landing page premium para joyería, construida con **React + Vite + Framer Motion**.
Diseñada como pieza de portafolio para venta de servicios web.

## Correr el proyecto

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de producción en /dist
```

## Secciones

| Sección | Componente | Animación |
|---|---|---|
| Hero | `Hero.jsx` | Stagger reveal + parallax de fondo |
| Marquee | `Marquee.jsx` | Cinta infinita |
| La Pieza | `RingSequence.jsx` | **Secuencia de frames controlada por scroll (estilo Apple)** |
| Colecciones | `Collections.jsx` | Cards con reveal escalonado y hover zoom |
| Atelier | `Craft.jsx` | Parallax + contadores animados |
| Testimonios | `Testimonials.jsx` | Carrusel auto con AnimatePresence |
| Contacto | `Contact.jsx` | CTA WhatsApp |

## Cómo activar la animación de frames (RingSequence)

1. **Google Flow**: genera un video corto (3–5 s) con 2 imágenes del anillo
   (ej: primer frame de frente, último frame de perfil → Flow interpola la rotación).
2. **ezgif.com → Video to JPG**: sube el video, configura **30 FPS**,
   y descarga todos los fotogramas como `.zip`.
3. Extrae el zip en `public/frames/`.
4. En `src/components/RingSequence.jsx` ajusta:
   ```js
   const FRAME_COUNT = 90 // número real de frames
   const frameSrc = (i) => `/frames/frame_${String(i + 1).padStart(3, '0')}.jpg`
   // ajusta el patrón al nombre real de los archivos del zip
   ```
5. Listo: al hacer scroll en la sección "La Pieza", el video se reproduce
   frame a frame controlado por el scroll.

> Si no hay frames en `public/frames/`, la sección muestra automáticamente
> una imagen de respaldo con animación de zoom.

## Personalización rápida

- **Colores**: variables CSS en `src/index.css` (`--gold`, `--bg`, etc.)
- **WhatsApp**: número en `src/components/Contact.jsx` (`wa.me/57...`)
- **Precios y textos**: arrays al inicio de cada componente
