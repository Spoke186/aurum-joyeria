import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star } from 'lucide-react'

const quotes = [
  {
    text: 'El anillo de compromiso superó todo lo que imaginé. Mi esposa lloró al verlo, y yo también un poquito.',
    author: 'Andrés M.',
    detail: 'Solitario Aurum Nº1 · Pereira',
  },
  {
    text: 'Llevé el diseño de un collar que soñé y lo hicieron realidad, tal cual. Atención de otro nivel.',
    author: 'Valentina R.',
    detail: 'Collar a medida · Medellín',
  },
  {
    text: 'La herencia de mi abuela renació como una pieza moderna sin perder su alma. Eso no tiene precio.',
    author: 'Carolina G.',
    detail: 'Restauración y rediseño · Bogotá',
  },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % quotes.length), 6000)
    return () => clearInterval(t)
  }, [])

  const q = quotes[index]

  return (
    <section className="testimonials">
      <div className="container testimonials__inner">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Nuestros clientes
        </motion.p>

        <div className="testimonials__stage">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="testimonials__stars" aria-label="5 de 5 estrellas">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="testimonials__quote">“{q.text}”</p>
              <footer>
                <strong>{q.author}</strong>
                <span>{q.detail}</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="testimonials__dots">
          {quotes.map((_, i) => (
            <button
              key={i}
              className={i === index ? 'active' : ''}
              onClick={() => setIndex(i)}
              aria-label={`Testimonio ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
