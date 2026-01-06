import { createFileRoute } from '@tanstack/react-router'
import { skillsData } from '../data/skills'
import SkillCard from '../components/SkillCard'

export const Route = createFileRoute('/skills')({
  component: Skills,
})

function Skills() {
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
            Compétences
          </h1>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-16 px-6 lg:px-12 lg:ml-80">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Découvrez mes compétences techniques acquises au fil de mes projets et formations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <SkillCard
              title={skillsData[0].title}
              skills={skillsData[0].skills}
              theme="purple"
            />
            <SkillCard
              title={skillsData[1].title}
              skills={skillsData[1].skills}
              theme="blue"
            />
            <SkillCard
              title={skillsData[2].title}
              skills={skillsData[2].skills}
              theme="green"
            />
          </div>

          {/* Legend */}
          <div className="mt-16 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 animate-fade-in-up stagger-5">
            <h3 className="text-xl font-bold text-white mb-6 text-center">
              Légende des niveaux
            </h3>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-32 h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" />
                <span className="text-gray-400">Avancé (100%)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-32 h-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full" />
                <span className="text-gray-400">Intermédiaire (70%)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-32 h-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-full" />
                <span className="text-gray-400">Basique (40%)</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}