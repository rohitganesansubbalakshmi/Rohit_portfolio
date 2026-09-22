// ---------------------------------------------------------------------------
// SINGLE SOURCE OF TRUTH for site content.
// Replace the PLACEHOLDER_* values with real details before you publish.
// Nothing here is fabricated — where information wasn't provided, it's
// marked clearly so you can find and replace it.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'G. S. Rohit',
  role: 'Full-Stack Developer • AI/ML Developer • UI/UX Designer • AI Automation Developer',
  email: 'rohitganesansubbalakshmi@gmail.com',
  github: 'https://github.com/rohitganesansubbalakshmi',
  linkedin: 'https://www.linkedin.com/in/rohit-gs-8104a427b',
  availability: 'Available for freelance projects',
}

export const heroContent = {
  headline: 'I design, build & automate digital products.',
  subcopy:
    'Full-stack developer and designer focused on building modern web applications, AI-powered experiences and business automation.',
  primaryCta: 'View My Work',
  secondaryCta: "Let's Work Together",
}

// Six categories, in display order. Hardware/embedded tools live only in
// "Supporting Technical Tools" — they never appear as a primary discipline.
export const skillGroups = [
  {
    id: 'development',
    label: 'Development',
    blurb: 'Building complete web applications, front to back.',
    skills: [
      'HTML', 'CSS', 'JavaScript', 'React.js', 'Next.js', 'Node.js',
      'Express.js', 'MongoDB', 'MERN Stack', 'REST APIs', 'Git / GitHub',
    ],
  },
  {
    id: 'ai',
    label: 'AI',
    blurb: 'Giving products intelligence, not just interfaces.',
    skills: [
      'Python', 'AI / ML', 'OpenAI APIs', 'LangChain', 'LangGraph',
      'RAG Concepts', 'AI Assistants', 'AI Chatbot Development',
      'Mattercraft AI', 'WebAR Game Development',
    ],
  },
  {
    id: 'automation',
    label: 'Automation',
    blurb: 'Removing repetitive work from business processes.',
    skills: [
      'n8n', 'Webhooks', 'API Integrations', 'Workflow Automation',
      'Google Drive Automation', 'Email Automation',
    ],
  },
  {
    id: 'design',
    label: 'Design',
    blurb: 'Where the product actually starts.',
    skills: [
      'Figma', 'Adobe Photoshop', 'Adobe Illustrator',
      'Adobe Premiere Pro', 'After Effects', 'Articulate Storyline',
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud',
    blurb: 'Where the product lives and scales.',
    skills: ['AWS', 'Google Cloud'],
  },
  {
    id: 'tools',
    label: 'Supporting Technical Tools',
    blurb: 'The rest of the toolkit, including hardware experimentation.',
    skills: [
      'UiPath', 'VS Code', 'Arduino Mega 2560', 'ESP32-CAM', 'Raspberry Pi Pico',
    ],
  },
]

// A progression rather than a fabricated employment history — no invented
// companies, titles, or dates. Each stage links to real project work below.
export const experience = [
  {
    id: 'exp-1',
    title: 'Graphic Design & Visual Systems',
    tools: 'Photoshop, Illustrator',
    description:
      'Started in visual design — building brand assets, layouts and graphics with an eye for hierarchy and detail before ever touching a browser.',
  },
  {
    id: 'exp-2',
    title: 'Interface & Product Design',
    tools: 'Figma',
    description:
      'Moved into structured UI/UX work: wireframes, design systems and interactive prototypes designed to be built, not just admired.',
  },
  {
    id: 'exp-3',
    title: 'Design-to-Code',
    tools: 'HTML, CSS, JavaScript',
    description:
      'Started converting static designs into working front ends by hand — the point where design decisions meet real layout and browser constraints.',
  },
  {
    id: 'exp-4',
    title: 'Building Interfaces with React',
    tools: 'React.js, Next.js',
    description:
      'Extended that foundation into component-based development, building interactive interfaces used in projects like the BAT Matrimony platform.',
  },
  {
    id: 'exp-5',
    title: 'Motion & Video',
    tools: 'Premiere Pro, After Effects',
    description:
      'Applied the same design instincts to motion — editing and producing video content alongside interface and product work.',
  },
  {
    id: 'exp-6',
    title: 'AI & Automation',
    tools: 'OpenAI APIs, LangChain, n8n',
    description:
      'Currently building AI-assisted tools and automated workflows — from a Slack-based scrum assistant to SEO extraction pipelines.',
  },
]

export const projects = [
  {
    id: 'abc-ecommerce-learning',
    title: 'E-commerce Learning Platform',
    category: 'Software / Education',
    image: '/projects/ecommerce-learning.svg',
    problem:
      'Kindergarten students need a way to learn that feels like play, not a shrunk-down version of an adult e-learning tool.',
    solution:
      'An interactive learning platform built around short, visual lessons — simple navigation, bright feedback states and a modern interface designed for early readers, not adults reviewing it.',
    technologies: ['React', 'JavaScript', 'CSS', 'UI/UX Design'],
    role: 'Design and front-end development of the learning experience and interface.',
    outcome:
      'Started in 2026. Currently in active development — outcome details will be added once the platform ships.',
    status: 'In development — started 2026',
  },
  {
    id: 'bat-matrimony',
    title: 'Matrimony Website',
    category: 'Full-Stack Web App',
    image: '/projects/matrimony.svg',
    problem:
      'Matrimony platforms often carry dated interfaces and rigid profile/search systems that make a sensitive, personal process feel transactional.',
    solution:
      'A modern, full-stack matrimony web application with a cleaner profile and search experience, backed by a proper database layer and cloud hosting.',
    technologies: ['React', 'MongoDB', 'AWS', 'Node.js'],
    role: 'Full-stack build — UX flow, front-end interface, database schema and cloud architecture.',
    outcome:
      'Delivered as a working full-stack application with real database integration and cloud deployment.',
  },
  {
    id: 'ai-scrum-master',
    title: 'AI Scrum Master Assistant',
    category: 'AI / Automation',
    image: '/projects/ai-scrum-master.svg',
    problem:
      'Teams lose time on manual status updates, task follow-ups and repetitive scrum admin that pulls focus from actual work.',
    solution:
      'An AI assistant that sits inside team communication tools, tracks task status and automates parts of scrum coordination between Slack and Asana.',
    technologies: ['AI', 'OpenAI', 'Slack API', 'Asana API', 'Automation'],
    role: 'Designed and built the assistant logic, integrations and automation flow.',
    outcome:
      'A functioning assistant that automates project-management coordination between Slack and Asana.',
  },
  {
    id: 'seo-scraper',
    title: 'Website Content Scraper & SEO Keyword Extractor',
    category: 'AI / Automation',
    image: '/projects/seo-scraper.svg',
    problem:
      'Manually reviewing site content for SEO opportunities is slow and inconsistent across pages.',
    solution:
      'An automated pipeline that scrapes website content, runs it through GPT for keyword extraction, and organizes results in Airtable for easy review.',
    technologies: ['AI', 'GPT', 'Airtable', 'Automation', 'Web Scraping'],
    role: 'Built the scraping logic, AI extraction step and Airtable automation.',
    outcome:
      'A repeatable workflow that turns raw page content into organized, reviewable SEO keyword data.',
  },
]

// Smaller, more experimental work — kept lightweight, no fabricated names.
export const experiments = {
  title: 'AI / Automation Experiments',
  description:
    'Smaller, ongoing experiments across AI and automation tooling — used to test ideas before they become full projects.',
  tags: ['AI', 'LangChain', 'LangGraph', 'Qdrant', 'APIs', 'Automation'],
}

// Visually secondary — never framed as academic or education work.
export const hardwareProjects = [
  {
    id: 'smart-home-automation',
    title: 'Smart Home Automation',
    concept: 'Controlling home appliances and systems through a microcontroller-based automation setup.',
    approach: 'Embedded logic running on an Arduino Mega 2560 to manage automated control across multiple connected components.',
    components: ['Arduino Mega 2560', 'Relays', 'Sensors'],
    contribution: 'Designed and implemented the embedded control logic and automation behavior.',
  },
  {
    id: 'smart-yoga-mat',
    title: 'Smart Yoga Mat',
    concept: 'A fitness concept combining a mat with camera-based tracking for posture feedback.',
    approach: 'IoT integration using an ESP32-CAM to capture and process visual data for a smart fitness use case.',
    components: ['ESP32-CAM', 'IoT Modules'],
    contribution: 'Handled the camera integration and IoT connectivity for the concept.',
  },
  {
    id: 'traffic-signal-management',
    title: 'Traffic Signal Management',
    concept: 'An embedded system for managing traffic signal timing and control logic.',
    approach: 'Control logic built on an Arduino UNO to automate signal switching and timing sequences.',
    components: ['Arduino UNO', 'LEDs', 'Timers'],
    contribution: 'Built the embedded control logic and signal automation sequence.',
  },
  {
    id: 'electronic-lock',
    title: 'Electronic Lock',
    concept: 'A hardware-based access control system for secured entry.',
    approach: 'Access logic implemented on a Raspberry Pi Pico to manage lock/unlock behavior securely.',
    components: ['Raspberry Pi Pico', 'Actuator', 'Access Module'],
    contribution: 'Implemented the embedded security logic and hardware control.',
  },
]

export const services = [
  {
    id: 'service-fullstack',
    title: 'Full-Stack Development',
    description: 'Modern responsive web applications using React, Next.js, Node.js and databases.',
  },
  {
    id: 'service-ai',
    title: 'AI Development',
    description: 'AI assistants, chatbots, AI integrations, RAG-based applications and intelligent product features.',
  },
  {
    id: 'service-automation',
    title: 'Automation',
    description: 'n8n workflows, API integrations, webhooks and business process automation.',
  },
  {
    id: 'service-design',
    title: 'UI/UX Design',
    description: 'High-quality interfaces, design systems, prototypes and responsive experiences.',
  },
]

export const process = [
  { number: '01', title: 'Discover', description: 'Understand the problem, users and requirements.' },
  { number: '02', title: 'Design', description: 'Create the experience, interface and system.' },
  { number: '03', title: 'Build', description: 'Develop the product using modern technologies.' },
  { number: '04', title: 'Launch', description: 'Test, deploy and refine the final product.' },
]

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]
