import { motion } from 'framer-motion'
import { MessageCircle, MapPin, Clock } from 'lucide-react'

export default function Contact() {
  return (
    <section className="contact" id="contacto">
      <div className="contact__bg">
        <img
          src="/contacto.jpg"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div className="contact__veil" />
      </div>

      <motion.div
        className="container contact__inner"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">Cita privada</p>
        <h2 className="section-title">
          Tu historia merece <em>una pieza única</em>
        </h2>
        <p className="contact__sub">
          Agenda una asesoría personalizada en nuestro atelier o por videollamada.
          Sin costo, sin compromiso.
        </p>

        <motion.a
          href="https://wa.me/573001112233?text=Hola,%20quiero%20agendar%20una%20cita%20en%20AURUM"
          target="_blank"
          rel="noreferrer"
          className="btn-gold contact__whatsapp"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <MessageCircle size={18} />
          Escribir por WhatsApp
        </motion.a>

        <div className="contact__meta">
          <span>
            <MapPin size={15} /> Cra. 15 #8-40, Pereira
          </span>
          <span>
            <Clock size={15} /> Lun – Sáb · 10am a 7pm
          </span>
        </div>
      </motion.div>
    </section>
  )
}
