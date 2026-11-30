import { motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'

import { competitors, positioning, project } from '../lib/data'
import { Note, Reveal, SectionLabel, SectionTitle } from '../components/ui'

const PRICE_MIN = 300
const PRICE_MAX = 700
const W = 640
const H = 420
const PAD = { top: 48, right: 40, bottom: 64, left: 64 }

/** y is a team assessment of study suitability, explicitly marked unverified. */
const matrix = [
  { name: 'Bistro 57', price: 400, fit: 0.42, proposed: false },
  { name: 'The Coffee Dose', price: 600, fit: 0.72, proposed: false },
  { name: 'Slice & Dice', price: 500, fit: 0.55, proposed: false },
  { name: project.cafe, price: 320, fit: 0.86, proposed: true },
]

function toX(price: number) {
  return PAD.left + ((price - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * (W - PAD.left - PAD.right)
}
function toY(fit: number) {
  return H - PAD.bottom - fit * (H - PAD.top - PAD.bottom)
}

export function Market() {
  const [active, setActive] = useState<number | null>(null)
  const reduce = useReducedMotion()

  return (
    <section id="market" className="relative scroll-mt-24 bg-oat/40 py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="04">Market landscape</SectionLabel>
            </Reveal>
            <SectionTitle className="mt-7">
              <span className="block">Three cafés already</span>
              <span className="mt-1 block italic text-coffee/55">in the catchment.</span>
            </SectionTitle>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.12}>
              <p className="max-w-[44ch] text-[0.98rem] leading-[1.7] text-espresso/65">
                Reported spend for two, as listed. These benchmarks set the price ceiling a student
                café has to work beneath — they are not audited prices.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Competitor table */}
          <div className="lg:col-span-7">
            <div className="hidden grid-cols-[1.3fr_1.6fr_0.7fr_0.7fr] gap-4 border-b border-espresso/25 pb-3 md:grid">
              {['Café', 'Location', 'For two', 'Status'].map((h) => (
                <span key={h} className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-espresso/45">
                  {h}
                </span>
              ))}
            </div>
            <ul>
              {competitors.map((c, i) => (
                <Reveal as="li" key={c.name} delay={i * 0.06}>
                  <button
                    type="button"
                    onPointerEnter={() => setActive(i)}
                    onPointerLeave={() => setActive(null)}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive(null)}
                    onClick={() => setActive(active === i ? null : i)}
                    className={`group grid w-full grid-cols-1 gap-2 border-b border-espresso/15 py-5 text-left transition-colors duration-300 md:grid-cols-[1.3fr_1.6fr_0.7fr_0.7fr] md:items-center md:gap-4 ${
                      active === i ? 'bg-cream/60' : ''
                    }`}
                  >
                    <span className="font-display text-[1.45rem] leading-tight text-espresso md:text-[1.25rem]">
                      {c.name}
                    </span>
                    <span className="text-[0.82rem] leading-snug text-espresso/60">{c.location}</span>
                    <span className="font-mono text-[0.85rem] tabular-nums text-espresso">
                      ₹{c.price}
                    </span>
                    <span className="flex items-center gap-2 font-mono text-[0.53rem] uppercase tracking-[0.1em] text-espresso/40">
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full border border-caramel/70" />
                      Verify
                    </span>
                  </button>
                </Reveal>
              ))}
            </ul>
            <Note className="mt-5">
              Reported listing benchmarks · Not independently verified · Physical audit required
            </Note>

            <Reveal delay={0.2}>
              <div className="mt-10 border-l-2 border-sage pl-5">
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-espresso/45">
                  Proposed positioning
                </p>
                <p className="mt-3 font-display text-[clamp(1.3rem,1.1rem+0.8vw,1.75rem)] leading-[1.3] text-espresso">
                  {positioning.proposed}
                </p>
                <Note className="mt-3">{positioning.caveat}</Note>
              </div>
            </Reveal>
          </div>

          {/* Positioning matrix */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="border border-espresso/15 bg-paper p-4 md:p-6">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-caramel">
                      Fig. 05 — Positioning
                    </p>
                    <p className="mt-1.5 font-display text-[1.4rem] leading-none text-espresso">
                      Price vs. study fit
                    </p>
                  </div>
                  <span className="font-mono text-[0.5rem] uppercase leading-relaxed tracking-[0.12em] text-espresso/35">
                    Team assessment
                    <br />
                    unverified
                  </span>
                </div>

                <svg
                  viewBox={`0 0 ${W} ${H}`}
                  className="w-full"
                  role="img"
                  aria-label={`Positioning matrix: reported price for two on the horizontal axis, assessed study suitability on the vertical axis. The ${project.cafe} target sits at the lowest reported price and highest assessed study fit.`}
                >
                  {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
                    <line
                      key={tick}
                      x1={PAD.left}
                      x2={W - PAD.right}
                      y1={toY(tick)}
                      y2={toY(tick)}
                      stroke="#241A17"
                      strokeOpacity="0.1"
                      strokeWidth="1"
                      strokeDasharray={tick === 0.5 ? '3 5' : undefined}
                    />
                  ))}
                  <line
                    x1={PAD.left}
                    x2={W - PAD.right}
                    y1={H - PAD.bottom}
                    y2={H - PAD.bottom}
                    stroke="#241A17"
                    strokeOpacity="0.3"
                  />
                  <line
                    x1={PAD.left}
                    x2={PAD.left}
                    y1={PAD.top - 12}
                    y2={H - PAD.bottom}
                    stroke="#241A17"
                    strokeOpacity="0.3"
                  />

                  {[400, 500, 600].map((price) => (
                    <g key={price}>
                      <line
                        x1={toX(price)}
                        x2={toX(price)}
                        y1={H - PAD.bottom}
                        y2={H - PAD.bottom + 5}
                        stroke="#241A17"
                        strokeOpacity="0.3"
                      />
                      <text
                        x={toX(price)}
                        y={H - PAD.bottom + 22}
                        textAnchor="middle"
                        className="fill-espresso/45 font-mono"
                        style={{ fontSize: 11, letterSpacing: '0.06em' }}
                      >
                        ₹{price}
                      </text>
                    </g>
                  ))}
                  <text
                    x={(W - PAD.right + PAD.left) / 2}
                    y={H - 12}
                    textAnchor="middle"
                    className="fill-espresso/45 font-mono"
                    style={{ fontSize: 10, letterSpacing: '0.18em' }}
                  >
                    REPORTED SPEND FOR TWO
                  </text>
                  <text
                    x={18}
                    y={(H - PAD.bottom + PAD.top) / 2}
                    textAnchor="middle"
                    transform={`rotate(-90 18 ${(H - PAD.bottom + PAD.top) / 2})`}
                    className="fill-espresso/45 font-mono"
                    style={{ fontSize: 10, letterSpacing: '0.18em' }}
                  >
                    STUDY FIT
                  </text>

                  {/* target zone */}
                  <motion.rect
                    x={toX(300)}
                    y={toY(1)}
                    width={toX(380) - toX(300)}
                    height={toY(0.7) - toY(1)}
                    fill="#849384"
                    fillOpacity="0.12"
                    initial={reduce ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                  />

                  {matrix.map((point, i) => {
                    const matchedIndex = competitors.findIndex((c) => c.name === point.name)
                    const isActive = active === matchedIndex && matchedIndex !== -1
                    return (
                      <motion.g
                        key={point.name}
                        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformOrigin: `${toX(point.price)}px ${toY(point.fit)}px` }}
                      >
                        {point.proposed ? (
                          <>
                            <circle
                              cx={toX(point.price)}
                              cy={toY(point.fit)}
                              r="30"
                              fill="#B98255"
                              fillOpacity="0.12"
                            />
                            <circle
                              cx={toX(point.price)}
                              cy={toY(point.fit)}
                              r="10"
                              fill="#B98255"
                            />
                            <circle
                              cx={toX(point.price)}
                              cy={toY(point.fit)}
                              r="4.5"
                              fill="#F5F0E7"
                            />
                            <text
                              x={toX(point.price) + 22}
                              y={toY(point.fit) + 4}
                              className="fill-espresso font-mono"
                              style={{ fontSize: 10, letterSpacing: '0.12em' }}
                            >
                              PROPOSED
                            </text>
                          </>
                        ) : (
                          <>
                            <circle
                              cx={toX(point.price)}
                              cy={toY(point.fit)}
                              r={isActive ? 12 : 9}
                              fill={isActive ? '#241A17' : '#F5F0E7'}
                              stroke="#241A17"
                              strokeOpacity="0.55"
                              strokeWidth="1.4"
                              strokeDasharray="2.5 3"
                              style={{ transition: 'r 0.3s ease' }}
                            />
                            <text
                              x={toX(point.price) + 16}
                              y={toY(point.fit) + 4}
                              className="fill-espresso/60 font-mono"
                              style={{ fontSize: 9.5, letterSpacing: '0.1em' }}
                            >
                              {point.name.toUpperCase()}
                            </text>
                          </>
                        )}
                      </motion.g>
                    )
                  })}
                </svg>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-espresso/10 pt-3">
                  <span className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-espresso/35">
                    ○ Dashed marker — unverified placement
                  </span>
                  <span className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-caramel">
                    ● {project.cafe} target
                  </span>
                </div>
              </div>
              <Note className="mt-4">
                Vertical placement is the team&rsquo;s working assessment, not a measured rating.
                Audit each competitor on site before publishing a final position.
              </Note>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
