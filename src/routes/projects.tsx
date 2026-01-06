import { createFileRoute } from '@tanstack/react-router'
import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import { useState } from 'react'

export const Route = createFileRoute('/projects')({
  component: Projects,
})

function Projects() {
  const [filter, setFilter] = useState('all')

  const allTechnologies = Array.from(new Set(projects.flatMap(p => p.technologies)))
  const featuredProjects = projects.filter(p => p.featured)

  const filteredProjects = filter === 'all'
    ? projects
    : filter === 'featured'
    ? featuredProjects
    : projects.filter(p => p.technologies.includes(filter))

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-64 lg:ml-80 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900 via-purple-900 to-slate-900 animate-gradient" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-cyan-500 rounded-full filter blur-3xl animate-float" />
          <div className="absolute bottom-1/2 right-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-float stagger-2" />
        </div>
        <div className="relative z-10 flex items-center justify-center h-full">
          <h1 className="text-5xl md:text-6xl font-bold text-white animate-fade-in-up">
            Projets
          </h1>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-8 px-6 lg:px-12 lg:ml-80 bg-slate-800/30 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
                filter === 'all'
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-slate-700/50 text-gray-300 hover:bg-slate-600'
              }`}
            >
              Tous ({projects.length})
            </button>
            <button
              onClick={() => setFilter('featured')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
                filter === 'featured'
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-slate-700/50 text-gray-300 hover:bg-slate-600'
              }`}
            >
              Vedette ({featuredProjects.length})
            </button>
            {allTechnologies.map(tech => (
              <button
                key={tech}
                onClick={() => setFilter(tech)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
                  filter === tech
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-purple-500/50'
                    : 'bg-slate-700/50 text-gray-300 hover:bg-slate-600'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-6 lg:px-12 lg:ml-80">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={`animate-fade-in-up stagger-${(index % 5) + 1}`}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-xl">
                Aucun projet trouvé pour cette catégorie.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}