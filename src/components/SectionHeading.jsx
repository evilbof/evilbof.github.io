export default function SectionHeading({ index, title, align = 'left' }) {
  if (align === 'right') {
    return (
      <div className="flex items-center gap-4 mb-16 justify-end">
        <div className="h-px bg-white/10 flex-grow mr-4 max-w-xs hidden md:block" />
        <span className="font-mono text-label-mono text-primary-container">{index}</span>
        <h2 className="font-sans text-headline-lg md:text-headline-lg text-headline-lg-mobile text-primary">
          {title}
        </h2>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-4 mb-12 md:mb-16">
      <span className="font-mono text-label-mono text-secondary-container">{index}</span>
      <h2 className="font-sans text-headline-lg md:text-headline-lg text-headline-lg-mobile text-primary flex items-center gap-2">
        {title}
      </h2>
      <div className="h-px bg-border-low-opacity flex-grow max-w-[300px] ml-4 hidden md:block" />
    </div>
  )
}
