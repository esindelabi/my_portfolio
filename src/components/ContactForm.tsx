import { useState } from 'react'
import { Send, Loader2, CheckCircle, XCircle } from 'lucide-react'
import { validateContactForm, sendContactEmail, ContactFormData } from '../lib/contact.server'

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [shake, setShake] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: '' }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const validation = validateContactForm(formData)
    if (!validation.valid) {
      setErrors(validation.errors)
      setStatus('error')
      setShake(true)
      setTimeout(() => setShake(false), 500)
      return
    }

    setStatus('loading')

    try {
      const result = await sendContactEmail(formData)
      if (result.success) {
        setStatus('success')
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        })
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        setStatus('error')
        setShake(true)
        setTimeout(() => setShake(false), 500)
      }
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error)
      setStatus('error')
      setShake(true)
      setTimeout(() => setShake(false), 500)
    }
  }

  return (
    <div
      className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 ${shake ? 'animate-shake' : ''}`}
    >
      <h2 className="text-3xl font-bold text-white mb-6 animate-fade-in-up">
        Me contacter
      </h2>

      {status === 'success' ? (
        <div className="flex flex-col items-center justify-center py-12 animate-fade-in-up">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
            <CheckCircle size={40} className="text-green-400 animate-pulse-glow" />
          </div>
          <p className="text-xl text-white font-semibold text-center mb-2">
            Message envoyé !
          </p>
          <p className="text-gray-400 text-center">
            Merci pour votre message. Je vous recontacterai rapidement.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-gray-300">
              Nom *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Votre nom"
              className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-300 hover:border-cyan-400 ${
                errors.name ? 'border-red-500 focus:ring-red-500' : 'border-slate-600 focus:ring-cyan-500'
              }`}
              required
            />
            {errors.name && <p className="text-red-400 text-sm">{errors.name}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="votre.email@example.com"
              className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-300 hover:border-cyan-400 ${
                errors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-600 focus:ring-cyan-500'
              }`}
              required
            />
            {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="subject" className="block text-sm font-medium text-gray-300">
              Sujet *
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Objet de votre message"
              className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-300 hover:border-cyan-400 ${
                errors.subject ? 'border-red-500 focus:ring-red-500' : 'border-slate-600 focus:ring-cyan-500'
              }`}
              required
            />
            {errors.subject && <p className="text-red-400 text-sm">{errors.subject}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="block text-sm font-medium text-gray-300">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Votre message..."
              rows={6}
              className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-300 hover:border-cyan-400 resize-none ${
                errors.message ? 'border-red-500 focus:ring-red-500' : 'border-slate-600 focus:ring-cyan-500'
              }`}
              required
            />
            {errors.message && <p className="text-red-400 text-sm">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/50 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none animate-bounce-custom"
          >
            {status === 'loading' ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>Envoi en cours...</span>
              </>
            ) : (
              <>
                <Send size={20} />
                <span>Envoyer le message</span>
              </>
            )}
          </button>

          {status === 'error' && !Object.keys(errors).length && (
            <div className="flex items-center gap-2 p-4 bg-red-500/20 border border-red-500/50 rounded-lg animate-shake">
              <XCircle size={20} className="text-red-400" />
              <span className="text-red-400 text-sm">
                Une erreur s'est produite. Veuillez réessayer.
              </span>
            </div>
          )}
        </form>
      )}
    </div>
  )
}