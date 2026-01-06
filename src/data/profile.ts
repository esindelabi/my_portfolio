export interface Profile {
  name: string
  title: string
  tagline: string
  bio: string
  bioFull: string
  currentJob: string
  languages: string[]
  email: string
  phone: string
  location: string
  social: {
    twitter: string
    github: string
    linkedin: string
    quora: string
  }
}

export const profile: Profile = {
  name: 'Modupe SOUNTON',
  title: 'Fullstack Developper',
  tagline: 'Donnez vie à des expériences web uniques',
  bio: 'Créatrice passionnée, développeur polyvalent. Je transforme des idées en réalités numériques avec ReactJS, Python, Rust, Node.js et Flet.',
  bioFull: 'Créatrice passionnée, développeur polyvalent. Je transforme des idées en réalités numériques avec ReactJS, Python, Rust, Node.js et Flet. Ce qui me motive ? Cette sensation unique quand une vision prend vie à l\'écran.\n\nDéveloppeur multilingue (français, anglais, fon, notion de chinois), j\'apporte une approche créative nourrie par mes passions pour le dessin, la musique et le bricolage. Chaque ligne de code est pour moi une occasion de créer, d\'innover et de résoudre des problèmes avec élégance.\n\nDéveloppeur junior chez Sikateq.',
  currentJob: 'Développeur junior chez Sikateq',
  languages: ['Français', 'Anglais', 'Fon', 'Notion de chinois'],
  email: 'esindelabi@gmail.com',
  phone: '+229 0143855447',
  location: 'Bénin',
  social: {
    twitter: 'https://x.com/esindelabi',
    github: 'https://github.com/esindelabi',
    linkedin: 'https://linkedin.com/in/sikateq-465465381',
    quora: 'https://quora.com/profile/Sikateq',
  },
}