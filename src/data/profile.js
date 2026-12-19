import { image, publicUrl } from '../lib/media';

// Identity, positioning and contact channels. Facts trace to the resume, the
// previous portfolio and the GitHub profile (see CONTENT_INVENTORY.md).
export const profile = {
  name: 'Shadhin Nandi',
  role: 'Computer Science',
  location: 'Dhaka, Bangladesh',
  university: 'United International University',
  universityShort: 'UIU',
  portrait: image('portrait', 'Portrait of Shadhin Nandi'),
  landingPhoto: {
    src: publicUrl('photos/landing-photo.PNG'),
    alt: 'Portrait of Shadhin Nandi',
    width: 1254,
    height: 1254,
  },

  // Hero: one statement.
  headline: 'Final-year Computer Science & Engineering student with a strong interest in teaching and hands-on technical work.',
  // Home "About" section: a short introduction; the About page has the full version.
  profile: [
    'I am a Computer Science and Engineering student at United International University, Dhaka, with a strong interest in academia, applied research, and software development. Since March 2025, I have served as an Undergraduate Teaching Assistant in the Department of Computer Science and Engineering, supporting undergraduate instruction and laboratory activities across six core courses: Object-Oriented Programming, Introduction to Computer Systems, Data Structures and Algorithms I and II, Electronics, and Microprocessors and Microcontrollers. My responsibilities include laboratory guidance, technical assistance, student mentoring, and academic assessment.',
  ],

  // About page.
  about: [
    'I am a Computer Science and Engineering student at United International University, Dhaka, with a strong interest in academia, applied research, and software development. Since March 2025, I have served as an Undergraduate Teaching Assistant in the Department of Computer Science and Engineering, supporting undergraduate instruction and laboratory activities across six core courses: Object-Oriented Programming, Introduction to Computer Systems, Data Structures and Algorithms I and II, Electronics, and Microprocessors and Microcontrollers. My responsibilities include laboratory guidance, technical assistance, student mentoring, and academic assessment.',
    "My software development experience spans full-stack web applications, backend systems, and embedded solutions. I have worked with technologies including Java, Spring Boot, React, Node.js, PHP, MySQL, and MongoDB, developing projects such as Vortex Arena, a real-time multiplayer survival game; Shombhar, a direct farmers marketplace; and a disaster management and coordination platform. I also contributed to ARAM, an embedded river-monitoring prototype integrating sensor data with geospatial visualization. Vortex Arena and ARAM both received Third Runner-Up recognition at UIU's CSE Project Show. Other academic work includes SICA, a rule-based HTTP session hijacking detection system developed from web server access logs as part of a Computer Security course. In 2026, I also completed a virtual Machine Learning Internship with CodeAlpha.",
    'My research interests lie at the intersection of machine learning, computational biology, and computer vision. My research work spans three completed manuscripts: SLIM, focused on enhancer-promoter interaction prediction and regulatory genomics using memory-augmented architectures and leakage-controlled evaluation; Holo-GeoN, exploring structure-free protein stability prediction through frozen protein language models and graph neural networks; and FloatWaste, investigating real-world aquatic waste detection through a multi-class dataset and confidence-gated hybrid detection-classification framework. Across these projects, I am particularly interested in deep learning, genomic sequence modelling, protein representation learning, robust experimental design, and reproducible computational research.',
  ],
  interests: 'Beyond computing, I enjoy exploring cinema, cooking, and discovering cuisines from different cultures.',

  // Contact
  availability: 'Open to teaching and academic roles, as well as research and software positions.',
  email: 'shadhin332@gmail.com',
  cv: publicUrl('cv/Shadhin_Nandi_CV.pdf'),

  // Primary channels appear in the hero and contact panel; secondary ones only
  // on the Contact page.
  links: {
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shadhin-nandi/', handle: 'in/shadhin-nandi' },
    github: { label: 'GitHub', href: 'https://github.com/shadhinnandi', handle: 'shadhinnandi' },
    codeforces: { label: 'Codeforces', href: 'https://codeforces.com/profile/Shadh', handle: 'Shadh' },
    instagram: { label: 'Instagram', href: 'https://www.instagram.com/shadhinnandii/', handle: 'shadhinnandii' },
  },

};

export const primaryLinks = [profile.links.github, profile.links.linkedin];
export const secondaryLinks = [profile.links.codeforces, profile.links.instagram];

// Primary navigation. Education and skills are reachable from the home page
// and the About page, which keeps the bar short.
export const navItems = [
  { to: '/projects', label: 'Projects' },
  { to: '/research', label: 'Research' },
  { to: '/experience', label: 'Experience' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/academic', label: 'Academic' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];
