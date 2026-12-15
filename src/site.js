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
  hours: 'Monday to Friday, 7:00 a.m. – 6:00 p.m.',
  cwelccFee: '$22.00/day',
  instagram: { handle: '@nesterychildcare', url: 'https://www.instagram.com/nesterychildcare' },
}

// Form submissions are emailed via Web3Forms (https://web3forms.com) to the inbox
// the access key was created with. The key is safe to publish.
export const FORMS = {
  accessKey: '7a780ed8-858a-453e-9461-aa3e2667d211',
}

export const PROGRAMS = [
  {
    slug: 'infant',
    name: 'Infant Room',
    age: '6 Months – 18 Months',
    ratio: '1 Educator : 3 Children',
    groupSize: 'Up to 10 Children',
    icon: '🍼',
    img: '/images/bead-maze.webp',
    summary: 'A warm, responsive space where babies build trusting relationships and discover the world through movement, senses, and play.',
  },
  {
    slug: 'toddler',
    name: 'Toddler Room',
    age: '18 Months – 2.5 Years',
    ratio: '1 Educator : 5 Children',
    groupSize: '2 Rooms of up to 15 Children',
    icon: '🧸',
    img: '/images/play-blocks.webp',
    summary: 'Hands-on, play-based exploration that supports growing independence, language, and social-emotional skills.',
  },
  {
    slug: 'preschool',
    name: 'Preschool Room',
    age: '2.5 – 4 Years',
    ratio: '1 Educator : 8 Children',
    groupSize: '2 Rooms of up to 24 Children',
    icon: '🖍️',
    img: '/images/friends-puzzle.jpg',
    imgPosition: 'center 45%',
    summary: 'Inquiry, creativity, and early literacy and numeracy that build confident, curious learners ready for kindergarten.',
  },
]
