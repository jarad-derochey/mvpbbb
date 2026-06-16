import { commerceConfig } from '@/lib/commerce-config'

export function CommerceBanner() {
  return (
    <div className="fixed top-0 left-0 z-40 flex h-10 w-full flex-wrap items-center justify-center bg-gray-900 text-white">
      <div className="flex h-full flex-wrap items-center justify-center px-4 text-center text-xs sm:text-sm">
        {commerceConfig.bannerText}
      </div>
    </div>
  )
}

export function CommerceNavbar() {
  return (
    <header className="fixed top-10 left-0 z-30 w-full border-gray-200 border-b bg-white">
      <div className="mx-auto flex h-11 max-w-5xl items-center px-4 py-2 lg:px-6">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="font-bold text-base tracking-tight no-underline">
              {commerceConfig.brandLabel}
            </a>
            <span className="rounded-sm bg-gray-100 px-2 py-0.5 font-regular text-gray-700 text-xs">
              Demo
            </span>
          </div>
          <nav className="flex items-center gap-4">
            <a href="/" className="text-xs no-underline transition-opacity hover:opacity-70">
              Home
            </a>
            <a href="/shop" className="text-xs no-underline transition-opacity hover:opacity-70">
              Shop
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
