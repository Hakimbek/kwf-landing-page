import { useState } from 'react'
import { useTranslation, Trans } from 'react-i18next'

const initialForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  boxType: '',
  quantity: '',
  dimensions: '',
  message: '',
}

const CONTACT_INFO = [
  {
    labelKey: 'contact.info.phone_label',
    value: '+998 99 560 61 66',
    value2: '+998 99 560 00 62',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    labelKey: 'contact.info.address_label',
    value: 'Urgench, Khorezm, Uzbekistan',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    labelKey: 'contact.info.hours_label',
    valueKey: 'contact.info.hours_value',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

export default function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const boxTypes = t('contact.form.box_types', { returnObjects: true })

  const validate = () => {
    const e = {}
    if (!form.name.trim())     e.name     = t('contact.validation.name_required')
    if (!form.email.trim())    e.email    = t('contact.validation.email_required')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                               e.email    = t('contact.validation.email_invalid')
    if (!form.quantity.trim()) e.quantity = t('contact.validation.quantity_required')
    return e
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    // TODO: send form data to backend / email service
    console.log('Quote request:', form)
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-amber-500 font-semibold uppercase tracking-widest text-sm">
            {t('contact.label')}
          </span>
          <h2 className="section-title mt-2">{t('contact.title')}</h2>
          <p className="section-subtitle">{t('contact.subtitle')}</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="font-heading font-bold text-navy-800 text-xl mb-4">
                {t('contact.label')}
              </h3>
              <div className="space-y-4">
                {CONTACT_INFO.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-navy-800 text-amber-400 flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
                        {t(item.labelKey)}
                      </p>
                      <p className="text-navy-800 font-medium">
                        {item.valueKey ? t(item.valueKey) : item.value}
                      </p>
                      {item.value2 && (
                        <p className="text-navy-800 font-medium">{item.value2}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-kraft-50 rounded-xl p-6 border border-kraft-100">
              <p className="font-heading font-bold text-navy-800 mb-2">
                {t('contact.min_order.title')}
              </p>
              <p className="text-gray-500 text-sm">
                <Trans
                  i18nKey="contact.min_order.text"
                  components={{ b: <strong className="text-navy-800" /> }}
                />
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16 bg-kraft-50 rounded-2xl border border-kraft-100">
                <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-heading font-bold text-navy-800 text-2xl mb-2">
                  {t('contact.success.title')}
                </h3>
                <p className="text-gray-500 mb-6 max-w-sm">
                  {t('contact.success.description')}
                </p>
                <button onClick={() => setSubmitted(false)} className="btn-primary">
                  {t('contact.success.back')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-kraft-50 rounded-2xl border border-kraft-100 p-8 space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label={t('contact.form.name_label')}    name="name"    placeholder={t('contact.form.name_placeholder')}    value={form.name}    onChange={handleChange} error={errors.name} />
                  <Field label={t('contact.form.company_label')} name="company" placeholder={t('contact.form.company_placeholder')} value={form.company} onChange={handleChange} />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label={t('contact.form.email_label')} name="email" type="email" placeholder={t('contact.form.email_placeholder')} value={form.email} onChange={handleChange} error={errors.email} />
                  <Field label={t('contact.form.phone_label')} name="phone" type="tel"   placeholder={t('contact.form.phone_placeholder')} value={form.phone} onChange={handleChange} />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {t('contact.form.box_type_label')}
                    </label>
                    <select
                      name="boxType"
                      value={form.boxType}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    >
                      <option value="">{t('contact.form.box_type_placeholder')}</option>
                      {boxTypes.map((bt) => (
                        <option key={bt}>{bt}</option>
                      ))}
                    </select>
                  </div>
                  <Field label={t('contact.form.quantity_label')} name="quantity" placeholder={t('contact.form.quantity_placeholder')} value={form.quantity} onChange={handleChange} error={errors.quantity} />
                </div>
                <Field label={t('contact.form.dimensions_label')} name="dimensions" placeholder={t('contact.form.dimensions_placeholder')} value={form.dimensions} onChange={handleChange} />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    {t('contact.form.message_label')}
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder={t('contact.form.message_placeholder')}
                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary w-full text-center">
                  {t('contact.form.submit')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', placeholder, value, onChange, error }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full bg-white border rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent ${
          error ? 'border-red-400' : 'border-gray-200'
        }`}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
}
