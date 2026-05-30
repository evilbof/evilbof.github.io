import { useMagneticRef } from '../hooks/useMagneticRef'
import { navLinks, siteConfig } from '../data/content'
import Icon from './Icon'

function MagneticButton({ children, className = '', onClick, ...props }) {
  const { ref, onMouseMove, onMouseLeave } = useMagneticRef()

  return (
    <button
      ref={ref}
      type="button"
      className={`transition-transform duration-300 ${className}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}

export default function Navbar({ activeId, scrolled, onToggleTheme, isDark, onDownloadResume }) {
  const scrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      window.history.replaceState(null, '', `#${id}`)
    }
  }

  return (
    <header
      className={`fixed top-0 w-full z-50 hidden md:flex justify-between items-center px-gutter md:px-margin-desktop h-20 border-b transition-all duration-300 ${
        scrolled
          ? 'bg-surface/95 backdrop-blur-md border-white/10 shadow-lg'
          : 'bg-surface/85 backdrop-blur-md border-white/10'
      }`}
    >
      <button
        type="button"
        onClick={() => scrollTo('home')}
        className="font-sans text-headline-md font-bold text-primary hover:text-white transition-colors"
      >
        {siteConfig.name}
      </button>

      <nav className="flex items-center gap-8">
        {navLinks.map((link) => (
          <button
            key={link.id}
            type="button"
            onClick={() => scrollTo(link.id)}
            className={`nav-link ${
              activeId === link.id ? 'nav-link-active text-primary' : 'text-text-muted hover:text-primary'
            }`}
          >
            {link.label}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <MagneticButton
          aria-label="切换主题"
          className="text-text-muted hover:text-primary p-2"
          onClick={onToggleTheme}
        >
          <Icon name={isDark ? 'dark_mode' : 'light_mode'} />
        </MagneticButton>

        <MagneticButton
          className="font-mono text-label-mono text-primary border border-primary-container px-4 py-2 rounded hover:bg-white/5"
          onClick={onDownloadResume}
        >
          下载简历
        </MagneticButton>
      </div>
    </header>
  )
}
