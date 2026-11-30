import { motion, useReducedMotion } from 'motion/react'
import { useId, useMemo, useState } from 'react'

import { financialDefaults } from '../lib/data'
import { Note, Reveal, SectionLabel, SectionTitle } from '../components/ui'

type Field = {
  key: keyof typeof financialDefaults
  label: string
  prefix?: string
  suffix?: string
  min: number
  max: number
  step: number
  hint: string
}

const fields: Field[] = [
  { key: 'initialInvestment', label: 'Initial investment', prefix: '₹', min: 0, max: 5000000, step: 10000, hint: 'Setup, deposit and equipment' },
  { key: 'fixedCosts', label: 'Monthly fixed costs', prefix: '₹', min: 0, max: 2000000, step: 5000, hint: 'Rent, salaries, utilities' },
  { key: 'avgSpend', label: 'Average customer spend', prefix: '₹', min: 0, max: 2000, step: 5, hint: 'Per visit' },
  { key: 'variableCost', label: 'Variable cost per customer', prefix: '₹', min: 0, max: 2000, step: 5, hint: 'Ingredients, packaging' },
  { key: 'dailyCustomers', label: 'Daily customers', min: 0, max: 1000, step: 1, hint: 'Average covers per day' },
  { key: 'operatingDays', label: 'Operating days per month', min: 1, max: 31, step: 1, hint: 'Trading days' },
]

const formulas = [
  { label: 'Monthly revenue', expression: 'Average spend × Daily customers × Operating days' },
  { label: 'Operating profit', expression: 'Revenue − Operating costs' },
  { label: 'Break-even customers', expression: 'Fixed costs ÷ (Average spend − Variable cost per customer)' },
]

const inr = (value: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(
    Number.isFinite(value) ? value : 0,
  )

export function Business() {
  const [values, setValues] = useState({ ...financialDefaults })
  const [touched, setTouched] = useState(false)
  const reduce = useReducedMotion()
  const id = useId()

  const set = (key: keyof typeof financialDefaults, raw: string) => {
    const parsed = Number(raw)
    setTouched(true)
    setValues((prev) => ({ ...prev, [key]: Number.isFinite(parsed) ? Math.max(0, parsed) : 0 }))
  }

  const model = useMemo(() => {
    const { initialInvestment, fixedCosts, avgSpend, variableCost, dailyCustomers, operatingDays } = values
    const days = Math.max(1, operatingDays)
    const revenue = avgSpend * dailyCustomers * days
    const variableTotal = variableCost * dailyCustomers * days
    const costs = fixedCosts + variableTotal
    const profit = revenue - costs
    const contribution = avgSpend - variableCost
    const breakEvenCustomers = contribution > 0 ? fixedCosts / contribution : null
    const breakEvenPerDay = breakEvenCustomers !== null ? breakEvenCustomers / days : null
    const paybackMonths = profit > 0 && initialInvestment > 0 ? initialInvestment / profit : null
    const margin = revenue > 0 ? (profit / revenue) * 100 : 0
    const shares = {
      fixed: costs > 0 ? (fixedCosts / Math.max(revenue, costs)) * 100 : 0,
      variable: costs > 0 ? (variableTotal / Math.max(revenue, costs)) * 100 : 0,
      profit: revenue > 0 ? Math.max(0, profit) / Math.max(revenue, costs) * 100 : 0,
    }
    return {
      revenue,
      costs,
      profit,
      breakEvenCustomers,
      breakEvenPerDay,
      paybackMonths,
      margin,
      shares,
      valid: contribution > 0 && dailyCustomers > 0,
      initialInvestment,
    }
  }, [values])

  return (
    <section id="business" className="relative scroll-mt-24 bg-cream py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="07">Business model &amp; financial framework</SectionLabel>
            </Reveal>
            <SectionTitle className="mt-7">
              <span className="block">The numbers,</span>
              <span className="mt-1 block italic text-coffee/55">made answerable.</span>
            </SectionTitle>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.12}>
              <p className="max-w-[42ch] text-[0.98rem] leading-[1.7] text-espresso/65">
                Three formulas hold the model together. Change any input and the model recalculates
                instantly — the defaults are illustrative, not results.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden border border-espresso/15 bg-espresso/15 md:mt-16 md:grid-cols-3">
          {formulas.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.07} className="bg-paper">
              <div className="flex h-full flex-col gap-5 p-5 md:p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-caramel">
                    {f.label}
                  </span>
                  <span className="font-mono text-[0.52rem] text-espresso/25">F0{i + 1}</span>
                </div>
                <p className="font-mono text-[0.8rem] leading-[1.7] text-espresso/75">{f.expression}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Inputs */}
          <Reveal className="lg:col-span-6">
            <div className="border border-espresso/15 bg-paper p-5 md:p-7">
              <div className="flex items-baseline justify-between gap-4 border-b border-espresso/12 pb-4">
                <h3 className="font-display text-[1.5rem] leading-none text-espresso">Model inputs</h3>
                <button
                  type="button"
                  onClick={() => {
                    setValues({ ...financialDefaults })
                    setTouched(false)
                  }}
                  className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-espresso/45 underline decoration-espresso/25 underline-offset-4 transition-colors hover:text-espresso"
                >
                  Reset
                </button>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {fields.map((field) => {
                  const inputId = `${id}-${field.key}`
                  return (
                    <div key={field.key}>
                      <label
                        htmlFor={inputId}
                        className="block font-mono text-[0.56rem] uppercase tracking-[0.14em] text-espresso/55"
                      >
                        {field.label}
                      </label>
                      <div className="mt-2 flex items-center gap-1 border-b border-espresso/20 pb-1.5 transition-colors focus-within:border-caramel">
                        {field.prefix && (
                          <span className="font-mono text-[0.8rem] text-espresso/40">{field.prefix}</span>
                        )}
                        <input
                          id={inputId}
                          type="number"
                          inputMode="numeric"
                          min={field.min}
                          max={field.max}
                          step={field.step}
                          value={Number.isFinite(values[field.key]) ? values[field.key] : ''}
                          onChange={(e) => set(field.key, e.target.value)}
                          aria-describedby={`${inputId}-hint`}
                          className="w-full bg-transparent font-mono text-[1.05rem] tabular-nums text-espresso outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                        />
                        {field.suffix && (
                          <span className="font-mono text-[0.7rem] text-espresso/40">{field.suffix}</span>
                        )}
                      </div>
                      <p id={`${inputId}-hint`} className="mt-1.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-espresso/30">
                        {field.hint}
                      </p>
                    </div>
                  )
                })}
              </div>

              <div className="mt-6 border-t border-espresso/12 pt-4">
                <p className="font-mono text-[0.52rem] uppercase leading-[1.8] tracking-[0.12em] text-espresso/35">
                  Illustrative placeholders · Not the project&rsquo;s financial results · Replace with
                  costed quotes before use
                </p>
              </div>
            </div>
          </Reveal>

          {/* Outputs */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between gap-8 bg-espresso p-5 text-cream md:p-7">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-cream/12 pb-4">
                  <h3 className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-cream/50">
                    Modelled output
                  </h3>
                  <span
                    className={`flex items-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] ${model.valid ? 'text-sage' : 'text-caramel'}`}
                  >
                    <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${model.valid ? 'bg-sage' : 'bg-caramel'}`} />
                    {model.valid ? 'Model valid' : 'Check inputs'}
                  </span>
                </div>

                <div className="mt-6">
                  <p className="font-mono text-[0.54rem] uppercase tracking-[0.16em] text-cream/40">
                    Monthly revenue
                  </p>
                  <p className="mt-2 font-display text-[clamp(2.6rem,2rem+2.4vw,3.8rem)] leading-none tabular-nums text-cream">
                    {inr(model.revenue)}
                  </p>
                </div>

                <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
                  <div>
                    <dt className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-cream/40">
                      Operating profit
                    </dt>
                    <dd
                      className={`mt-1.5 font-mono text-[1.15rem] tabular-nums ${model.profit >= 0 ? 'text-sage' : 'text-caramel'}`}
                    >
                      {inr(model.profit)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-cream/40">
                      Operating margin
                    </dt>
                    <dd className="mt-1.5 font-mono text-[1.15rem] tabular-nums text-cream/85">
                      {model.revenue > 0 ? `${model.margin.toFixed(1)}%` : '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-cream/40">
                      Break-even customers / month
                    </dt>
                    <dd className="mt-1.5 font-mono text-[1.15rem] tabular-nums text-cream/85">
                      {model.breakEvenCustomers !== null ? Math.ceil(model.breakEvenCustomers) : '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-cream/40">
                      Break-even customers / day
                    </dt>
                    <dd className="mt-1.5 font-mono text-[1.15rem] tabular-nums text-caramel">
                      {model.breakEvenPerDay !== null ? Math.ceil(model.breakEvenPerDay) : '—'}
                    </dd>
                  </div>
                </dl>

                {!model.valid && (
                  <p role="status" className="mt-5 border-l-2 border-caramel bg-caramel/10 px-3 py-2 text-[0.76rem] leading-relaxed text-cream/75">
                    Average spend must be higher than variable cost per customer, and daily customers
                    must be above zero, for a break-even point to exist.
                  </p>
                )}

                {/* Cost composition */}
                <div className="mt-7">
                  <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-cream/35">
                    Where the month goes
                  </p>
                  <div className="mt-2.5 flex h-2 w-full overflow-hidden rounded-full bg-cream/10" aria-hidden>
                    <motion.span
                      className="h-full bg-cream/35"
                      animate={{ width: `${model.shares.fixed}%` }}
                      transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <motion.span
                      className="h-full bg-caramel"
                      animate={{ width: `${model.shares.variable}%` }}
                      transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <motion.span
                      className="h-full bg-sage"
                      animate={{ width: `${model.shares.profit}%` }}
                      transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.48rem] uppercase tracking-[0.1em] text-cream/35">
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 bg-cream/35" aria-hidden /> Fixed
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 bg-caramel" aria-hidden /> Variable
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 bg-sage" aria-hidden /> Profit
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4 border-t border-cream/12 pt-4">
                <div>
                  <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-cream/35">
                    Investment recovered in
                  </p>
                  <p className="mt-1 font-mono text-[0.9rem] tabular-nums text-cream/80">
                    {model.paybackMonths !== null ? `${model.paybackMonths.toFixed(1)} months` : 'Not at this model'}
                  </p>
                </div>
                <Note tone="light" className="max-w-[22ch] text-right">
                  Derived from the inputs above — an estimate, not a forecast
                </Note>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-espresso/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <Note>Assumes constant average spend and customer count across all trading days</Note>
          <Note>{touched ? 'Inputs edited in this session' : 'Defaults shown · illustrative only'} · Excludes tax and financing</Note>
        </div>
      </div>
    </section>
  )
}
