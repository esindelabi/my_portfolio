import { Twitter, Github, Linkedin, MessageCircle } from 'lucide-react'
import { profile } from '../data/profile'

interface SocialLinksProps {
  variant?: 'header' | 'footer'
  size?: 'small' | 'medium' | 'large'
}

export default function SocialLinks({ variant = 'footer', size = 'medium' }: SocialLinksProps) {
  const socialLinks = [
    { icon: Twitter, href: profile.social.twitter, label: 'Twitter', color: 'hover:text-cyan-400 hover:bg-cyan-500' },
    { icon: Github, href: profile.social.github, label: 'GitHub', color: 'hover:text-purple-400 hover:bg-purple-500' },
    { icon: Linkedin, href: profile.social.linkedin, label: 'LinkedIn', color: 'hover:text-blue-400 hover:bg-blue-500' },
    { icon: MessageCircle, href: profile.social.quora, label: 'Quora', color: 'hover:text-red-400 hover:bg-red-500' },
  ]

  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16',
  }

  const iconSizes = {
    small: 16,
    medium: 20,
    large: 24,
  }

  return (
    <div className="flex gap-3">
      {socialLinks.map((social, index) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            ${sizeClasses[size]} bg-slate-800/50 backdrop-blur-sm
            border border-slate-700 text-gray-400 rounded-lg
            flex items-center justify-center
            transition-all duration-500
            hover:scale-110 hover:rotate-12 hover:shadow-xl
            hover:shadow-cyan-500/20
            ${social.color}
            ${variant === 'header' ? 'hover:bg-white' : ''}
            animate-fade-in-up stagger-${index + 1}
          `}
          aria-label={social.label}
        >
          <social.icon size={iconSizes[size]} />
        </a>
      ))}
    </div>
  )
}