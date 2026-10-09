// Centre details used across the site. Update here, not in individual pages.
export const SITE = {
  name: 'The Nestery Child Care Centre',
  shortName: 'The Nestery',
  addressLine1: '2459 Islington Avenue',
  addressLine2: 'Toronto, ON M9W 3X9',
  city: 'Toronto, ON',
  phone: '(416) 749-9898',
  phoneHref: 'tel:+14167499898',
  email: 'info@thenestery.ca',
  ages: '6 months to 4 years',
  // Instagram account not created yet. Set e.g. { handle: '@thenestery', url: 'https://www.instagram.com/thenestery' }
  instagram: null,
}

// Formspree form IDs (https://formspree.io). Submissions are emailed to the account owner.
export const FORMSPREE = {
  contact: 'https://formspree.io/f/YOUR_CONTACT_FORM_ID',
  waitlist: 'https://formspree.io/f/YOUR_WAITLIST_FORM_ID',
}

export const isFormConfigured = url => !url.includes('YOUR_')

export const PROGRAMS = [
  {
    slug: 'infant',
    name: 'Infant Room',
    age: '6 Months – 18 Months',
    ratio: '1 Educator : 3 Children',
    icon: '🍼',
    img: '/images/bead-maze.webp',
    summary: 'A warm, responsive space where babies build trusting relationships and discover the world through movement, senses, and play.',
  },
  {
    slug: 'toddler',
    name: 'Toddler Room',
    age: '18 Months – 2.5 Years',
    ratio: '1 Educator : 5 Children',
    icon: '🧸',
    img: '/images/play-blocks.webp',
    summary: 'Hands-on, play-based exploration that supports growing independence, language, and social-emotional skills.',
  },
  {
    slug: 'preschool',
    name: 'Preschool Room',
    age: '2.5 – 4 Years',
    ratio: '1 Educator : 8 Children',
    icon: '🖍️',
    img: '/images/garden.webp',
    summary: 'Inquiry, creativity, and early literacy and numeracy that build confident, curious learners ready for kindergarten.',
  },
]
