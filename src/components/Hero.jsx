import { useTranslation } from 'react-i18next'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section className="relative min-h-screen flex items-center bg-navy-800 overflow-hidden">
      {/* Background corrugated pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="corrugated" x="0" y="0" width="40" height="20" patternUnits="userSpaceOnUse">
              <path d="M0 10 Q10 0 20 10 Q30 20 40 10" stroke="#c8902b" strokeWidth="1.5" fill="none"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#corrugated)"/>
        </svg>
      </div>

      {/* Decorative box shape */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[45%] h-[80%] opacity-10 hidden lg:block">
        <svg viewBox="0 0 400 350" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <polygon points="200,20 380,100 380,250 200,330 20,250 20,100" stroke="#c8902b" strokeWidth="4" fill="#c8902b" fillOpacity="0.15"/>
          <line x1="200" y1="20" x2="200" y2="330" stroke="#c8902b" strokeWidth="2" strokeDasharray="8 4"/>
          <line x1="20" y1="100" x2="380" y2="100" stroke="#c8902b" strokeWidth="2" strokeDasharray="8 4"/>
          <line x1="20" y1="250" x2="380" y2="250" stroke="#c8902b" strokeWidth="2" strokeDasharray="8 4"/>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-20">
        <div className="max-w-2xl">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 border border-amber-500/30">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            {t('hero.badge')}
          </span>

          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
            {t('hero.title_before')}{' '}
            <span className="text-amber-400">{t('hero.title_highlight')}</span>{' '}
            {t('hero.title_after')}
          </h1>

          <p className="mt-6 text-white/70 text-lg md:text-xl leading-relaxed">
            {t('hero.description')}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="btn-primary text-lg">
              {t('hero.cta_primary')}
            </a>
            <a href="#products" className="btn-outline text-lg">
              {t('hero.cta_secondary')}
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 border-t border-white/10 pt-10">
            {[
              { value: t('hero.stats.leadtime_value'), label: t('hero.stats.leadtime_label') },
              { value: t('hero.stats.clients_value'), label: t('hero.stats.clients_label') },
              { value: t('hero.stats.boxes_value'),   label: t('hero.stats.boxes_label') },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-3xl font-bold text-amber-400">{stat.value}</p>
                <p className="text-white/50 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
