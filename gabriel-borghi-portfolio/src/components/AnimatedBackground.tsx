import { motion } from 'framer-motion'

function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="grid-overlay absolute inset-0 opacity-40" />

      <motion.div
        className="purple-smoke left-[8%] top-[12%] h-52 w-52 md:h-72 md:w-72"
        animate={{ x: [0, 30, -10, 0], y: [0, -20, 20, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="purple-smoke right-[10%] top-[20%] h-64 w-64 md:h-96 md:w-96"
        animate={{ x: [0, -40, 10, 0], y: [0, 25, -25, 0], scale: [1, 0.92, 1.06, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="purple-smoke bottom-[8%] left-[35%] h-72 w-72 md:h-[28rem] md:w-[28rem]"
        animate={{ x: [0, 20, -20, 0], y: [0, -30, 10, 0], scale: [1, 1.04, 0.95, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02),transparent_60%)]" />
    </div>
  )
}

export default AnimatedBackground
