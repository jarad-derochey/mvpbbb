import { Lock } from 'lucide-react'
import { GoogleButton } from './google-button'

const chips = [
  'Live Cam',
  'Buyer Inbox',
  'Health Records',
  'Content Engine',
  'Store',
  'Network',
]

export function CtaBand() {
  return (
    <section className="bg-ink py-20">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-balance font-heading text-4xl font-black leading-tight tracking-tight text-surface sm:text-5xl">
          Everything&apos;s behind door number one.
        </h2>

        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {chips.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-1.5 rounded-full border border-surface/15 bg-surface/5 px-3.5 py-1.5 text-sm font-medium text-surface/70"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              {chip}
            </span>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <GoogleButton className="!bg-surface !text-ink" />
        </div>

        <p className="mt-4 text-sm text-surface/50">
          By continuing you agree to our Terms and Privacy Policy.
        </p>
      </div>
    </section>
  )
}
