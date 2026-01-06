import { createFileRoute } from '@tanstack/react-router'
import { profile } from '../data/profile'
import { WaveText } from '../components/AnimatedText'
import SocialLinks from '../components/SocialLinks'
import { Link } from '@tanstack/react-router'
import { Mail, Phone, MapPin, Briefcase, Languages } from 'lucide-react'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return (
    <div className="min-h-screen">
      {/* Hero with Cover Image */}
      <section className="relative h-80 lg:ml-80 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/img/cover.jpg"
            alt="Cover"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-900/80 to-slate-900" />
        </div>
        <div className="relative z-10 flex items-center justify-center h-full">
          <h1 className="text-5xl md:text-6xl font-bold text-white animate-fade-in-up">
            À propos
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6 lg:px-12 lg:ml-80">
        <div className="max-w-6xl mx-auto">
          {/* Profile Section */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 mb-8 hover:border-cyan-500/50 transition-all duration-500 animate-fade-in-up">
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl blur opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                <img
                  src="/img/profile.png"
                  alt={profile.name}
                  className="relative w-48 h-48 rounded-2xl object-cover shadow-2xl group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex-1 text-center lg:text-left">
                <h2 className="text-4xl font-bold text-white mb-2">
                  {profile.name}
                </h2>
                <p className="text-xl text-cyan-400 font-semibold mb-4">
                  {profile.title}
                </p>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  {profile.tagline}
                </p>

                {/* Contact Info */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-cyan-500/20 text-gray-300 hover:text-cyan-400 rounded-lg transition-all duration-300 hover:scale-105"
                  >
                    <Mail size={18} />
                    <span>{profile.email}</span>
                  </a>
                  <a
                    href={`tel:${profile.phone}`}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-cyan-500/20 text-gray-300 hover:text-cyan-400 rounded-lg transition-all duration-300 hover:scale-105"
                  >
                    <Phone size={18} />
                    <span>{profile.phone}</span>
                  </a>
                  <div className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 text-gray-300 rounded-lg">
                    <MapPin size={18} />
                    <span>{profile.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 animate-fade-in-up stagger-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Briefcase size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {profile.currentJob}
                </h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Passionnée par le développement web et les nouvelles technologies,
                je m'épanouis dans des projets innovants qui allient créativité et technique.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 animate-fade-in-up stagger-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Languages size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Langues
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {profile.languages.map((lang, index) => (
                  <span
                    key={lang}
                    className={`px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300 animate-fade-in-up stagger-${index + 1}`}
                  >
                    <WaveText text={lang} />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Full Bio */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 mb-8 hover:border-cyan-500/50 transition-all duration-500 animate-fade-in-up stagger-3">
            <h3 className="text-2xl font-bold text-white mb-6">
              Ma philosophie
            </h3>
            <div className="space-y-6">
              {profile.bioFull.split('\n\n').map((paragraph, index) => (
                <p
                  key={index}
                  className="text-gray-400 leading-relaxed text-lg animate-fade-in-up"
                  style={{ animationDelay: `${(index + 1) * 0.1}s` }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-gradient-to-br from-cyan-900/50 via-purple-900/50 to-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 text-center hover:border-cyan-500/50 transition-all duration-500 animate-fade-in-up stagger-4">
            <h3 className="text-2xl font-bold text-white mb-4">
              Suivez-moi
            </h3>
            <p className="text-gray-400 mb-6">
              Retrouvez-moi sur les réseaux sociaux pour suivre mes projets et découvertes.
            </p>
            <div className="flex justify-center">
              <SocialLinks variant="footer" size="large" />
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12 animate-fade-in-up stagger-5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-purple-500/50 animate-bounce-custom"
            >
              Me contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}