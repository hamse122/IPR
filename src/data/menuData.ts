export interface NavItem {
  label: string
  children?: NavItem[]
  isDonate?: boolean
}

export const mainNavItems: NavItem[] = [
  {
    label: 'About',
    children: [
      {
        label: 'Who We Are',
        children: [
          { label: 'Our Story' },
          { label: 'Our People' },
          { label: 'Our Donors & Partners' },
        ],
      },
      { label: 'Our Approach' },
      {
        label: 'Our Objectives',
        children: [
          { label: 'Strengthen Capacity in Evidence Use for Decision-Making' },
          { label: 'Research and Technical Assistance to Accelerate Achievement of SDGs' },
        ],
      },
      {
        label: 'Our Footprint',
        children: [
          { label: 'Interactive Map' },
          { label: 'Countries Worked' },
        ],
      },
      { label: 'Work With Us' },
      { label: 'Donate' },
    ],
  },
  {
    label: 'Focus Areas',
    children: [
      { label: 'Human Capital Development' },
      { label: 'Sustainable Growth and Governance' },
      { label: 'Gender Equality and Equity' },
    ],
  },
  {
    label: 'Resources',
    children: [
      { label: 'Publications' },
      { label: 'News & Blogs' },
      { label: 'Multimedia' },
      { label: 'AFIDEP in the Media' },
      { label: 'Trainings' },
    ],
  },
  {
    label: 'Events',
    children: [
      { label: 'Upcoming Events' },
      { label: 'Past Events' },
    ],
  },
  { label: 'Contact' },
  { label: 'Donate', isDonate: true },
]

export const footerNavItems: NavItem[] = [
  { label: 'About' },
  { label: 'Focus Areas' },
  { label: 'Resources' },
  { label: 'Events' },
  { label: 'Contact Us' },
  { label: 'Donate' },
]

export const socialLinks = [
  { icon: '/assets/images/social/twitter.png', label: 'Twitter' },
  { icon: '/assets/images/social/facebook.png', label: 'Facebook' },
  { icon: '/assets/images/social/linkedin.png', label: 'LinkedIn' },
  { icon: '/assets/images/social/youtube.png', label: 'YouTube' },
  { icon: '/assets/images/social/instagram.png', label: 'Instagram' },
]
