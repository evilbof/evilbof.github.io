import { useTypewriter } from '../../hooks/useTypewriter'
import { siteConfig } from '../../data/content'
import Icon from '../Icon'

export default function Hero({ onDownloadResume }) {
  const typedText = useTypewriter(siteConfig.typewriterPhrases)

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-32 pb-section-padding px-gutter md:px-margin-desktop max-w-canvas mx-auto"
    >
      <div className="fixed inset-0 z-[-2] bg-background pointer-events-none" />
      <div className="fixed inset-0 z-[-1] bg-gradient-to-br from-surface-container-lowest via-surface to-surface-container-low opacity-80 pointer-events-none" />
      <div className="fixed inset-0 z-[-1] particle-bg pointer-events-none opacity-50" />
      <div className="ambient-glow-orb w-[600px] h-[600px] top-[-200px] left-[-200px]" />
      <div
        className="ambient-glow-orb w-[800px] h-[800px] bottom-[-300px] right-[-200px]"
        style={{ animationDelay: '-4s', opacity: 0.3 }}
      />

      <div className="max-w-4xl relative z-10">
        <p className="font-mono text-label-mono text-primary-container mb-6 tracking-widest uppercase">
          你好，我是
        </p>

        <h1 className="font-sans text-display-xl md:text-display-xl text-headline-lg-mobile text-tertiary mb-4 tracking-tight">
          {siteConfig.name}。
        </h1>

        <h2 className="font-sans text-headline-lg md:text-headline-lg text-headline-lg-mobile text-text-muted mb-8 max-w-3xl">
          我致力于构建 AI 专业化的未来{' '}
          <span className="text-primary">{typedText}</span>
          <span className="typewriter-cursor" />
        </h2>

        <p className="font-sans text-body-lg text-text-muted max-w-2xl mb-12 leading-relaxed">
          {siteConfig.tagline}
        </p>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <button
            type="button"
            onClick={scrollToProjects}
            className="btn-primary-sweep px-8 py-4 flex items-center gap-2 hover:scale-105 active:scale-95"
          >
            查看我的作品
            <Icon name="arrow_forward" size={18} />
          </button>

          <button type="button" onClick={onDownloadResume} className="btn-outline flex items-center gap-2 group">
            <Icon name="download" size={18} className="group-hover:-translate-y-1 transition-transform" />
            下载简历
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity cursor-pointer scroll-indicator"
        aria-label="向下滚动"
      >
        <span className="font-mono text-code-sm text-text-muted mb-2 tracking-widest uppercase">Scroll</span>
        <Icon name="keyboard_arrow_down" className="text-text-muted" />
      </button>
    </section>
  )
}
