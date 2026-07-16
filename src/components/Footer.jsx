const Instagram = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const Facebook = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="nav__logo">
            AURUM<span>·</span>
          </span>
          <p>Joyería fina hecha a mano en Colombia.</p>
        </div>

        <div className="footer__links">
          <a href="#colecciones">Colecciones</a>
          <a href="#atelier">Atelier</a>
          <a href="#contacto">Contacto</a>
        </div>

        <div className="footer__social">
          <a href="#" aria-label="Instagram">
            <Instagram size={18} />
          </a>
          <a href="#" aria-label="Facebook">
            <Facebook size={18} />
          </a>
        </div>
      </div>
      <div className="container footer__legal">
        <span>© {new Date().getFullYear()} AURUM Joyería. Todos los derechos reservados.</span>
        <span>Sitio diseñado por tu agencia ✦</span>
      </div>
    </footer>
  )
}
