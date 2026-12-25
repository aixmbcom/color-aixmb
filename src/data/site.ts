export const SITE = {
  name: 'Color Pallet',
  tagline: 'Color tools for developers and designers.',
  url: 'https://color.aixmb.cn',
  repoUrl: 'https://github.com/aixmbcom/color-aixmb',
  blogUrl: 'https://aixmb.com',
  logoUrl: '/favicon.svg',
} as const

export interface Creator {
  name: string
  url: string
  imageUrl: string
}

export const CREATORS: readonly Creator[] = [
  {
    name: 'Ai星码',
    url: 'https://aixmb.com',
    imageUrl: SITE.logoUrl,
  },
]
