import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { X, Menu } from 'lucide-react'
import { profile } from '../data/profile'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { name: 'Accueil', path: '/' },
    { name: 'À propos', path: '/about' },
    { name: 'Compétences', path: '/skills' },
    { name: 'Projets', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 left-4 z-50 p-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors shadow-lg lg:hidden"
        aria-label="Ouvrir le menu"
      >
        <Menu size={24} />
      </button>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:top-0 lg:left-0 lg:w-80 lg:h-screen lg:bg-slate-900 lg:border-r lg:border-slate-800 lg:shadow-xl lg:z-40">
        <div className="p-8 border-b border-slate-800">
          <Link to="/" className="block">
            <img
              src="/logo.png"
              alt="Modupe Sounton"
              className="w-20 h-20 mx-auto hover:scale-110 transition-transform"
            />
          </Link>
        </div>

        <nav className="flex-1 p-6 overflow-y-auto">
          <ul className="space-y-2">
            {navItems.map((item, index) => (
              <li key={item.path} className={`animate-fade-in-up stagger-${index + 1}`}>
                <Link
                  to={item.path}
                  className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-cyan-600 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  activeProps={{
                    className: 'px-4 py-3 text-white bg-cyan-600 rounded-lg shadow-lg scale-105',
                  }}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-6 border-t border-slate-800">
          <p className="text-center text-gray-400 text-sm">
            {profile.name}
          </p>
          <p className="text-center text-cyan-400 text-xs mt-1">
            {profile.title}
          </p>
        </div>
      </aside>

      {/* Mobile Overlay Menu */}
      <div
        className={`fixed inset-0 bg-black/80 z-40 transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`fixed top-0 left-0 h-full w-80 bg-slate-900 z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <Link to="/" onClick={() => setIsOpen(false)}>
            <img
              src="/logo.png"
              alt="Modupe Sounton"
              className="w-16 h-16"
            />
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-gray-400 hover:text-white transition-colors"
            aria-label="Fermer le menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="p-6 overflow-y-auto">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-cyan-600 rounded-lg transition-all duration-300"
                  activeProps={{
                    className: 'px-4 py-3 text-white bg-cyan-600 rounded-lg',
                  }}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-6 border-t border-slate-800 absolute bottom-0 left-0 right-0 bg-slate-900">
          <p className="text-center text-gray-400 text-sm">
            {profile.name}
          </p>
          <p className="text-center text-cyan-400 text-xs mt-1">
            {profile.title}
          </p>
        </div>
      </div>
    </>
  )
}