type Job = {
  company: string;
  role: string;
  period: string;
  highlights: string[];
  technologies: string[];
};

type Project = {
  name: string;
  category: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  link?: { href: string; label: string };
};

type SkillGroup = { group: string; items: string[] };

export const jobs: Job[] = [
  {
    company: "Hughes Systique",
    role: "Senior Engineer",
    period: "2025 – Present · Gurugram",
    highlights: [
      "Built the Shoreside Tours app from scratch for iOS and Android, with offline check-in sync and real-time notifications.",
      "Led the migration of a legacy micro-frontend app to Next.js with SSR, and redesigned login and registration to make authentication 30% faster.",
      "Cut accessibility violations by 20% across Crew Chat and several micro-frontends while keeping WCAG and ADA compliance.",
      "Set up GitLab CI/CD pipelines that scan for security vulnerabilities and build production APKs and AABs."
    ],
    technologies: [
      "React Native",
      "Next.js",
      "TypeScript",
      "Zustand",
      "GitLab CI/CD"
    ]
  },
  {
    company: "Makestories",
    role: "SDE 1",
    period: "2024 – 2025 · Mumbai",
    highlights: [
      "Owned frontend architecture for Flexisign, from the dashboard to the PDF editor and signing interface.",
      "Designed a reusable field-rendering library covering signature, drawing, image, input and text fields, among many others, shared across the editor, the signing interface and other parts of the product.",
      "Centralised state with Redux, Context and Redux-Saga, cutting state-related bugs by 30% and speeding up delivery by 20%.",
      "Fixed memory leaks and bottlenecks for a 35% responsiveness gain, and improved Core Web Vitals across products."
    ],
    technologies: [
      "React",
      "Redux-Saga",
      "TanStack Query",
      "Tailwind"
    ]
  },
  {
    company: "Capgemini",
    role: "Software Engineer",
    period: "2021 – 2023 · Noida",
    highlights: [
      "Turned wireframes into accessible, reusable React components and improved UI performance by 40%.",
      "Built REST APIs with Node.js and Express, with JWT/OAuth authentication and 35% faster responses.",
      "Raised unit-test coverage by 30% with Jest, reducing post-release defects."
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "Jest"
    ]
  }
];

export const projects: Project[] = [
  {
    name: "Swad Express",
    category: "Full-stack · Small team",
    summary: "A live platform for ordering hot meals from station kitchens and having them delivered to your train seat, built end to end from the ordering flow to the vendor tools.",
    highlights: [
      "Forward and reverse order integration with IRCTC eCatering, with server-side payload decryption and order-status sync.",
      "Menu uploader for partner restaurants and a vendor admin portal with live orders and revenue.",
      "Spring Boot REST endpoints for outlets, menus and order status.",
      "Kept order state consistent when payment and upstream status diverge, and handled duplicate callbacks safely."
    ],
    technologies: [
      "Next.js",
      "Spring Boot",
      "REST APIs",
      "SSR"
    ],
    link: {
      href: "https://swadexpress.in/",
      label: "Visit swadexpress.in"
    }
  },
  {
    name: "Shoreside Tours App",
    category: "Mobile · Hughes Systique",
    summary: "Cross-platform app for cruise shoreside operators to run excursion tours, with a companion admin web app.",
    highlights: [
      "Bookings, vehicle assignment and tracking, and guest check-in by QR and NFC.",
      "Check-ins queue offline and sync automatically when the connection returns.",
      "Real-time operator notifications over Server-Sent Events.",
      "Admin web app with downloadable check-in reports."
    ],
    technologies: [
      "React Native",
      "Zustand",
      "SSE",
      "NFC"
    ]
  },
  {
    name: "Fleet Energy Dashboard",
    category: "Frontend · Hughes Systique",
    summary: "Energy-savings dashboard for ships, helping operators compare performance across vessels and spot wasted fuel.",
    highlights: [
      "Custom KPI widgets for key energy metrics.",
      "Multi-parameter filtering to compare vessels side by side.",
      "Charts built with Recharts on a Material UI component base."
    ],
    technologies: [
      "React",
      "MUI",
      "Recharts"
    ]
  },
  {
    name: "Flexisign",
    category: "Frontend architecture · Makestories",
    summary: "PDF-signing SaaS where I owned the frontend architecture, from dashboard to editor to signing.",
    highlights: [
      "Dashboard, PDF editor and signing interface.",
      "Reusable library for rendering many field types (signature, drawing, image, input, text and more) across the product.",
      "AI document generation that streams contracts into a live editor.",
      "Full editing of generated documents in BlockNote."
    ],
    technologies: [
      "React",
      "TanStack Query",
      "Tailwind",
      "BlockNote"
    ]
  },
  {
    name: "Glowchat",
    category: "Personal project",
    summary: "Real-time video calling app with low-latency audio and video.",
    highlights: [
      "Built on the Agora SDK for audio and video communication.",
      "WebRTC peer-to-peer connections for efficient media streaming."
    ],
    technologies: [
      "WebRTC",
      "Agora SDK",
      "JavaScript"
    ]
  }
];

export const skills: SkillGroup[] = [
  {
    group: "Web",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind",
      "MUI"
    ]
  },
  {
    group: "Mobile",
    items: [
      "React Native",
      "Zustand",
      "SSE"
    ]
  },
  {
    group: "State and data",
    items: [
      "Redux",
      "Redux-Saga",
      "TanStack Query",
      "Context API"
    ]
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "JWT / OAuth"
    ]
  },
  {
    group: "Quality",
    items: [
      "Accessibility (WCAG, ADA)",
      "Core Web Vitals",
      "Lighthouse",
      "Jest"
    ]
  },
  {
    group: "Architecture",
    items: [
      "Frontend architecture",
      "Micro-frontends",
      "Design systems",
      "SSR / SSG",
      "CI/CD"
    ]
  }
];
