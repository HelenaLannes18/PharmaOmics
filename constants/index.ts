// NAVIGATION
export const NAV_LINKS = [
  { href: '/', key: 'home', label: 'Home' },
  { href: '#about', key: 'about', label: 'About Us' },
  { href: '#vision', key: 'vision', label: 'Vision' },
  { href: '#values', key: 'values', label: 'Values' },
  { href: 'mailto:pharmaomics@gmail.com', key: 'contact', label: 'Contact' },
];

// FOOTER SECTION
// Mantive apenas links institucionais genéricos e o contato real
export const FOOTER_LINKS = [
  {
    title: 'Company',
    links: [
      { label: 'About Pharma.omics', href: '#about' },
      { label: 'Our Mission', href: '#mission' },
      { label: 'Clinical Vision', href: '#vision' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Request Demo', href: 'mailto:pharmaomics@gmail.com' },
      { label: 'Privacy Policy', href: '/' }, // Placeholder
      { label: 'Terms of Service', href: '/' }, // Placeholder
    ],
  },
];

export const FOOTER_CONTACT_INFO = {
  title: 'Contact Us',
  links: [
    { label: 'Email', value: 'pharmaomics@gmail.com' },
  ],
};

// Removi SOCIALS pois você não tem links ainda.