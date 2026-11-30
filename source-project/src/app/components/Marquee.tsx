import { LogoMark } from './Logo'

const statements = ['Understand the people', 'Design the experience', 'Build the future']

/** A slow editorial ticker used as a chapter break. */
export function Marquee() {
  const sequence = [...statements, ...statements, ...statements]
  return (
    <div
      className="relative overflow-hidden border-y border-cream/12 bg-espresso py-5 md:py-6"
      aria-label="Understand the people. Design the experience. Build the future."
    >
      <div className="marquee-track flex w-max items-center gap-8 md:gap-12">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8 md:gap-12" aria-hidden={copy === 1}>
            {sequence.map((line, i) => (
              <div key={`${copy}-${line}-${i}`} className="flex items-center gap-8 md:gap-12">
                <span className="whitespace-nowrap font-display text-[clamp(1.5rem,1rem+1.8vw,2.6rem)] italic leading-none text-cream/80">
                  {line}
                </span>
                <span className="flex items-center gap-8 md:gap-12">
                  <span aria-hidden className="h-1 w-1 rounded-full bg-caramel" />
                  <LogoMark tone="light" size={22} />
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-[linear-gradient(90deg,#241A17,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-[linear-gradient(270deg,#241A17,transparent)]"
      />
    </div>
  )
}
