'use client'

import { useRef, useState, useCallback } from 'react'
import { GoogleButton } from './google-button'
import { kennelConfig } from '@/lib/kennel-config'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [revealActive, setRevealActive] = useState(false)

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = sectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }, [])

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setRevealActive(true)}
      onMouseLeave={() => setRevealActive(false)}
      className="relative overflow-hidden"
      aria-label={`${kennelConfig.kennelName} hero`}
    >
      {/* Ambient effects */}
      <div className="huly-beam-glow" aria-hidden="true" />
      <div className="huly-beam" aria-hidden="true" />
      <div className="huly-grid" aria-hidden="true" />

      {/* Cursor spotlight reveal layer */}
      <div
        className={`huly-reveal ${revealActive ? 'is-active' : ''}`}
        aria-hidden="true"
      >
        <img
          src={kennelConfig.photoUrls[0]}
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-3xl px-6 pt-24 pb-16 text-center sm:pt-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent-gold/30 bg-accent-gold/10 px-4 py-1.5 text-sm font-medium text-accent-gold">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-gold" />
          Founding kennels · 20 seats open
        </span>

        <h1 className="huly-headline mt-8 text-balance font-heading text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl">
          {kennelConfig.heroHeadline}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-ink">
          {kennelConfig.heroSubline}
        </p>

        <div className="mt-10 flex justify-center">
          <GoogleButton className="!bg-accent-gold !text-[#060709] huly-cta-glow" />
        </div>

        <p className="mt-5 text-sm text-muted-ink/70">
          Move your cursor — see what&apos;s behind the black.
        </p>
      </div>
    </section>
  )
}
