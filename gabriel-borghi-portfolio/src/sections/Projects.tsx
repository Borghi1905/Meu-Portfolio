import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import { projects } from '../data/projects'

function Projects() {
  return (
    <section id="projects" data-animate-section className="relative py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Portfólio"
          title="Projetos"
          description="Projetos apresentados com estética sofisticada, profundidade visual e presença cinematográfica."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              whileHover={{ y: -10, rotateX: -4, rotateY: 3 }}
              className="glass-panel animated-border group overflow-hidden rounded-3xl"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-absolute-black via-absolute-black/20 to-transparent" />
                <div className="absolute inset-0 bg-glow-purple/0 transition duration-500 group-hover:bg-glow-purple/8" />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-white">{project.name}</h3>

                <p className="mt-4 text-sm leading-7 text-white/64">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-glow-purple/20 bg-white/5 px-3 py-1 text-xs text-glow-purple"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-glow-purple"
                >
                  Visualizar
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="section-divider mt-16" />
      </Container>
    </section>
  )
}

export default Projects
