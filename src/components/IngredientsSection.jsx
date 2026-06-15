import { useState } from 'react'

const LANG_TABS = [
  { key: 'en', label: '🇬🇧 English' },
  { key: 'fr', label: '🇫🇷 Français' },
  { key: 'ar', label: '🇸🇦 عربي' },
]

export default function IngredientsSection({ ingredients, accent }) {
  const [activeLang, setActiveLang] = useState('en')
  const ing = ingredients[activeLang]
  const isArabic = activeLang === 'ar'

  return (
    <section className="reveal bg-white py-10 px-5">
      <div className="max-w-lg mx-auto">
        <p className="text-xs font-extrabold tracking-[4px] uppercase mb-2" style={{ color: accent }}>
          Ingredients
        </p>
        <h2 className="font-righteous text-3xl text-gray-900 mb-6 leading-tight">
          Simple, clean &amp; wholesome
        </h2>

        {/* Language tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {LANG_TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveLang(tab.key)}
              className={`px-4 py-2 rounded-full text-xs font-extrabold tracking-wide border transition-all ${
                activeLang === tab.key
                  ? 'text-white border-transparent shadow-md'
                  : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
              }`}
              style={
                activeLang === tab.key
                  ? { background: accent, borderColor: accent }
                  : {}
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div dir={isArabic ? 'rtl' : 'ltr'} className={isArabic ? 'font-["Segoe_UI",Tahoma,Arial,sans-serif]' : ''}>
          {/* Magic Balls box */}
          <div
            className="bg-white rounded-[18px] p-[22px] shadow-[0_4px_18px_rgba(0,0,0,0.05)] text-[13.5px] text-gray-700 font-semibold leading-[1.8] mb-4"
            style={{
              borderLeft:  isArabic ? 'none'          : `4px solid ${accent}`,
              borderRight: isArabic ? `4px solid ${accent}` : 'none',
            }}
          >
            <strong style={{ color: '#111' }}>
              {isArabic ? 'كرات سحرية: ' : 'Magic Balls: '}
            </strong>
            {ing.balls}
          </div>

          {/* Seasoning box */}
          <div
            className="bg-white rounded-[18px] p-[22px] shadow-[0_4px_18px_rgba(0,0,0,0.05)] text-[13.5px] text-gray-700 font-semibold leading-[1.8] mb-4"
            style={{
              borderLeft:  isArabic ? 'none'          : `4px solid ${accent}`,
              borderRight: isArabic ? `4px solid ${accent}` : 'none',
            }}
          >
            {ing.seasoning}

            {/* Allergen */}
            <div className="mt-4 pt-4 border-t border-dashed border-gray-200 text-xs text-red-600 font-bold">
              {ing.allergen}
            </div>
            {ing.insNote && (
              <p className="text-[11px] text-gray-400 font-semibold mt-2">{ing.insNote}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
