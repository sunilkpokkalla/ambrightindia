import { useState, type CSSProperties } from 'react'
import { Pause, Play } from 'lucide-react'

interface LogoPart {
  id: string
  src: string
  alt: string
  tx: string
  ty: string
  rot: string
  sc: string
  delay: string
}

const LOGO_PARTS: LogoPart[] = [
  {
    id: 'left-pillar',
    src: '/images/logo-parts/left-pillar.png',
    alt: '',
    tx: '-38%',
    ty: '28%',
    rot: '-18deg',
    sc: '0.82',
    delay: '0ms',
  },
  {
    id: 'main-blade',
    src: '/images/logo-parts/main-blade.png',
    alt: '',
    tx: '40%',
    ty: '30%',
    rot: '16deg',
    sc: '0.82',
    delay: '70ms',
  },
  {
    id: 'cyan-peak',
    src: '/images/logo-parts/cyan-peak.png',
    alt: '',
    tx: '-24%',
    ty: '-42%',
    rot: '-24deg',
    sc: '0.78',
    delay: '140ms',
  },
  {
    id: 'circuit-node',
    src: '/images/logo-parts/circuit-node.png',
    alt: '',
    tx: '8%',
    ty: '-46%',
    rot: '0deg',
    sc: '0.45',
    delay: '220ms',
  },
  {
    id: 'spark-large',
    src: '/images/logo-parts/spark-large.png',
    alt: '',
    tx: '44%',
    ty: '-36%',
    rot: '45deg',
    sc: '0.5',
    delay: '280ms',
  },
  {
    id: 'spark-small',
    src: '/images/logo-parts/spark-small.png',
    alt: '',
    tx: '56%',
    ty: '-48%',
    rot: '-55deg',
    sc: '0.4',
    delay: '340ms',
  },
]

export default function HeroLogoAssembly() {
  const [paused, setPaused] = useState(false)

  return (
    <div
      className={`logo-assembly-root relative flex flex-col items-center ${paused ? 'is-paused' : ''}`}
    >
      <div
        role="img"
        aria-label="AmBright Tech animated emblem assembling from geometric fragments"
        className="relative flex h-[220px] w-[220px] items-center justify-center sm:h-[250px] sm:w-[250px] lg:h-[280px] lg:w-[280px]"
      >
        {/* Subtle outer orbital alignment rings & precision crosshairs */}
        <svg
          aria-hidden="true"
          viewBox="0 0 300 300"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          {/* Rotating dashed outer orbit */}
          <circle
            cx="150"
            cy="150"
            r="138"
            fill="none"
            stroke="#091F44"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="4 8"
            className="logo-orbit-ring"
          />

          {/* Inner alignment frame ring */}
          <circle
            cx="150"
            cy="150"
            r="112"
            fill="none"
            stroke="#0EA5E9"
            strokeOpacity="0.22"
            strokeWidth="1"
            className="logo-inner-ring"
          />

          {/* Lock-in precision pulse ring */}
          <circle
            cx="150"
            cy="150"
            r="102"
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="1.5"
            className="logo-lock-ring"
          />

          {/* 4 directional outer alignment ticks */}
          <g stroke="#091F44" strokeOpacity="0.28" strokeWidth="1.5" strokeLinecap="round">
            <line x1="150" y1="6" x2="150" y2="18" className="logo-tick logo-tick-top" />
            <line x1="150" y1="282" x2="150" y2="294" className="logo-tick logo-tick-bottom" />
            <line x1="6" y1="150" x2="18" y2="150" className="logo-tick logo-tick-left" />
            <line x1="282" y1="150" x2="294" y2="150" className="logo-tick logo-tick-right" />
          </g>
        </svg>

        {/* Soft luminous backdrop behind the assembled emblem */}
        <div
          aria-hidden="true"
          className="logo-core-glow pointer-events-none absolute h-[62%] w-[62%] rounded-full bg-gradient-to-tr from-[#091F44]/10 via-[#0EA5E9]/15 to-white/60 blur-2xl"
        />

        {/* Split-to-align emblem pieces */}
        <div className="relative h-[68%] w-[68%]">
          {LOGO_PARTS.map((part) => (
            <img
              key={part.id}
              src={part.src}
              alt={part.alt}
              aria-hidden="true"
              draggable={false}
              className="logo-split-piece pointer-events-none absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_6px_18px_rgba(9,31,68,0.12)]"
              style={
                {
                  '--tx': part.tx,
                  '--ty': part.ty,
                  '--rot': part.rot,
                  '--sc': part.sc,
                  '--delay': part.delay,
                } as CSSProperties
              }
            />
          ))}
        </div>
      </div>

      {/* Accessible Pause / Play control for the looping animation */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play logo animation' : 'Pause logo animation'}
        className="motion-reduce:hidden mt-1 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/55 px-2.5 py-1 text-[11px] font-medium text-gray-700 backdrop-blur-md transition-colors hover:bg-white/85 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
      >
        {paused ? <Play size={11} aria-hidden="true" /> : <Pause size={11} aria-hidden="true" />}
        <span>{paused ? 'Play' : 'Pause'}</span>
      </button>
    </div>
  )
}
