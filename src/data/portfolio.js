import motohubCover from '../assets/motohub-cover.jpg';
import beitHomeCover from '../assets/beit-home-cover.jpg';
import twelfthCover from '../assets/twelfth-cover.jpg';
import saffronCover from '../assets/saffron-cover.jpg';

export const roles = ['React Developer', 'Front-End Developer', 'UI Builder'];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
];

export const socials = [
  { label: 'LinkedIn', short: 'in', href: 'https://www.linkedin.com/in/mohamed-sameh-052653438' },
  { label: 'GitHub', short: 'GH', href: 'https://github.com/Mohamedsameh565' },
  { label: 'WhatsApp', short: 'WA', href: 'https://wa.me/201006120101' },
  { label: 'Facebook', short: 'f', href: 'https://www.facebook.com/share/1EHzhBYS4N' },
  { label: 'Instagram', short: 'IG', href: 'https://www.instagram.com/_mo7amed_sam7e_/' },
];

export const aboutCards = [
  { title: 'React', text: 'Components, hooks, React Router and API data with fetch and axios.' },
  { title: 'Responsive UI', text: 'CSS Modules, Grid and layouts that hold up on every screen size.' },
  { title: 'Arabic / English', text: 'I work in Arabic and English, in code, docs and client calls.' },
  { title: 'Available', text: 'Open to a junior front-end role or freelance work right now.' },
];

export const skills = [
  { name: 'React', mark: 'Re', color: '#61dafb' },
  { name: 'JavaScript', mark: 'JS', color: '#f7df1e' },
  { name: 'HTML', mark: 'H5', color: '#e34f26' },
  { name: 'CSS', mark: 'C3', color: '#2965f1' },
  { name: 'React Router', mark: 'RR', color: '#f44250' },
  { name: 'CSS Modules', mark: 'CM', color: '#ff6a00' },
  { name: 'Bootstrap', mark: 'Bs', color: '#7952b3' },
  { name: 'Vite', mark: 'Vi', color: '#a855f7' },
  { name: 'Git / GitHub', mark: 'Git', color: '#f05033' },
  { name: 'Formik', mark: 'Fk', color: '#06b6d4' },
  { name: 'Yup', mark: 'Yup', color: '#22c55e' },
  { name: 'Cypress', mark: 'Cy', color: '#69d3a7' },
  { name: 'Vercel', mark: '▲', color: '#f5f1ea' },
  { name: 'Figma (learning)', mark: 'Fg', color: '#f24e1e' },
];

export const services = [
  {
    icon: '⚛',
    title: 'React Web Development',
    text: 'Full React sites built component by component, routed, stateful and deployed.',
    fill: '#ff6a00',
  },
  {
    icon: '✦',
    title: 'Front-End UI Crafting',
    text: 'Interfaces with real attention to spacing, type, motion and the small details.',
    fill: '#2563eb',
  },
  {
    icon: '▦',
    title: 'Responsive Design',
    text: 'Layouts that stay clean and usable from a phone screen to a wide monitor.',
    fill: '#0d9488',
  },
  {
    icon: '⇄',
    title: 'Forms & API Integration',
    text: 'Validated forms with Formik and Yup, wired to real APIs with axios and fetch.',
    fill: '#7c3aed',
  },
  {
    icon: '⌂',
    title: 'Store & Catalogue Interfaces',
    text: 'Shops and catalogues with filters, search, details pages, carts and dashboards.',
    fill: '#16a34a',
  },
  {
    icon: '⚙',
    title: 'Maintenance & Fixes',
    text: 'Bug fixes, small features and polish on existing front-end codebases.',
    fill: '#db2777',
  },
];

export const projects = [
  {
    id: 'motohub',
    name: 'MOTOHUB',
    tagline: 'Motorcycle store — my React course final',
    description:
      'A motorcycle store across nine screens: home with category filters, shop, a details page per bike, cart, checkout, search, profile, and login/register wired to a real API. Covered by three Cypress tests.',
    features: [
      'Category filters, search and a details page for every bike',
      'Cart and checkout flow with locally stored data',
      'Login and register forms sent to a real API',
      'Three Cypress tests covering key flows',
    ],
    tech: ['React', 'Vite', 'React Router', 'Bootstrap', 'Cypress'],
    cover: motohubCover,
    coverAlt: 'MOTOHUB homepage with a red motorcycle and category filters',
    live: 'https://moto-hub-store.vercel.app',
    github: 'https://github.com/Mohamedsameh565/MotoHub-store',
  },
  {
    id: 'beit-home',
    name: 'beit-home',
    tagline: 'Property catalogue with dashboard and themes',
    description:
      'A property catalogue with filters and search working together, a card grid, a details page with call and WhatsApp actions, an admin-style dashboard, and a dark/light theme that remembers your choice.',
    features: [
      'Filter chips and search combined over the listings',
      'Details page with call, WhatsApp and share actions',
      'Dashboard with stats and a properties table',
      'Dark/light theme persisted in localStorage, plus a 404 page',
    ],
    tech: ['React', 'Vite', 'CSS Modules', 'React Router'],
    cover: beitHomeCover,
    coverAlt: 'beit-home property catalogue with villa and apartment cards',
    live: 'https://beit-home-vnrv.vercel.app',
    github: 'https://github.com/Mohamedsameh565/Beit-Home',
  },
  {
    id: 'twelfth',
    name: 'TWELFTH',
    tagline: 'Football kit store concept',
    description:
      'A concept store for reissued football shirts: ten kits with filters and sort, a page per kit with gallery and size picker, a bag that survives a reload, and a name-and-number print preview that redraws as you type.',
    features: [
      'Ten kits with filters, sort and per-kit pages',
      'Gallery and size picker with sold-out sizes disabled',
      'Bag persisted in localStorage with synced badge and toast',
      'Live name/number shirt-print preview in three type styles',
    ],
    tech: ['React', 'Vite', 'CSS Modules'],
    cover: twelfthCover,
    coverAlt: 'TWELFTH football kit store homepage with three classic shirts',
    live: 'https://twelfth-tau.vercel.app',
    github: 'https://github.com/Mohamedsameh565/twelfth',
  },
  {
    id: 'saffron',
    name: 'SAFFRON',
    tagline: 'Dark restaurant website concept',
    description:
      'A concept restaurant site in charcoal, deep green and saffron orange: a menu with category filters and search, a cart that survives a reload, and a table reservation form with validation — all in a responsive dark design.',
    features: [
      'Menu category filters and search working together',
      'Cart persisted in localStorage',
      'Table reservation form with validation',
      'Responsive dark design in charcoal, deep green and saffron orange',
    ],
    tech: ['React', 'Vite', 'React Router', 'CSS Modules'],
    cover: saffronCover,
    coverAlt: 'SAFFRON restaurant homepage with a plated dish and reserve-a-table button',
    live: 'https://saffron-restaurant-iota.vercel.app',
    github: 'https://github.com/Mohamedsameh565/restaurent',
  },
];

export const contactCards = [
  {
    label: 'Email',
    value: 'mohamed656sameh@gmail.com',
    href: 'mailto:mohamed656sameh@gmail.com',
    icon: '✉',
  },
  {
    label: 'LinkedIn',
    value: 'Mohamed Sameh',
    href: 'https://www.linkedin.com/in/mohamed-sameh-052653438',
    icon: 'in',
  },
  {
    label: 'GitHub',
    value: 'Mohamedsameh565',
    href: 'https://github.com/Mohamedsameh565',
    icon: 'GH',
  },
  {
    label: 'WhatsApp',
    value: 'Chat with me',
    href: 'https://wa.me/201006120101',
    icon: 'WA',
  },
];
