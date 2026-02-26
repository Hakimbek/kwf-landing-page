import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-900 text-white/60 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-heading font-bold text-white text-lg">
          <span className="text-amber-400">KWF</span>
        </p>
        <p className="text-sm">© {year} Karton Works Factory. {t('footer.rights')}</p>
        <div className="flex gap-6 text-sm">
          <a href="#products" className="hover:text-amber-400 transition-colors">{t('nav.products')}</a>
          <a href="#about"    className="hover:text-amber-400 transition-colors">{t('nav.about')}</a>
          <a href="#contact"  className="hover:text-amber-400 transition-colors">{t('nav.contact')}</a>
        </div>
      </div>
    </footer>
  )
}
