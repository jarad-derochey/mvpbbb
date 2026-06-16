import { commerceConfig } from '@/lib/commerce-config'
import { ExternalLinkIcon } from './icons'

export function CommerceSummary() {
  return (
    <div className="flex flex-col justify-center border-gray-200 border-b p-4 py-8 md:w-1/3 md:border-r md:border-b-0 md:py-4 lg:p-6">
      <div className="space-y-4 text-left">
        <h2 className="font-bold text-3xl leading-tight tracking-tight">
          {commerceConfig.headline}
        </h2>
        {commerceConfig.paragraphs.map((p) => (
          <p key={p} className="text-sm leading-relaxed text-gray-700">
            {p}
          </p>
        ))}
        <div className="flex flex-col pt-6">
          <p className="pt-2 pb-2 font-bold text-sm leading-relaxed">{commerceConfig.ctaTitle}</p>
          {commerceConfig.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="flex cursor-pointer items-center pt-1 text-sm leading-relaxed transition-opacity hover:opacity-70"
            >
              {link.label}
              <span className="pl-1">
                <ExternalLinkIcon />
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
