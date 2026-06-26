import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { useMousePosition } from '../hooks/useMousePosition'

function ParticleField() {
  const mouse = useMousePosition()

  const particles = useMemo(
    () =>
      Array.from({ length: 26 }).map((_, index) => ({
        id: index,
        size: Math.random() * 4 + 2,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: Math.random() * 6 + 6,
      })),
    [],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-glow-purple/70 blur-[1px]"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            boxShadow: '0 0 12px rgba(176,77,255,0.45)',
          }}
          animate={{
            x: mouse.x * 22,
            y: mouse.y * 22,
            opacity: [0.35, 1, 0.35],
            scale: [1, 1.4, 1],
          }}
          transition={{
            x: { type: 'spring', stiffness: 40, damping: 20 },
            y: { type: 'spring', stiffness: 40, damping: 20 },
            opacity: {
              duration: particle.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            },
            scale: {
              duration: particle.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        />
      ))}
    </div>
  )
}

export default ParticleField
