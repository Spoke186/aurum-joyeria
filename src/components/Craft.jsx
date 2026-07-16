import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView, animate } from 'framer-motion'
import { useEffect, useState } from 'react'

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, to])

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  )
}

export default function Craft() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section className="craft" id="atelier" ref={ref}>
      <div className="container craft__grid">
        <div className="craft__media">
          <motion.img
            style={{ y: imgY }}
            src="/atelier.jpg"
            alt="Orfebre trabajando una pieza"
            loading="lazy"
            decoding="async"
          />
        </div>

        <motion.div
          className="craft__text"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">El atelier</p>
          <h2 className="section-title">
            Manos que dominan <em>el fuego y el oro</em>
          </h2>
          <p className="craft__desc">
            Cada pieza nace de un boceto a lápiz y pasa por más de 40 horas de
            trabajo artesanal: fundición, forjado, engaste y pulido a espejo.
            Sin moldes industriales. Sin producción en serie.
          </p>

          <div className="craft__stats">
            <div>
              <strong>
                <Counter to={27} />
              </strong>
              <span>años de oficio</span>
            </div>
            <div>
              <strong>
                <Counter to={1400} suffix="+" />
              </strong>
              <span>piezas únicas</span>
            </div>
            <div>
              <strong>
                <Counter to={100} suffix="%" />
              </strong>
              <span>hecho a mano</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
