import AnimatedBackground from './components/AnimatedBackground.tsx'
import Hero from './sections/Hero.tsx'
import About from './sections/About.tsx'
import Skills from './sections/Skills.tsx'
import Projects from './sections/Projects.tsx'
import Journey from './sections/Journey.tsx'
import Contact from './sections/Contact.tsx'
import Footer from './sections/Footer.tsx'
import { useSmoothScroll } from './hooks/useSmoothScroll.ts'

function App() {
  useSmoothScroll()

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-absolute-black text-white selection:bg-neon-purple/30 selection:text-white">
      <AnimatedBackground />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
