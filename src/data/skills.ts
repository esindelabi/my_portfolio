export interface Skill {
  name: string
  level: 'Avancé' | 'Intermédiaire' | 'Basique'
}

export interface SkillCategory {
  title: string
  skills: Skill[]
}

export const skillsData: SkillCategory[] = [
  {
    title: 'Frontend & UI/UX',
    skills: [
      { name: 'HTML5 & CSS3', level: 'Avancé' },
      { name: 'JavaScript (ES6+)', level: 'Avancé' },
      { name: 'TypeScript', level: 'Intermédiaire' },
      { name: 'React & Hooks', level: 'Avancé' },
      { name: 'Redux / Context API', level: 'Intermédiaire' },
    ],
  },
  {
    title: 'Backend & Base de données',
    skills: [
      { name: 'Node.js (Express)', level: 'Intermédiaire' },
      { name: 'Python', level: 'Basique' },
      { name: 'SQL (PostgreSQL/MySQL)', level: 'Intermédiaire' },
    ],
  },
  {
    title: 'Outils & Méthodologie',
    skills: [
      { name: 'Git & GitHub', level: 'Avancé' },
      { name: 'Vite / Webpack', level: 'Intermédiaire' },
      { name: 'Figma & Design', level: 'Avancé' },
      { name: 'Méthodes Agiles (Scrum)', level: 'Avancé' },
    ],
  },
]

export const getSkillsByCategory = (categoryIndex: number) => {
  return skillsData[categoryIndex]?.skills || []
}

export const getAllSkills = () => {
  return skillsData.flatMap(category => category.skills)
}