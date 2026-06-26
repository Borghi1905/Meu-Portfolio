import { motion } from 'framer-motion'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
}

function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="mb-14 max-w-3xl"
    >
      {eyebrow && (
        <span className="mb-4 inline-block rounded-full border border-glow-purple/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.32em] text-glow-purple">
          {eyebrow}
        </span>
      )}

      <h2 className="glow-text text-3xl font-semibold tracking-tight text-white md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-7 text-white/68 md:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  )
}

export default SectionHeading
