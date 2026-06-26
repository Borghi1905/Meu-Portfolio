export type Project = {
  id: number
  name: string
  description: string
  technologies: string[]
  image: string
  link: string
}

export const projects: Project[] = [
  {
    id: 1,
    name: 'Portal Acadêmico Vision',
    description:
      'Plataforma com interface sofisticada para gerenciamento acadêmico, dashboards e fluxos digitais com foco em organização e clareza visual.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'SQL'],
    image:
      '[images.unsplash.com](https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80)',
    link: '#',
  },
  {
    id: 2,
    name: 'Cyber Data Dashboard',
    description:
      'Painel analítico com visual futurista para monitoramento de métricas, performance e inteligência operacional em tempo real.',
    technologies: ['React', 'Charts', 'UI/UX', 'Banco de Dados'],
    image:
      '[images.unsplash.com](https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80)',
    link: '#',
  },
  {
    id: 3,
    name: 'Network Lab Interface',
    description:
      'Projeto visual para simulação e apresentação de estruturas de redes, com foco em clareza técnica e experiência interativa.',
    technologies: ['Desenvolvimento Web', 'Redes', 'UML', 'TypeScript'],
    image:
      '[images.unsplash.com](https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80)',
    link: '#',
  },
]
