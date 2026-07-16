# AURUM — Cómo se hizo esta página

Landing page de joyería de lujo estilo Apple/Cartier: React + Vite + Framer Motion, con todos los assets visuales generados por IA (cero fotos de stock).

## Stack

- **React 18 + Vite** — SPA, build de producción ~350KB JS (112KB gzip)
- **Framer Motion** — todas las animaciones (scroll-driven, stagger, springs)
- **Lucide React** — iconografía SVG (nunca emojis como iconos)
- **CSS puro con design tokens** — sin Tailwind, variables en `:root`

## Pipeline de assets con IA

Este fue el proceso completo, paso a paso:

### 1. Fotos del anillo (Higgsfield MCP)
Se generaron 2 fotos del anillo insignia con el modelo `nano_banana_2`:
- `ring-refs/ring_front.png` (vista frontal)
- `ring-refs/ring_profile.png` (vista de perfil)

Prompt clave: producto de lujo, oro 18K, diamante talla brillante, fondo carbón oscuro, un solo spotlight dorado cálido, macro cinematográfico.

### 2. Video de rotación (Google Flow / Veo 3.1)
Con las 2 fotos como frame inicial y final, se generó un video de 8 segundos
de interpolación en **Google Flow** (labs.google, cuenta PRO, 10 créditos):
- Opción usada: "Veo 3.1 – Lite (8s Interpolation)"
- Resultado: `ring-refs/flow-video/*.mp4` → copiado a `public/hero-ring.mp4`

### 3. Frames para animación por scroll (ffmpeg)
El video se cortó en 96 fotogramas JPG:

```bash
ffmpeg -i hero-ring.mp4 -vf "fps=12,scale=1920:-2" -q:v 3 public/frames/frame_%03d.jpg
```

`RingSequence.jsx` los precarga y los dibuja en un `<canvas>` según el progreso
de scroll (`useScroll` + `useTransform` de Framer Motion) — el efecto de
"producto que rota al hacer scroll" estilo página de AirPods.

### 4. Fotos de secciones (Higgsfield `soul_2`)
Las 6 fotos restantes se generaron con el modelo `soul_2` (0.12 créditos c/u,
funciona en plan gratuito, calidad 2K editorial):
- `public/collections/{anillos,collares,aretes,pulseras}.jpg`
- `public/atelier.jpg` (orfebre trabajando)
- `public/contacto.jpg` (modelo con collar, fondo de la sección contacto)

Truco de consistencia: **usar el mismo bloque de estilo en todos los prompts**
("dark charcoal matte surface, deep black background, single warm golden
spotlight, cinematic macro photography") para que parezcan una sola sesión de fotos.

### 5. Optimización
Todo convertido a JPG comprimido con ffmpeg (`-q:v 3`, escala 900-1920px).
Cada foto pesa 50-80KB. Originales 2K en `ring-refs/` como respaldo.

## Design system (skill ui-ux-pro-max)

El diseño sigue el sistema persistido en `design-system/aurum/MASTER.md`,
generado con la skill **ui-ux-pro-max** (dials: variance 4, motion 8, density 3):

- **Estilo:** Modern Dark cinematográfico — fondo #0a0a0a, dorado #c9a962
- **Tipografía:** Cormorant Garamond (serif display) + Inter (sans) — par clásico de joyería
- **Contraste:** dorado ajustado para WCAG 4.5:1 sobre negro
- **Motion:** easing `cubic-bezier(0.22, 1, 0.36, 1)` (expo-out) en todo el sitio

Detalles premium implementados:
- Reveal del titular palabra por palabra con rotación 3D y máscaras (estilo SplitText, sin plugins pagos)
- Shimmer dorado animado en las cursivas del hero
- Barra de progreso de scroll dorada con física de resorte
- Film grain + viñeta (SVG feTurbulence en data-URI, `mix-blend-mode: overlay`)
- Glow dorado ambiental animado sobre el video del hero
- Sheen de luz en hover sobre cards y botón dorado
- Touch targets de 44px, `:focus-visible`, `prefers-reduced-motion`, `aria-expanded`

## Correr el proyecto

```bash
npm install
npm run dev      # localhost:5173
npm run build    # genera dist/ listo para Vercel/Netlify
```

## Cómo mejorarla usando Higgsfield

Ideas concretas, ordenadas por impacto (varias necesitan plan de pago de Higgsfield):

1. **Video por colección** — con `generate_video` (modelos cinematográficos con
   `start_image`/`end_image`), un mini-loop de 3-5s por card de colección que se
   reproduce en hover. Mismo truco del hero, aplicado a las 4 categorías.

2. **Upscale 4K** — `upscale_image` sobre las 6 fotos actuales para pantallas
   retina/4K, y `upscale_video` sobre `hero-ring.mp4` (hoy está en 1080p).

3. **Anillo 3D interactivo** — `generate_3d` convierte la foto del anillo en un
   mesh GLB; con `<model-viewer>` o Three.js el cliente podría rotarlo con el
   dedo en la sección "La Pieza". Nivel configurador de producto.

4. **Más piezas por colección** — `soul_2` es barato (0.12 créditos): generar
   3-4 fotos por categoría y montar un carrusel o lightbox por colección.

5. **Campaña con modelo consistente** — entrenar un **Soul** (5-20 fotos, ~10 min)
   para tener una modelo recurrente en todas las fotos editoriales (hero,
   contacto, testimonios) — coherencia de marca real.

6. **Video UGC/testimonial** — los workflows de Higgsfield (`get_workflow_instructions`)
   incluyen videos tipo talking-head/UGC: un testimonio en video para la
   sección de clientes.

7. **Audio ambiental** — `generate_audio` para un loop sutil de ambiente de
   atelier (martilleo lejano, fuego) activable con un botón de sonido.

8. **Fondo sin distracciones** — `remove_background` sobre las fotos de producto
   para montarlas sobre gradientes CSS y animar la pieza por separado del fondo.

## Gotchas aprendidos (para no repetir dolor)

- **Higgsfield MCP:** todos los argumentos van dentro de `params`; las referencias
  de media son `media_id` o `job_id`, nunca URLs crudas.
- **Plan free de Higgsfield:** 1 job concurrente, `nano_banana` bloqueado
  (requiere plan Basic), `soul_2` sí funciona.
- **Red:** si el ISP resetea conexiones al CDN de Higgsfield (curl exit 35),
  Chrome sí conecta (ECH) — descargar vía navegador.
- **Espacios en reveals por palabra:** el espacio debe ir *fuera* del span con
  `overflow: hidden`, o el navegador lo recorta.
- **Vite:** correr `npm run dev` desde `joyeria/`, no desde la carpeta padre.
