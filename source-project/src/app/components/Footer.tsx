import { navItems, project, team } from '../lib/data'
import { Logo } from './Logo'
import { cx } from './ui'

export function Footer() {
  const scrollTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className="border-t border-cream/10 bg-espresso text-cream">
      <div className="mx-auto max-w-[1500px] px-5 pb-24 pt-14 md:px-8 md:pb-24 md:pt-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="light" size={44} wordmark wordmarkSize={12} />
            <p className="mt-6 max-w-[34ch] font-display text-[1.4rem] leading-[1.3] text-cream/80">
              {project.subtitle}
            </p>
            <p className="mt-5 font-mono text-[0.56rem] uppercase leading-[1.9] tracking-[0.16em] text-cream/35">
              {project.institution}
              <br />
              Academic research project · {project.year}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-3">
            <p className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-caramel">Navigation</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 lg:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group inline-flex items-center gap-2 text-[0.82rem] text-cream/55 transition-colors duration-300 hover:text-cream"
                  >
                    <span
                      aria-hidden
                      className="h-px w-0 bg-caramel transition-all duration-300 group-hover:w-3"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-caramel">Project team</p>
            <ul className="mt-5 space-y-3">
              {team.map((member) => (
                <li key={member.role}>
                  <p className="text-[0.8rem] text-cream/65">{member.name}</p>
                  <p className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-cream/30">
                    {member.role}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 lg:col-span-2 lg:items-end">
            <button
              type="button"
              onClick={scrollTop}
              className="group flex items-center gap-3 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-cream/55 transition-colors hover:text-cream"
            >
              Back to top
              <span
                aria-hidden
                className={cx(
                  'flex h-9 w-9 items-center justify-center rounded-full border border-cream/25',
                  'transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-caramel group-hover:bg-caramel',
                )}
              >
                ↑
              </span>
            </button>
            <a
              href="#home"
              className="font-mono text-[0.5rem] uppercase leading-[1.9] tracking-[0.14em] text-cream/25 transition-colors hover:text-cream/50"
            >
              Know Your Customer
              <br />
              Research archive
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.52rem] uppercase leading-relaxed tracking-[0.14em] text-cream/30">
            © {new Date().getFullYear()} Know Your Customer · UPES School of Business · All research
            figures from a 15-response study
          </p>
          <p className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-cream/25">
            Understand the people · Design the experience · Build the future
          </p>
        </div>
      </div>
    </footer>
  )
}
