import { useState } from 'react'

const TABS = [
  { key: 'india', label: '🇮🇳 India / UK' },
  { key: 'us',    label: '🇺🇸 USA / Canada' },
  { key: 'aus',   label: '🇦🇺 Aus / NZ' },
]

function NutritionTable({ table, accent }) {
  return (
    <div className="mb-6">
      {table.subtitle && (
        <p className="text-xs font-bold tracking-wide text-gray-500 uppercase mb-3">
          {table.subtitle}
        </p>
      )}

      {/* Summary pills */}
      <div
        className="rounded-2xl p-4 mb-5 flex gap-4 justify-around"
        style={{ background: accent }}
      >
        {table.serving.map((s, i) => (
          <div key={i} className="text-center flex-1">
            <div className="font-righteous text-xl" style={{ color: '#000000aa' }}>
              {s.val}
            </div>
            <div className="text-[10px] font-extrabold uppercase tracking-wide" style={{ color: '#00000066' }}>
              {s.key}
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-gray-100">
        <table className="w-full text-[13px]">
          <thead>
            <tr style={{ background: `${accent}22` }}>
              {table.headers.map((h, i) => (
                <th
                  key={i}
                  className={`py-3 px-4 font-extrabold text-gray-700 tracking-wide text-left ${
                    i > 0 ? 'text-right' : ''
                  }`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, ri) => (
              <tr
                key={ri}
                className={ri % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className={`py-2.5 px-4 text-gray-700 font-semibold ${
                      ci > 0 ? 'text-right' : ''
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {table.note && (
        <p className="text-[11px] text-gray-400 font-semibold mt-3 leading-relaxed">
          {table.note}
        </p>
      )}
    </div>
  )
}

export default function NutritionSection({ nutrition, accent }) {
  const [activeTab, setActiveTab] = useState('india')

  return (
    <section className="reveal bg-gray-50 py-10 px-5">
      <div className="max-w-lg mx-auto">
        <p className="text-xs font-extrabold tracking-[4px] uppercase mb-2" style={{ color: accent }}>
          Nutrition Facts
        </p>
        <h2 className="font-righteous text-3xl text-gray-900 mb-6 leading-tight">
          What's in every ball
        </h2>

        {/* Tab buttons */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-full text-xs font-extrabold tracking-wide border transition-all ${
                activeTab === tab.key
                  ? 'text-white border-transparent shadow-md'
                  : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
              }`}
              style={
                activeTab === tab.key
                  ? { background: accent, borderColor: accent }
                  : {}
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tables for active tab */}
        {nutrition[activeTab].map((table, i) => (
          <NutritionTable key={i} table={table} accent={accent} />
        ))}
      </div>
    </section>
  )
}
