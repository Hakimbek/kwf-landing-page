import { useTranslation } from 'react-i18next'
import i18n from '../i18n/index.js'

const LANGS = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'uz', label: 'UZ' },
]

export default function LanguageSwitcher() {
  const { i18n: i18nInstance } = useTranslation()
  const current = i18nInstance.language

  const change = (code) => {
    i18n.changeLanguage(code)
    localStorage.setItem('kwf-lang', code)
  }

  return (
    <div className="flex items-center gap-1 bg-white/10 rounded-lg p-1">
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => change(code)}
          className={`px-2.5 py-1 rounded-md text-sm font-semibold transition-all ${
            current === code
              ? 'bg-amber-500 text-white'
              : 'text-white/70 hover:text-white'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
