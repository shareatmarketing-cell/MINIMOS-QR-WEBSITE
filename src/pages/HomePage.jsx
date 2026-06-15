import { useNavigate } from 'react-router-dom'
import { FLAVORS } from '../data/flavors'

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="noise-overlay min-h-screen bg-[#0A0A0A] text-[#FAFAF5] overflow-x-hidden">

      {/* ── Hero ── */}
      <div className="relative z-[1] px-6 pt-[70px] pb-5 text-center overflow-hidden">
        {/* Glow orb */}
        <div className="absolute w-[500px] h-[500px] rounded-full pointer-events-none animate-glow-pulse top-1/2 left-1/2"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 65%)',
            transform: 'translate(-50%,-50%)',
          }}
        />

        <p className="text-[11px] tracking-[5px] uppercase text-white/40 mb-4 animate-fade-up">
          shareat foods
        </p>
        <h1 className="font-righteous text-white leading-none mb-0 animate-fade-up-1"
          style={{ fontSize: 'clamp(60px, 18vw, 96px)' }}>
          MINIMOS
        </h1>
        <p className="font-righteous text-[16px] text-white/35 tracking-[4px] uppercase my-3 animate-fade-up-2">
          Whole Wheat · Ready-to-Fry Magic Balls
        </p>
        <p className="text-[14px] text-white/45 font-semibold mb-10 animate-fade-up-3">
          Pick your flavour &amp; get the party started 🎉
        </p>
      </div>

      {/* ── Flavour Cards ── */}
      <div className="relative z-[1] flex flex-col gap-4 px-5 pb-16 max-w-[480px] mx-auto">
        {FLAVORS.map((flavor, i) => (
          <FlavorCard
            key={flavor.slug}
            flavor={flavor}
            index={i}
            onClick={() => navigate(`/${flavor.slug}`)}
          />
        ))}
      </div>

      {/* ── Bottom badges ── */}
      <div className="relative z-[1] text-center pb-10 px-5">
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          {['🌾 100% Whole Wheat', '✅ No Maida', '🏠 Made in India', '🎉 5 Flavours'].map(b => (
            <span
              key={b}
              className="text-[11px] font-bold text-white/60 border border-white/15 rounded-full px-3 py-1.5 bg-white/5"
            >
              {b}
            </span>
          ))}
        </div>
        <div className="font-righteous text-2xl text-white/20 mb-1">shareat</div>
        <div className="text-[10px] tracking-[3px] text-white/15 uppercase">
          © 2025 SHAREAT FOODS · AHMEDABAD
        </div>
      </div>
    </div>
  )
}

/* ── Individual card ── */
function FlavorCard({ flavor, index, onClick }) {
  const delay = `${0.1 + index * 0.08}s`

  return (
    <button
      onClick={onClick}
      className="relative rounded-3xl overflow-hidden cursor-pointer flex items-center h-[120px] w-full text-left group
                 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                 hover:-translate-y-1 hover:scale-[1.015]
                 animate-fade-up opacity-0"
      style={{
        background:  flavor.cardBg,
        boxShadow:   `0 6px 30px ${flavor.shadowColor}`,
        animationDelay:    delay,
        animationFillMode: 'both',
        '--hover-shadow':  `0 18px 50px ${flavor.shadowHover}`,
      }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 18px 50px ${flavor.shadowHover}` }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 6px 30px ${flavor.shadowColor}` }}
    >
      {/* Accent stripe */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 rounded-l-full"
        style={{ background: flavor.stripe }}
      />

      {/* Pack image */}
      <div className="w-[110px] h-[120px] flex-shrink-0 relative flex items-center justify-center overflow-visible">
        <img
          src={flavor.image}
          alt={flavor.name}
          className="absolute bottom-0 left-1/2 h-[140px] w-auto object-contain
                     transition-transform duration-[350ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]
                     group-hover:-translate-y-2.5 group-hover:scale-110
                     drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
          style={{ transform: 'translateX(-50%)' }}
        />
      </div>

      {/* Text */}
      <div className="flex-1 py-[18px] pr-[18px] pl-1.5 flex flex-col justify-center">
        <div className="text-[10px] font-extrabold tracking-[3px] opacity-35 mb-0.5">
          {flavor.num}
        </div>
        <div className="font-righteous text-[22px] text-white leading-tight mb-1">
          {flavor.name}
        </div>
        <div className="text-[11px] font-bold opacity-50 mb-3 leading-snug">
          {flavor.subtitle}
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-extrabold
                         tracking-wide uppercase border border-white/15 bg-white/[0.07] text-white/80
                         w-fit transition-colors duration-200 group-hover:bg-white/[0.15]">
          {flavor.emoji} Explore →
        </span>
      </div>
    </button>
  )
}
