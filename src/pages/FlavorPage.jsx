import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import NutritionSection from '../components/NutritionSection'
import IngredientsSection from '../components/IngredientsSection'

export default function FlavorPage({ flavor }) {
  const navigate = useNavigate()
  const mainRef  = useRef(null)

  /* Scroll-reveal via IntersectionObserver */
  useEffect(() => {
    const els = mainRef.current?.querySelectorAll('.reveal') ?? []
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [flavor.slug])

  /* Scroll to top when flavor changes */
  useEffect(() => { window.scrollTo(0, 0) }, [flavor.slug])

  const { accent, accentDark, heroBg } = flavor

  return (
    <main ref={mainRef} className="min-h-screen overflow-x-hidden" style={{ background: '#FAFFFE' }}>

      {/* ── Hero ── */}
      <section
        className="relative flex flex-col items-center justify-center min-h-screen px-6 py-16 overflow-hidden"
        style={{ background: heroBg }}
      >
        {/* Glow orbs */}
        <div className="absolute w-[500px] h-[500px] rounded-full pointer-events-none animate-orb-pulse"
          style={{
            background: `radial-gradient(circle, ${accent}29 0%, transparent 70%)`,
            top: '-120px', right: '-120px',
          }}
        />
        <div className="absolute w-[350px] h-[350px] rounded-full pointer-events-none animate-orb-pulse-delay"
          style={{
            background: `radial-gradient(circle, ${accent}1a 0%, transparent 70%)`,
            bottom: '-80px', left: '-80px',
          }}
        />

        {/* Back button */}
        <button
          onClick={() => navigate('/')}
          className="absolute top-6 left-5 z-10 flex items-center gap-2 text-white/60 hover:text-white
                     text-xs font-extrabold tracking-widest uppercase transition-colors"
        >
          ← All Flavours
        </button>

        {/* Brand */}
        <p
          className="text-xs tracking-[5px] uppercase font-righteous mb-3 animate-fade-up"
          style={{ color: accent }}
        >
          shareat foods presents
        </p>

        {/* Pack image */}
        <div className="relative z-[2] w-[240px] mb-7 animate-float-pack drop-shadow-[0_28px_40px_rgba(0,0,0,0.65)]"
          style={{ filter: `drop-shadow(0 0 35px ${accent}59)` }}
        >
          <img src={flavor.image} alt={flavor.name} className="w-full h-auto block" />
        </div>

        {/* Title */}
        <h1 className="font-righteous text-[52px] text-white text-center leading-none animate-fade-up-2">
          MINIMOS
          <span className="block text-[22px] mt-1.5 tracking-[2px]" style={{ color: accent }}>
            {flavor.name}
          </span>
        </h1>

        {/* Flavor pill */}
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90
                        px-5 py-2 rounded-full text-xs font-bold tracking-[2px] uppercase mt-4 mb-6 animate-fade-up-3">
          {flavor.flavorTag}
        </div>

        {/* Badges */}
        <div className="flex gap-2.5 flex-wrap justify-center mb-8 animate-fade-up-4">
          {flavor.badges.map(b => (
            <span
              key={b}
              className="bg-white/10 border border-white/18 text-white/85 px-4 py-1.5 rounded-full text-xs font-bold"
            >
              {b}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href={flavor.buyUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2.5 font-righteous text-[17px] px-9 py-4 rounded-full
                     no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 animate-fade-up-5"
          style={{
            background:  accent,
            color:       accentDark,
            boxShadow:   `0 8px 30px ${accent}59`,
          }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 14px 40px ${accent}80` }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 8px 30px ${accent}59` }}
        >
          {flavor.buyLabel}
        </a>
      </section>

      {/* ── Nutrition ── */}
      <NutritionSection nutrition={flavor.nutrition} accent={accent} />

      {/* ── Ingredients ── */}
      <IngredientsSection ingredients={flavor.ingredients} accent={accent} />

      {/* ── Recipe Video ── */}
      <section className="reveal bg-gray-50 py-10 px-5">
        <div className="max-w-lg mx-auto">
          <p className="text-xs font-extrabold tracking-[4px] uppercase mb-2" style={{ color: accent }}>
            Recipe Video
          </p>
          <h2 className="font-righteous text-3xl text-gray-900 mb-6 leading-tight">
            Watch how to make it
          </h2>
          <div
            className="rounded-3xl flex flex-col items-center justify-center text-center py-14 px-6"
            style={{ background: `${accent}18`, border: `2px dashed ${accent}40` }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-5 font-bold text-white"
              style={{ background: accent }}
            >
              ▶
            </div>
            <h3 className="font-righteous text-xl text-gray-800 mb-3">{flavor.recipeTitle}</h3>
            <p className="text-sm text-gray-500 font-semibold leading-relaxed">
              Official recipe video coming soon.<br />
              Follow us on Instagram{' '}
              <a
                href="https://www.instagram.com/shareatfoods"
                target="_blank"
                rel="noreferrer"
                className="font-extrabold"
                style={{ color: accent }}
              >
                @shareatfoods
              </a>{' '}
              for the latest!
            </p>
          </div>
        </div>
      </section>

      {/* ── Buy ── */}
      <section
        className="reveal py-12 px-5"
        style={{ background: `linear-gradient(135deg, ${accentDark} 0%, ${accent}33 100%)` }}
      >
        <div className="max-w-lg mx-auto text-center">
          <p className="text-xs font-extrabold tracking-[4px] uppercase mb-2 text-white/50">
            Where to Buy
          </p>
          <h2 className="font-righteous text-3xl text-white mb-8 leading-tight">
            {flavor.buyTitle}
          </h2>
          <a
            href={flavor.buyUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-3 font-righteous text-[18px] py-5 px-8
                       rounded-full no-underline w-full transition-[transform,box-shadow] duration-200
                       hover:-translate-y-0.5"
            style={{
              background: accent,
              color:      accentDark,
              boxShadow:  `0 8px 30px ${accent}59`,
            }}
          >
            {flavor.buyLabel}
          </a>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-9 px-6 text-center" style={{ background: '#080400' }}>
        <div className="font-righteous text-[26px] mb-1" style={{ color: accent }}>shareat</div>
        <p className="text-[10px] text-white/35 tracking-[2px] uppercase mb-5">
          Foods · Ahmedabad, India
        </p>
        <hr className="border-white/10 mb-5" />
        <p className="text-[10px] text-white/20">© 2025 Shareat Foods. All rights reserved.</p>
      </footer>

    </main>
  )
}
