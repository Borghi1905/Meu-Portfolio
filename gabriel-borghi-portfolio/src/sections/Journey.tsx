import { motion } from 'framer-motion'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import { timelineItems } from '../data/timeline'

function Journey() {
  return (
    <section id="journey" data-animate-section className="relative py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Evolução"
          title="Jornada"
          description="Uma timeline construída por estudo, experimentação prática e visão de crescimento a longo prazo."
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-glow-purple/10 via-glow-purple/70 to-transparent md:left-1/2" />

          <div className="space-y-10">
            {timelineItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                className={`relative md:flex ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
              >
                <div className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-glow-purple shadow-[0_0_20px_rgba(176,77,255,0.9)] md:left-1/2" />

                <div className="pl-12 md:w-[calc(50%-2rem)] md:pl-0">
                  <div className="glass-panel neon-border rounded-3xl p-6 md:p-8">
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/66 md:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="section-divider mt-16" />
      </Container>
    </section>
  )
}

export default Journey
