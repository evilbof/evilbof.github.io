import { socialLinks, siteConfig } from '../data/content'
import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="w-full py-section-padding px-gutter md:px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-8 bg-surface-container-lowest border-t border-white/5 relative z-10 mb-16 md:mb-0">
      <div className="font-mono text-label-mono text-primary flex items-center gap-2">
        <Icon name="terminal" size={16} className="text-secondary-container" />
        © 2026 {siteConfig.name}。精心打造。
      </div>

      <div className="flex gap-6">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="font-sans text-body-md text-text-muted hover:text-secondary-container transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  )
}
