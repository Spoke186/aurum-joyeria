import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const pieces = [
  {
    name: 'Anillos de compromiso',
    desc: 'Solitarios y halos con diamantes certificados',
    price: 'Desde $4.800.000',
    img: '/collections/anillos.jpg',
    tall: true,
  },
  {
    name: 'Collares',
    desc: 'Cadenas y dijes en oro de 18 quilates',
    price: 'Desde $2.200.000',
    img: '/collections/collares.jpg',
  },
  {
    name: 'Aretes',
    desc: 'Topos y candongas con piedras preciosas',
    price: 'Desde $1.500.000',
    img: '/collections/aretes.jpg',
  },
  {
    name: 'Pulseras',
    desc: 'Tenis de diamantes y esclavas artesanales',
    price: 'Desde $3.100.000',
    img: '/collections/pulseras.jpg',
    tall: true,
  },
]

const reveal = {
  hidden: { y: 70, opacity: 0 },
  show: (i) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Collections() {
  return (
    <section className="collections" id="colecciones">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Colecciones</p>
          <h2 className="section-title">
            Cuatro formas de decir <em>para siempre</em>
          </h2>
        </motion.div>

        <div className="collections__grid">
          {pieces.map((p, i) => (
            <motion.a
              href="#contacto"
              key={p.name}
              className={`card ${p.tall ? 'card--tall' : ''}`}
              custom={i}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
            >
              <div className="card__media">
                <img src={p.img} alt={p.name} loading="lazy" decoding="async" />
                <span className="card__sheen" aria-hidden="true" />
              </div>
              <div className="card__body">
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                </div>
                <div className="card__foot">
                  <span className="card__price">{p.price}</span>
                  <span className="card__arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
