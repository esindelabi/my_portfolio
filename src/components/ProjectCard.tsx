import { ExternalLink, Github, Star } from 'lucide-react'

interface ProjectCardProps {
  project: {
    id: number
    title: string
    description: string
    technologies: string[]
    image: string
    github: string
    demo: string
  }
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700 hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 animate-scale-in">
      {/* Image Background */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Featured Badge */}
        {project.id <= 2 && (
          <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 bg-cyan-500 text-white rounded-full text-xs font-semibold animate-pulse-glow">
            <Star size={14} fill="currentColor" />
            <span>Vedette</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors group-hover:translate-x-2 duration-300">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2 group-hover:text-gray-300 transition-colors">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-md text-xs font-medium hover:bg-cyan-500 hover:text-white transition-all duration-300 hover:scale-110"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          {project.github !== '#' && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-2 bg-slate-700 hover:bg-cyan-600 text-white rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50 flex items-center justify-center gap-2 group/link"
            >
              <Github size={18} className="group-hover/link:rotate-12 transition-transform duration-300" />
              <span>GitHub</span>
            </a>
          )}
          {project.demo !== '#' && project.demo !== 'https://www.freecodecamp.org/mondukpe_sounton' && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50 flex items-center justify-center gap-2 group/link"
            >
              <ExternalLink size={18} className="group-hover/link:translate-x-1 transition-transform duration-300" />
              <span>Démo</span>
            </a>
          )}
          {project.demo === 'https://www.freecodecamp.org/mondukpe_sounton' && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50 flex items-center justify-center gap-2 group/link"
            >
              <ExternalLink size={18} className="group-hover/link:translate-x-1 transition-transform duration-300" />
              <span>Voir</span>
            </a>
          )}
        </div>
      </div>

      {/* Hover Overlay Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />
    </div>
  )
}