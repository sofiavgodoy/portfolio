// Everything personal lives here so it is easy to edit in one place.
// Leave a value as '' to hide it from the site.

export const site = {
  name: 'Sofia Godoy',
  role: 'Research-driven marketer & UX/UI designer',
  description:
    'Sofia Godoy is a research-driven marketer and UX/UI designer at the University of Florida, blending strategy and design for entertainment, fashion, tech for good, and more.',
  badge: 'UF STUDENT · MARKETING · DIGITAL ARTS · ',
};

// Contact links match the ones on the Adobe Portfolio site. TODO(Sofia): add the resume PDF.
export const contact = [
  { label: 'Email', value: 'sofia.godoy@ufl.edu', href: 'mailto:sofia.godoy@ufl.edu' },
  { label: 'LinkedIn', value: 'in/sofiavgodoy', href: 'https://www.linkedin.com/in/sofiavgodoy/' },
  { label: 'Instagram', value: '@sofiavgodoy', href: 'https://www.instagram.com/sofiavgodoy/' },
  { label: 'TikTok', value: '@sofia_gator', href: 'https://www.tiktok.com/@sofia_gator' },
  { label: 'GitHub', value: 'sofiavgodoy', href: 'https://github.com/sofiavgodoy' },
  { label: 'Resume', value: 'Download PDF', href: '' },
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
  { org: 'Universal Destinations & Experiences', role: 'Digital Asset Management Intern', when: 'Summer 2026' },
  { org: 'The Agency at UF', role: 'Data Analyst, Research Department', when: '2026' },
  { org: 'Fire Neural Network', role: 'Marketing Content Development Intern', when: '2025' },
  { org: 'Adobe', role: 'Student Ambassador', when: '' },
  { org: 'Ditto', role: 'Brand Ambassador', when: 'Spring 2026' },
  { org: 'Princess Polly', role: 'Brand Ambassador', when: '' },
  { org: 'Handshake', role: 'AI Fellow', when: '' },
];

// "Pin collection" on the About page. Initials show on the pin; role shows on hover/focus.
export const involvement = [
  { pin: 'DSSD', org: 'Data Science for Sustainable Development', role: 'Co-founder', d: 'ux' as Discipline, logo: '/images/logos/dssd.webp' },
  { pin: 'GUD', org: "UF's user design club", role: 'Social Media Director', d: 'visual' as Discipline, logo: '/images/logos/gud.webp', dark: true, href: '/work/gud-social' },
  { pin: 'WiCSE', org: 'Women in Computer Science & Engineering', role: 'Merch Chair · Grace Hopper, Chicago', d: 'visual' as Discipline, logo: '/images/logos/wicse.webp', href: '/work/wicse-merch' },
  { pin: 'AMA', org: 'American Marketing Association', role: 'Member · Atlanta trip', d: 'strategy' as Discipline, logo: '/images/logos/ama.webp', dark: true },
  { pin: 'NHS', org: 'National Honor Society (high school)', role: 'President · Math & reading tutor', d: 'strategy' as Discipline },
];

export const awards = [
  { title: "1st Place, Children's Book", where: 'FIU', img: '/images/childrens-book/01.webp', href: '/playground/childrens-book' },
  { title: 'Runner-up, Best Design', where: 'UF Design-A-thon (Bloom)', img: '/images/bloom/13.webp', href: '/work/bloom' },
  { title: 'Runner-up team', where: 'NCDMC, Nashville', img: '/images/about/ncdmc.webp' },
  { title: 'Class winner, digital marketing case study', where: 'Cordelia Biosciences' },
];

// "Camera roll" on the About page: photos from events, trips and everyday life.
// Leave a caption as '' for no label.
export const cameraRoll: { src: string; caption: string }[] = [
  { src: '/images/camera-roll/01.webp', caption: 'Grace Hopper Celebration 2025' },
  { src: '/images/camera-roll/02.webp', caption: 'GHC 2025' },
  { src: '/images/camera-roll/04.webp', caption: 'Microsoft' },
  { src: '/images/camera-roll/05.webp', caption: 'IAAPA Expo' },
  { src: '/images/camera-roll/06.webp', caption: 'Adobe portfolio workshop' },
  { src: '/images/camera-roll/07.webp', caption: '' },
  { src: '/images/camera-roll/08.webp', caption: '' },
  { src: '/images/camera-roll/09.webp', caption: '' },
  { src: '/images/camera-roll/10.webp', caption: '' },
  { src: '/images/camera-roll/11.webp', caption: '' },
  { src: '/images/camera-roll/12.webp', caption: '' },
  { src: '/images/camera-roll/13.webp', caption: '' },
];

// Smaller brand ambassador roles, shown on the About page.
// TODO(Sofia): fill in what you did for each one.
export const ambassador = [
  {
    brand: 'Princess Polly',
    role: 'Brand Ambassador',
    text: 'More about this partnership coming soon.',
    img: '/images/princess-polly/01.webp',
    href: 'https://www.instagram.com/sofiavgodoy/',
  },
];

export const offTheClock = ['Junk journaling', 'Art', 'Movies', 'Gaming', 'Thrifting'];

// Spotify album from the old Framer hero (Tame Impala, The Slow Rush).
export const onRepeat = {
  title: 'The Slow Rush',
  artist: 'Tame Impala',
  href: 'https://open.spotify.com/album/31qVWUdRrlb8thMvts0yYL',
  embed: 'https://open.spotify.com/embed/album/31qVWUdRrlb8thMvts0yYL',
  // The song the turntable plays (through a hidden Spotify player)
  track: 'Borderline',
  uri: 'spotify:track:5hM5arv9KDbCHS0k9uqwjr',
};
