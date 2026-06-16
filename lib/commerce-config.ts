export type CommerceProduct = {
  id: string
  name: string
  price: number
  image: string
}

export type CommerceConfig = {
  brandLabel: string
  bannerText: string
  currency: string
  headline: string
  paragraphs: string[]
  ctaTitle: string
  links: { label: string; href: string }[]
  products: CommerceProduct[]
}

/**
 * Edit this file to change the storefront copy and products.
 * Drop product images into /public/commerce and reference them by path.
 */
export const commerceConfig: CommerceConfig = {
  brandLabel: 'Onchain Store',
  bannerText: 'This is a demo store. These products are not for sale.',
  currency: 'USDC',
  headline: 'The future of commerce is less fee. More creativity.',
  paragraphs: [
    "People and businesses lose tens of billions of dollars in transaction fees and countless hours in delays to the current system that they wouldn't with onchain payments.",
    "We're updating the system so it's cheaper and faster.",
  ],
  ctaTitle: 'BUILD YOUR ONCHAIN STORE',
  links: [
    { label: 'FORK THIS TEMPLATE', href: 'https://github.com/coinbase/onchain-commerce-template' },
    { label: 'VIEW DOCS', href: 'https://onchainkit.xyz' },
  ],
  products: [
    { id: 'product1', name: `'BUILDER' JACKET`, price: 0.04, image: '/commerce/jacket.png' },
    { id: 'product2', name: `'CAFFEINATED TO BUILD' MUG`, price: 0.02, image: '/commerce/mug.png' },
    { id: 'product3', name: `'HYDRATED TO BUILD' BOTTLE`, price: 0.01, image: '/commerce/bottle.png' },
    { id: 'product4', name: `'STAY CURIOUS' CAP`, price: 0.03, image: '/commerce/cap.png' },
  ],
}
