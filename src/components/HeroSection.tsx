import { Link } from '@tanstack/react-router'
import { ArrowRight, Github, Twitter, Linkedin, MessageCircle } from 'lucide-react'
import { profile } from '../data/profile'
import { skillsData } from '../data/skills'
import { getFeaturedProjects } from '../data/projects'

export default function HeroSection() {
  const featuredSkills = skillsData[0].skills.slice(0, 3)
  const featuredProjects = getFeaturedProjects()

  const socialLinks = [
    { icon: Twitter, href: profile.social.twitter, label: 'Twitter' },
    { icon: Github, href: profile.social.github, label: 'GitHub' },
    { icon: Linkedin, href: profile.social.linkedin, label: 'LinkedIn' },
    { icon: MessageCircle, href: profile.social.quora, label: 'Quora' },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900 via-purple-900 to-slate-900 animate-gradient" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500 rounded-full filter blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-float stagger-2" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500 rounded-full filter blur-3xl animate-float stagger-3" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Profile Image */}
        <div className="mb-8 animate-fade-in-up">
          <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-cyan-400 shadow-2xl shadow-cyan-500/50 hover:scale-110 hover:rotate-3 transition-transform duration-500">
            <img
              src="/img/profile.png"
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Name and Title */}
        <div className="mb-8 animate-fade-in-up stagger-2">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 [letter-spacing:-0.08em]">
            {profile.name}
          </h1>
          <h2 className="text-2xl md:text-3xl text-cyan-400 font-bold mb-4 animate-pulse-glow">
            {profile.title}
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {profile.tagline}
          </p>
        </div>

        {/* Bio */}
        <div className="mb-12 animate-fade-in-up stagger-3">
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            {profile.bio}
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-up stagger-4">
          <Link
            to="/projects"
            className="px-8 py-4 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-cyan-500/50 flex items-center justify-center gap-2 animate-bounce-custom"
          >
            Voir mes projets
            <ArrowRight size={20} />
          </Link>
          <Link
            to="/contact"
            className="px-8 py-4 border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white font-semibold rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-purple-500/50 flex items-center justify-center gap-2"
          >
            Me contacter
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-12 animate-fade-in-up stagger-5">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 hover:bg-cyan-500 text-gray-300 hover:text-white rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12 hover:shadow-lg hover:shadow-cyan-500/50"
              aria-label={social.label}
            >
              <social.icon size={24} />
            </a>
          ))}
        </div>

        {/* Skills Preview */}
        <div className="mb-12 animate-fade-in-up">
          <h3 className="text-xl font-bold text-white mb-4">Compétences Principales</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {featuredSkills.map((skill, index) => (
              <span
                key={skill.name}
                className={`px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300 animate-fade-in-up stagger-${index + 1}`}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>

        {/* Featured Projects Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative overflow-hidden rounded-xl bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-6 hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 animate-fade-in-up stagger-${index + 1}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h3 className="relative text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              <p className="relative text-gray-400 text-sm mb-3 line-clamp-2">
                {project.description}
              </p>
              <div className="relative flex flex-wrap gap-2">
                {project.technologies.slice(0, 2).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded-md text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-fade-in-up" />
          </div>
        </div>
      </div>
    </section>
  )
}