// Everything personal lives here so it is easy to edit in one place.
// Leave a value as '' to hide it from the site.

export const site = {
  name: 'Sofia Godoy',
  role: 'Research-driven marketer & UX/UI designer',
  school: 'University of Florida · Marketing + Digital Arts & Sciences · Graduating August 2027',
  description:
    'Sofia Godoy is a research-driven marketer and UX/UI designer at the University of Florida, blending strategy and design for entertainment, fashion, tech for good, and more.',
  badge: 'UF STUDENT · MARKETING · DIGITAL ARTS · ',
};

// Contact links match the ones on the Adobe Portfolio site. TODO(Sofia): add the resume PDF.
export const contact = [
  { label: 'Email', value: 'sofia.godoy@ufl.edu', href: 'mailto:sofia.godoy@ufl.edu' },
  { label: 'LinkedIn', value: 'in/sofiavgodoy', href: 'https://www.linkedin.com/in/sofiavgodoy/' },
  { label: 'TikTok', value: '@sofia_gator', href: 'https://www.tiktok.com/@sofia_gator' },
  { label: 'GitHub', value: 'sofiavgodoy', href: 'https://github.com/sofiavgodoy' },
  { label: 'Resume', value: 'Download PDF', href: '/resume/Sofia_Godoy_Resume.pdf' },
].filter((c) => c.href);

// The paint-mixing system: every discipline is a color, and projects that
// span disciplines show the blend.
export const disciplines = {
  strategy: { label: 'Strategy & Marketing', short: 'Strategy', color: 'var(--pink)' },
  ux: { label: 'UX & Research', short: 'Research', color: 'var(--blue)' },
  visual: { label: 'Brand & Visual', short: 'Visual', color: 'var(--lilac)' },
} as const;

export type Discipline = keyof typeof disciplines;

export const skills: { label: string; d: Discipline }[] = [
  { label: 'Market Research', d: 'strategy' },
  { label: 'Brand Strategy', d: 'strategy' },
  { label: 'Content Strategy', d: 'strategy' },
  { label: 'SEO & GEO', d: 'strategy' },
  { label: 'Social Media', d: 'strategy' },
  { label: 'User Research', d: 'ux' },
  { label: 'UX/UI Design', d: 'ux' },
  { label: 'Prototyping in Figma', d: 'ux' },
  { label: 'Data Analysis', d: 'ux' },
  { label: 'Digital Asset Management', d: 'ux' },
  { label: 'Visual Design', d: 'visual' },
  { label: 'Motion Graphics', d: 'visual' },
  { label: 'Illustration', d: 'visual' },
];

// Real LinkedIn recommendations (trimmed, wording unchanged).
export const kindWords = [
  {
    quote: 'Sofia brought thoughtful marketing ideas and creative design perspectives that contributed positively to our team’s efforts and brand development. She worked collaboratively across projects, adapted quickly to feedback, and continuously looked for ways to improve and add value.',
    name: 'Caroline Comeau, MBA',
    img: '/images/kind-words/caroline.webp',
    title: 'Co-Founder & CCO, Fire Neural Network · Forbes 30 Under 30',
  },
  {
    quote: 'She balances both analytical skills for working with data and creative skills for designing and communicating ideas. She has an eye for detail and always brings creative ideas for new projects.',
    name: 'Olivia Zhang',
    img: '/images/kind-words/olivia.webp',
    title: 'Teammate at Data Science for Sustainable Development and FNN',
  },
];

export const workedWith = [
  'UF College of Medicine Office of Research',
  'Universal Destinations & Experiences',
  'Fire Neural Network',
  'The Agency at UF',
  'Ditto',
  'Access Newswire',
  'Cordelia Biosciences',
];

export const experience = [
  { org: 'UF College of Medicine Office of Research', role: 'UX/UI Designer (part-time)', when: 'Oct 2026 – present' },
  { org: 'Universal Destinations & Experiences', role: 'Digital Asset Librarian Intern', when: 'Jun – Aug 2026' },
  { org: 'The Agency at UF', role: 'Data Analyst, Research Department', when: 'Jan 2026 – present' },
  { org: 'Fire Neural Network · UF Innovate', role: 'Marketing and Design Intern (earlier Content Development Intern)', when: 'Sep 2024 – Jun 2026' },
  { org: 'Adobe', role: 'Student Ambassador · incoming Vice President', when: 'Oct 2026 – present' },
  { org: 'Ditto', role: 'Campus Growth Creator', when: 'Jan – Jul 2026' },
  { org: 'Princess Polly', role: 'Student Ambassador', when: '' },
  { org: 'Handshake', role: 'AI Fellow · Project Spectra', when: 'Oct 2025 – Feb 2026' },
  { org: 'Independent resale shops · Depop & eBay', role: 'E-Commerce Seller', when: 'May 2020 – present' },
];

// "Pin collection" on the About page. Initials show on the pin; role shows on hover/focus.
export const involvement = [
  { pin: 'GUD', org: "UF's user design club", role: 'Social Media Director', d: 'visual' as Discipline, logo: '/images/logos/gud-hd.webp', dark: true, href: '/work/gud-social' },
  { pin: 'WiCSE', org: 'Women in Computer Science & Engineering', role: 'Merch Chair · Grace Hopper, Chicago', d: 'visual' as Discipline, logo: '/images/logos/wicse.webp', href: '/work/wicse-merch' },
  { pin: 'AMA', org: 'American Marketing Association', role: 'Member · Atlanta trip', d: 'strategy' as Discipline, logo: '/images/logos/ama.webp', dark: true },
  { pin: 'Agency', org: 'The Agency at UF', role: 'Data Lead · Research department', d: 'strategy' as Discipline, logo: '/images/logos/agency-hd.webp', href: '/work/inquire-capitalism' },
  { pin: 'Adobe', org: 'Adobe Student Ambassadors at UF', role: 'Vice President · Workshops & campus events', d: 'visual' as Discipline, logo: '/images/logos/adobe-hd.webp', href: '/work/adobe-ambassador' },
  { pin: 'DSSD', org: 'Data Science for Sustainable Development', role: 'Co-founder', d: 'ux' as Discipline, logo: '/images/logos/dssd.webp' },
  { pin: 'NHS', org: 'National Honor Society (high school)', role: 'President, high school · Math & reading tutor', d: 'strategy' as Discipline, logo: '/images/logos/nhs.webp' },
];

export const awards = [
  { title: "1st Place, Children's Book", where: 'FIU', img: '/images/childrens-book/01.webp', href: '/playground/childrens-book' },
  { title: 'Runner-up, Best Design', where: 'UF Design-A-thon (Bloom)', img: '/images/bloom/13.webp', href: '/work/bloom' },
  { title: 'Team National Runner-Up, NCDMC 2026', where: 'National Collegiate Digital Marketing Championship · 2nd of 52 teams', img: '/images/about/ncdmc.webp', href: '/work/ncdmc' },
  { title: 'Class winner, social media strategy', where: 'Cordelia Biosciences', img: '/images/cordelia/team-photo.webp', href: '/work/cordelia' },
];

// "Camera roll" on the About page: photos from events, trips and everyday life.
// Leave a caption as '' for no label.
export const cameraRoll: { src: string; caption: string }[] = [
  { src: '/images/camera-roll/01.webp', caption: 'Grace Hopper Celebration 2025' },
  { src: '/images/camera-roll/02.webp', caption: 'GHC 2025' },
  { src: '/images/camera-roll/04.webp', caption: 'Microsoft' },
  { src: '/images/camera-roll/05.webp', caption: 'IAAPA Expo' },
  { src: '/images/camera-roll/06.webp', caption: 'Adobe portfolio workshop' },
  { src: '/images/camera-roll/dssd-meeting.webp', caption: 'DSSD meeting' },
  { src: '/images/camera-roll/women-in-tech-awards.webp', caption: 'Women in Tech & Entrepreneurship 2026, with FNN' },
  { src: '/images/camera-roll/sport-media-technology.webp', caption: 'Sport Media Technology visit, Jacksonville' },
  { src: '/images/camera-roll/07.webp', caption: 'Chick-fil-A' },
  { src: '/images/camera-roll/12.webp', caption: 'Universal' },
  { src: '/images/camera-roll/13.webp', caption: 'Universal' },
];

// Smaller brand ambassador roles, shown on the About page.
// TODO(Sofia): fill in what you did for each one.
export const ambassador = [
  {
    brand: 'Princess Polly',
    role: 'Brand Ambassador',
    text: 'I share Princess Polly outfits and my student discount code with my followers.',
    img: '/images/princess-polly/01.webp',
    alt: 'Princess Polly post by Sofia',
    href: 'https://www.instagram.com/sofiavgodoy/',
  },
  {
    brand: 'Adobe',
    role: 'Student Ambassador · incoming Vice President',
    text: 'I plan and run Adobe workshops and campus events for UF students with my ambassador team, and I design the flyers, like this one for Student Spaces.',
    img: '/images/adobe/student-spaces-flyer.webp',
    alt: 'Adobe Student Spaces event flyer I designed',
    href: '/work/adobe-ambassador',
  },
];

// ---------- About page ----------
export const aboutBio = [
  'I’m a marketer, a UX/UI designer and an immigrant who calls both Venezuela and Miami home. I’m fluent in Spanish and English.',
  'I like turning research into something people can see and use. Right now I design web pages for UF’s College of Medicine Office of Research and analyze data for The Agency at UF.',
  'I’m looking for a team in entertainment, fashion, tech or health where the work makes people’s lives easier. I care about ethical companies and sustainable practices, and I want what I make to help people.',
  'I’m grateful for the school, clubs and teammates who helped me get this far, and I’m excited to keep growing with my next team.',
];

// Photo rows on the About page. `ar` is the photo's shape (width ÷ height).
export const roots = [
  { src: '/images/about/me/avila.webp', alt: 'El Ávila mountain rising over Caracas', caption: 'El Ávila, Caracas', ar: 1.5 },
  {
    src: '/images/about/me/angel-falls.webp', alt: 'Angel Falls in the morning light, above the clouds and the jungle', caption: 'Angel Falls, Venezuela', ar: 1.5,
    // Free to use with credit (Creative Commons), so keep the credit line
    credit: { name: 'Jeanpaul Razzouk', href: 'https://commons.wikimedia.org/wiki/File:Angel_Falls_in_the_morning_light.jpg', license: 'CC BY 3.0', licenseHref: 'https://creativecommons.org/licenses/by/3.0/' },
  },
  { src: '/images/about/me/miami-skyline.webp', alt: 'Miami high-rises over the water at sunset', caption: 'Miami at sunset', ar: 0.95 },
  { src: '/images/about/me/miami-palms.webp', alt: 'A tall white sculpture of a face among palm trees in Miami', caption: 'Miami palm trees', ar: 0.8 },
];

export const outside = {
  text: [
    'I volunteer with the Humane Society of North Central Florida, and I love therapeutic gardening.',
    'The rest of the time I’m junk journaling, making art, thrifting, or doing one of the things below.',
  ],
  photos: [
    { src: '/images/about/me/shelter-kitten.webp', alt: 'Holding a gray kitten while a visitor pets it', caption: 'Shelter volunteering', ar: 0.77 },
    { src: '/images/about/me/gardening.webp', alt: 'Hands potting seedlings at a table full of plants', caption: 'Therapeutic gardening', ar: 1.17 },
    { src: '/images/about/me/greenhouse.webp', alt: 'Sunlight in a greenhouse full of plants', caption: 'The greenhouse', ar: 0.77 },
  ],
};

export const favorites = {
  letterboxd: 'https://boxd.it/7BRGx',
  films: [
    { title: 'Parasite', src: '/images/about/me/film-parasite.webp' },
    { title: 'Legally Blonde', src: '/images/about/me/film-legally-blonde.webp' },
    { title: 'The Hunger Games: Mockingjay Part 2', src: '/images/about/me/film-mockingjay.webp' },
    { title: 'The Princess and the Frog', src: '/images/about/me/film-princess-frog.webp' },
  ],
  games: ['Resident Evil', 'Valorant', 'Animal Crossing', 'Hogwarts Legacy', 'The Legend of Zelda', 'Until Dawn'],
  // From Spotify Wrapped
  albums: [
    { title: 'My 21st Century Blues', artist: 'RAYE' },
    { title: 'Imaginal Disk', artist: 'Magdalena Bay' },
    { title: 'THIS MUSIC MAY CONTAIN HOPE.', artist: 'RAYE' },
    { title: 'Alligator Bites Never Heal', artist: 'Doechii' },
    { title: 'Back To Black', artist: 'Amy Winehouse' },
  ],
};

// Spotify album from the old Framer hero (Tame Impala, The Slow Rush).
// The turntable plays `track` (Let It Happen, from Currents).
export const onRepeat = {
  title: 'The Slow Rush',
  artist: 'Tame Impala',
  href: 'https://open.spotify.com/album/31qVWUdRrlb8thMvts0yYL',
  embed: 'https://open.spotify.com/embed/album/31qVWUdRrlb8thMvts0yYL',
  // The song the turntable plays (through a hidden Spotify player)
  track: 'Let It Happen',
  uri: 'spotify:track:2X485T9Z5Ly0xyaghN73ed',
};

// Homepage "Sneak peek" strip, hand-picked: real work rather than logos.
// `video` tiles are short muted loops made from the project's own screens; `src` is their poster.
export const peek: { src: string; href?: string; alt: string; still?: string; pos?: string }[] = [
  { src: '/images/fnn/01.webp', pos: 'left center', href: '/work/fnn', alt: 'The Fire Neural Network homepage I designed' },
  { src: '/images/peek/social-ditto-tiktok.webp', href: '/work/ditto', alt: 'My Ditto TikTok profile, sofia_gator' },
  { src: '/images/peek/gud-open-hours.webp', href: '/work/gud-social', alt: 'GUD Portfolio Open Hours event graphic I designed' },
  { src: '/images/peek/social-fnn-linkedin.webp', href: '/work/fnn', alt: 'Two of my FNN LinkedIn posts on a phone' },
  { src: '/images/peek/fabric-library.webp', alt: 'Fabric Library app screens, a class project in progress' },
  { src: '/images/animations/cover.webp', href: '/playground/animations', alt: 'Meme Museum character animation' },
  { src: '/images/peek/social-gud-posts.webp', href: '/work/gud-social', alt: 'GUD posts I made: GBM #2 on Instagram and a GBM recap on LinkedIn' },
  { src: '/images/adobe/presenting.webp', href: '/work/adobe-ambassador', alt: 'Presenting an Adobe workshop' },
  { src: '/images/peek/fnn-dtech.webp', href: '/work/fnn', alt: 'My FNN LinkedIn post: Join FNN at D-Tech 2026' },
  { src: '/images/cordelia/mock-feed.webp', href: '/work/cordelia', alt: 'Mock Instagram feed for Cordelia Biosciences' },
  { src: '/images/digital-closet/peek.webp', pos: 'left center', href: '/work/digital-closet', alt: 'Digital Closet app screens' },
  { src: '/images/peek/fnn-logo-system.webp', href: '/work/fnn', alt: 'FNN brand guidelines: the logo system' },
  { src: '/images/online-businesses/cover-shop.webp', pos: 'left center', href: '/work/choco-chips', alt: 'My Depop shop' },
];
