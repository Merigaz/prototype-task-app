const colors = [
  ['primary', 'bg-primary text-on-primary'],
  ['primary-container', 'bg-primary-container text-on-primary-container'],
  ['secondary', 'bg-secondary text-on-secondary'],
  ['secondary-container', 'bg-secondary-container text-on-secondary-container'],
  ['surface', 'bg-surface text-on-surface'],
  ['surface-lowest', 'bg-surface-lowest text-on-surface'],
  ['surface-low', 'bg-surface-low text-on-surface'],
  ['surface-container', 'bg-surface-container text-on-surface'],
  ['surface-high', 'bg-surface-high text-on-surface'],
  ['q1-do', 'bg-q1 text-white'],
  ['q1-container', 'bg-q1-container text-q1'],
  ['q2-schedule', 'bg-q2 text-white'],
  ['q2-container', 'bg-q2-container text-q2'],
  ['q3-delegate', 'bg-q3 text-white'],
  ['q3-container', 'bg-q3-container text-q3'],
  ['q4-eliminate', 'bg-q4 text-white'],
  ['q4-container', 'bg-q4-container text-q4'],
  ['success', 'bg-success text-white'],
  ['success-container', 'bg-success-container text-success'],
  ['error', 'bg-error text-on-error'],
  ['error-container', 'bg-error-container text-on-error-container'],
] as const

export default function Home() {
  return (
    <main className="min-h-screen px-page py-section space-y-gutter-xl">
      {/* Typography scale */}
      <section>
        <p className="font-mono text-label-sm uppercase text-on-surface-variant">
          Typography
        </p>
        <div className="mt-gutter-md space-y-gutter-sm">
          <h1 className="font-display text-display-md">Display MD</h1>
          <h1 className="font-display text-display-md-mobile">Display MD Mobile</h1>
          <h2 className="font-display text-headline-lg">Headline LG</h2>
          <h2 className="font-display text-headline-md">Headline MD</h2>
          <h3 className="text-title-md">Title MD</h3>
          <p className="text-body-lg">Body LG — Instrument Sans regular</p>
          <p className="text-body-md">Body MD — Instrument Sans regular</p>
          <p className="text-label-lg">Label LG — SemiBold</p>
          <p className="text-label-md">Label MD — Medium</p>
          <p className="font-mono text-label-sm">Label SM — Source Code Pro</p>
        </div>
      </section>

      {/* Color swatches */}
      <section>
        <p className="font-mono text-label-sm uppercase text-on-surface-variant">
          Colors
        </p>
        <div className="mt-gutter-md grid grid-cols-2 gap-gutter-md sm:grid-cols-3">
          {colors.map(([name, cls]) => (
            <div
              key={name}
              className={`rounded-md p-gutter-md hairline ${cls}`}
            >
              <p className="text-label-md">{name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Radius showcase */}
      <section>
        <p className="font-mono text-label-sm uppercase text-on-surface-variant">
          Radius
        </p>
        <div className="mt-gutter-md flex flex-wrap gap-gutter-md">
          {[
            ['rounded-sm', 'sm · 8px'],
            ['rounded', 'DEFAULT · 10px'],
            ['rounded-md', 'md · 14px'],
            ['rounded-lg', 'lg · 20px'],
            ['rounded-full', 'full · 9999px'],
          ].map(([cls, label]) => (
            <div
              key={cls}
              className={`bg-surface-lowest hairline flex h-20 w-32 items-center justify-center text-label-md ${cls}`}
            >
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* Example card — demonstrates the "1px hairline instead of shadow" rule */}
      <section>
        <p className="font-mono text-label-sm uppercase text-on-surface-variant">
          Example card
        </p>
        <div className="mt-gutter-md bg-surface-lowest hairline rounded-md p-gutter-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-title-md">Task title</h3>
            <span className="bg-q1-container text-q1 rounded-full px-gutter-md py-gutter-xs font-mono text-label-sm">
              Q1 · Do
            </span>
          </div>
          <p className="mt-gutter-sm text-body-md text-on-surface-variant">
            This card uses a 1px hairline border instead of a drop shadow, per the
            elevation spec.
          </p>
        </div>
      </section>
    </main>
  )
}