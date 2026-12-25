export type Photo = {
  src: string
  alt: string
  width: number
  height: number
  position?: string
}

export const photos = {
  mandir: {
    src: '/assets/work/mandir-pooja-unit.jpg',
    alt: 'Back-lit white mandir unit with a carved Om panel, glowing side niches and walnut-finish drawers',
    width: 736,
    height: 1308,
    position: '50% 38%',
  },
  wallPanel: {
    src: '/assets/work/geometric-wall-panel.jpg',
    alt: 'Geometric feature wall in taupe and slate panels with fluted inserts and concealed warm LED lines',
    width: 736,
    height: 981,
    position: '55% 45%',
  },
  bedroom: {
    src: '/assets/work/sculpted-bedroom.jpg',
    alt: 'Bedroom with sculpted upholstered headboard wall, rose-gold mirror inlays and a custom wood-top bed',
    width: 736,
    height: 981,
    position: '50% 55%',
  },
  bar: {
    src: '/assets/work/marble-arch-bar.jpg',
    alt: 'Restaurant bar with a lit marble arch niche, mirrored steel back-bar and fluted counter with LED base',
    width: 1600,
    height: 900,
    position: '50% 50%',
  },
  barWide: {
    src: '/assets/work/marble-arch-bar-wide.jpg',
    alt: 'Wide view of the restaurant dining area with polished wood tables in front of the marble arch bar',
    width: 1600,
    height: 900,
    position: '50% 50%',
  },
  kitchen: {
    src: '/assets/work/walnut-slat-kitchen.jpg',
    alt: 'Modular kitchen with vertical wood slat cladding, dark cabinets and a recessed spotlight ceiling',
    width: 478,
    height: 520,
    position: '50% 40%',
  },
} satisfies Record<string, Photo>

export const videos = {
  bar: {
    src: '/assets/video/bar-walkthrough.mp4',
    poster: '/assets/video/bar-walkthrough-poster.jpg',
    title: 'Marble arch bar — walkthrough',
  },
  kitchen: {
    src: '/assets/video/kitchen-walkthrough.mp4',
    poster: '/assets/video/kitchen-walkthrough-poster.jpg',
    title: 'Kitchen & bedroom — walkthrough',
  },
}

export type Category = 'Pooja Units' | 'Wall Panels' | 'Bedrooms' | 'Kitchens' | 'Commercial'
export const categories: Category[] = ['Pooja Units', 'Wall Panels', 'Bedrooms', 'Kitchens', 'Commercial']

export type Service = {
  slug: string
  title: string
  category: Category
  short: string
  intro: string
  body: string[]
  details: string[]
  photo: Photo
  projects: string[]
}

export const services: Service[] = [
  {
    slug: 'mandir-pooja-units',
    title: 'Mandir & Pooja Units',
    category: 'Pooja Units',
    short: 'Devotional units with cut-work panels, soft back-lighting and storage built in.',
    intro: 'A pooja space should feel calm the moment the light comes on.',
    body: [
      'We design mandir units as a piece of the home rather than an afterthought — sized to the wall, lit from within, and finished to sit comfortably beside the rest of the interior.',
      'Cut-work motifs, floating shelves for diyas and murtis, and closed storage for puja essentials are planned together so the unit stays uncluttered.',
    ],
    details: ['CNC-cut jaali and motif panels', 'Concealed warm and accent lighting', 'Floating display shelves', 'Drawers and shutters for storage'],
    photo: photos.mandir,
    projects: ['illuminated-mandir'],
  },
  {
    slug: 'wall-panels',
    title: 'Feature Wall Panels',
    category: 'Wall Panels',
    short: 'Composed walls in fabric, fluted and laminate panels with inset trims and light.',
    intro: 'One wall, carefully composed, can carry a whole room.',
    body: [
      'Feature walls are drawn to the proportions of the room — where the bed, sofa or TV sits, where the light falls, and how the joints line up with the ceiling.',
      'We combine textures and tones with metal trims and concealed LED lines so the wall reads as one calm, considered surface.',
    ],
    details: ['Upholstered and fabric panels', 'Fluted and slatted inserts', 'Metal-tone inlay trims', 'Concealed LED detailing'],
    photo: photos.wallPanel,
    projects: ['geometric-feature-wall'],
  },
  {
    slug: 'bedroom-interiors',
    title: 'Bedroom Interiors',
    category: 'Bedrooms',
    short: 'Headboard walls, custom beds and side tables, and layered ceiling light.',
    intro: 'Rooms designed for rest, with every surface made to measure.',
    body: [
      'A bedroom is planned as one composition: the headboard wall, the bed and its side tables, wardrobes and the ceiling above.',
      'Upholstery, mirror inlays, wood tops and soft cove lighting are balanced so the room feels rich without feeling busy.',
    ],
    details: ['Sculpted headboard walls', 'Custom beds with integrated side tables', 'False ceilings with cove light', 'Matching storage and finishes'],
    photo: photos.bedroom,
    projects: ['sculpted-bedroom-suite'],
  },
  {
    slug: 'modular-kitchens',
    title: 'Modular Kitchens',
    category: 'Kitchens',
    short: 'Cabinetry, cladding and task lighting planned around how you cook.',
    intro: 'A kitchen that works hard and still looks composed.',
    body: [
      'We lay out kitchens around the way the household actually cooks — where things are stored, prepared and cleaned — before choosing finishes.',
      'Wood slat cladding, dark cabinet fronts and under-cabinet lighting give the space warmth while keeping it practical.',
    ],
    details: ['Layout planning to your routine', 'Modular cabinets and tall units', 'Slatted wood cladding', 'Under-cabinet and ceiling lighting'],
    photo: photos.kitchen,
    projects: ['walnut-slat-kitchen'],
  },
  {
    slug: 'commercial-interiors',
    title: 'Commercial & Bar Interiors',
    category: 'Commercial',
    short: 'Back-bars, display niches and lit counters for restaurants and lounges.',
    intro: 'Hospitality interiors with a clear focal point.',
    body: [
      'For restaurants and bars, the back-bar is the stage. We build it around a strong central element and frame it with display shelving and reflective surfaces.',
      'Counters, ceiling details and lighting are tuned so the space looks good from every table, day and night.',
    ],
    details: ['Back-bar display shelving', 'Arched and lit marble niches', 'Mirrored steel and stone finishes', 'Fluted counters with LED base'],
    photo: photos.bar,
    projects: ['marble-arch-bar'],
  },
]

export type Project = {
  slug: string
  title: string
  category: Category
  summary: string
  observations: string[]
  photos: Photo[]
  video?: (typeof videos)[keyof typeof videos]
  service: string
}

export const projects: Project[] = [
  {
    slug: 'illuminated-mandir',
    title: 'The Illuminated Mandir',
    category: 'Pooja Units',
    summary: 'A white mandir unit with a back-lit Om panel, glowing side niches and walnut-finish drawers below.',
    observations: [
      'Carved arch canopy with lit cut-work',
      'Central Om, kalash and diya motifs',
      'Floating shelves in warm-lit side niches',
      'Walnut-finish drawers between white shutters',
    ],
    photos: [photos.mandir],
    service: 'mandir-pooja-units',
  },
  {
    slug: 'geometric-feature-wall',
    title: 'Geometric Feature Wall',
    category: 'Wall Panels',
    summary: 'Intersecting taupe and slate panels with fluted inserts, held together by fine inlay lines and soft LED glow.',
    observations: [
      'Diagonal composition across the full wall',
      'Fluted and soft-texture panel inserts',
      'Fine metal-tone inlay lines',
      'Wood slat column and cove-lit ceiling',
    ],
    photos: [photos.wallPanel],
    service: 'wall-panels',
  },
  {
    slug: 'sculpted-bedroom-suite',
    title: 'Sculpted Bedroom Suite',
    category: 'Bedrooms',
    summary: 'An upholstered headboard wall in sweeping petal forms, with rose-gold mirror inlays and a custom wood-top bed.',
    observations: [
      'Sculpted upholstered wall panels',
      'Rose-gold mirror inlays',
      'Custom bed with built-in side tables',
      'Black fluted column detail',
    ],
    photos: [photos.bedroom],
    service: 'bedroom-interiors',
  },
  {
    slug: 'marble-arch-bar',
    title: 'Marble Arch Bar',
    category: 'Commercial',
    summary: 'A restaurant back-bar built around a lit marble arch, flanked by mirrored steel and glass display shelving.',
    observations: [
      'Lit marble arch with display shelves',
      'Mirrored steel back-bar panels',
      'Fluted counter with LED base',
      'Marble-finish wall cladding',
    ],
    photos: [photos.bar, photos.barWide],
    video: videos.bar,
    service: 'commercial-interiors',
  },
  {
    slug: 'walnut-slat-kitchen',
    title: 'Walnut Slat Kitchen',
    category: 'Kitchens',
    summary: 'A kitchen wrapped in vertical wood slats with dark cabinetry, a spotlight ceiling and warm under-counter light.',
    observations: [
      'Vertical wood slat cladding',
      'Dark modular cabinetry',
      'Recessed spotlight ceiling',
      'Warm under-counter lighting',
    ],
    photos: [photos.kitchen],
    video: videos.kitchen,
    service: 'modular-kitchens',
  },
]

export type GalleryItem =
  | { type: 'image'; id: string; category: Category; photo: Photo; project?: string }
  | { type: 'video'; id: string; category: Category; video: (typeof videos)[keyof typeof videos]; project?: string }

export const gallery: GalleryItem[] = [
  { type: 'image', id: 'mandir', category: 'Pooja Units', photo: photos.mandir, project: 'illuminated-mandir' },
  { type: 'image', id: 'bar', category: 'Commercial', photo: photos.bar, project: 'marble-arch-bar' },
  { type: 'image', id: 'wall', category: 'Wall Panels', photo: photos.wallPanel, project: 'geometric-feature-wall' },
  { type: 'image', id: 'bedroom', category: 'Bedrooms', photo: photos.bedroom, project: 'sculpted-bedroom-suite' },
  { type: 'image', id: 'kitchen', category: 'Kitchens', photo: photos.kitchen, project: 'walnut-slat-kitchen' },
  { type: 'image', id: 'bar-wide', category: 'Commercial', photo: photos.barWide, project: 'marble-arch-bar' },
]

export const galleryVideos = [
  { ...videos.bar, category: 'Commercial' as Category, project: 'marble-arch-bar' },
  { ...videos.kitchen, category: 'Kitchens' as Category, project: 'walnut-slat-kitchen' },
]

export const heroSlides: { photo: Photo; title: string; category: string }[] = [
  { photo: photos.mandir, title: 'The Illuminated Mandir', category: 'Pooja Unit' },
  { photo: photos.bar, title: 'Marble Arch Bar', category: 'Commercial' },
  { photo: photos.bedroom, title: 'Sculpted Bedroom Suite', category: 'Bedroom' },
  { photo: photos.wallPanel, title: 'Geometric Feature Wall', category: 'Wall Panels' },
]

export const processSteps = [
  {
    title: 'Initial Consultation',
    short: 'Consultation',
    body: 'We talk through the space, how you use it, the look you are drawn to and a comfortable budget range. Reference photos are welcome.',
  },
  {
    title: 'Requirement Understanding',
    short: 'Planning',
    body: 'The site is visited and measured. We note walls, plumbing, electrical points and anything that shapes what is possible.',
  },
  {
    title: 'Design & Planning',
    short: 'Design',
    body: 'Layouts and drawings are prepared for your review, and refined together until the plan feels right.',
  },
  {
    title: 'Material Selection',
    short: 'Materials',
    body: 'Boards, laminates, veneers, fabrics, hardware and lighting are chosen together, with samples where possible.',
  },
  {
    title: 'Crafting & Production',
    short: 'Crafting',
    body: 'Woodwork is cut, assembled and finished, with attention to joints, edges and the way pieces meet.',
  },
  {
    title: 'Installation & Delivery',
    short: 'Installation',
    body: 'Everything is installed, lighting is set and the space is cleaned and handed over for a final walk-through.',
  },
]

export const faqs = [
  {
    q: 'What kind of work does Sajan Interior Design take on?',
    a: 'Our portfolio includes mandir and pooja units, feature wall panels, bedroom interiors, modular kitchens and commercial interiors such as restaurant bars. If your project is something different, send us the details and we will tell you honestly whether it is a fit.',
  },
  {
    q: 'How do I start a project?',
    a: 'Send us a message on WhatsApp or use the contact form. Share what you have in mind, the room and any reference photos. We will reply to arrange a conversation and, where needed, a site visit.',
  },
  {
    q: 'Can I share reference images or ideas I found online?',
    a: 'Yes, please do. References help us understand the look and feel you want. We then adapt the idea to your space, budget and how you live.',
  },
  {
    q: 'How much does an interior project cost?',
    a: 'Every project is quoted individually. Cost depends on size, materials, hardware and lighting. We share a clear estimate after understanding your requirements and measuring the site.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on the scope — a single feature wall is very different from a full home. We give you a realistic timeline once the design and materials are agreed.',
  },
  {
    q: 'Which areas do you work in?',
    a: 'Please contact us with your project location and we will confirm whether we can take it on.',
  },
  {
    q: 'Do you handle lighting as part of the work?',
    a: 'Lighting is part of how we design — concealed LED lines, cove lighting and lit niches appear throughout our work. We plan it together with the woodwork rather than adding it at the end.',
  },
]

export type SearchEntry = { title: string; href: string; kind: 'Page' | 'Service' | 'Project' | 'Gallery'; text: string }

export const searchIndex: SearchEntry[] = [
  { title: 'Home', href: '/', kind: 'Page', text: 'interiors woodwork lighting sajan' },
  { title: 'About Us', href: '/about', kind: 'Page', text: 'studio philosophy craftsmanship design approach' },
  { title: 'Services', href: '/services', kind: 'Page', text: 'what we do services list' },
  { title: 'Projects', href: '/projects', kind: 'Page', text: 'portfolio work completed' },
  { title: 'Gallery', href: '/gallery', kind: 'Page', text: 'photos videos images walkthrough' },
  { title: 'Our Process', href: '/process', kind: 'Page', text: 'consultation planning design materials crafting installation steps' },
  { title: 'Contact', href: '/contact', kind: 'Page', text: 'phone whatsapp enquiry inquiry form quote' },
  { title: 'FAQ', href: '/faq', kind: 'Page', text: 'questions cost time price help' },
  { title: 'My Account', href: '/account', kind: 'Page', text: 'sign in register profile inquiries saved' },
  ...services.map((s) => ({ title: s.title, href: `/services/${s.slug}`, kind: 'Service' as const, text: `${s.short} ${s.details.join(' ')}` })),
  ...projects.map((p) => ({ title: p.title, href: `/projects/${p.slug}`, kind: 'Project' as const, text: `${p.category} ${p.summary}` })),
  ...categories.map((c) => ({ title: `${c} gallery`, href: `/gallery?category=${encodeURIComponent(c)}`, kind: 'Gallery' as const, text: c })),
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}
