import { integrityLog, responsibleAI } from '../lib/data'
import { Note, Reveal, SectionLabel, SectionTitle } from '../components/ui'

const columns = ['AI tool & date', 'Task', 'AI output', 'Verification', 'Error or bias', 'Human correction', 'Final decision']

export function Responsible() {
  return (
    <section id="responsible" className="relative scroll-mt-24 bg-paper py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="07.2">Responsible AI &amp; data privacy</SectionLabel>
            </Reveal>
            <SectionTitle className="mt-7">
              <span className="block">A method,</span>
              <span className="mt-1 block italic text-coffee/55">not a disclaimer.</span>
            </SectionTitle>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.12}>
              <p className="max-w-[42ch] text-[0.98rem] leading-[1.7] text-espresso/65">
                Customer research runs on trust. These six rules governed how the data was handled
                and how AI was allowed to touch it.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-x-12 gap-y-0 lg:grid-cols-2">
          {responsibleAI.map((rule, i) => (
            <Reveal key={rule.title} delay={(i % 2) * 0.06}>
              <div className="group flex gap-5 border-t border-espresso/15 py-6">
                <span className="mt-1 font-mono text-[0.58rem] tracking-[0.14em] text-caramel">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-[1.4rem] leading-tight text-espresso">{rule.title}</h3>
                  <p className="mt-1.5 max-w-[44ch] text-[0.86rem] leading-[1.7] text-espresso/60">
                    {rule.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <SectionLabel>AI integrity log</SectionLabel>
            <Note>Placeholder template — replaced with the actual project log at submission</Note>
          </div>

          <Reveal className="mt-5">
            <div className="relative">
              <div className="overflow-x-auto border border-espresso/15">
                <table className="w-full min-w-[980px] border-collapse text-left">
                  <caption className="sr-only">
                    AI integrity log template with placeholder entries documenting tool use, verification,
                    errors and human decisions.
                  </caption>
                  <thead>
                    <tr className="bg-cream/70">
                      {columns.map((col) => (
                        <th
                          key={col}
                          scope="col"
                          className="border-b border-espresso/15 px-4 py-3 font-mono text-[0.52rem] font-medium uppercase tracking-[0.12em] text-espresso/50"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {integrityLog.map((row, i) => (
                      <tr key={i} className="align-top transition-colors duration-300 hover:bg-cream/60">
                        <td className="border-b border-espresso/10 px-4 py-4 font-mono text-[0.68rem] text-espresso/45">
                          <span className="block text-espresso/30">{row.date}</span>
                          {row.tool}
                        </td>
                        <td className="border-b border-espresso/10 px-4 py-4 text-[0.76rem] leading-relaxed text-espresso/75">
                          {row.task}
                        </td>
                        <td className="border-b border-espresso/10 px-4 py-4 text-[0.76rem] leading-relaxed text-espresso/60">
                          {row.output}
                        </td>
                        <td className="border-b border-espresso/10 px-4 py-4 text-[0.76rem] leading-relaxed text-espresso/60">
                          {row.verification}
                        </td>
                        <td className="border-b border-espresso/10 px-4 py-4 text-[0.76rem] leading-relaxed text-espresso/60">
                          {row.error}
                        </td>
                        <td className="border-b border-espresso/10 px-4 py-4 text-[0.76rem] leading-relaxed text-espresso/60">
                          {row.correction}
                        </td>
                        <td className="border-b border-espresso/10 px-4 py-4">
                          <span className="inline-flex rounded-full border border-espresso/20 px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-espresso/60">
                            {row.decision}
                          </span>
                        </td>
                      </tr>
                    ))}
                    <tr>
                      <td colSpan={columns.length} className="px-4 py-5">
                        <p className="font-mono text-[0.56rem] uppercase leading-[1.9] tracking-[0.12em] text-espresso/35">
                          Add one row per AI-assisted task · Record errors verbatim · Never enter names,
                          contact details, IDs or confidential information into AI
                        </p>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-[linear-gradient(90deg,transparent,rgba(255,253,248,0.9))] md:hidden"
              />
            </div>
          </Reveal>

          <div className="mt-6 grid gap-4 border-t border-espresso/12 pt-5 md:grid-cols-3">
            <Note>No participant names, emails or identifiers were used</Note>
            <Note>AI assistance is disclosed in the project submission</Note>
            <Note>Every figure is traceable to the 15-response export</Note>
          </div>
        </div>
      </div>
    </section>
  )
}
