import Icon from './Icon'
import { navLinks } from '../data/content'

const mobileIcons = {
  home: 'home',
  about: 'person',
  experience: 'work',
  projects: 'folder',
  contact: 'mail',
}

export default function MobileNav({ activeId }) {
  const scrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      window.history.replaceState(null, '', `#${id}`)
    }
  }

  return (
    <nav className="md:hidden fixed bottom-0 w-full z-50 bg-surface border-t border-white/10 flex justify-around items-center h-16 px-4">
      {navLinks.map((link) => {
        const isActive = activeId === link.id
        return (
          <button
            key={link.id}
            type="button"
            onClick={() => scrollTo(link.id)}
            className={`flex flex-col items-center justify-center transition-colors w-1/5 ${
              isActive ? 'text-primary font-bold' : 'text-text-muted hover:text-secondary-fixed-dim'
            }`}
          >
            <Icon
              name={mobileIcons[link.id]}
              size={20}
              filled={isActive}
              className={`mb-1 ${isActive ? 'text-primary-container' : ''}`}
            />
            <span
              className={`font-mono text-[10px] uppercase tracking-wider ${
                isActive ? 'text-primary-container' : ''
              }`}
            >
              {link.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
