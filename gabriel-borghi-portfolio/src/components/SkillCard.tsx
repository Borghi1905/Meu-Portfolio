import { motion } from 'framer-motion'

type SkillCardProps = {
  title: string
  index: number
}

function SkillCard({ title, index }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: 'easeOut' }}
      whileHover={{
        rotateX: -6,
        rotateY: 6,
        y: -8,
        scale: 1.02,
      }}
      className="glass-panel animated-border pulse-glow group relative rounded-3xl p-6"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-glow-purple/8 via-transparent to-neon-purple/10 opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="relative z-10">
        <div className="mb-8 h-12 w-12 rounded-2xl border border-glow-purple/25 bg-white/5 shadow-[0_0_20px_rgba(123,47,255,0.18)]" />

        <h3 className="text-xl font-semibold text-white">{title}</h3>

        <p className="mt-3 text-sm leading-6 text-white/60">
          Base técnica refinada, aplicação prática e evolução contínua com foco em qualidade, estrutura e performance.
        </p>
      </div>
    </motion.div>
  )
}

export default SkillCard
