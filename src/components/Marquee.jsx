import { motion } from 'framer-motion'

const words = [
  'Oro 18K',
  'Diamantes certificados GIA',
  'Hecho a mano',
  'Diseño exclusivo',
  'Garantía de por vida',
]

export default function Marquee() {
  const row = [...words, ...words, ...words]
  return (
    <div className="marquee" aria-hidden="true">
      <motion.div
        className="marquee__track"
        animate={{ x: ['0%', '-33.333%'] }}
        transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
      >
        {row.map((w, i) => (
          <span key={i} className="marquee__item">
            {w} <em>✦</em>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
