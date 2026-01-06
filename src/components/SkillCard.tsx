import { Code, Database, Wrench, Star } from 'lucide-react'

interface SkillCardProps {
  title: string
  skills: Array<{
    name: string
    level: 'Avancé' | 'Intermédiaire' | 'Basique'
  }>
  theme?: 'purple' | 'blue' | 'green'
}

export default function SkillCard({ title, skills, theme = 'purple' }: SkillCardProps) {
  const themeClasses = {
    purple: 'from-purple-500/20 to-pink-500/20 border-purple-500/50',
    blue: 'from-blue-500/20 to-cyan-500/20 border-blue-500/50',
    green: 'from-green-500/20 to-emerald-500/20 border-green-500/50',
  }

  const iconColor = {
    purple: 'text-purple-400',
    blue: 'text-blue-400',
    green: 'text-green-400',
  }

  const getLevelPercentage = (level: string) => {
    switch (level) {
      case 'Avancé':
        return 100
      case 'Intermédiaire':
        return 70
      case 'Basique':
        return 40
      default:
        return 0
    }
  }

  const getIcon = () => {
    switch (title) {
      case 'Frontend & UI/UX':
        return Code
      case 'Backend & Base de données':
        return Database
      case 'Outils & Méthodologie':
        return Wrench
      default:
        return Star
    }
  }

  const Icon = getIcon()

  return (
    <div
      className={`bg-gradient-to-br ${themeClasses[theme]} backdrop-blur-sm border rounded-2xl p-8 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 group animate-scale-in`}
    >
      <div className="mb-6 flex items-center gap-3">
        <div className={`w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center ${iconColor[theme]} group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
          <Icon size={24} />
        </div>
        <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
          {title}
        </h3>
      </div>

      <ul className="space-y-4">
        {skills.map((skill, index) => (
          <li
            key={skill.name}
            className={`animate-fade-in-up stagger-${index + 1}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300 font-medium group-hover:text-white transition-colors">
                {skill.name}
              </span>
              <span className={`text-sm font-semibold ${
                skill.level === 'Avancé' ? 'text-green-400' :
                skill.level === 'Intermédiaire' ? 'text-yellow-400' :
                'text-orange-400'
              }`}>
                {skill.level}
              </span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden group-hover:bg-slate-600 transition-colors">
              <div
                className={`h-full bg-gradient-to-r ${
                  theme === 'purple' ? 'from-purple-500 to-pink-500' :
                  theme === 'blue' ? 'from-blue-500 to-cyan-500' :
                  'from-green-500 to-emerald-500'
                } rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 ease-out`}
                style={{ width: `${getLevelPercentage(skill.level)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}