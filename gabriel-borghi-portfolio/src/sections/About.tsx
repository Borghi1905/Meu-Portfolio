import { motion } from 'framer-motion'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'

function About() {
  return (
    <section id="about" data-animate-section className="relative py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Identidade"
          title="Sobre Mim"
          description="Uma trajetória guiada por curiosidade, disciplina e vontade de transformar conhecimento em soluções digitais marcantes."
        />

        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="glass-panel neon-border rounded-3xl p-8"
          >
            <p className="text-base leading-8 text-white/72 md:text-lg">
              Gabriel Borghi é estudante de tecnologia e desenvolvedor apaixonado por inovação, construção de interfaces e resolução de problemas.
              Seu foco está em unir visão criativa, lógica estruturada e atenção aos detalhes para criar experiências digitais com identidade forte e execução refinada.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="glass-panel neon-border rounded-3xl p-8"
          >
            <p className="text-base leading-8 text-white/72 md:text-lg">
              Entre tecnologia, design e evolução constante, sua jornada é construída com ambição, estudo contínuo e busca por excelência.
              Cada projeto representa não apenas desenvolvimento técnico, mas também uma forma de expressar inteligência visual, organização e propósito.
            </p>
          </motion.div>
        </div>

        <div className="section-divider mt-16" />
      </Container>
    </section>
  )
}

export default About
