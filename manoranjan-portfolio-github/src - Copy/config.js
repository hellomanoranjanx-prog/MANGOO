// ============================================================
// CENTRAL CONFIGURATION — MANORANJAN PORTFOLIO
// ============================================================

export const SITE = {
  brand: 'MANORANJAN',
  owner: 'Manoranjan',
  edition: 'ISSUE #01 // 2026',
  portrait: '/profile.png',
}

// WhatsApp number: country code + number, digits only.
export const WHATSAPP_NUMBER = '919943182924'
export const WHATSAPP_DISPLAY = '+91 99431 82924'

// Instagram & Email placeholders (set URL / address when ready).
export const INSTAGRAM_URL = ''
export const INSTAGRAM_HANDLE = '@manoranjan (Coming soon)'
export const EMAIL_ADDRESS = ''
export const EMAIL_PLACEHOLDER = 'hello@manoranjan.dev (Coming soon)'

export const AVAILABILITY = 'Available for select projects'

export const GENERAL_MESSAGE =
  "Hi Manoranjan! I visited your portfolio and I'd like to discuss a project. Could you share more details?"

export const CUSTOM_PROJECT_MESSAGE =
  "Hi Manoranjan! I have a custom digital or AI automation project in mind. I'd like to discuss the scope and pricing."

export const PRICING_NOTE =
  'Prices shown are starting prices. Final quotations depend on your project requirements and scope.'

export const ABOUT_ROLES = [
  {
    id: 'creator',
    label: 'Digital Creator',
    tag: '01',
    note: 'Visual storytelling & interactive craft',
  },
  {
    id: 'web-dev',
    label: 'Website Developer',
    tag: '02',
    note: 'Fast, responsive, expressive builds',
  },
  {
    id: 'ai-builder',
    label: 'AI Automation Builder',
    tag: '03',
    note: 'WhatsApp, voice & workflow agents',
  },
  {
    id: 'tech',
    label: 'Technology Enthusiast',
    tag: '04',
    note: 'Exploring emerging tools & stacks',
  },
  {
    id: 'entrepreneur',
    label: 'Entrepreneur',
    tag: '05',
    note: 'Turning systems into business leverage',
  },
]

// ---------- Services (3D Interactive Panels) ----------
export const SERVICES = [
  {
    id: 'website',
    issue: 'PANEL 01',
    title: 'WEBSITE DEVELOPMENT',
    price: '₹10,000',
    tone: 'yellow',
    accent: '#FFE500',
    ink: '#111111',
    art: 'code',
    badge: 'FULL BUILD',
    description:
      'Custom, high-speed websites engineered to give your business unmistakable character, crisp responsive layouts, and direct lead conversion.',
    features: [
      'Responsive across mobile, tablet & desktop',
      'Clean, fast Vite/React architecture',
      'WhatsApp & enquiry flow integration',
      'Search-ready semantic structure',
    ],
    intro: "I'd like a custom website developed for my business.",
  },
  {
    id: 'whatsapp-automation',
    issue: 'PANEL 02',
    title: 'AI WHATSAPP AUTOMATION',
    price: '₹15,000',
    tone: 'ivory',
    accent: '#315BFF',
    ink: '#111111',
    art: 'bolt',
    badge: '24/7 FLOWS',
    description:
      'Intelligent WhatsApp conversation systems that reply instantly, qualify prospects, send reminders, and hand over to humans when needed.',
    features: [
      'Instant automated lead replies',
      'Smart qualification & capture flows',
      'Automated follow-ups & reminders',
      'Seamless human handover',
    ],
    intro: "I'm looking to automate replies, lead capture, and follow-ups on WhatsApp.",
  },
  {
    id: 'voice-receptionist',
    issue: 'PANEL 03',
    title: 'AI VOICE RECEPTIONIST',
    price: '₹25,000',
    tone: 'red',
    accent: '#FF4D36',
    ink: '#111111',
    art: 'chat',
    badge: 'VOICE AI',
    description:
      'An always-on AI voice receptionist that answers incoming business calls naturally, resolves routine questions, and routes urgent enquiries.',
    features: [
      'Answers calls 24/7 with low latency',
      'Handles common FAQs accurately',
      'Routes priority calls cleanly',
      'Structured call summaries',
    ],
    intro: "I'd like an AI voice receptionist to handle incoming calls for my business.",
  },
  {
    id: 'business-automation',
    issue: 'PANEL 04',
    title: 'BUSINESS AUTOMATION SYSTEMS',
    price: '₹15,000',
    tone: 'blue',
    accent: '#315BFF',
    ink: '#F5F0E6',
    art: 'gear',
    badge: 'SYSTEMS',
    description:
      'Connected backend workflows that eliminate repetitive manual tasks, keep leads organized, and give your operations real momentum.',
    features: [
      'End-to-end workflow automation',
      'Lead & task pipeline tracking',
      'Cross-tool API integrations',
      'Clean operational dashboards',
    ],
    intro: 'I want to automate repetitive operations and workflows in my business.',
  },
  {
    id: 'appointment-booking',
    issue: 'PANEL 05',
    title: 'APPOINTMENT BOOKING SYSTEMS',
    price: '₹12,000',
    tone: 'black',
    accent: '#FFE500',
    ink: '#F5F0E6',
    art: 'calendar',
    badge: 'SCHEDULING',
    description:
      'Frictionless online scheduling that lets clients pick time slots effortlessly while keeping your calendar and confirmations synchronized.',
    features: [
      'Dedicated online booking experience',
      'Real-time calendar availability',
      'Automated confirmations & alerts',
      'Organized schedule overview',
    ],
    intro: 'I need an online appointment booking system for my clients.',
  },
  {
    id: 'landing-page',
    issue: 'PANEL 06',
    title: 'LANDING PAGE DEVELOPMENT',
    price: '₹6,999',
    tone: 'ivory-red',
    accent: '#FF4D36',
    ink: '#111111',
    art: 'rocket',
    badge: 'HIGH IMPACT',
    description:
      'Sharp, conversion-focused single-page launches crafted around one clear offer, strong visual hierarchy, and rapid load speeds.',
    features: [
      'Focused single-offer narrative',
      'Mobile-first precision layout',
      'Bold comic-editorial visual punch',
      'Direct WhatsApp CTA funnel',
    ],
    intro: 'I need a high-impact landing page for a product, campaign, or offer.',
  },
]

// ---------- Projects (Selected Works) ----------
// `url`: real project link if live; leave '' when no external deployment is attached.
// `image`: optional screenshot path in /public; leave '' to render bespoke comic art scene.
export const PROJECTS = [
  {
    id: 'voice-receptionist',
    index: '01',
    title: 'AI Voice Receptionist',
    category: 'AI Voice System',
    year: 'SYSTEM BUILD',
    description:
      'An AI voice agent engineered to answer incoming calls, handle routine enquiries naturally, and capture structured caller intent without missed opportunities.',
    tags: ['Voice AI', 'Call Routing', 'Automated Summaries'],
    art: 'chat',
    image: '',
    accent: '#FFE500',
    url: '',
  },
  {
    id: 'whatsapp-automation',
    index: '02',
    title: 'WhatsApp Business Automation',
    category: 'Messaging Automation',
    year: 'WORKFLOW ENGINE',
    description:
      'Automated WhatsApp conversation pipelines built for instant prospect replies, appointment reminders, lead qualification, and reliable follow-up sequences.',
    tags: ['WhatsApp Flows', 'Lead Qualification', 'Reminders'],
    art: 'bolt',
    image: '',
    accent: '#FF4D36',
    url: '',
  },
  {
    id: 'business-websites',
    index: '03',
    title: 'Business Websites',
    category: 'Web Development',
    year: 'DIGITAL CRAFT',
    description:
      'Fast, expressive websites designed to elevate brand credibility, present complex offers clearly, and convert visitors directly via WhatsApp.',
    tags: ['React', 'Vite', 'Responsive UI'],
    art: 'code',
    image: '',
    accent: '#315BFF',
    url: '',
  },
  {
    id: 'lead-management',
    index: '04',
    title: 'Lead Management Systems',
    category: 'Business Systems',
    year: 'OPERATIONS',
    description:
      'Streamlined internal systems designed to capture inbound leads, track pipeline status, and ensure timely follow-ups with zero spreadsheet chaos.',
    tags: ['Pipeline Tracking', 'Automation', 'Workflows'],
    art: 'gear',
    image: '',
    accent: '#FFE500',
    url: '',
  },
  {
    id: 'experimental-ai',
    index: '05',
    title: 'Experimental AI Tools',
    category: 'R&D Lab',
    year: 'PROTOTYPES',
    description:
      'Rapidly built experimental AI utilities and interactive web prototypes created to test emerging models, interfaces, and automation patterns.',
    tags: ['AI Tooling', 'Rapid Prototyping', 'Web UX'],
    art: 'spark',
    image: '',
    accent: '#FF4D36',
    url: '',
  },
]

// ---------- Skills (The Toolkit) ----------
export const SKILLS = [
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    color: '#315BFF',
    textColor: '#F5F0E6',
    tilt: -3,
    summary: 'Component-driven interactive interfaces, state orchestration, and smooth 3D canvas integration.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Core',
    color: '#FFE500',
    textColor: '#111111',
    tilt: 2,
    summary: 'Modern ES6+ logic powering custom animations, DOM orchestration, and automation scripts.',
  },
  {
    id: 'html-css',
    name: 'HTML & CSS',
    category: 'Craft',
    color: '#FF4D36',
    textColor: '#111111',
    tilt: -2,
    summary: 'Editorial grid architectures, custom typography, 3D transforms, and responsive precision.',
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'Tooling',
    color: '#111111',
    textColor: '#FFE500',
    tilt: 3,
    summary: 'Instant HMR development and lean production bundles for rapid, high-performance web launches.',
  },
  {
    id: 'ai-tools',
    name: 'AI Tools',
    category: 'Intelligence',
    color: '#FFE500',
    textColor: '#111111',
    tilt: -2.5,
    summary: 'Voice agents, LLM prompt pipelines, conversational bots, and smart workflow assistants.',
  },
  {
    id: 'web-dev',
    name: 'Website Development',
    category: 'Engineering',
    color: '#F5F0E6',
    textColor: '#111111',
    tilt: 2.5,
    summary: 'End-to-end architecture from concept and layout to mobile optimization and live deployment.',
  },
  {
    id: 'ui-ux',
    name: 'UI/UX Design',
    category: 'Design',
    color: '#315BFF',
    textColor: '#F5F0E6',
    tilt: -1.5,
    summary: 'High-contrast hierarchy, micro-interactions, and interfaces that guide attention effortlessly.',
  },
  {
    id: 'automation',
    name: 'Automation',
    category: 'Systems',
    color: '#FF4D36',
    textColor: '#F5F0E6',
    tilt: 2,
    summary: 'WhatsApp flows, appointment booking engines, and connected business operations that run 24/7.',
  },
]
