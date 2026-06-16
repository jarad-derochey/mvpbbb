import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { LiveCamCard } from '@/components/live-cam-card'
import { Features } from '@/components/features'
import { CtaBand } from '@/components/cta-band'
import { SiteFooter } from '@/components/site-footer'
import { kennelConfig } from '@/lib/kennel-config'

export default function Page() {
  return (
    <main
      className="theme-home-dark min-h-screen bg-background font-sans"
      style={
        {
          '--accent-gold': kennelConfig.accentColor,
          '--accent': kennelConfig.accentColor,
        } as React.CSSProperties
      }
    >
      <SiteNav />
      <Hero />
      <LiveCamCard />
      <Features />
      <CtaBand />
      <SiteFooter />
    </main>
  )
}
