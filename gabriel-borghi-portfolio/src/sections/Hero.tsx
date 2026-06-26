import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import Container from '../components/Container'
import ParticleField from '../components/ParticleField'
import {  NeonLink } from '../components/NeonButton'
import oniMask from '../assets/oni-mask.svg'
import { useMousePosition } from '../hooks/useMousePosition'


function Hero() {
  const mouse = useMousePosition()

  return (
    <section
      id="hero"
      data-animate-section
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <ParticleField />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />

      <motion.div
       className="oni-shadow absolute -right-24 top-1/2 hidden w-[42rem] -translate-y-1/2 opacity-90 md:block lg:w-[54rem] scale-x-[-1]"
        animate={{
          x: mouse.x * 24,
          y: mouse.y * 24,
          rotate: mouse.x * 3,
        }}
        transition={{ type: 'spring', stiffness: 40, damping: 18 }}
      >
        <img
          src={oniMask}
          alt="Dragão"
          className="float-slow select-none opacity-90"
        />
      </motion.div>

      <div className="absolute right-[-10%] top-[15%] h-64 w-64 rounded-full bg-glow-purple/12 blur-[100px] md:h-[28rem] md:w-[28rem]" />

      <div className="absolute left-[5%] top-[20%] h-36 w-36 rounded-full bg-neon-purple/10 blur-[90px] md:h-56 md:w-56" />

      <Container className="relative z-10">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex rounded-full border border-glow-purple/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.34em] text-glow-purple"
          >
            Japanese Cyberpunk Portfolio
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="glow-text text-5xl font-semibold tracking-tight text-white md:text-7xl"
          >
            Gabriel Borghi
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22 }}
            className="mt-6 text-lg font-medium tracking-[0.16em] text-white/78 md:text-xl"
          >
            Desenvolvedor • Tecnologia • Inovação
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.34 }}
            className="mt-6 max-w-2xl text-base leading-8 text-white/66 md:text-lg"
          >
            Transformando ideias em experiências digitais através de
            tecnologia, design e criatividade.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.46 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <NeonLink href="#projects" variant="primary">
              <span className="mr-2">Ver Projetos</span>
              <ArrowRight size={18} />
            </NeonLink>

            <NeonLink href="#contact" variant="secondary">
              <span className="mr-2">Entrar em Contato</span>
              <Mail size={18} />
            </NeonLink>
          </motion.div>
        </div>
      </Container>
    <div className="absolute bottom-0 left-0 z-30 h-px w-full bg-neon-purple" />
    <div className="absolute bottom-0 left-0 z-20 h-4 w-full bg-neon-purple/20 blur-md" />



    </section>
  )
}

export default Hero