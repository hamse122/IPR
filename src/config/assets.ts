import logo from '../assets/logo.jpeg'

/** Local static asset paths */
export const ASSETS = {
  logo,
  favicon: '/favicon.ico',
  homeVideoThumb: '/assets/images/homeaboutvideo.jpg',
  flags: {
    en: '/assets/images/flags/en.png',
    fr: '/assets/images/flags/fr.png',
  },
  social: {
    twitter: '/assets/images/social/twitter.png',
    facebook: '/assets/images/social/facebook.png',
    linkedin: '/assets/images/social/linkedin.png',
    youtube: '/assets/images/social/youtube.png',
    instagram: '/assets/images/social/instagram.png',
  },
} as const

export const SITE = {
  name: 'Institute for Policy Research',
  shortName: 'IPR',
  tagline: 'Initiate · Inform · Impact',
} as const

export const BRAND = {
  primary: '#3F67F1',
  primaryHover: '#3458D4',
  primaryLight: '#6B8AF5',
  primarySoft: '#526DF3',
  black: '#000000',
  white: '#FFFFFF',
  grayLight: '#D4D9E6',
} as const
