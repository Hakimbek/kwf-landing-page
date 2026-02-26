import { useTranslation } from 'react-i18next'

// Icons are JSX so they stay here; text comes from translations
const ICONS = [
  // RSC
  <svg key="rsc" viewBox="0 0 48 48" fill="none" className="w-12 h-12">
    <rect x="4" y="14" width="40" height="28" rx="2" stroke="currentColor" strokeWidth="2.5"/>
    <path d="M4 20h40M16 14V8h16v6" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
  </svg>,
  // Die-Cut
  <svg key="die" viewBox="0 0 48 48" fill="none" className="w-12 h-12">
    <path d="M6 36L12 12h24l6 24H6z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M12 12V8h24v4" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M16 36V24M32 36V24M6 24h36" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2"/>
  </svg>,
  // Double-Wall
  <svg key="dw" viewBox="0 0 48 48" fill="none" className="w-12 h-12">
    <rect x="6" y="16" width="36" height="24" rx="2" stroke="currentColor" strokeWidth="2.5"/>
    <rect x="10" y="20" width="28" height="16" rx="1" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2"/>
    <path d="M6 22h36" stroke="currentColor" strokeWidth="2"/>
  </svg>,
  // Telescoping
  <svg key="tel" viewBox="0 0 48 48" fill="none" className="w-12 h-12">
    <rect x="4" y="20" width="40" height="20" rx="2" stroke="currentColor" strokeWidth="2.5"/>
    <rect x="8" y="12" width="32" height="12" rx="2" stroke="currentColor" strokeWidth="2.5"/>
    <path d="M12 20V32M36 20V32" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2"/>
  </svg>,
  // Partitioned
  <svg key="part" viewBox="0 0 48 48" fill="none" className="w-12 h-12">
    <rect x="4" y="12" width="40" height="30" rx="2" stroke="currentColor" strokeWidth="2.5"/>
    <path d="M16 12v30M32 12v30M4 26h40" stroke="currentColor" strokeWidth="2"/>
  </svg>,
  // Custom Printed
  <svg key="print" viewBox="0 0 48 48" fill="none" className="w-12 h-12">
    <rect x="4" y="14" width="40" height="26" rx="2" stroke="currentColor" strokeWidth="2.5"/>
    <path d="M14 26h20M24 18v16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <rect x="8" y="18" width="8" height="6" rx="1" fill="currentColor" opacity="0.25"/>
    <rect x="32" y="28" width="8" height="6" rx="1" fill="currentColor" opacity="0.25"/>
  </svg>,
]

export default function Products() {
  const { t } = useTranslation()
  const items = t('products.items', { returnObjects: true })

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-amber-500 font-semibold uppercase tracking-widest text-sm">
            {t('products.label')}
          </span>
          <h2 className="section-title mt-2">{t('products.title')}</h2>
          <p className="section-subtitle">{t('products.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((p, i) => (
            <div
              key={i}
              className="group bg-kraft-50 border border-kraft-100 rounded-2xl p-7 hover:shadow-lg hover:border-amber-200 transition-all duration-300"
            >
              <div className="text-navy-700 group-hover:text-amber-500 transition-colors mb-4">
                {ICONS[i]}
              </div>
              <h3 className="font-heading font-bold text-navy-800 text-lg mb-2">{p.name}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-navy-800/5 text-navy-700 text-xs font-medium px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="#contact" className="btn-primary">
            {t('products.cta')}
          </a>
        </div>
      </div>
    </section>
  )
}
