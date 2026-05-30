import SectionHeading from '../SectionHeading'
import Icon from '../Icon'
import { skills, siteConfig } from '../../data/content'

export default function About() {
  return (
    <section
      id="about"
      className="relative z-10 pt-section-padding pb-section-padding px-gutter md:px-margin-desktop max-w-canvas mx-auto"
    >
      <div
        className="absolute w-[600px] h-[600px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(100, 255, 218, 0.05) 0%, rgba(4, 19, 41, 0) 70%)',
          top: '50%',
          left: '80%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <SectionHeading index="02." title="关于我" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start relative z-10">
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-6 font-sans text-body-lg text-text-muted">
            <p className="leading-relaxed">
              你好！我是 <span className="text-primary font-semibold">{siteConfig.name}</span>
              ，我专注于人工智能与以人为本的产品设计的交叉领域。我的旅程始于对复杂系统的热爱，最终演变为构建直观且响应迅速的智能界面。
            </p>
            <p className="leading-relaxed">
              时至今日，我有幸在一家高增长的初创公司、一家传统机构以及一家领先的科技公司工作过。目前，我的主要工作是为{' '}
              <span className="text-secondary-container relative inline-block group cursor-pointer">
                Upstatement
                <span className="absolute bottom-0 left-0 w-full h-px bg-secondary-container transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </span>{' '}
              的各种客户构建无障碍、包容性的 AI 产品和数字体验。
            </p>
            <p className="leading-relaxed">
              最近，我还发布了一个用于生成式 UI 组件的开源框架，使设计工程团队能够进行快速原型制作。
            </p>
            <p className="leading-relaxed">以下是我最近使用的一些技术：</p>
          </div>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 font-mono text-label-mono text-text-muted mt-8">
            {skills.map((skill) => (
              <li
                key={skill}
                className="flex items-center gap-2 before:content-['▹'] before:text-secondary-container before:text-lg"
              >
                <span className="bg-surface-container border border-border-low-opacity px-3 py-1 rounded-full hover:border-secondary-container hover:text-primary transition-colors cursor-default">
                  {skill}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 relative group">
          <div className="absolute inset-0 border-2 border-secondary-container rounded-lg translate-x-4 translate-y-4 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300 z-0 opacity-50" />

          <div className="abstract-card rounded-lg aspect-square w-full max-w-[400px] mx-auto z-10 relative flex items-center justify-center hover:-translate-y-1 transition-transform duration-300">
            <div className="absolute inset-0 mesh-bg opacity-40 mix-blend-screen" />

            <div className="relative z-20 flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full border border-secondary-container flex items-center justify-center bg-surface-container-high/50 backdrop-blur-sm shadow-[0_0_30px_rgba(0,217,255,0.2)]">
                <Icon name="memory" className="text-secondary-container" size={32} />
              </div>
              <div className="font-mono text-code-sm text-text-muted opacity-60">
                <span className="block text-secondary-container">&lt;SYSTEM_STATUS&gt;</span>
                <span className="block">优化率: 99.8%</span>
                <span className="block">延迟: 12ms</span>
                <span className="block text-secondary-container">&lt;/SYSTEM_STATUS&gt;</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
