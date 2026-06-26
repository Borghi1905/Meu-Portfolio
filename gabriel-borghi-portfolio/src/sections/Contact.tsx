import { motion } from 'framer-motion'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import { NeonButton } from '../components/NeonButton'

function Contact() {
  return (
    <section id="contact" data-animate-section className="relative py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Conexão"
          title="Contato"
          description="Uma área minimalista, refinada e alinhada à identidade premium do portfólio."
        />

        <motion.form
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="glass-panel neon-border mx-auto max-w-3xl rounded-3xl p-6 md:p-8"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-white/68">
                Nome
              </label>
              <input
                id="name"
                type="text"
                placeholder="Seu nome"
                className="w-full rounded-2xl border border-glow-purple/20 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-glow-purple/70 focus:bg-white/8 focus:shadow-[0_0_20px_rgba(123,47,255,0.15)]"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-white/68">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="seuemail@exemplo.com"
                className="w-full rounded-2xl border border-glow-purple/20 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-glow-purple/70 focus:bg-white/8 focus:shadow-[0_0_20px_rgba(123,47,255,0.15)]"
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="message" className="mb-2 block text-sm text-white/68">
              Mensagem
            </label>
            <textarea
              id="message"
              rows={6}
              placeholder="Escreva sua mensagem"
              className="w-full rounded-2xl border border-glow-purple/20 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-glow-purple/70 focus:bg-white/8 focus:shadow-[0_0_20px_rgba(123,47,255,0.15)]"
            />
          </div>

          <div className="mt-6">
            <NeonButton type="submit">Enviar Mensagem</NeonButton>
          </div>
        </motion.form>
      </Container>
    </section>
  )
}

export default Contact
