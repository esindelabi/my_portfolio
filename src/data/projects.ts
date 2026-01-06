export interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  image: string
  github: string
  demo: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Projet E-commerce Fantaisie',
    description: 'Création d\'une interface utilisateur élégante pour une boutique en ligne. Design moderne et responsive avec une expérience utilisateur optimale.',
    technologies: ['React', 'CSS'],
    image: '/img/p2.png',
    github: '#',
    demo: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'Épopée des rois',
    description: 'Jeu vidéo en cours de développement. Un aventure épique dans un monde médiéval fantastique.',
    technologies: ['Rust'],
    image: '/img/p1.png',
    github: '#',
    demo: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'Certifications FreeCodeCamp',
    description: 'Attestations de complétion des parcours Web Design Responsif et Algorithmes JavaScript. Preuves de compétences en développement web.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: '/img/cert.png',
    github: 'https://www.freecodecamp.org/mondukpe_sounton',
    demo: '#',
  },
  {
    id: 4,
    title: 'TodoApp',
    description: 'Une application pour gérer plus aisément vos tâches quotidiennes. Interface simple et intuitive avec toutes les fonctionnalités nécessaires.',
    technologies: ['React'],
    image: '/img/p3.png',
    github: 'https://github.com/esindelabi/todoapp',
    demo: '#',
  },
]

export const getFeaturedProjects = () => {
  return projects.filter(project => project.featured)
}

export const getProjectById = (id: number) => {
  return projects.find(project => project.id === id)
}

export const getProjectsByTechnology = (technology: string) => {
  return projects.filter(project =>
    project.technologies.includes(technology)
  )
}