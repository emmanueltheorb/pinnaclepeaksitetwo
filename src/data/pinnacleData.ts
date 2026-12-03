export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
}

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
}

export const BOOKING_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScnd2bugbcThyXyxrG_zoZhWDvfMDHppEFZ1V_BbE4IfzP9Rg/viewform';

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/pinnaclepeakevents?bqrl=MWQwNmtwYWlsYzN1Zw==',
  facebook: 'https://www.facebook.com/pinnaclepeakng',
};

export const COMPANY_ADDRESS =
  'Plot 28, 29th Street, Western Hospital Road, DDPA Housing Estate, Effurun, Delta State.';

export const ABOUT_CONTENT = {
  heading: 'ABOUT US',
  lead: 'Pinnacle Peak Events is an event service and logistics company committed to delivering exceptional service through quality, efficiency, professionalism and integrity.',
  extended:
    'We go beyond the conventional expectations of event service delivery. Our commitment is not merely to provide event materials and services, but to ensure that every engagement is handled with excellence, precision and attention. From the quality of our event equipment and materials to our coordination, management and timely execution, we maintain standards that reflect our dedication to delivering value to our clients.',
  heroMainImage: {
    src: '/src/assets/images/image_5.webp',
    alt: 'Dramatic ceiling installation with reflective silver and black spheres at a Pinnacle Peak event',
  },
  heroSecondaryImages: [
    {
      src: '/src/assets/images/image_18.webp',
      alt: 'Curated event bar station with illuminated gold centrepiece and premium display',
    },
    {
      src: '/src/assets/images/image_3.webp',
      alt: 'Elegant reception table setting with clear chairs, white linens, and floral centrepieces',
    },
  ],
};

export const GOAL_CONTENT = {
  heading: 'OUR GOAL IS SIMPLE',
  statement: 'To make every engagement seamless, efficient and exceptional.',
  image: {
    src: '/src/assets/images/image_21.webp',
    alt: 'White cross-back chairs and dressed round banquet tables arranged for an event',
  },
  values: [
    'Excellence',
    'Efficiency',
    'Integrity',
    'Reliability',
    'Professionalism',
    'Client satisfaction',
  ],
  valueProposition: [
    'Timely delivery and prompt execution',
    'Quality and well-maintained event materials',
    'Effective planning and coordination',
    'Professional management and supervision',
    'Integrity and accountability in every engagement',
    'Consistent attention to client expectations and satisfaction',
  ],
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'event-planning',
    index: '01',
    title: 'Event Planning and Management',
    shortTitle: 'Planning & Management',
    description:
      'End-to-end logistics, vendor supervision, timeline coordination, and on-site management so every celebration or corporate gathering runs smoothly.',
    highlights: [
      'Full event scheduling & run-of-show',
      'Dedicated on-site logistics supervision',
      'Seamless vendor & setup coordination',
    ],
    image: '/src/assets/images/image_6.webp',
    alt: 'Guests enjoying a coordinated celebration beneath dramatic ceiling installations',
  },
  {
    id: 'marquees-tents',
    index: '02',
    title: 'Rentals of Marquees, Pagodas, Tents, and Canopies',
    shortTitle: 'Marquees & Tents',
    description:
      'Clean, structurally sound marquees, pagodas, tents, and canopies engineered for outdoor receptions, corporate functions, and private milestones.',
    highlights: [
      'Multiple span sizes for any guest capacity',
      'Prompt delivery, pitching & teardown',
      'Weather-ready structural anchoring',
    ],
    image: '/src/assets/images/image_20.webp',
    alt: 'Outdoor canopy tent and styled walkway installation prepared for guests',
  },
  {
    id: 'chairs-furniture',
    index: '03',
    title: 'Rentals of Chairs and Event Furniture',
    shortTitle: 'Chairs & Furniture',
    description:
      'Well-maintained seating, banquet tables, and lounge furniture inspected before every dispatch to keep your venue comfortable and cohesive.',
    highlights: [
      'Clear Dior, cross-back & banquet seating',
      'Round, rectangular & cocktail tables',
      'Quality-checked, clean inventory',
    ],
    image: '/src/assets/images/image_2.webp',
    alt: 'Clear oval-back event chairs and silver-patterned table linens arranged in a draped hall',
  },
  {
    id: 'event-lighting',
    index: '04',
    title: 'Event Lighting',
    shortTitle: 'Event Lighting',
    description:
      'Atmospheric truss lighting, ambient washes, stage illumination, and illuminated walkways tailored to match your venue mood and programme.',
    highlights: [
      'Intelligent stage & truss lighting rigs',
      'Ambient hall washes & focal spots',
      'Synchronized setup & power supervision',
    ],
    image: '/src/assets/images/image_12.webp',
    alt: 'Vibrant blue aisle lighting and overhead truss spotlights illuminating a banquet hall',
  },
  {
    id: 'decor-draping',
    index: '05',
    title: 'Event Décor and Draping',
    shortTitle: 'Décor & Draping',
    description:
      'Refined ceiling draping, stage backdrops, table styling, and spatial transformations crafted with precision and attention to detail.',
    highlights: [
      'Custom stage backdrops & LED framing',
      'Full-hall ceiling & wall draping',
      'Table styling & floral arrangements',
    ],
    image: '/src/assets/images/image_10.webp',
    alt: 'Styled event stage with LED backdrop, balloon columns, and illuminated dance floor',
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    index: '01',
    title: 'Commitment to Excellence',
    description:
      'Every setup, material inspection, and on-site handover is held to high operational standards from start to finish.',
  },
  {
    index: '02',
    title: 'Quality and Value',
    description:
      'Clean, well-maintained marquees, seating, lighting, and décor essentials that deliver lasting visual and practical value.',
  },
  {
    index: '03',
    title: 'Timely Delivery',
    description:
      'Disciplined dispatch and early installation schedules so your venue is completely ready well before guests arrive.',
  },
  {
    index: '04',
    title: 'Efficient Coordination and Management',
    description:
      'Structured logistics planning and experienced supervisors who keep timelines, equipment placement, and workflows aligned.',
  },
  {
    index: '05',
    title: 'Wide Range of Event Essentials',
    description:
      'One reliable partner for tents, furniture, lighting, draping, and full-service management—simplifying vendor coordination.',
  },
  {
    index: '06',
    title: 'Integrity and Reliability',
    description:
      'Transparent commitments, clear accountability, and dependable follow-through you can trust on your event day.',
  },
  {
    index: '07',
    title: 'Client-Focused Satisfaction',
    description:
      'Attentive service tailored around your expectations, guest comfort, and seamless experience at every stage.',
  },
];
