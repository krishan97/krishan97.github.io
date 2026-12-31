// All the text on the site lives here. Edit this file, then run: node build.mjs
export const me = {
  name: 'Krishan Kumar', initials: 'KK', role: 'Senior Full-Stack Developer', city: 'Mohali, India',
  url: 'https://krishan97.github.io', email: 'krishan.6297@gmail.com',
  github: 'https://github.com/krishan97', linkedin: 'https://www.linkedin.com/in/krishan97',
  stackoverflow: 'https://stackoverflow.com/users/7812206/krishan-kumar',
  mobile: '+91 80541 53319',
  whatsapp: '918054153319', // country code + number, digits only
  pdf: 'assets/Krishan_Kumar_Senior_Full_Stack_Developer.pdf',
  tagline: 'For 11+ years I have built web products with Node.js, React and Angular. Now I also connect them to AI apps like Claude and ChatGPT.',
  summary: 'Full-stack developer with 11+ years of experience, mostly in Node.js, React and Angular. I have worked on ERPs, marketplaces, B2B portals, desktop and live video apps, usually from database design to the final UI.',
  now: 'I am currently working on Leecycle, where I built the online payments and the MCP server that connects it to Claude and ChatGPT. I also work on the AI tools (tool calling) used by its chat assistant.',
};
export const jobs = [
  { company: 'Tech Prastish Software Solutions', place: 'Mohali', title: 'Senior Full-Stack Developer', from: 'Oct 2018', to: 'Present', points: [
    'Work on client and in-house products from design to release, mainly in Node.js, React and Angular.',
    'Currently on Leecycle (Node.js, Fastify, React, PostgreSQL), handling the MCP server and online payments.',
    'Worked on the LeeAct backend and its desktop time tracker, first in Electron and then rewritten in Rust with Tauri.',
    'Built Node.js backends with BullMQ, Redis and Firestore for job dispatch, scheduling and payments.',
    'Led the move from Ext JS to Angular on an enterprise data protection product.',
    'Review code, help junior developers, and estimate client work. Set up SonarQube checks in CI.'] },
  { company: 'OffsureIT Solutions', title: 'MEAN Stack Developer', from: 'Apr 2015', to: 'Sep 2018', points: [
    'Built business portals and REST APIs with Angular, Node.js and MongoDB, including QuickBase integrations.',
    'Took features from client requirements through UI, API and database to deployment.'] },
];
export const skills = {
  Backend: ['Node.js', 'TypeScript', 'Fastify', 'Express', 'LoopBack 4', 'REST APIs', 'Socket.io', 'WebSockets', 'OAuth', 'JWT'],
  Frontend: ['React', 'Redux', 'Next.js', 'Angular', 'Nuxt.js', 'Tailwind CSS', 'Material UI', 'TanStack Query', 'Zustand'],
  'Database & queues': ['PostgreSQL', 'MongoDB', 'Firestore', 'MySQL', 'SQL Server', 'Redis', 'BullMQ'],
  'AI integration': ['MCP servers', 'Tool calling', 'Together AI', 'Vercel AI SDK', 'LangChain', 'LangGraph', 'RAG with pgvector'],
  Desktop: ['Electron', 'Tauri (Rust)'],
  Payments: ['Stripe', 'PayPal', 'Authorize.Net', 'ACH', 'Autopay', 'Webhooks'],
  'Cloud & tools': ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Nginx', 'Git', 'SonarQube'],
  Testing: ['Jest', 'Jasmine', 'Karma'],
};
export const education = [
  { degree: 'Master of Computer Applications (MCA)', school: 'Punjab Technical University', year: '2015' },
  { degree: 'Bachelor of Computer Applications (BCA)', school: 'Panjab University, Chandigarh', year: '2012' },
];
export const projects = [
  { name: 'Leecycle', kind: 'Waste management ERP', url: 'https://www.leecycle.io/', role: 'Senior Full-Stack Developer', featured: true,
    short: 'MCP server, AI tool calling and online payments for a waste management ERP.',
    text: ['ERP for waste haulers and recyclers. I built the MCP server that lets people use it from Claude, ChatGPT, Copilot Studio, Cursor and VS Code. The user sees every change first and has to confirm it.',
      'I also built online payments with Stripe and Authorize.Net: saved cards, autopay with retries, bank payments and webhooks.'],
    tags: ['Node.js', 'TypeScript', 'Fastify', 'React', 'PostgreSQL', 'Redis', 'MCP', 'Stripe'] },
  { name: 'LeeAct', kind: 'Project management and time tracking', url: 'https://leeact.io/', role: 'Full-Stack Developer', featured: true,
    short: 'Node.js backend and a desktop time tracker, moved from Electron to Rust and Tauri.',
    text: ['Project management software for IT companies. I worked on the Node.js backend and the desktop tracker for Windows, macOS and Linux.',
      'Later I rewrote the Electron app in Rust with Tauri, using Claude as a coding assistant, and kept the React UI.'],
    tags: ['Node.js', 'Express', 'PostgreSQL', 'Electron', 'React', 'Rust', 'Tauri'] },
  { name: 'Roja', kind: 'Delivery job bidding platform', url: 'https://roja.au/', role: 'Full-Stack Developer', featured: true,
    short: 'Node.js backend, React frontend and admin panel for a marketplace where driver groups bid on delivery jobs.',
    text: ['I worked on the Node.js backend, React frontend and admin panel of a marketplace where businesses post delivery jobs and driver groups bid on them. It includes scheduled dispatch, bid timeouts, commissions, driver payouts and ABA bank file export.',
      'In the admin panel I built driver management, job approval and handling, payments and the points system.'],
    tags: ['Node.js', 'BullMQ', 'Redis', 'Firestore', 'Firebase Auth', 'React'] },
  { name: 'LeeAI Platform', kind: 'Document Q&A and chat agents', role: 'Lead Engineer',
    text: ['Self-hosted AI platform used for 3 companies. It answers questions from company documents with sources, and handles CRM tasks through chat. Runs on local models.'],
    tags: ['LangGraph', 'LangChain', 'PostgreSQL', 'pgvector', 'Redis', 'React'] },
  { name: 'PK Protect', kind: 'Enterprise data protection', url: 'https://www.pkware.com/', role: 'Angular Developer',
    text: ['Led the UI move from Ext JS to Angular and Material UI, covering data discovery, classification, masking and encryption screens, with unit tests.'],
    tags: ['Angular', 'Ext JS', 'Material UI', 'Jasmine', 'Karma'] },
  { name: 'SetLink', kind: 'Live video broadcasting', role: 'Full-Stack Developer',
    text: ['Live video, audio and chat with admin, publisher and viewer roles, with under a second of delay.'],
    tags: ['React', 'Node.js', 'Socket.io', 'Millicast WebRTC'] },
  { name: 'Sunrise Jewelry', kind: 'Wholesale B2B portal', role: 'Full-Stack Developer',
    text: ['Catalogue, orders, cost calculator, invoices and user management, connected to QuickBase.'],
    tags: ['Angular', 'Node.js', 'MongoDB', 'QuickBase'] },
  { name: 'Avenue Pop+', kind: 'Samsung Smart TV app', role: 'Smart TV App Developer',
    text: ['TV app for a video streaming service: show catalogue, video player and remote control navigation.'],
    tags: ['Tizen', 'JavaScript', 'jQuery', 'HTML5'] },
  { name: 'Upwork Crawler', kind: 'Chrome extension', role: 'JavaScript Developer',
    text: ['Collects company and freelancer profiles and payment reports, with filters and download.'],
    tags: ['JavaScript', 'Chrome Extension APIs'] },
];
