import SectionHeading from '../SectionHeading'
import Icon from '../Icon'
import { experiences } from '../../data/content'

function ExperienceCard({ item }) {
  return (
    <div className="glass-panel p-8 rounded-lg ambient-glow-hover transition-all duration-300">
      <h3 className="font-sans text-[24px] text-primary mb-1">{item.role}</h3>
      <p className="font-sans text-body-lg text-text-primary font-semibold mb-4">{item.company}</p>
      <p className="md:hidden font-mono text-label-mono text-primary-container mb-4">{item.period}</p>
      <ul className="space-y-3 font-sans text-body-md text-text-muted">
        {item.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start">
            <Icon name="arrow_right" className="text-primary-container mr-2 mt-1" size={18} />
            {bullet}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 pb-section-padding px-gutter md:px-margin-desktop max-w-canvas mx-auto"
    >
      <SectionHeading index="01." title="项目经历" />

      <div className="relative pl-8 md:pl-0">
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 timeline-line -translate-x-1/2" />
        <div className="md:hidden absolute left-0 top-0 bottom-0 timeline-line" />

        <div className="space-y-24">
          {experiences.map((item, index) => {
            const isRight = item.align === 'right'

            return (
              <div
                key={item.id}
                className={`relative flex flex-col ${
                  isRight ? 'md:flex-row-reverse' : 'md:flex-row'
                } items-center justify-between group`}
              >
                <div className="hidden md:block absolute left-1/2 w-4 h-4 rounded-full bg-surface border-2 border-primary-container -translate-x-1/2 z-10 group-hover:bg-primary-container group-hover:shadow-[0_0_15px_rgba(100,255,218,0.5)] transition-all duration-300" />
                <div
                  className={`md:hidden absolute left-[-4px] w-3 h-3 rounded-full bg-surface border-2 z-10 ${
                    index === 0 ? 'border-primary-container' : 'border-text-muted'
                  }`}
                />

                <div className={`hidden md:block w-[45%] ${isRight ? 'pl-8' : 'text-right pr-8'}`}>
                  <p className="font-mono text-label-mono text-primary-container mb-2">{item.period}</p>
                </div>

                <div
                  className={`w-full md:w-[45%] pl-6 md:pl-8 ${
                    isRight ? 'md:pr-8 md:pl-0 text-left md:text-right' : ''
                  }`}
                >
                  <div className={isRight ? 'text-left' : ''}>
                    <ExperienceCard item={item} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
