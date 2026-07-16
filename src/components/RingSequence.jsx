import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'

// Secuencia de fotogramas controlada por scroll (estilo Apple).
// Coloca los frames exportados de ezgif en /public/frames/
// y ajusta FRAME_COUNT y frameSrc() al nombre real de los archivos.
const FRAME_COUNT = 96
const frameSrc = (i) => `/frames/frame_${String(i + 1).padStart(3, '0')}.jpg`

export default function RingSequence() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const imagesRef = useRef([])
  const [ready, setReady] = useState(false)
  const [fallback, setFallback] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1])
  const captionOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])

  useEffect(() => {
    let cancelled = false
    const probe = new Image()
    probe.src = frameSrc(0)
    probe.onload = () => {
      if (cancelled) return
      const imgs = []
      let loaded = 0
      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image()
        img.src = frameSrc(i)
        img.onload = () => {
          loaded++
          if (loaded === FRAME_COUNT && !cancelled) setReady(true)
        }
        imgs.push(img)
      }
      imagesRef.current = imgs
    }
    probe.onerror = () => {
      if (!cancelled) setFallback(true)
    }
    return () => {
      cancelled = true
    }
  }, [])

  const draw = (index) => {
    const canvas = canvasRef.current
    const img = imagesRef.current[Math.round(index)]
    if (!canvas || !img || !img.complete) return
    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (canvas.width !== w * dpr) {
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.scale(dpr, dpr)
    }
    // cover fit
    const scale = Math.max(w / img.width, h / img.height)
    const dw = img.width * scale
    const dh = img.height * scale
    ctx.clearRect(0, 0, w, h)
    ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh)
  }

  useMotionValueEvent(frameIndex, 'change', (v) => {
    if (ready) requestAnimationFrame(() => draw(v))
  })

  useEffect(() => {
    if (ready) draw(0)
  }, [ready])

  return (
    <section
      className="sequence"
      id="la-pieza"
      ref={sectionRef}
      style={fallback ? { height: '100vh' } : undefined}
    >
      <div className="sequence__sticky">
        {!fallback ? (
          <canvas ref={canvasRef} className="sequence__canvas" />
        ) : (
          <motion.div
            className="sequence__fallback"
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src="/ring-front.jpg" alt="Anillo Aurum en detalle" />
          </motion.div>
        )}

        <motion.div className="sequence__caption" style={{ opacity: captionOpacity }}>
          <p className="eyebrow">La pieza insignia</p>
          <h2 className="section-title">
            Solitario <em>Aurum Nº1</em>
          </h2>
          <p className="sequence__text">
            Diamante central de 1.2 quilates, talla brillante, engastado a mano
            sobre oro amarillo de 18K. Cada ángulo cuenta una historia.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
