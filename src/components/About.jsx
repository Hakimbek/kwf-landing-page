import { useTranslation, Trans } from 'react-i18next'

const VALUE_ICONS = [
  // Certified Quality
  <svg key="q" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
  </svg>,
  // Full Customization
  <svg key="c" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
  </svg>,
  // Eco-Friendly
  <svg key="e" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
  </svg>,
  // Fast Turnaround
  <svg key="f" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>,
]

export default function About() {
  const { t } = useTranslation()
  const values = t('about.values', { returnObjects: true })
  const flutes = t('about.flutes', { returnObjects: true })

  return (
    <section id="about" className="py-24 bg-kraft-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <span className="text-amber-500 font-semibold uppercase tracking-widest text-sm">
              {t('about.label')}
            </span>
            <h2 className="section-title mt-2 mb-6">{t('about.title')}</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              <Trans
                i18nKey="about.p1"
                components={{ b: <strong className="text-navy-800" /> }}
              />
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              {t('about.p2')}
            </p>
            <div className="flex justify-center">
              <a href="#contact" className="btn-primary">
                {t('about.cta')}
              </a>
            </div>
          </div>

          {/* Right: values grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-kraft-100">
                <div className="w-11 h-11 rounded-lg bg-navy-800 text-amber-400 flex items-center justify-center mb-4">
                  {VALUE_ICONS[i]}
                </div>
                <h3 className="font-heading font-bold text-navy-800 mb-1">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Flute types info bar */}
        <div className="mt-16 bg-navy-800 rounded-2xl p-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {flutes.map((f, i) => (
            <div key={i}>
              <p className="font-heading font-bold text-amber-400 text-lg">{f.type}</p>
              <p className="text-white/60 text-sm mt-1">{f.use}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
