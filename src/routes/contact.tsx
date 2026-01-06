import { createFileRoute } from '@tanstack/react-router'
import { profile } from '../data/profile'
import ContactForm from '../components/ContactForm'
import SocialLinks from '../components/SocialLinks'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

function Contact() {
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
            Contact
          </h1>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 px-6 lg:px-12 lg:ml-80">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="animate-fade-in-up stagger-1">
                <h2 className="text-3xl font-bold text-white mb-4">
                  Restons en contact
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  N'hésitez pas à me contacter pour toute question, proposition de collaboration 
                  ou simplement pour discuter. Je suis toujours ouvert aux nouvelles opportunités.
                </p>
              </div>

              <div className="space-y-6 animate-fade-in-up stagger-2">
                <div className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 group">
                  <div className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Mail size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Email</h3>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 group">
                  <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Phone size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Téléphone</h3>
                    <a
                      href={`tel:${profile.phone}`}
                      className="text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 group">
                  <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <MapPin size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Localisation</h3>
                    <p className="text-gray-400">{profile.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 group">
                  <div className="w-14 h-14 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <MessageCircle size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Réseaux sociaux</h3>
                    <div className="mt-2">
                      <SocialLinks variant="footer" size="small" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-900/50 via-purple-900/50 to-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 animate-fade-in-up stagger-3">
                <h3 className="text-xl font-bold text-white mb-4">
                  Disponibilité
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Je suis actuellement disponible pour des projets freelance et des opportunités 
                  de collaboration. N'hésitez pas à me contacter, je vous répondrai dans les plus brefs délais.
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-green-400 text-sm font-medium">
                    Disponible pour nouveaux projets
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-fade-in-up stagger-4">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}