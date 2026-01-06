import { Mail, Phone, MapPin, Twitter, Github, Linkedin, MessageCircle } from 'lucide-react'
import { profile } from '../data/profile'

export default function Footer() {
  const socialLinks = [
    { icon: Twitter, href: profile.social.twitter, label: 'Twitter' },
    { icon: Github, href: profile.social.github, label: 'GitHub' },
    { icon: Linkedin, href: profile.social.linkedin, label: 'LinkedIn' },
    { icon: MessageCircle, href: profile.social.quora, label: 'Quora' },
  ]

  return (
    <footer className="bg-slate-900 border-t border-slate-800 lg:ml-80 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* Contact Section */}
          <div className="animate-fade-in-up stagger-1">
            <h3 className="text-xl font-bold text-white mb-4">Contact</h3>
            <div className="space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-colors"
              >
                <Mail size={20} />
                <span>{profile.email}</span>
              </a>
              <a
                href={`tel:${profile.phone}`}
                className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-colors"
              >
                <Phone size={20} />
                <span>{profile.phone}</span>
              </a>
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin size={20} />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="animate-fade-in-up stagger-2">
            <h3 className="text-xl font-bold text-white mb-4">Réseaux Sociaux</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-slate-800 hover:bg-cyan-600 text-gray-400 hover:text-white rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/50"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* About */}
          <div className="animate-fade-in-up stagger-3">
            <h3 className="text-xl font-bold text-white mb-4">À propos</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {profile.tagline}
            </p>
            <p className="text-cyan-400 text-sm mt-2 font-medium">
              {profile.name}
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 pt-8 text-center animate-fade-in-up stagger-4">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} {profile.name}. Tous droits réservés.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Développé avec TanStack Start, React et Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}