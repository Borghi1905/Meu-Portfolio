import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import SkillCard from '../components/SkillCard'

const skills = ['Java', 'SQL', 'Desenvolvimento Web', 'UML', 'Banco de Dados', 'Redes', 'UI/UX']

function Skills() {
  return (
    <section id="skills" data-animate-section className="relative py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Especialidades"
          title="Habilidades"
          description="Competências técnicas apresentadas em uma linguagem visual premium, com profundidade, brilho e sofisticação."
        />

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {skills.map((skill, index) => (
            <SkillCard key={skill} title={skill} index={index} />
          ))}
        </div>

        <div className="section-divider mt-16" />
      </Container>
    </section>
  )
}

export default Skills
