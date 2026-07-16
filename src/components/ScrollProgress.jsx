import { motion, useScroll, useSpring } from 'framer-motion'

// Barra de progreso de lectura dorada (fija arriba, sobre el nav)
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 20, restDelta: 0.001 })

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}
