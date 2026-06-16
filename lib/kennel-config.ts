export type KennelConfig = {
  kennelName: string
  logoText: string
  tagline: string
  heroHeadline: string
  heroSubline: string
  litterName: string
  litterDetails: string
  camUrl: string
  accentColor: string
  photoUrls: string[]
}

export const kennelConfig: KennelConfig = {
  kennelName: 'MVP Bullies',
  logoText: 'MVP Bullies',
  tagline: 'Your kennel, live around the clock',
  heroHeadline: 'Your kennel, live around the clock.',
  heroSubline:
    'Your own branded site, every buyer lead caught day or night, your litters and shots tracked, and buyers watching their pup grow up live.',
  litterName: 'Blue Tri Litter',
  litterDetails: '6 weeks',
  camUrl: 'mvpbullies.com/live/blue-litter',
  accentColor: '#e09b3d',
  photoUrls: ['/images/bronx.jpeg', '/images/bronx2.jpg'],
}
