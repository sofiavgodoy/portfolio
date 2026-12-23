import { contact, site } from './site';

// Google Search Console: paste the code from its "HTML tag" option here
// (only the content="..." part) to prove the site is yours.
export const googleVerification = '';

// Tells Google who the site is about, and links it to the same person elsewhere.
const profiles = ['LinkedIn', 'GitHub'];
export const person = (home: string) => ({
  '@type': 'Person',
  '@id': `${home}#sofia`,
  name: site.name,
  url: home,
  image: `${home}og/home.jpg`,
  jobTitle: site.role,
  description: site.description,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Florida', url: 'https://www.ufl.edu/' },
  sameAs: contact.filter((c) => profiles.includes(c.label)).map((c) => c.href),
});
