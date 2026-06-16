// ─────────────────────────────────────────────────────────────────────────────
// SHOP CONFIG — edit everything about the storefront here.
// Add / remove products in the `products` array. The first product is shown by
// default on /shop. Each product gets its own page at /shop/<slug>.
// ─────────────────────────────────────────────────────────────────────────────

export type ProductMeta = {
  /** small key/value pairs shown in the HUD footer of the image frame */
  id: string
  type: string
  class: string
  release: string
  status: string
  edition: string
}

export type Product = {
  /** url-safe identifier, used in the route /shop/<slug> */
  slug: string
  name: string
  /** price in whole currency units (e.g. 43 -> $43.00) */
  price: number
  currency: string
  /** short tagline shown under the HUD "// PRODUCT" label on the image */
  collectionLabel: string
  collectionLine1: string
  collectionLine2: string
  /** main description sentence */
  about: string
  /** bullet list of product details */
  details: string[]
  /** ordered list of image paths; first is the default */
  images: string[]
  /** available size options */
  sizes: string[]
  meta: ProductMeta
}

export type ShopConfig = {
  brandName: string
  announcement: string
  currencyLabel: string
  products: Product[]
}

export const shopConfig: ShopConfig = {
  brandName: 'dopler',
  announcement: 'Free delivery on orders above $75',
  currencyLabel: 'USD',
  products: [
    {
      slug: 'in-motion-hoodie',
      name: 'In Motion - Hoodie',
      price: 43,
      currency: 'USD',
      collectionLabel: '// PRODUCT',
      collectionLine1: 'SMOKES & ASHES',
      collectionLine2: 'CREWNECK',
      about: 'Quasar caught spiraling in the unknown.',
      details: [
        '80% organic ring-spun combed cotton, 20% recycled polyester',
        'Midweight fabric (8.3 oz)',
        'Relaxed fit',
        'Set-in sleeves',
        'Half-moon detail on the back',
        'The fabric of this product is GOTS (Global Organic Textile Standard) and OEKO-TEX Standard 100 certified',
      ],
      images: ['/shop/in-motion-hoodie.png', '/shop/in-motion-hoodie-2.png'],
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      meta: {
        id: 'JOTU-2065-09',
        type: 'GARMENT',
        class: 'STANDARD ISSUE',
        release: '2065',
        status: 'AVAILABLE',
        edition: 'UNLIMITED',
      },
    },
    {
      slug: 'smokes-and-ashes-tee',
      name: 'Smokes and Ashes - Tee',
      price: 34,
      currency: 'USD',
      collectionLabel: '// PRODUCT',
      collectionLine1: 'SMOKES & ASHES',
      collectionLine2: 'TEE',
      about: 'Field recordings from a city that no longer sleeps.',
      details: [
        '100% organic ring-spun combed cotton',
        'Midweight fabric (5.5 oz)',
        'Boxy relaxed fit',
        'Garment-dyed washed finish',
        'Distressed archive print on the chest',
      ],
      images: ['/shop/smokes-tee.png'],
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      meta: {
        id: 'JOTU-2065-04',
        type: 'GARMENT',
        class: 'STANDARD ISSUE',
        release: '2065',
        status: 'AVAILABLE',
        edition: 'UNLIMITED',
      },
    },
    {
      slug: 'curiosity-in-code-long-sleeve',
      name: 'Curiosity in code - Hooded Long Sleeve',
      price: 42,
      currency: 'USD',
      collectionLabel: '// CURIOSITY IN CODE',
      collectionLine1: 'ONCE UI',
      collectionLine2: 'E.5',
      about: 'The release that taught the system how to move.',
      details: [
        '80% organic ring-spun combed cotton, 20% recycled polyester',
        'Heavyweight fabric (9.0 oz)',
        'Oversized fit with hood',
        'Ribbed cuffs and hem',
        'Minimal sleeve print',
      ],
      images: ['/shop/long-sleeve.png'],
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      meta: {
        id: 'OUI-2065-05',
        type: 'GARMENT',
        class: 'CURIOSITY IN CODE',
        release: 'E.5',
        status: 'ARCHIVED',
        edition: 'SERIES 01',
      },
    },
  ],
}

export function getProduct(slug: string): Product | undefined {
  return shopConfig.products.find((p) => p.slug === slug)
}

export function formatPrice(price: number, currency: string): string {
  return `$${price.toFixed(2)}${currency}`
}
