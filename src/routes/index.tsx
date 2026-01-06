import { createFileRoute, Link } from '@tanstack/react-router'
import HeroSection from '../components/HeroSection'
import { skillsData } from '../data/skills'
import { getFeaturedProjects } from '../data/projects'
import { ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const allSkills = skillsData.flatMap(category => category.skills).slice(0, 6)
  const featuredProjects = getFeaturedProjects()

  return (
    <div className="min-h-screen">
      <div className="lg:-ml-80">
        <HeroSection />
      </div>

      <section className="py-20 px-6 lg:px-12 lg:ml-80 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Mes Compétences
            </h2>
            <p className="text-xl text-gray-400">
              Un aperçu de mes technologies favorites
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allSkills.map((skill, index) => (
              <div
                key={skill.name}
                className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 animate-fade-in-up stagger-${(index % 5) + 1}`}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-300 font-semibold">
                    {skill.name}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    skill.level === 'Avancé' ? 'bg-green-500/20 text-green-400' :
                    skill.level === 'Intermédiaire' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-orange-500/20 text-orange-400'
                  }`}>
                    {skill.level}
                  </span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ease-out ${
                      skill.level === 'Avancé' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                      skill.level === 'Intermédiaire' ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                      'bg-gradient-to-r from-orange-500 to-red-500'
                    }`}
                    style={{
                      width: skill.level === 'Avancé' ? '100%' :
                             skill.level === 'Intermédiaire' ? '70%' : '40%',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in-up stagger-5">
            <Link
              to="/skills"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-purple-500/50 animate-bounce-custom"
            >
              Voir toutes mes compétences
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-12 lg:ml-80 bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Projets Vedette
            </h2>
            <p className="text-xl text-gray-400">
              Mes travaux les plus récents et importants
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <div
                key={project.id}
                className={`group relative overflow-hidden rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700 hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 animate-fade-in-up stagger-${(index % 5) + 1}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-1 px-3 py-1 bg-cyan-500 text-white rounded-full text-xs font-semibold animate-pulse-glow">
                      ★ Vedette
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-md text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {project.github !== '#' && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-4 py-2 bg-slate-700 hover:bg-cyan-600 text-white rounded-lg transition-all duration-300 hover:scale-105 text-center"
                      >
                        GitHub
                      </a>
                    )}
                    <Link
                      to="/projects"
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white rounded-lg transition-all duration-300 hover:scale-105 text-center"
                    >
                      Détails
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in-up stagger-5">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-purple-500/50 animate-bounce-custom"
            >
              Voir tous mes projets
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-12 lg:ml-80 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900 via-purple-900 to-slate-900 animate-gradient" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-1/2 w-72 h-72 bg-cyan-500 rounded-full filter blur-3xl animate-float" />
          <div className="absolute bottom-20 right-1/2 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-float stagger-2" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Prêt à collaborer ?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Je suis toujours ouvert à de nouveaux projets et opportunités. 
            N'hésitez pas à me contacter pour discuter de votre idée.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-cyan-500/50 animate-bounce-custom"
            >
              Me contacter
            </Link>
            <Link
              to="/projects"
              className="px-8 py-4 border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white font-semibold rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-purple-500/50"
            >
              Voir mes projets
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}