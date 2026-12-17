import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const TILT_SPRING = { stiffness: 260, damping: 22, mass: 0.5 }

export default function DesktopTiltCard({ children, className }) {
  const cardRef = useRef(null)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), TILT_SPRING)
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), TILT_SPRING)

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    el.style.setProperty('--x', `${x}px`)
    el.style.setProperty('--y', `${y}px`)

    mouseX.set(x / rect.width)
    mouseY.set(y / rect.height)
  }

  const handleMouseLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.012, y: -4 }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', willChange: 'transform' }}
      className={className}
    >
      {children}
    </motion.article>
  )
}
