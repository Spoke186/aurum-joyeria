import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowDown } from 'lucide-react'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.3 } },
}

const item = {
  hidden: { y: 60, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
}

const word = {
  hidden: { y: '110%', rotateX: -45, opacity: 0 },
  show: {
    y: '0%',
    rotateX: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
}

// Reveal por palabra estilo SplitText (cada palabra sube y rota desde su máscara)
function SplitWords({ text, italic = false }) {
  return text.split(' ').map((w, i) => (
    <span key={i}>
      <span className="split-mask">
        <motion.span className={`split-word${italic ? ' split-word--gold' : ''}`} variants={word}>
          {w}
        </motion.span>
      </span>{' '}
    </span>
  ))
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section className="hero" ref={ref}>
      <motion.div className="hero__bg" style={{ y: imgY }}>
        <video
          src="/hero-ring.mp4"
          poster="/ring-front.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="hero__veil" />
        <div className="hero__glow" aria-hidden="true" />
      </motion.div>

      <motion.div
        className="container hero__content"
        style={{ opacity: textOpacity }}
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p className="eyebrow" variants={item}>
          Joyería fina · Hecha a mano
        </motion.p>
        <motion.h1
          className="hero__title"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        >
          <SplitWords text="El lujo no se compra." />
          <br />
          <em>
            <SplitWords text="Se hereda." italic />
          </em>
        </motion.h1>
        <motion.p className="hero__sub" variants={item}>
          Piezas únicas en oro de 18 quilates y diamantes certificados,
          creadas por maestros orfebres para durar generaciones.
        </motion.p>
        <motion.div className="hero__actions" variants={item}>
          <a href="#colecciones" className="btn-gold">
            Ver colecciones
          </a>
          <a href="#contacto" className="btn-ghost">
            Diseño a medida
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#la-pieza"
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        aria-label="Bajar"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  )
}
