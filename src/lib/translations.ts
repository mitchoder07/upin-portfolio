export type Locale = "en" | "ms" | "ha" | "yo" | "ja" | "ar" | "zh";

export const locales: Locale[] = ["en", "ms", "ha", "yo", "ja", "ar", "zh"];

export const localeMeta: Record<
  Locale,
  { label: string; nativeLabel: string; flag: string; dir: "ltr" | "rtl" }
> = {
  en: { label: "English", nativeLabel: "English", flag: "EN", dir: "ltr" },
  ms: { label: "Malay", nativeLabel: "Bahasa Melayu", flag: "MS", dir: "ltr" },
  ha: { label: "Hausa", nativeLabel: "Hausa", flag: "HA", dir: "ltr" },
  yo: { label: "Yoruba", nativeLabel: "Yorùbá", flag: "YO", dir: "ltr" },
  ja: { label: "Japanese", nativeLabel: "日本語", flag: "JA", dir: "ltr" },
  ar: { label: "Arabic", nativeLabel: "العربية", flag: "AR", dir: "rtl" },
  zh: { label: "Chinese", nativeLabel: "中文", flag: "ZH", dir: "ltr" },
};

export type Translation = {
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    experience: string;
    openSource: string;
    writing: string;
    design: string;
    testimonials: string;
    contact: string;
    menu: string;
  };
  hero: {
    badge: string;
    greeting: string;
    name: string;
    akaLabel: string;
    brandName: string;
    title: string;
    tagline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    availability: string;
    stat1Label: string;
    stat2Label: string;
    stat3Label: string;
    scroll: string;
  };
  terminal: {
    title: string;
    subtitle: string;
    prompt: string;
    welcome: string;
    helpLine1: string;
    helpLine2: string;
    commands: {
      help: string;
      about: string;
      skills: string;
      projects: string;
      experience: string;
      contact: string;
      clear: string;
      whoami: string;
      ls: string;
      social: string;
      features: string;
    };
    outputs: {
      whoami: string;
      ls: string;
      social: string;
      unknown: string;
    };
    placeholder: string;
  };
  about: {
    badge: string;
    heading: string;
    p1: string;
    p2: string;
    p3: string;
    highlights: { label: string; value: string }[];
    coreTitle: string;
    coreDesc: string;
    coreItems: { title: string; desc: string }[];
  };
  skills: {
    badge: string;
    heading: string;
    subheading: string;
    categories: {
      frontend: { title: string; items: string[] };
      design: { title: string; items: string[] };
      state: { title: string; items: string[] };
      components: { title: string; items: string[] };
      tooling: { title: string; items: string[] };
      languages: { title: string; items: string[] };
    };
  };
  projects: {
    badge: string;
    heading: string;
    subheading: string;
    viewCode: string;
    viewLive: string;
    caseStudy: string;
    role: string;
    impact: string;
    tech: string;
    featured: string;
    confidential: string;
    comingSoon: string;
    items: {
      name: string;
      tagline: string;
      description: string;
      role: string;
      impact: string;
      tech: string[];
      image?: string;
      gradient?: string;
      confidential?: boolean;
      comingSoon?: boolean;
      githubUrl?: string;
      liveUrl?: string;
      category?: "web-app" | "landing-page";
    }[];
  };
  experience: {
    badge: string;
    heading: string;
    subheading: string;
    items: {
      role: string;
      company: string;
      period: string;
      description: string;
      achievements: string[];
    }[];
  };
  openSource: {
    badge: string;
    heading: string;
    subheading: string;
    reposLabel: string;
    starsLabel: string;
    contribsLabel: string;
    repos: {
      name: string;
      description: string;
      language: string;
      stars: string;
    }[];
    viewGithub: string;
  };
  writing: {
    badge: string;
    heading: string;
    subheading: string;
    readMore: string;
    articles: {
      title: string;
      excerpt: string;
      date: string;
      readTime: string;
      tag: string;
    }[];
  };
  testimonials: {
    badge: string;
    heading: string;
    subheading: string;
    items: {
      quote: string;
      name: string;
      role: string;
    }[];
  };
  contact: {
    badge: string;
    heading: string;
    subheading: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    success: string;
    orText: string;
    emailMe: string;
    bookCall: string;
    downloadResume: string;
    followTitle: string;
  };
  footer: {
    tagline: string;
    quote: string;
    builtWith: string;
    rights: string;
    backToTop: string;
    quickLinks: string;
    connect: string;
  };
};

export const translations: Record<Locale, Translation> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      openSource: "Open Source",
      writing: "Writing",
      design: "Design",
      testimonials: "Testimonials",
      contact: "Contact",
      menu: "Menu",
    },
    hero: {
      badge: "Available for select engagements",
      greeting: "Hello, I'm",
      name: "Abdullah Yusuf",
      akaLabel: "known as",
      brandName: "Upin",
      title: "Frontend Engineer & UI/UX Designer",
      tagline:
        "I design and build beautiful, accessible interfaces. From Figma wireframes to pixel-perfect React, I craft products users love.",
      ctaPrimary: "View My Work",
      ctaSecondary: "Open Terminal",
      availability: "Open to frontend & design roles",
      stat1Label: "Frontend",
      stat2Label: "Designs",
      stat3Label: "Contributions",
      scroll: "Scroll to explore",
    },
    terminal: {
      title: "Interactive Terminal",
      subtitle:
        "This isn't a portfolio. It's a shell. Type a command and explore. every section is a file you can read.",
      prompt: "upin@portfolio:~$",
      welcome:
        "Welcome to Upin's interactive portfolio terminal. Type 'help' to see available commands.",
      helpLine1: "Available commands:",
      helpLine2: "Tip: commands are case-insensitive. Try 'whoami' to start.",
      commands: {
        help: "Show this help message",
        about: "Read about.md",
        skills: "List skills.json",
        projects: "List projects/",
        experience: "Show experience.log",
        contact: "Print contact.vcf",
        clear: "Clear the terminal",
        whoami: "Who am I?",
        ls: "List directory contents",
        social: "Show social links",
        features: "Tour every feature of this portfolio",
      },
      outputs: {
        whoami:
          "Abdullah Yusuf (Upin). Frontend Engineer & UI/UX Designer with 5+ years designing and shipping accessible interfaces. I turn Figma wireframes into pixel-perfect React products.",
        ls: "about.md skills.json projects/ experience.log contact.vcf social.txt",
        social:
          "GitHub: github.com/mitchoder07 · LinkedIn: linkedin.com/in/mitchoder07 · X: x.com/mitchoder07 · Dribbble: dribbble.com/mitchoder07 · Figma: figma.com/@mitchoder07 · Email: olaniyiaremu2003@gmail.com",
        unknown: "command not found. Type 'help' for available commands.",
      },
      placeholder: "Type a command and press Enter...",
    },
    about: {
      badge: "About",
      heading: "Designer who codes. Engineer who designs.",
      p1: "I'm Abdullah Yusuf, known as Upin. A frontend engineer and UI/UX designer who has spent the last five years turning ideas into interfaces users love. My work lives at the intersection of design and code: I sketch wireframes in Figma in the morning, build them in React by afternoon, and polish the animations by evening. I believe great products come from engineers who understand design and designers who understand code.",
      p2: "What sets me apart is that I own both sides. I've designed design systems and implemented them in production. I've built analytics dashboards with Recharts, multi-step forms with validation, and PWAs that work offline. Whether it's making a button feel right or architecting a component library, I bring the same craft.",
      p3: "When I'm not shipping, I'm learning. I write about design systems and frontend architecture, mentor aspiring developers, and contribute to open source. I believe the best frontend engineers are obsessive about details. This portfolio is my attempt to show you what that obsession looks like.",
      highlights: [
        { label: "Years frontend", value: "5+" },
        { label: "Figma designs", value: "20+" },
        { label: "Components built", value: "50+" },
      ],
      coreTitle: "What I bring to the table.",
      coreDesc: "Design and engineering, shipped together.",
      coreItems: [
        { title: "Design Systems", desc: "Color tokens, typography scales, spacing systems, and component libraries shipped to production." },
        { title: "Frontend Architecture", desc: "Next.js App Router, route groups, server components, and folder structures that scale." },
        { title: "Responsive Design", desc: "Mobile-first layouts that look intentional on every breakpoint, not just stacked." },
        { title: "Data Visualization", desc: "Recharts dashboards, custom gauges, and accessible charts that tell a story." },
        { title: "Accessibility", desc: "WCAG-compliant patterns, semantic HTML, keyboard navigation, and screen-reader care." },
        { title: "Performance", desc: "PWA, code-splitting, image optimization, and Core Web Vitals in the green." },
      ],
    },
    skills: {
      badge: "Skills",
      heading: "Design and code, end to end.",
      subheading:
        "I don't have a 'side' of the stack. I own the whole surface, from Figma to the browser. Here's what I reach for daily.",
      categories: {
        frontend: {
          title: "Frontend",
          items: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS 4",
            "Framer Motion",
            "Three.js",
            "Vite",
            "HTML5",
            "CSS3",
            "JavaScript",
          ],
        },
        design: {
          title: "Design",
          items: [
            "Figma",
            "Design Systems",
            "Wireframing",
            "Prototyping",
            "Color Theory",
            "Typography",
            "Spacing Systems",
            "Component Libraries",
            "Accessibility",
            "Responsive Design",
          ],
        },
        state: {
          title: "State & Data",
          items: [
            "Zustand",
            "React Context API",
            "TanStack Query",
            "Recharts",
            "React Hook Form",
            "Zod",
          ],
        },
        components: {
          title: "Components",
          items: [
            "shadcn/ui",
            "Radix UI",
            "Custom Components",
            "Dialogs",
            "Dropdowns",
            "Sheets",
            "Accordions",
            "Forms",
          ],
        },
        tooling: {
          title: "Tooling",
          items: [
            "Git",
            "GitHub Actions",
            "Vercel",
            "PWA",
            "SEO/Metadata API",
            "Print CSS",
            "Dark Mode",
            "Storybook",
          ],
        },
        languages: {
          title: "Programming Languages",
          items: [
            "TypeScript",
            "JavaScript",
            "HTML",
            "CSS",
            "Python",
            "SQL",
            "Bash",
          ],
        },
      },
    },
    projects: {
      badge: "Selected Work",
      heading: "Projects designed, built, and shipped.",
      subheading:
        "A curated selection of products I've designed and built. from education platforms to e-commerce marketplaces. Each one taught me something new.",
      viewCode: "View Code",
      viewLive: "Live Demo",
      caseStudy: "Case Study",
      role: "Role",
      impact: "Impact",
      tech: "Tech",
      featured: "Featured",
      confidential: "Confidential",
      comingSoon: "Coming Soon",
      items: [
        {
          name: "Al-Bashir Academy LMS Portal",
          tagline: "Production education platform with design system, analytics, and PWA",
          description:
            "A full-featured Learning Management System for Al-Bashir Academy. Built the entire frontend: design system (color tokens, typography, spacing), course management, quiz builder, analytics dashboards with Recharts, multi-step forms, and PWA support. This is a confidential client project.",
          role: "Frontend Engineer & UI/UX Designer",
          impact: "Full design system, 50+ reusable components, mobile-first responsive",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Zustand", "TanStack Query", "Recharts"],
          gradient: "linear-gradient(135deg, #006633 0%, #D4AF37 50%, #1a1a2e 100%)",
          confidential: true,
          liveUrl: "https://www.albashiracademy.com",
        },
        {
          name: "Rafaab",
          tagline: "Premium e-commerce marketplace with AI shopping assistant",
          description:
            "A premium e-commerce marketplace built to outshine Jumia and AliExpress. Features an AI shopping assistant called Rafi, flash sales with live countdowns, full order tracking with visual timelines, a seller dashboard, and Paystack payment integration. Distinctive gold-amulet brand identity across 8 product categories.",
          role: "Frontend Engineer & UI/UX Designer",
          impact: "AI assistant, flash sales, real-time tracking, Paystack payments",
          tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion", "Paystack"],
          image: "/portfolio-images/rafaab.png",
          githubUrl: "https://github.com/mitchoder07/rafaab",
          liveUrl: "https://rafaab.vercel.app/",
        },
        {
          name: "Trivera",
          tagline: "Sanity-powered e-commerce marketplace with variants, location-based delivery, and Paystack checkout",
          description:
            "I built Trivera to figure out how Jumia and Konga structure their product pages. The whole marketplace runs on Sanity CMS, so adding a new product means opening Sanity Studio, filling in fields, and hitting publish. No code, no deploys. The product detail page handles variants (color, storage), quantity steppers, location-based delivery options, seller ratings, return policies, and warranty info. Paystack handles checkout. I obsessed over the small details that make product pages feel real: breadcrumbs, review counts, slashed prices, free-shipping flags, and the buy-now-versus-add-to-cart split. Built mobile-first because most Nigerian shoppers hit these sites from their phones.",
          role: "Frontend Engineer & UI/UX Designer",
          impact: "Sanity CMS backend, GROQ queries, product variants, Paystack checkout, seller profiles, location-based delivery",
          tech: ["Next.js 16", "React 19", "TypeScript", "Sanity CMS", "Sanity Studio", "GROQ", "Tailwind CSS 4", "Paystack"],
          gradient: "linear-gradient(135deg, #db2777 0%, #f97316 50%, #1a1a2e 100%)",
          image: "/portfolio-images/trivera.png",
          githubUrl: "https://github.com/mitchoder07/trivera",
          liveUrl: "https://trivera-black.vercel.app",
        },
        {
          name: "Cybersecurity Engineer Portfolio",
          tagline: "Terminal-themed portfolio with matrix rain, CTF challenge, and live threat feed",
          description:
            "A terminal-themed portfolio showcasing my cybersecurity expertise with a pure hacker aesthetic. Features a live matrix rain background, an animated SVG threat map with real-time attack visualization, an interactive CTF challenge where visitors decode Base64 to find a hidden flag, a live CVE threat feed with severity indicators, and a security tools arsenal showcase. Includes locked content with passphrase-protected clearance levels, a full terminal emulator with 12 cybersecurity commands, and 7-language internationalization with RTL Arabic support.",
          role: "Frontend Engineer & UI/UX Designer",
          impact: "Matrix rain, CTF challenge, live CVE feed, 12 terminal commands, 7-language i18n",
          tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Canvas API"],
          gradient: "linear-gradient(135deg, #0a0a0a 0%, #00ff41 50%, #1a1a2e 100%)",
          image: "/portfolio-images/cyber-portfolio.png",
          githubUrl: "https://github.com/mitchoder07/cybersecurity-portfolio",
          liveUrl: "https://cyber-portf0lio.vercel.app",
        },

        {
          name: "Baca",
          tagline: "Quran study tool with word-by-word analysis",
          description:
            "A Quran study web app that lets users read, listen, and learn with word-by-word breakdowns. Built with semantic HTML, accessible navigation, and a reading mode that respects focus. Designed the layout mobile-first.",
          role: "Frontend Engineer & UI/UX Designer",
          impact: "Word-by-word reader, audio playback, accessible study flow",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/islam-baca.png",
          githubUrl: "https://github.com/mitchoder07/baca-Al-qur-an",
          liveUrl: "https://baca-al-qur-an.vercel.app",
        },
        {
          name: "Is There Light?",
          tagline: "Crowd-sourced power tracker for Nigeria with a six-layer anti-lie integrity engine",
          description:
            "Nigeria faces epileptic power supply. Is There Light? lets users crowd-source real-time power status across 60+ Nigerian neighborhoods via an interactive Leaflet map, with consensus-based updates and predictive outage forecasting. A six-layer anti-lie integrity engine keeps the data honest: consensus voting, trust-weighted reports, reputation scoring, rate limiting, auto-flagging of suspicious reporters, and IP hashing for privacy. Also includes NextAuth authentication, a trust leaderboard, Stripe-powered premium API checkout with 3 tiers, and partner ad placements for solar and inverter companies.",
          role: "Frontend Engineer & UI/UX Designer",
          impact: "60+ neighborhoods, 6-layer integrity engine, Stripe API tiers, trust leaderboard",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Framer Motion", "Leaflet", "NextAuth", "Stripe"],
          gradient: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #1a1a2e 100%)",
          comingSoon: true,
        },        {
          name: "Cyber-Words Guess",
          tagline: "Guess the cyber word game",
          description:
            "A word-guessing game built around cybersecurity terms. Designed the game loop, the on-screen keyboard, and the color-coded feedback states. Shipped as a single-page app with smooth state transitions.",
          role: "Frontend Engineer & UI/UX Designer",
          impact: "Game loop, on-screen keyboard, color-coded feedback",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/cyber-words.jpg",
          githubUrl: "https://github.com/mitchoder07/word-guessing-game",
          liveUrl: "https://word-guessing-game-nine.vercel.app/",
        },
        {
          name: "Portfolio v1",
          tagline: "My former portfolio, pick a color, crack a code",
          description:
            "This was my former portfolio before this one. A playful single-page site that lets visitors splash any color they like across the screen, with a password-locked secret area you unlock by cracking a code. Built mobile-first with a focus on bold typography, color play, and a touch of mystery. Replaced by the portfolio you're looking at now, but it still holds up as a design time capsule.",
          role: "Frontend Engineer & UI/UX Designer",
          impact: "Color theming, password-locked secret area, mobile-first, bold typography",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/figma/portfolio-1.png",
          githubUrl: "https://github.com/mitchoder07/upin-portfolio-old-",
          liveUrl: "https://upin-portfolio.vercel.app",
        },
        {
          name: "Solarin",
          tagline: "Designer portfolio built like an auction catalogue",
          description:
            "A self-initiated concept project. Most designer portfolios look alike, so what would one look like if it treated the work like collectibles? Solarin answers that, a landing page built like an auction catalogue where every project is presented as a lot with a number, an editorial writeup, an outcome figure, and a rubber stamp that slams in on scroll. Three-color system (bottle green, warm cream, brass gold) with Fraunces display type and IBM Plex Mono for the catalogue voice. Every mockup, hotel signage, coffee packaging, vinyl sleeves, gold debit cards is built entirely in CSS so it stays sharp at any zoom. Interaction includes a counting preloader, kinetic hero typography, a custom cursor with a gold ink trail, and a fullscreen mockup kit. Fully responsive and reduced-motion friendly.",
          role: "Frontend Engineer & UI/UX Designer",
          impact: "CSS-only mockups, kinetic typography, custom cursor with gold trail, auction-catalogue UX",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solarin.png",
          githubUrl: "https://github.com/mitchoder07/solarin",
          liveUrl: "https://solarin-chi.vercel.app",
          category: "landing-page",
        },
        {
          name: "Solhem",
          tagline: "A yoga studio landing page that feels like the practice, calm, intentional, and quiet",
          description:
            "Solhem (Swedish for 'sun home') is a concept for a quiet yoga studio in Portland, designed around one rule: the page should feel like the practice. The hero sun breathes on a real four-second in, four-second out cycle, with inhale and exhale captions synced to it. Headlines fade up softly. Practice cards zoom at a glacial Ken Burns pace. Teacher quotes type themselves letter by letter on hover. The weekly schedule expands row by row. Even the sound design is polite, a soft singing bowl chime, strictly opt-in. Warm sand, sage green, and off-white palette with Newsreader and Karla over a subtle linen texture. Every scene is illustrated in pure CSS, not stock photography. Fully responsive, reduced-motion friendly, zero external libraries.",
          role: "Frontend Engineer & UI/UX Designer",
          impact: "Breathing hero animation, CSS-illustrated scenes, typewriter quotes, zero dependencies",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solhem.png",
          githubUrl: "https://github.com/mitchoder07/Solhem",
          liveUrl: "https://solhem-rho.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hale",
          tagline: "A family practice landing page that behaves like the clinic; calm, honest, and efficient",
          description:
            "Hale is a concept landing page for a small family practice, built on a simple truth: patients choose doctors online in seconds, and most clinic websites lose them instantly.The design borrows from the clinic itself: ECG chart-paper grid, ink navy, signal red, monospace readouts, and human handwriting. A live ECG line sweeps forever. Navigation works like chart divider tabs that fill red as you scroll. Visit steps tick themselves off. The Care Menu shows every visit with a name, duration, flat price, and one-tap booking. FAQs absorb phone calls. Emergency stays where it belongs.",
          role: "Frontend Engineer & UI/UX Designer",
          impact: "ECG hero animation, chart-tab navigation, Care Menu with booking, CSS mockup plates, zero libraries",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hale.png",
          githubUrl: "https://github.com/mitchoder07/Hale",
          liveUrl: "https://hale-gamma.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hire Ground",
          tagline: "A jobs paper for people who build things; verified listings, visible salaries, zero data resale",
          description:
            "Hire Ground is a concept landing page for a jobs board with a simple promise: every listing is verified by a human, every salary is printed where you can see it, and every application goes to a real hiring lead, not into a resale market for your data. The page reads like a newspaper classifieds section; ink on cream paper, monospace price tags, and stamps of approval that slam in on scroll. The hero sets the tone with a bold masthead and a live counter of verified positions. Job cards are laid out as editorial clippings with the salary front and center, a one-line summary, and a direct apply button that links to the hiring lead, not a middleman. An FAQ section handles the questions job seekers actually ask, and a trust strip breaks down the verification process step by step. Built with pure HTML, CSS, and JavaScript; no frameworks, no libraries, fully responsive.",
          role: "Frontend Engineer & UI/UX Designer",
          impact: "Newspaper-classifieds aesthetic, verified-listing counter, salary-first job cards, direct-apply flow, zero libraries",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hireground.png",
          githubUrl: "https://github.com/mitchoder07/hireGround",
          liveUrl: "https://hireground.vercel.app",
          category: "landing-page",
        },
        {
          name: "Ballykay Ventures",
          tagline: "Real poultry farm in Kaduna, conversion landing page with WhatsApp-first sales and full brand identity",
          description:
            "Ballykay Ventures is a real poultry farm in Kaduna, Nigeria, and this is their full digital presence. A conversion-focused landing page paired with a complete hen logo identity. Every product leads to a prefilled WhatsApp chat because poultry prices change weekly, so the site sells through conversation, not static price tags. Real photos, real video of the birds, real numbers, zero middlemen. The page is designed to load fast on mobile data, guide visitors straight to the WhatsApp chat with prefilled product names, and convert curiosity into a direct conversation with the farm. This is a client project, the repo is private.",
          role: "Frontend Engineer & UI/UX Designer",
          impact: "WhatsApp-first conversion flow, hen logo identity, real farm media, mobile-data optimized, client work",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/ballykay.png",
          liveUrl: "https://ballykay.vercel.app",
          confidential: true,
          category: "landing-page",
        },
        {
          name: "FLUX: Secure Crypto Wallet",
          tagline: "Mobile-first crypto wallet for West Africa with stablecoins, cross-border send, token swap, and naira onramp",
          description:
            "Flux is a mobile-first crypto wallet I designed and built for everyday money in West Africa. It lets users hold stablecoins, send money across borders, swap between tokens, and buy crypto with naira, all inside one dark, calm interface modeled on the clarity of Coinbase, Binance, and Trust Wallet. The project covers the full product cycle: research framing, user flows, 20 high-fidelity Figma screens, and a live Next.js build. I treated three real pain points as design problems: wrong-network transfers (network choice is now explicit on every send and receive), long KYC drop-offs (redesigned as one progressive form with clear success feedback), and swap flows that hide fees (the swap screen shows the rate, fee, and price impact before you commit). 17 routes, Zustand state that updates instantly after every swap, send, buy, or stake, a security center with 2FA and transaction PIN, and a dedicated case study route for the fintech job application I built it for.",
          role: "Product Designer & Frontend Developer",
          impact: "20 Figma screens, 17 Next.js routes, send, receive, swap, buy, stake, 2FA, transaction PIN, live case study route",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Zustand", "Recharts", "Figma"],
          gradient: "linear-gradient(135deg, #0B0F1A 0%, #7C3AED 50%, #10B981 100%)",
          image: "/portfolio-images/flux.png",
          githubUrl: "https://github.com/mitchoder07/flux",
          liveUrl: "https://flux-crypto.vercel.app",
          category: "web-app",
        },

      ],
    },
    experience: {
      badge: "Experience",
      heading: "Five years of designing, building, and shipping.",
      subheading:
        "From freelance engagements to NYSC service. Each role taught me a different facet of the craft.",
      items: [
        {
          role: "Freelance Frontend Engineer",
          company: "Self-employed",
          period: "2024 - Present",
          description:
            "Building production web apps with Next.js, TypeScript, Tailwind. Led the Al-Bashir Academy platform frontend.",
          achievements: [
            "Shipped Al-Bashir Academy LMS with full design system and PWA",
            "Built 50+ reusable components used across client projects",
          ],
        },
        {
          role: "Freelance UI/UX Designer",
          company: "Self-employed",
          period: "2023 - Present",
          description:
            "Designing digital products in Figma. Design systems, wireframes, prototypes.",
          achievements: [
            "Delivered 20+ Figma designs across fintech, e-commerce, and education",
            "Built reusable design systems with color, typography, and spacing tokens",
            "Ran usability tests that informed key product decisions",
          ],
        },
        {
          role: "IT Support & Frontend Developer",
          company: "FUHSI (NYSC)",
          period: "2025",
          description:
            "IT support at Federal University of Health Sciences, Ila. Built internal tooling and supported staff.",
          achievements: [
            "Resolved helpdesk tickets for staff and students",
            "Built small internal web tools for admissions workflows",
            "Documented IT procedures for the team",
          ],
        },
        {
          role: "Frontend Engineering Journey",
          company: "Self-taught",
          period: "2021 - 2023",
          description:
            "Started learning HTML, CSS, JavaScript. Built personal projects and grew into React and Next.js.",
          achievements: [
            "Shipped personal projects including Baca and Hire Ground",
            "Learned React, TypeScript, and Tailwind through real builds",
            "Contributed to small open-source repositories",
          ],
        },
        {
          role: "AI Intern",
          company: "AI4FS, Summit University",
          period: "2023",
          description:
            "AI for Females in STEM internship. Explored AI fundamentals and applied them to small projects.",
          achievements: [
            "Completed applied AI curriculum with mentorship",
            "Built small ML demos with Python",
            "Presented final project to cohort",
          ],
        },
        {
          role: "BSc Cybersecurity",
          company: "Alhikmah University, Ilorin",
          period: "2020 - 2024",
          description:
            "Four-year degree in cybersecurity covering network security, cryptography, digital forensics, and secure software development. Graduated with hands-on experience in penetration testing, vulnerability assessment, and security operations.",
          achievements: [
            "Graduated with a degree in Cybersecurity",
            "Specialized in network security and digital forensics",
            "Built security-focused projects including encryption tools and CTF challenges",
          ],
        },

      ],
    },
    openSource: {
      badge: "Open Source",
      heading: "Giving back to the craft.",
      subheading:
        "Open source is how the industry levels up. I contribute, maintain, and document. because someone did it for me first.",
      reposLabel: "Public repos",
      starsLabel: "GitHub stars",
      contribsLabel: "Contributions / year",
      repos: [
        {
          name: "rafaab",
          description: "Premium e-commerce marketplace with AI shopping assistant. Paystack, flash sales, real-time tracking.",
          language: "TypeScript",
          stars: "1",
        },
        {
          name: "baca-Al-qur-an",
          description: "Quran study web app with word-by-word analysis and accessible reading mode.",
          language: "JavaScript",
          stars: "1",
        },
        {
          name: "word-guessing-game",
          description: "Cybersecurity word-guessing game with color-coded feedback and on-screen keyboard.",
          language: "JavaScript",
          stars: "0",
        },
        {
          name: "trivera",
          description: "Sanity-powered e-commerce marketplace with variants, location-based delivery, and Paystack checkout.",
          language: "TypeScript",
          stars: "0",
        },
      ],
      viewGithub: "View GitHub Profile",
    },
    writing: {
      badge: "Design",
      heading: "Case studies from the design file.",
      subheading:
        "Selected design work, process notes, and UI explorations from Figma to production.",
      readMore: "View case study",
      articles: [
        {
          title: "Rafaab: Premium E-Commerce Reimagined",
          excerpt:
            "A gold-amulet brand identity meets AI-powered shopping. Flash sales with live countdowns, visual order tracking, and a seller dashboard that makes Jumia look ancient.",
          date: "2026-06-10",
          readTime: "Figma Case Study",
          tag: "E-Commerce",
        },
        {
          title: "Al-Bashir Academy LMS: Education Platform Design System",
          excerpt:
            "From color tokens to production dashboards. A full design system for a university LMS with green-gold branding, analytics dashboards, and PWA-ready mobile flows.",
          date: "2026-04-15",
          readTime: "Figma Case Study",
          tag: "Design System",
        },
        {
          title: "Flyers: High-Impact Promotional Design",
          excerpt:
            "Bold typography, striking color blocking, and print-ready layouts. A series of promotional flyers designed to grab attention in under 2 seconds.",
          date: "2026-02-20",
          readTime: "Figma Case Study",
          tag: "Graphic Design",
        },
        {
          title: "Portfolio v1: Pick a color, crack a code",
          excerpt:
            "This old portfolio lets you splash any color you like across the screen.",
          date: "2026-01-05",
          readTime: "Figma Case Study",
          tag: "Web Design",
        },
        {
          title: "Landing Pages: Solarin, Solhem & Hale",
          excerpt:
            "Three concept landing pages, three completely different design languages. Solarin treats work as collectibles with an auction-catalogue aesthetic. Solhem breathes like a yoga practice. Hale behaves like a family clinic. All three ship with pure CSS mockups, zero libraries, and fully responsive layouts.",
          date: "2026-09-05",
          readTime: "Figma Case Study",
          tag: "Landing Page Design",
        },
        {
          title: "FLUX: Secure Crypto Wallet Case Study",
          excerpt:
            "A mobile-first crypto wallet for West Africa. 20 high-fidelity Figma screens covering onboarding, KYC, send, receive, swap, buy, stake, markets, and a security center. Built live with Next.js 16, TypeScript, Zustand, and Recharts. The case study walks through the problem, research, user flows, and final design decisions.",
          date: "2026-12-09",
          readTime: "Figma Case Study",
          tag: "Fintech Design",
        },
      ],
    },
    testimonials: {
      badge: "Testimonials",
      heading: "What people I've worked with say.",
      subheading:
        "Receipts. Because a portfolio without them is just a résumé with a domain name.",
      items: [
      ],
    },
    contact: {
      badge: "Contact",
      heading: "Let's build something worth shipping.",
      subheading:
        "I'm currently open to frontend engineering roles, UI/UX design contracts, and select project work. Tell me what you're building.",
      nameLabel: "Your name",
      emailLabel: "Email address",
      messageLabel: "Your message",
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Tell me about your project, role, or idea...",
      send: "Send Message",
      sending: "Sending...",
      success: "Message sent. I'll get back to you within 48 hours.",
      orText: "or",
      emailMe: "Email me directly",
      bookCall: "Book a 30-min intro call",
      downloadResume: "Download résumé",
      followTitle: "Find me elsewhere",
    },
    footer: {
      tagline: "Frontend Engineer & UI/UX Designer. Builder. Shipper.",
      quote: "Great UI isn't magic. It's just a thousand quiet iterations, a lot of caffeine, and a developer who actually cares about the design.",
      builtWith: "Designed & built with care. Next.js, TypeScript, Tailwind CSS, Figma.",
      rights: "All rights reserved.",
      backToTop: "Back to top",
      quickLinks: "Quick Links",
      connect: "Connect",
    },
  },

  ms: {
    nav: {
      home: "Laman Utama",
      about: "Tentang",
      skills: "Kemahiran",
      projects: "Projek",
      experience: "Pengalaman",
      openSource: "Sumber Terbuka",
      writing: "Penulisan",
      design: "Reka Bentuk",
      testimonials: "Testimoni",
      contact: "Hubungi",
      menu: "Menu",
    },
    hero: {
      badge: "Terbuka untuk kerja terpilih",
      greeting: "Helo, saya",
      name: "Abdullah Yusuf",
      akaLabel: "dikenali sebagai",
      brandName: "Upin",
      title: "Jurutera Frontend & Pereka UI/UX",
      tagline:
        "Saya merekabentuk dan membina antara muka yang cantik dan boleh diakses. Dari wireframe Figma ke React yang sempurna piksel, saya mencipta produk yang disukai pengguna.",
      ctaPrimary: "Lihat Kerja Saya",
      ctaSecondary: "Buka Terminal",
      availability: "Terbuka untuk peranan frontend & reka bentuk",
      stat1Label: "Frontend",
      stat2Label: "Reka Bentuk",
      stat3Label: "Sumbangan",
      scroll: "Tatal untuk terokai",
    },
    terminal: {
      title: "Terminal Interaktif",
      subtitle:
        "Ini bukan portfolio. Ini shell. Taip arahan dan terokai. setiap bahagian adalah fail yang boleh dibaca.",
      prompt: "upin@portfolio:~$",
      welcome:
        "Selamat datang ke terminal portfolio interaktif Upin. Taip 'help' untuk melihat arahan yang tersedia.",
      helpLine1: "Arahan tersedia:",
      helpLine2: "Tip: arahan tidak sensitif huruf. Cuba 'whoami' untuk mula.",
      commands: {
        help: "Tunjuk mesej bantuan ini",
        about: "Baca about.md",
        skills: "Senarai skills.json",
        projects: "Senarai projects/",
        experience: "Tunjuk experience.log",
        contact: "Cetak contact.vcf",
        clear: "Kosongkan terminal",
        whoami: "Siapa saya?",
        ls: "Senarai kandungan direktori",
        social: "Tunjuk pautan sosial",
        features: "Lawati ciri-ciri portfolio ini",
      },
      outputs: {
        whoami:
          "Abdullah Yusuf (Upin). Jurutera Frontend & Pereka UI/UX dengan 5+ tahun merekabentuk dan menghantar antara muka boleh diakses. Saya menukar wireframe Figma kepada produk React yang sempurna piksel.",
        ls: "about.md skills.json projects/ experience.log contact.vcf social.txt",
        social:
          "GitHub: github.com/mitchoder07 · LinkedIn: linkedin.com/in/mitchoder07 · X: x.com/mitchoder07 · Dribbble: dribbble.com/mitchoder07 · Figma: figma.com/@mitchoder07 · Email: olaniyiaremu2003@gmail.com",
        unknown: "arahan tidak dijumpai. Taip 'help' untuk arahan tersedia.",
      },
      placeholder: "Taip arahan dan tekan Enter...",
    },
    about: {
      badge: "Tentang",
      heading: "Pereka yang mengekod. Jurutera yang merekabentuk.",
      p1: "Saya Abdullah Yusuf, dikenali sebagai Upin. Jurutera frontend dan pereka UI/UX yang telah menghabiskan lima tahun lalu menukar idea menjadi antara muka yang disukai pengguna. Kerja saya berada di persimpangan reka bentuk dan kod: saya melakar wireframe dalam Figma pada waktu pagi, membina mereka dalam React pada waktu petang, dan menggilap animasi pada waktu malam. Saya percaya produk hebat datang dari jurutera yang memahami reka bentuk dan pereka yang memahami kod.",
      p2: "Apa yang membezakan saya adalah saya memiliki kedua-dua belah pihak. Saya telah merekabentuk sistem reka bentuk dan melaksanakannya dalam production. Saya telah membina papan pemuka analitik dengan Recharts, borang pelbagai langkah dengan pengesahan, dan PWA yang berfungsi luar talian. Sama ada menjadikan butang terasa betul atau mereka bentuk pustaka komponen, saya membawa kerajinan yang sama.",
      p3: "Apabila saya tidak menghantar, saya belajar. Saya menulis tentang sistem reka bentuk dan senibina frontend, membimbing pembangun bercita-cita, dan menyumbang kepada sumber terbuka. Saya percaya jurutera frontend terbaik obses terhadap butiran. Portfolio ini adalah cubaan saya untuk menunjukkan kepada anda bagaimana rupa obses itu.",
      highlights: [
        { label: "Tahun frontend", value: "5+" },
        { label: "Reka Figma", value: "20+" },
        { label: "Komponen dibina", value: "50+" },
      ],
      coreTitle: "Apa yang saya bawa.",
      coreDesc: "Reka bentuk dan kejuruteraan, dihantar bersama.",
      coreItems: [
        { title: "Sistem Reka Bentuk", desc: "Token warna, skala tipografi, sistem jarak, dan pustaka komponen dihantar ke production." },
        { title: "Senibina Frontend", desc: "Next.js App Router, kumpulan laluan, komponen pelayan, dan struktur folder yang berskala." },
        { title: "Reka Bentuk Responsif", desc: "Tataletak mobile-first yang kelihatan disengajakan pada setiap breakpoint, bukan sekadar bertindan." },
        { title: "Visualisasi Data", desc: "Papan pemuda Recharts, tolok tersuai, dan carta boleh capai yang menceritakan kisah." },
        { title: "Kebolehcapaian", desc: "Corak pematuhan WCAG, HTML semantik, navigasi papan kekunci, dan penjagaan pembaca skrin." },
        { title: "Prestasi", desc: "PWA, pemisahan kod, pengoptimuman imej, dan Core Web Vitals dalam hijau." },
      ],
    },
    skills: {
      badge: "Kemahiran",
      heading: "Reka bentuk dan kod, hujung ke hujung.",
      subheading:
        "Saya tidak ada 'sebelah' stack. Saya memiliki keseluruhan permukaan, dari Figma ke pelayar. Inilah yang saya gunakan setiap hari.",
      categories: {
        frontend: {
          title: "Frontend",
          items: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS 4",
            "Framer Motion",
            "Three.js",
            "Vite",
            "HTML5",
            "CSS3",
            "JavaScript",
          ],
        },
        design: {
          title: "Reka Bentuk",
          items: [
            "Figma",
            "Sistem Reka Bentuk",
            "Wireframing",
            "Prototaip",
            "Teori Warna",
            "Tipografi",
            "Sistem Jarak",
            "Pustaka Komponen",
            "Kebolehcapaian",
            "Reka Bentuk Responsif",
          ],
        },
        state: {
          title: "State & Data",
          items: [
            "Zustand",
            "React Context API",
            "TanStack Query",
            "Recharts",
            "React Hook Form",
            "Zod",
          ],
        },
        components: {
          title: "Komponen",
          items: [
            "shadcn/ui",
            "Radix UI",
            "Komponen Tersuai",
            "Dialog",
            "Dropdown",
            "Sheets",
            "Akordion",
            "Borang",
          ],
        },
        tooling: {
          title: "Alatan",
          items: [
            "Git",
            "GitHub Actions",
            "Vercel",
            "PWA",
            "SEO/Metadata API",
            "Print CSS",
            "Mod Gelap",
            "Storybook",
          ],
        },
        languages: {
          title: "Bahasa Pengaturcaraan",
          items: [
            "TypeScript",
            "JavaScript",
            "HTML",
            "CSS",
            "Python",
            "SQL",
            "Bash",
          ],
        },
      },
    },
    projects: {
      badge: "Kerja Terpilih",
      heading: "Projek yang direka, dibina, dan dihantar.",
      subheading:
        "Pilihan produk yang saya reka dan bina. dari platform pendidikan ke pasaran e-dagang. Setiap satu mengajar saya sesuatu yang baru.",
      viewCode: "Lihat Kod",
      viewLive: "Demo Langsung",
      caseStudy: "Kajian Kes",
      role: "Peranan",
      impact: "Impak",
      tech: "Teknologi",
      featured: "Pilihan",
      confidential: "Sulit",
      comingSoon: "Akan Datang",
      items: [
        {
          name: "Al-Bashir Academy LMS Portal",
          tagline: "Platform pendidikan production dengan sistem reka bentuk, analitik, dan PWA",
          description:
            "Sistem Pengurusan Pembelajaran penuh untuk Al-Bashir Academy. Membina keseluruhan frontend: sistem reka bentuk (token warna, tipografi, jarak), pengurusan kursus, pembina kuiz, papan pemuda analitik dengan Recharts, borang pelbagai langkah, dan sokongan PWA. Ini adalah projek pelanggan sulit.",
          role: "Jurutera Frontend & Pereka UI/UX",
          impact: "Sistem reka bentuk penuh, 50+ komponen boleh guna semula, responsif mobile-first",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Zustand", "TanStack Query", "Recharts"],
          gradient: "linear-gradient(135deg, #006633 0%, #D4AF37 50%, #1a1a2e 100%)",
          confidential: true,
          liveUrl: "https://www.albashiracademy.com",
        },
        {
          name: "Rafaab",
          tagline: "Pasaran e-dagang premium dengan pembantu beli-belah AI",
          description:
            "Pasaran e-dagang premium yang dibina untuk mengatasi Jumia dan AliExpress. Ciri pembantu beli-belah AI bernama Rafi, jualan kilat dengan hitung turun langsung, penjejakan pesanan penuh dengan garis masa visual, papan pemuda penjual, dan integrasi pembayaran Paystack. Identiti cicin emas yang tersendiri merentasi 8 kategori produk.",
          role: "Jurutera Frontend & Pereka UI/UX",
          impact: "Pembantu AI, jualan kilat, penjejakan masa nyata, pembayaran Paystack",
          tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion", "Paystack"],
          image: "/portfolio-images/rafaab.png",
          githubUrl: "https://github.com/mitchoder07/rafaab",
          liveUrl: "https://rafaab.vercel.app/",
        },
        {
          name: "Trivera",
          tagline: "Pasaran e-dagang berasaskan Sanity CMS dengan variasi, penghantaran berdasarkan lokasi, dan checkout Paystack",
          description:
            "Saya bina Trivera untuk memahami cara Jumia dan Konga menyusun halaman produk mereka. Seluruh pasaran berjalan pada Sanity CMS, jadi menambah produk baharu bermaksud membuka Sanity Studio, mengisi medan, dan menekan publish. Tanpa kod, tanpa deploy. Halaman butiran produk mengendalikan variasi (warna, storan), pengira kuantiti, pilihan penghantaran berdasarkan lokasi, penarafan penjual, polisi pemulangan, dan maklumat waranti. Paystack mengendalikan checkout. Saya obses dengan butiran kecil yang menjadikan halaman produk terasa nyata: breadcrumbs, kiraan ulasan, harga potongan, bendera penghantaran percuma, dan pemisahan buy-now-vs-add-to-cart. Dibina mobile-first kerana kebanyakan pembeli Nigeria melayari laman ini dari telefon.",
          role: "Jurutera Frontend & Pereka UI/UX",
          impact: "Backend Sanity CMS, pertanyaan GROQ, variasi produk, checkout Paystack, profil penjual, penghantaran berdasarkan lokasi",
          tech: ["Next.js 16", "React 19", "TypeScript", "Sanity CMS", "Sanity Studio", "GROQ", "Tailwind CSS 4", "Paystack"],
          gradient: "linear-gradient(135deg, #db2777 0%, #f97316 50%, #1a1a2e 100%)",
          image: "/portfolio-images/trivera.png",
          githubUrl: "https://github.com/mitchoder07/trivera",
          liveUrl: "https://trivera-black.vercel.app",
        },
        {
          name: "Cybersecurity Engineer Portfolio",
          tagline: "Portfolio bertema terminal dengan hujan matriks, cabaran CTF, dan suapan ancaman langsung",
          description:
            "Portfolio bertema terminal yang mempamerkan kepakaran siber keselamatan saya dengan estetika penggodam tulen. Menampilkan latar belakang hujan matriks langsung, peta ancaman SVG beranimasi dengan visualisasi serangan masa nyata, cabaran CTF interaktif di mana pelawat menyahkod Base64 untuk mencari bendera tersembunyi, suapan ancaman CVE langsung dengan penunjuk keterukan, dan pameran gudang alat keselamatan. Termasuk kandungan terkunci dengan tahap kebenaran dilindungi frasa laluan, emulator terminal penuh dengan 12 arahan siber keselamatan, dan antarabangsa 7-bahasa dengan sokongan RTL Arab.",
          role: "Jurutera Frontend & Pereka UI/UX",
          impact: "Hujan matriks, cabaran CTF, suapan CVE langsung, 12 arahan terminal, i18n 7-bahasa",
          tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Canvas API"],
          gradient: "linear-gradient(135deg, #0a0a0a 0%, #00ff41 50%, #1a1a2e 100%)",
          image: "/portfolio-images/cyber-portfolio.png",
          githubUrl: "https://github.com/mitchoder07/cybersecurity-portfolio",
          liveUrl: "https://cyber-portf0lio.vercel.app",
        },

        {
          name: "Baca",
          tagline: "Alat kajian Quran dengan analisis perkataan-demi-perkataan",
          description:
            "Apl web kajian Quran yang membolehkan pengguna membaca, mendengar, dan belajar dengan pecahan perkataan-demi-perkataan. Dibina dengan HTML semantik, navigasi boleh capai, dan mod membaca yang menghormati fokus. Tataletak direka mobile-first.",
          role: "Jurutera Frontend & Pereka UI/UX",
          impact: "Pembaca perkataan-demi-perkataan, main balik audio, aliran kajian boleh capai",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/islam-baca.png",
          githubUrl: "https://github.com/mitchoder07/baca-Al-qur-an",
          liveUrl: "https://baca-al-qur-an.vercel.app",
        },
        {
          name: "Is There Light?",
          tagline: "Pengesan kuasa sumber-ramai untuk Nigeria dengan enjin integriti anti-pembohongan enam lapisan",
          description:
            "Nigeria menghadapi bekalan kuasa yang tidak menentu. Is There Light? membolehkan pengguna menyumbang status kuasa masa nyata merentasi 60+ kawasan kejiranan Nigeria melalui peta Leaflet interaktif, dengan kemas kini berasaskan konsensus dan ramalan kerosakan ramalan. Enjin integriti anti-pembohongan enam lapisan memastikan data jujur: pengundian konsensus, laporan wajaran kepercayaan, pemarkahan reputasi, pengehad kadar, penanda auto pelapor mencurigakan, dan penghashan IP untuk privasi. Juga termasuk pengesahan NextAuth, papan pendahuluan kepercayaan, checkout API premium dikuasakan Stripe dengan 3 tahap, dan penempatan iklan rakan kongsi untuk syarikat solar dan inverter.",
          role: "Jurutera Frontend & Pereka UI/UX",
          impact: "60+ kawasan kejiranan, enjin integriti 6-lapisan, tahap API Stripe, papan pendahuluan kepercayaan",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Framer Motion", "Leaflet", "NextAuth", "Stripe"],
          gradient: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #1a1a2e 100%)",
          comingSoon: true,
        },        {
          name: "Cyber-Words Guess",
          tagline: "Permainan teka perkataan siber",
          description:
            "Permainan menebak perkataan dibina sekitar istilah keselamatan siber. Gelung permainan, papan kekunci atas-skrin, dan keadaan maklum balas berwarna-warni direka. Dihantar sebagai aplikasi halaman-tunggal dengan peralihan keadaan yang lancar.",
          role: "Jurutera Frontend & Pereka UI/UX",
          impact: "Gelung permainan, papan kekunci atas-skrin, maklum balas berwarna-warni",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/cyber-words.jpg",
          githubUrl: "https://github.com/mitchoder07/word-guessing-game",
          liveUrl: "https://word-guessing-game-nine.vercel.app/",
        },
        {
          name: "Portfolio v1",
          tagline: "Portfolio lama saya, pilih warna, pecahkan kod",
          description:
            "Ini portfolio lama saya sebelum yang ini. Tapak satu halaman yang ringan yang membolehkan pelawat menyimbah mana-mana warna yang mereka suka di skrin, dengan kawasan rahsia berkunci kata laluan yang anda buka dengan memecahkan kod. Dibina mobile-first dengan fokus pada tipografi tebal, permainan warna, dan sentuhan misteri. Digantikan dengan portfolio yang anda lihat sekarang, tetapi ia masih berfungsi sebagai kapsul masa reka bentuk.",
          role: "Jurutera Frontend & Pereka UI/UX",
          impact: "Tema warna, kawasan rahsia berkunci, mobile-first, tipografi tebal",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/figma/portfolio-1.png",
          githubUrl: "https://github.com/mitchoder07/upin-portfolio-old-",
          liveUrl: "https://upin-portfolio.vercel.app",
        },
        {
          name: "Solarin",
          tagline: "Portfolio pereka dibina seperti katalog lelongan, setiap projek adalah lot koleksi",
          description:
            "Projek konsep kendiri. Kebanyakan portfolio pereka kelihatan sama, jadi bagaimana rupanya jika ia menganggap kerja sebagai koleksi? Solarin menjawabnya, landing page dibina seperti katalog lelongan di mana setiap projek dipaparkan sebagai lot dengan nombor, penulisan editorial, angka hasil, dan cop getah yang menampar masuk ketika skrol. Sistem tiga warna (hijau botol, krim hangat, emas loyang) dengan jenis paparan Fraunces dan IBM Plex Mono untuk suara katalog. Setiap mockup, papan tanda hotel, pembungkus kopi, sarung vinil, kad debit emas, dibina sepenuhnya dalam CSS supaya kekal tajam pada sebarang zum. Interaksi termasuk preloader pengiraan, tipografi hero kinetik, kursor tersuai dengan jejak dakwat emas, dan kit mockup skrin penuh. Sepenuhnya responsif dan mesra gerakan berkurangan.",
          role: "Jurutera Frontend & Pereka UI/UX",
          impact: "Mockup CSS sahaja, tipografi kinetik, kursor tersuai dengan jejak emas, UX katalog lelongan",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solarin.png",
          githubUrl: "https://github.com/mitchoder07/solarin",
          liveUrl: "https://solarin-chi.vercel.app",
          category: "landing-page",
        },
        {
          name: "Solhem",
          tagline: "Landing page studio yoga yang terasa seperti amalan, tenang, disengajakan, dan senyap",
          description:
            "Solhem (bahasa Sweden untuk 'rumah matahari') ialah konsep studio yoga yang tenang di Portland, direka sekitar satu peraturan: halaman ini harus terasa seperti amalan. Matahari hero bernafas pada kitaran empat saat masuk, empat saat keluar, dengan kapsyeng tarik dan hembus disegerakkan dengannya. Tajuk pudar perlahan. Kad amalan zum pada rentak Ken Burns yang sangat perlahan. Sebutan guru menaip diri huruf demi huruf ketika hover. Jadual mingguan mengembang baris demi baris. Reka bentuk bunyi juga sopan, denting mangkuk nyanyian lembut, secara pilihan sahaja. Palet pasir hangat, hijau sage, dan putih lusuh dengan Newsreader dan Karla atas tekstur linen halus. Setiap adegan digambarkan dalam CSS tulen, bukan fotografi stok. Sepenuhnya responsif, mesra gerakan berkurangan, tanpa pustaka luaran.",
          role: "Jurutera Frontend & Pereka UI/UX",
          impact: "Animasi hero bernafas, adegan CSS, sebutan menaip, tanpa kebergantungan",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solhem.png",
          githubUrl: "https://github.com/mitchoder07/Solhem",
          liveUrl: "https://solhem-rho.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hale",
          tagline: "Landing page amalan keluarga yang berkelakuan seperti klinik; tenang, jujur, dan cekap",
          description:
            "Hale ialah landing page konsep untuk amalan keluarga kecil, dibina atas satu pemerhatian: pesakit memilih doktor dalam talian dalam beberapa saat, dan kebanyakan laman web klinik kehilangan mereka serta-merta. Jadi halaman ini berkelakuan seperti amalan yang ia wakili. Bahasa reka bentuk meminjam terus dari klinik: grid kertas carta ECG, biru tinta, satu merah isyarat, bacaan monospace, dan tulisan tangan di mana manusia akan menulis. Hero berakhir dengan jaluran vitals langsung dengan garis ECG yang menyapu selamanya. Navigasi berfungsi seperti tab pembahagi carta yang dipenuhi merah semasa anda melalui setiap bahagian, dan langkah lawatan menandakan diri mereka dengan kotak semak semasa anda membacanya. Pusatnya ialah Menu Penjagaan: setiap lawatan mempunyai nama, tempoh, harga tetap semua termasuk, dan senarai yang boleh dikembangkan tentang apa yang termasuk, dengan tempahan satu ketik yang mengisi borang temujanji. FAQ menyerap soalan yang menyumbat telefon kaunter hadapan, dan jaluran kecemasan menyimpan panggilan 911 di tempatnya. Empat plat mockup CSS tulen disertakan. Tanpa pustaka, sepenuhnya responsif, mesra gerakan berkurangan.",
          role: "Jurutera Frontend & Pereka UI/UX",
          impact: "Animasi hero ECG, navigasi tab carta, Menu Penjagaan dengan tempahan, plat mockup CSS, tanpa pustaka",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hale.png",
          githubUrl: "https://github.com/mitchoder07/Hale",
          liveUrl: "https://hale-gamma.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hire Ground",
          tagline: "Akhbar kerja untuk orang yang membina benda; senarai disahkan, gaji jelas, tiada jualan data",
          description:
            "Hire Ground ialah landing page konsep untuk papan kerja dengan janji mudah: setiap senarai disahkan oleh manusia, setiap gaji dicetak di mana anda boleh lihat, dan setiap permohonan pergi ke ketua pengambilan sebenar, bukan pasaran jualan semula data anda. Halaman ini dibaca seperti bahagian iklan akhbar; dakwat pada kertas krim, tag harga monospace, dan cop persetujuan yang menampar masuk ketika skrol. Hero menetapkan nada dengan masthead tebal dan pengiraan langsung jawatan yang disahkan. Kad kerja disusun sebagai keratan editorial dengan gaji di hadapan, ringkasan satu baris, dan butang permohonan terus yang dipautkan ke ketua pengambilan. FAQ mengendalikan soalan yang pencari kerja benar-benar tanya, dan jalur kepercayaan memecahkan proses pengesahan langkah demi langkah. Dibina dengan HTML, CSS, dan JavaScript tulen; tiada rangka kerja, tiada pustaka, sepenuhnya responsif.",
          role: "Jurutera Frontend & Pereka UI/UX",
          impact: "Estetik iklan akhbar, pengiraan jawatan disahkan, kad kerja gaji-dahulu, aliran permohonan terus, tiada pustaka",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hireground.png",
          githubUrl: "https://github.com/mitchoder07/hireGround",
          liveUrl: "https://hireground.vercel.app",
          category: "landing-page",
        },
        {
          name: "Ballykay Ventures",
          tagline: "Ladang ayam sebenar di Kaduna, landing page penukaran dengan jualan WhatsApp-first dan identiti jenama penuh",
          description:
            "Ballykay Ventures ialah ladang ayam sebenar di Kaduna, Nigeria, dan ini adalah kehadiran digital penuh mereka. Landing page fokus-penukaran dipasangkan dengan identiti logo ayam yang lengkap. Setiap produk membawa ke sembang WhatsApp yang telah diisi sebelumnya kerana harga ayam berubah setiap minggu, jadi laman web menjual melalui perbualan, bukan tag harga statik. Foto sebenar, video burung sebenar, nombor sebenar, tiada orang tengah. Halaman direka untuk dimuatkan pantas pada data mudah alih, membimak pengunjung terus ke sembang WhatsApp dengan nama produk yang telah diisi, dan menukar rasa ingin tahu menjadi perbualan langsung dengan ladang. Ini adalah projek klien; repo adalah peribadi.",
          role: "Jurutera Frontend & Pereka UI/UX",
          impact: "Aliran penukaran WhatsApp-first, identiti logo ayam, media ladang sebenar, dioptimumkan data mudah alih, kerja klien",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/ballykay.png",
          liveUrl: "https://ballykay.vercel.app",
          confidential: true,
          category: "landing-page",
        },
        {
          name: "FLUX: Secure Crypto Wallet",
          tagline: "Dompet kripto mobile-first untuk Afrika Barat dengan stablecoins, penghantaran rentas sempadan, pertukaran token, dan onramp naira",
          description:
            "Flux ialah dompet kripto mobile-first yang saya reka dan bina untuk wang harian di Afrika Barat. Ia membolehkan pengguna menyimpan stablecoins, menghantar wang rentas sempadan, menukar antara token, dan membeli kripto dengan naira, semuanya dalam satu antara muka gelap dan tenang yang dimodelkan pada kejelasan Coinbase, Binance, dan Trust Wallet. Projek ini merangkumi kitaran produk penuh: pembingkaian penyelidikan, aliran pengguna, 20 skrin Figma ketelitian tinggi, dan binaan Next.js langsung. Saya menganggap tiga masalah sebenar sebagai masalah reka bentuk: pemindahan rangkaian salah (pilihan rangkaian kini jelas pada setiap penghantaran dan penerimaan), keciciran KYC yang panjang (direka semula sebagai satu borang progresif dengan maklum balas kejayaan yang jelas), dan aliran pertukaran yang menyembunyikan yuran (skrin pertukaran menunjukkan kadar, yuran, dan kesan harga sebelum anda komit). 17 laluan, keadaan Zustand yang dikemas kini serta-merta selepas setiap pertukaran, penghantaran, pembelian, atau stake, pusat keselamatan dengan 2FA dan PIN transaksi, dan laluan kajian kes khusus untuk permohonan pekerjaan fintech yang saya bina.",
          role: "Pereka Produk & Pembangun Frontend",
          impact: "20 skrin Figma, 17 laluan Next.js, hantar, terima, tukar, beli, stake, 2FA, PIN transaksi, laluan kajian kes langsung",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Zustand", "Recharts", "Figma"],
          gradient: "linear-gradient(135deg, #0B0F1A 0%, #7C3AED 50%, #10B981 100%)",
          image: "/portfolio-images/flux.png",
          githubUrl: "https://github.com/mitchoder07/flux",
          liveUrl: "https://flux-crypto.vercel.app",
          category: "web-app",
        },

      ],
    },
    experience: {
      badge: "Pengalaman",
      heading: "Lima tahun merekabentuk, membina, dan menghantar.",
      subheading:
        "Dari kerja freelance ke perkhidmatan NYSC. Setiap peranan mengajar saya aspek berbeza kerajinan.",
      items: [
        {
          role: "Jurutera Frontend Freelance",
          company: "Mandiri",
          period: "2024 - Kini",
          description:
            "Membina aplikasi web production dengan Next.js, TypeScript, Tailwind. Memimpin frontend platform Al-Bashir Academy.",
          achievements: [
            "Menghantar Al-Bashir Academy LMS dengan sistem reka bentuk penuh dan PWA",
            "Membina 50+ komponen boleh guna semula digunakan merentasi projek pelanggan",
          ],
        },
        {
          role: "Pereka UI/UX Freelance",
          company: "Mandiri",
          period: "2023 - Kini",
          description:
            "Merekabentuk produk digital dalam Figma. Sistem reka bentuk, wireframe, prototaip.",
          achievements: [
            "Menyampaikan 20+ reka Figma merentasi fintech, e-dagang, dan pendidikan",
            "Membina sistem reka bentuk boleh guna semula dengan token warna, tipografi, dan jarak",
            "Menjalankan ujian kebolehgunaan yang mempengaruhi keputusan produk utama",
          ],
        },
        {
          role: "Sokongan IT & Pembangun Frontend",
          company: "FUHSI (NYSC)",
          period: "2025",
          description:
            "Sokongan IT di Federal University of Health Sciences, Ila. Membina alatan dalaman dan menyokong staf.",
          achievements: [
            "Menyelesaikan tiket helpdesk untuk staf dan pelajar",
            "Membina alatan web dalaman kecil untuk aliran kerja kemasukan",
            "Mendokumenkan prosedur IT untuk pasukan",
          ],
        },
        {
          role: "Perjalanan Kejuruteraan Frontend",
          company: "Belajar-sendiri",
          period: "2021 - 2023",
          description:
            "Mula belajar HTML, CSS, JavaScript. Membina projek peribadi dan berkembang ke React dan Next.js.",
          achievements: [
            "Menghantar projek peribadi termasuk Baca dan Hire Ground",
            "Belajar React, TypeScript, dan Tailwind melalui binaan sebenar",
            "Menyumbang kepada repositori sumber terbuka kecil",
          ],
        },
        {
          role: "Pelatih AI",
          company: "AI4FS, Summit University",
          period: "2023",
          description:
            "Latihan AI for Females in STEM. Meneroka asas AI dan mengaplikasikannya ke projek kecil.",
          achievements: [
            "Menyempurnakan kurikulum AI aplikasi dengan bimbingan",
            "Membina demo ML kecil dengan Python",
            "Membentangkan projek akhir kepada kohort",
          ],
        },
        {
          role: "Ijazah Sarjana Muda Keselamatan Siber",
          company: "Alhikmah University, Ilorin",
          period: "2020 - 2024",
          description:
            "Ijazah empat tahun dalam keselamatan siber merangkumi keselamatan rangkaian, kriptografi, forensik digital, dan pembangunan perisian selamat. Berkelulusan dengan pengalaman praktikal dalam pengujian penembusan, penilaian kerentanan, dan operasi keselamatan.",
          achievements: [
            "Berkelulusan dengan ijazah dalam Keselamatan Siber",
            "Mengkhusus dalam keselamatan rangkaian dan forensik digital",
            "Membina projek berfokuskan keselamatan termasuk alat penyulitan dan cabaran CTF",
          ],
        },

      ],
    },
    openSource: {
      badge: "Sumber Terbuka",
      heading: "Memberi kembali kepada kerajinan.",
      subheading:
        "Sumber terbuka adalah cara industri meningkatkan tahap. Saya menyumbang, mengekalkan, dan mendokumenkan. kerana seseorang melakukannya untuk saya dahulu.",
      reposLabel: "Repo awam",
      starsLabel: "Bintang GitHub",
      contribsLabel: "Sumbangan / tahun",
      repos: [
        {
          name: "rafaab",
          description: "Pasaran e-dagang premium dengan pembantu beli-belah AI. Paystack, jualan kilat, penjejakan masa nyata.",
          language: "TypeScript",
          stars: "1",
        },
        {
          name: "baca-Al-qur-an",
          description: "Apl web kajian Quran dengan analisis perkataan-demi-perkataan dan mod membaca boleh capai.",
          language: "JavaScript",
          stars: "1",
        },
        {
          name: "word-guessing-game",
          description: "Cybersecurity word-guessing game with color-coded feedback and on-screen keyboard.",
          language: "JavaScript",
          stars: "0",
        },
        {
          name: "trivera",
          description: "Sanity-powered e-commerce marketplace with variants, location-based delivery, and Paystack checkout.",
          language: "TypeScript",
          stars: "0",
        },
      ],
      viewGithub: "Lihat Profil GitHub",
    },
    writing: {
      badge: "Reka Bentuk",
      heading: "Kajian kes dari fail reka bentuk.",
      subheading:
        "Kerja reka bentuk terpilih, nota proses, dan penjelajahan UI dari Figma ke production.",
      readMore: "Lihat kajian kes",
      articles: [
        {
          title: "Rafaab: E-Dagang Premium Diubah Suai",
          excerpt:
            "Identiti jenama emas-amulet bertemu beli-belah AI. Jualan kilat dengan kiraan detik langsung, penjejakan pesanan visual, dan dashboard penjual.",
          date: "2026-06-10",
          readTime: "Kajian Kes Figma",
          tag: "E-Dagang",
        },
        {
          title: "Al-Bashir Academy LMS: Sistem Reka Bentuk Platform Pendidikan",
          excerpt:
            "Dari token warna ke dashboard produksi. Sistem reka bentuk penuh untuk LMS universiti dengan jenama hijau-emas, dashboard analitik, dan aliran mudah alih.",
          date: "2026-04-15",
          readTime: "Kajian Kes Figma",
          tag: "Sistem Reka Bentuk",
        },
        {
          title: "Flyer: Reka Bentuk Promosi Berimpak Tinggi",
          excerpt:
            "Tipografi berani, penyekat warna mencolok, dan susun atur sedia cetak. Siri flyer promosi yang direka untuk menarik perhatian dalam kurang 2 saat.",
          date: "2026-02-20",
          readTime: "Kajian Kes Figma",
          tag: "Reka Bentuk Grafik",
        },
        {
          title: "Portfolio v1: Pilih warna, teka kod",
          excerpt:
            "Portfolio lama ni bagi awak bebas pilih apa-apa warna untuk hiasan skrin.",
          date: "2026-01-05",
          readTime: "Kajian Kes Figma",
          tag: "Reka Bentuk Web",
        },
        {
          title: "Landing Pages: Solarin, Solhem & Hale",
          excerpt:
            "Tiga landing page konsep, tiga bahasa reka bentuk yang berbeza. Solarin menganggap kerja sebagai koleksi dengan estetika katalog lelongan. Solhem bernafas seperti amalan yoga. Hale berkelakuan seperti klinik keluarga. Ketiga-tiganya disertakan dengan mockup CSS tulen, tanpa pustaka, dan susun atur responsif sepenuhnya.",
          date: "2026-09-05",
          readTime: "Figma Case Study",
          tag: "Reka Bentuk Landing Page",
        },
        {
          title: "FLUX: Secure Crypto Wallet Case Study",
          excerpt:
            "Dompet kripto mobile-first untuk Afrika Barat. 20 skrin Figma ketelitian tinggi yang merangkumi pendaftaran, KYC, hantar, terima, tukar, beli, stake, pasaran, dan pusat keselamatan. Dibina langsung dengan Next.js 16, TypeScript, Zustand, dan Recharts. Kajian kes ini membimbing melalui masalah, penyelidikan, aliran pengguna, dan keputusan reka bentuk akhir.",
          date: "2026-12-09",
          readTime: "Figma Case Study",
          tag: "Reka Bentuk Fintech",
        },
      ],
    },
    testimonials: {
      badge: "Testimoni",
      heading: "Apa kata orang yang pernah saya bekerja dengan mereka.",
      subheading:
        "Resit. Kerana portfolio tanpa mereka hanyalah resume dengan nama domain.",
      items: [
      ],
    },
    contact: {
      badge: "Hubungi",
      heading: "Mari bina sesuatu yang berbaloi untuk dihantar.",
      subheading:
        "Saya sedang terbuka untuk peranan jurutera frontend, kontrak reka bentuk UI/UX, dan kerja projek terpilih. Beritahu saya apa yang anda bina.",
      nameLabel: "Nama anda",
      emailLabel: "Alamat emel",
      messageLabel: "Mesej anda",
      namePlaceholder: "Nama anda",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Beritahu saya tentang projek, peranan, atau idea anda...",
      send: "Hantar Mesej",
      sending: "Menghantar...",
      success: "Mesej dihantar. Saya akan kembali kepada anda dalam 48 jam.",
      orText: "atau",
      emailMe: "Emel saya terus",
      bookCall: "Tempah panggilan intro 30-minit",
      downloadResume: "Muat turun resume",
      followTitle: "Cari saya di tempat lain",
    },
    footer: {
      tagline: "Jurutera Frontend & Pereka UI/UX. Pembina. Penghantar.",
      quote: "UI yang hebat bukanlah sihir. Ia hanyalah seribu iterasi senyap, banyak kafein, dan seorang pembangun (developer) yang benar-benar mengambil berat tentang reka bentuk.",
      builtWith: "Direka & dibina dengan penuh perhatian. Next.js, TypeScript, Tailwind CSS, Figma.",
      rights: "Hak cipta terpelihara.",
      backToTop: "Kembali ke atas",
      quickLinks: "Pautan Pantas",
      connect: "Sambung",
    },
  },

  ha: {
    nav: {
      home: "Gida",
      about: "Game da",
      skills: "Kwarewa",
      projects: "Ayyuka",
      experience: "Kwarewar Aiki",
      openSource: "Tushen Buɗe",
      writing: "Rubutu",
      design: "Tsari",
      testimonials: "Shaidu",
      contact: "Tuntuɓar",
      menu: "Menu",
    },
    hero: {
      badge: "Bude don zaɓaɓɓun ayyuka",
      greeting: "Sannu, ni",
      name: "Abdullah Yusuf",
      akaLabel: "wanda aka sani da",
      brandName: "Upin",
      title: "Injiniyan Frontend & Mai Tsara UI/UX",
      tagline:
        "Ina tsara da gina kyakkyawar mu'amala mai sauyin shiga. Daga wireframe na Figma zuwa React mai cikakken pixel, ina ƙirƙirar samfurin da masu amfani ke so.",
      ctaPrimary: "Duba Aikina",
      ctaSecondary: "Bude Tasha",
      availability: "Bude don mukaman frontend & tsarawa",
      stat1Label: "Frontend",
      stat2Label: "Tsare-tsare",
      stat3Label: "Gudunmawa",
      scroll: "Sauƙaƙa don bincika",
    },
    terminal: {
      title: "Tasha Mai Hulɗa",
      subtitle:
        "Wannan ba portfolio ba ne. Shi kebul ne. Rubuta umarni ka bincika. kowane sashe fayil ne da za ka iya karantawa.",
      prompt: "upin@portfolio:~$",
      welcome:
        "Barka da zuwa tasha portfolio mai hulɗa ta Upin. Rubuta 'help' don ganin umarnin da ke akwai.",
      helpLine1: "Umarni da ke akwai:",
      helpLine2: "Tip: umarni ba sa nuna girma. Gwada 'whoami' don farawa.",
      commands: {
        help: "Nuna wannan saƙon taimako",
        about: "Karanta about.md",
        skills: "Jerin skills.json",
        projects: "Jerin projects/",
        experience: "Nuna experience.log",
        contact: "Bugawa contact.vcf",
        clear: "Share tasha",
        whoami: "Wanene ni?",
        ls: "Jerin abubuwan da ke cikin directory",
        social: "Nuna hanyoyin sadarwar jama'a",
        features: "Ziyarci duk fasalin portfolio",
      },
      outputs: {
        whoami:
          "Abdullah Yusuf (Upin). Injiniyan Frontend & Mai Tsara UI/UX da shekaru 5+ na tsara da tura mu'amala mai sauyin shiga. Ina canza wireframe na Figma zuwa samfurin React mai cikakken pixel.",
        ls: "about.md skills.json projects/ experience.log contact.vcf social.txt",
        social:
          "GitHub: github.com/mitchoder07 · LinkedIn: linkedin.com/in/mitchoder07 · X: x.com/mitchoder07 · Dribbble: dribbble.com/mitchoder07 · Figma: figma.com/@mitchoder07 · Email: olaniyiaremu2003@gmail.com",
        unknown: "umarni ba a same ba. Rubuta 'help' don umarnin da ke akwai.",
      },
      placeholder: "Rubuta umarni ka danna Enter...",
    },
    about: {
      badge: "Game da",
      heading: "Mai tsara da ke rubuta lamba. Injiniya da ke tsara.",
      p1: "Ni Abdullah Yusuf (Upin) ne. Injiniyan frontend da mai tsara UI/UX wanda ya kwashe shekaru biyar na ƙarshe canza ra'ayi zuwa mu'amala da masu amfani ke so. Aikina yana tsakanin tsarawa da lamba: ina tsara wireframe a Figma da safe, ina gina su a React da yamma, kuma ina ƙirƙirar motsa-motsi da dare. Na gaskata samfurin da kyau injiniyoyi suka gina waɗanda suka fahimta tsarawa kuma masu tsara waɗanda suka fahimta lamba.",
      p2: "Abin da ya banbance ni shine ni na duka ɓangarorin biyu. Na tsara tsarin tsara lamba kuma na aiwatar da su a production. Na gina pano na analitik da Recharts, fomu mai matakai da yawa da tabbatarwa, da PWA da ke aiki ba tare da intanet ba. Ko yin maɓalli jin daɗi ko gina tsarin ɓangaren laburare, ina kawo irin wannan ƙwarewa.",
      p3: "Lokacin da ban tura ba, ina koyo. Ina rubutu game da tsarin tsara da gine-ginen frontend, ina ba da shawara ga masu haɓaka, kuma ina ba da gudummawa ga tushen buɗe. Na gaskia injiniyoyin frontend mafi kyau suna da yawa game da cikakkun bayanai. Wannan portfolio ƙoƙatina ne na nuna muku yadda wannan kwarin gwiwa ke kama.",
      highlights: [
        { label: "Shekaru frontend", value: "5+" },
        { label: "Tsara Figma", value: "20+" },
        { label: "Abubuwan da aka gina", value: "50+" },
      ],
      coreTitle: "Abin da na kawo.",
      coreDesc: "Tsarawa da injiniya, an kawo tare.",
      coreItems: [
        { title: "Tsarin Tsara Lamba", desc: "Token na launi, sikelin rubutu, tsarin tazara, da ɗakunan karatu na ɓangarorin da aka kawo production." },
        { title: "Gine-ginen Frontend", desc: "Next.js App Router, ƙungiyoyin hanya, ɓangarorin uba, da tsarin babban fayil da ke girma." },
        { title: "Tsarin Da Ya Dace", desc: "Tsarin mobile-first da ke nuna ganganci a kowane breakpoint, ba wai aka jinge ba." },
        { title: "Nunin Bayani", desc: "Pano na Recharts, ma'auni na musamman, da zane-zane masu sauyin shiga da ke faɗin labari." },
        { title: "Sauyin Shiga", desc: "Tsarin WCAG, HTML na ma'ana, kewayawar maɓalli, da kulawar mai karanta allo." },
        { title: "Aiki", desc: "PWA, raba-lamba, inganta hoto, da Core Web Vitals cikin kore." },
      ],
    },
    skills: {
      badge: "Kwarewa",
      heading: "Tsara da lamba, daga ƙarshe zuwa ƙarshe.",
      subheading:
        "Bana da 'ɓangare' na stack. Na mallaki duka fuskoki, daga Figma zuwa bincike. Ga abin da nake kaiwa kullum.",
      categories: {
        frontend: {
          title: "Frontend",
          items: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS 4",
            "Framer Motion",
            "Three.js",
            "Vite",
            "HTML5",
            "CSS3",
            "JavaScript",
          ],
        },
        design: {
          title: "Tsara",
          items: [
            "Figma",
            "Tsarin Tsara",
            "Wireframing",
            "Prototype",
            "Ka'idar Launi",
            "Rubutu",
            "Tsarin Tazara",
            "Ɗakunan karatu na Ɓangarorin",
            "Sauyin Shiga",
            "Tsari Mai Daidaituwa",
          ],
        },
        state: {
          title: "State & Bayani",
          items: [
            "Zustand",
            "React Context API",
            "TanStack Query",
            "Recharts",
            "React Hook Form",
            "Zod",
          ],
        },
        components: {
          title: "Abubuwan",
          items: [
            "shadcn/ui",
            "Radix UI",
            "Abubuwan na Musamman",
            "Tattaunawa",
            "Dropdowns",
            "Sheets",
            "Accordions",
            "Fomu",
          ],
        },
        tooling: {
          title: "Kayan Aiki",
          items: [
            "Git",
            "GitHub Actions",
            "Vercel",
            "PWA",
            "SEO/Metadata API",
            "Print CSS",
            "Yanayin Duhu",
            "Storybook",
          ],
        },
        languages: {
          title: "Harsunan Shirye-shirye",
          items: [
            "TypeScript",
            "JavaScript",
            "HTML",
            "CSS",
            "Python",
            "SQL",
            "Bash",
          ],
        },
      },
    },
    projects: {
      badge: "Ayyuka da aka Zaɓa",
      heading: "Ayyuka da aka tsara, aka gina, aka tura.",
      subheading:
        "Zaɓin kayan da na tsara da kownan. daga manhajojin ilimi zuwa kasuwannin e-commerce. Kowanne ya koya min wani abu.",
      viewCode: "Duba Lamba",
      viewLive: "Demo kai tsaye",
      caseStudy: "Nazari Kan Harka",
      role: "Matsayi",
      impact: "Tasiri",
      tech: "Teknoloji",
      featured: "Da aka zaɓa",
      confidential: "Sirri",
      comingSoon: "Yana Zuwa Nan baba da daɗewa",
      items: [
        {
          name: "Al-Bashir Academy LMS Portal",
          tagline: "Manhajar ilimi ta production tare da tsarin tsara, analitik, da PWA",
          description:
            "Tsarin Kula da Koyo mai cikakke don Al-Bashir Academy. Na gina dukkan frontend: tsarin tsara (token na launi, rubutu, tazara), kula da kwas, gina quiz, pano na analitik da Recharts, fomu mai matakai, da goyon bayan PWA. Wannan aikin abokin ciniki ne na sirri.",
          role: "Injiniyan Frontend & Mai Tsara UI/UX",
          impact: "Tsarin tsara cikakke, 50+ abubuwa masu amfani da suka daba, amsa ta mobile-first",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Zustand", "TanStack Query", "Recharts"],
          gradient: "linear-gradient(135deg, #006633 0%, #D4AF37 50%, #1a1a2e 100%)",
          confidential: true,
          liveUrl: "https://www.albashiracademy.com",
        },
        {
          name: "Rafaab",
          tagline: "Kasuwar e-commerce mai kyau tare da mataimakin sayayya na AI",
          description:
            "Kasuwar e-commerce mai kyau da aka gina don kayata Jumia da AliExpress. Tana da mataimakin sayayya na AI mai suna Rafi, siye mai sauri da kidaya ta kai tsaye, cikakken bin diddigin oda da zane-zane na lokaci, pano na mai siyarwa, da haɗin biyan kuɗi na Paystack. Sunan zobe na zinariya a duk rukunoni 8.",
          role: "Injiniyan Frontend & Mai Tsara UI/UX",
          impact: "Mataimakin AI, siye mai sauri, bin diddigin a lokaci gaskiya, biyan Paystack",
          tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion", "Paystack"],
          image: "/portfolio-images/rafaab.png",
          githubUrl: "https://github.com/mitchoder07/rafaab",
          liveUrl: "https://rafaab.vercel.app/",
        },
        {
          name: "Trivera",
          tagline: "Kasuwannin e-commerce na Sanity CMS tare da variants, isar da shi dangane da wuri, da Paystack checkout",
          description:
            "Na gina Trivera don in fahimci yadda Jumia da Konga ke tsara shafinsu na samfur. Dukkan kasuwa tana gudanar da Sanity CMS, don haka ƙara sabon samfur yana nufin buɗe Sanity Studio, cika filaye, latsa publish. Babu lamba, babu ajiye sabbin sigogi. Shafin cikakken bayanin samfur yana gudanar da variants (launi, ajiya), mai ƙidaya yawa, zaɓuɓɓukan isar da shi dangane da wuri, ƙimar siyarwa, manhajojin mayar da kaya, da bayanin garantin. Paystack yana gudanar da checkout. Na mayar da hankali kan ƙananan cikakkun bayanai waɗanda ke sa shafin samfur ya ji ainihi: breadcrumbs, ƙimar bita, farashin da aka yanke, alamun isar da kyauta, da rarrabuwa tsakanin sayi-yanzu-da-ƙara-ga-kifi. An gina shi mobile-first saboda yawancin masu sayayya na Najeriya suna shiga waɗannan shafuka daga wayoyinsu.",
          role: "Injiniyan Frontend & Mai Tsara UI/UX",
          impact: "Sanity CMS backend, tambayoyin GROQ, variants na samfur, Paystack checkout, bayanan masu siyarwa, isar da shi dangane da wuri",
          tech: ["Next.js 16", "React 19", "TypeScript", "Sanity CMS", "Sanity Studio", "GROQ", "Tailwind CSS 4", "Paystack"],
          gradient: "linear-gradient(135deg, #db2777 0%, #f97316 50%, #1a1a2e 100%)",
          image: "/portfolio-images/trivera.png",
          githubUrl: "https://github.com/mitchoder07/trivera",
          liveUrl: "https://trivera-black.vercel.app",
        },
        {
          name: "Cybersecurity Engineer Portfolio",
          tagline: "Manhajar jaraba tare da ruwan matrix, kalubalen CTF, da abin da ke faruwa na barazana",
          description:
            "Manhajar jaraba tana nuna kwararrun kan tsaro ta yanar gizo da kyakkyawan yanayin hacker. Tana da bango na ruwan matrix mai rai, taswirar barazana ta SVG mai motsi da nuna hare-haren nan da nan, kalubalen CTF inda baki ke warware Base64 don samun tuta, abin da ke faruwa na barazana CVE mai rai tare da alamun mahimmanci, da kuma nuna kayan aikin tsaro. Tana da abubuwa da aka kulle da matakan izini da aka kare da kalma, emulator na terminal cikakke tare da umarni 12 na tsaro, da yare 7 tare da goyon bayan RTL na Larabci.",
          role: "Injiniyan Frontend & Mai Tsara UI/UX",
          impact: "Ruwan matrix, kalubalen CTF, abin faruwa na CVE, umarni 12 na terminal, yare 7",
          tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Canvas API"],
          gradient: "linear-gradient(135deg, #0a0a0a 0%, #00ff41 50%, #1a1a2e 100%)",
          image: "/portfolio-images/cyber-portfolio.png",
          githubUrl: "https://github.com/mitchoder07/cybersecurity-portfolio",
          liveUrl: "https://cyber-portf0lio.vercel.app",
        },

        {
          name: "Baca",
          tagline: "Kayan aikin nazarin Alqur'ani tare da nazarin kalma-da-kalma",
          description:
            "Aplikacin yanar gizo na nazarin Alqur'ani wanda ke bawa masu amfani damar karantawa, sauraro, da koyo tare da nazarin kalma-da-kalma. An gina shi da HTML na ma'ana, kewayawa mai sauyin shiga, da yanayin karantawa da ya dace da hankali. An tsara tsari mobile-first.",
          role: "Injiniyan Frontend & Mai Tsara UI/UX",
          impact: "Karantawa kalma-da-kalma, kunna sauti, tsarin karantawa mai sauyin shiga",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/islam-baca.png",
          githubUrl: "https://github.com/mitchoder07/baca-Al-qur-an",
          liveUrl: "https://baca-al-qur-an.vercel.app",
        },
        {
          name: "Is There Light?",
          tagline: "Mafaraici na wutar lantarki daga jama'a don Najeriya da injin gaskiyar karya-zabi na tsayi shida",
          description:
            "Najeriya tana fuskantar wutar lantarki mara tsayi. Is There Light? yana bada damar masu amfani su rinka bayar da halin wutar lantarki a lokaci gaskiya a fadin unguwanni 60+ na Najeriya ta hanyar taswirar Leaflet mai ma'ana, tare da sabuntawa tushen-jimma da hasashen karyewar wutar. Injin gaskiyar karya-zabi na tsayi shida yana kiyaye bayanai gaskiya: zabe jimma, rahoton nauyi-aminci, kimanta suna, iyakance kudi, tattara mai shakka, da kuma hashing IP don sirri. Har ila yau ya kunshi tabbatar da NextAuth, jigon kula da amana, tsarin API na premium da Stripe ke gudanarwa tare da matakan 3, da kuma sanya tallan abokan aiki don kamfanoni na hasken rana da inverter.",
          role: "Injiniyan Frontend & Mai Tsara UI/UX",
          impact: "60+ unguwanni, injin gaskiyar 6-tsayi, matakan API na Stripe, jigon amana",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Framer Motion", "Leaflet", "NextAuth", "Stripe"],
          gradient: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #1a1a2e 100%)",
          comingSoon: true,
        },        {
          name: "Cyber-Words Guess",
          tagline: "Wasan ƙidaya kalmar siber",
          description:
            "Wasan ƙidaya kalma da aka gina game da kalmomin tsaron yanar gizo. An tsara tsarin wasan, maɓallan allo, da yanayin amsa mai launi. An tura shi a matsayin manhaja guda tare da sauyin yanayi mai santsi.",
          role: "Injiniyan Frontend & Mai Tsara UI/UX",
          impact: "Tsarin wasan, maɓallan allo, amsa mai launi",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/cyber-words.jpg",
          githubUrl: "https://github.com/mitchoder07/word-guessing-game",
          liveUrl: "https://word-guessing-game-nine.vercel.app/",
        },
        {
          name: "Portfolio v1",
          tagline: "Manhajata ta da, zabi launi, kada lambar",
          description:
            "Wannan manhajata ta da ce kafin wannan. Wurin shafi daya mai wasa wanda yake bawa baki damar yatsa kowane launi da suka so a fadin allo, tare da yankin sirri mai kullin kalma wanda kuke bude ta hanyar karya lamba. An gina shi mobile-first tare da mayar da hankali kan rubutu mai kauri, wasan launi, da dan wahayi. An maye gurbinsa da manhajar da kuke kallo yanzu, amma har yanzu yana aiki a matsayin kwalban lokacin zane.",
          role: "Injiniyan Frontend & Mai Tsara UI/UX",
          impact: "Jigon launi, yankin sirri mai kulli, mobile-first, rubutu mai kauri",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/figma/portfolio-1.png",
          githubUrl: "https://github.com/mitchoder07/upin-portfolio-old-",
          liveUrl: "https://upin-portfolio.vercel.app",
        },
        {
          name: "Solarin",
          tagline: "Manhajar masani da aka gina kamar katin gwanar sayarwa, kowane aiki lamari ne na tarawa",
          description:
            "Aikin ra'ayi kai tsaye. Yawancin manhajar masani suna kama da juna, don me za ta kasance idan ta ɗauki aikin kamar abubuwan tarawa? Solarin ya amsa, shafi da aka gina kamar katin gwanar sayarwa inda ake nuna kowane aiki a matsayin lamba tare da rubutun, adadin sakamako, da tambarin roba da ke shiga lokacin skrolawa. Tsarin launi uku (kore madigo, krim mai dumi, zinare tagulla) tare da nau'in Fraunces da IBM Plex Mono don muryar katin. Kowane mockup, alamar otal, kwamfutar kofi, murfin vinyl, katin zinare, an gina su gaba ɗaya a cikin CSS don su kasance masu kaifi. Hulɗa ta haɗa da preloader mai kirga, typography na motsi, kursor na musamman da tafarkin tawada na zinare, da cikakken kayan mockup. Cikakken amsawa da laushi ga rage motsi.",
          role: "Injiniyan Frontend & Mai Tsara UI/UX",
          impact: "Mockup na CSS kawai, typography mai motsi, kursor na musamman da tafarkin zinare, UX na katin gwanar",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solarin.png",
          githubUrl: "https://github.com/mitchoder07/solarin",
          liveUrl: "https://solarin-chi.vercel.app",
          category: "landing-page",
        },
        {
          name: "Solhem",
          tagline: "Shafin studio yoga wanda yake jin kamar aikin, shiru, da gangan, da nutsuwa",
          description:
            "Solhem (Sunanci na Sweden don 'gidan rana') ra'ayi ne na studio na yoga mai nutsuwa a Portland, wanda aka tsara akan ka'ida guda: shafin ya kamata ya ji kamar aikin. Rana ta hero tana numfashi akan zagayon daƙiƙa huɗu shiga, daƙiƙa huɗu fita, tare da kapsyeng shiga da fita da aka daidaita. Kanun labarai suna dusashewa laushi. Katunan aikin suna zum a sannsanniyar gwamnatin Ken Burns. Maganganun malamai suna rubuta kansu wasiƙa da wasiƙa akan hover. Jadawalin mako-mako yana fadada jere-jere. Ma'anar saƙo ma tana da ladabi, ƙararrawar kwarya mai laushi, kawai idan aka zaɓi. Launin yashi mai dumi, kore sage, da fari mara kyau tare da Newsreader da Karla akan linin mai laushi. Kowane yanayi an kwatanta shi a cikin CSS tsantsa, ba daukar hoto ba. Cikakken amsawa, laushi ga rage motsi, babu ɗakunan karatu na waje.",
          role: "Injiniyan Frontend & Mai Tsara UI/UX",
          impact: "Animasyon na hero numfashi, yanayin CSS, maganganun rubutu, babu dogaro",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solhem.png",
          githubUrl: "https://github.com/mitchoder07/Solhem",
          liveUrl: "https://solhem-rho.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hale",
          tagline: "Shafin tsabtar iyali da ke kama da asibiti; shiru, gaskiya, da inganci",
          description:
            "Hale shafi ne na tsabar iyali kanana, wanda aka gina akan lura daya: marasa lafiya suna zabin likita akan intanet cikin daqiqa, kuma yawancin shafoshin asibiti suna rasa su nan take. Don haka shafin yana kama da aikin da yake wakilta. Harshan zane yana dauke daga asibiti: gridin takardar jini ECG, shudi mai tawada, ja daya na alama, karatu monospace, da rubutun hannu inda dan adam zai rubuta. Hero yana kare da tsarkin vitals kai tsaye da layin ECG da ke gudanarwa har abada. Kewayawa tana aiki kamar rarrabuwar katin bayani wanda ke cika ja yayin da kake wucewa ta kowane sashe, matakan ziyarta suna cika kansu da akwatin gwaji yayin da kake karantawa. Cibiyar tsohuwar Menu Kulawa ne: kowane ziyara tana da suna, tsawon lokaci, farashin tsayayye, da jerin abubuwan da za a iya fadada, tare da booking na tafi daya wanda ke cika fom din alkwari. FAQ yana shawo kan tambayoyin da ke toshe wayar kwamitin gaba, kuma tsagin gaggawa yana rike kiran 911 inda ya kamata. Faranti hudu na CSS kadai suke tare da shi. Babu dakunan karatu, cikakken amsawa, laushi ga rage motsi.",
          role: "Injiniyan Frontend & Mai Tsara UI/UX",
          impact: "Animasyon ECG hero, kewayawa tab carta, Menu Kulawa da booking, faranti CSS, babu dakunan karatu",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hale.png",
          githubUrl: "https://github.com/mitchoder07/Hale",
          liveUrl: "https://hale-gamma.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hire Ground",
          tagline: "Takardar ayyuka ga masu ginawa; duk listing da aka tabbatar, albashin a fili, babu siyar da bayanai",
          description:
            "Hire Ground shafi ne na tsabar ayyuka da alawar daya: kowane listing an tabbatar da shi da mutum, kowane albashin an buga shi inda zaka iya gani, kuma kowane aikace-aikace yana tafiya ga shugaban daukar ma'aikata na gaske, ba kasuwar sake sayar da bayanan ka. Shafin yana karantu kamar sashin tallan takarda; tawada a takardar kirim, farashin monospace, da tambarin amincewa da ke shiga lokacin skrolawa. Hero yana saita sauti da masthead mai karfi da kidayar mukamai da aka tabbatar. Katunan aikin an tsara su a matsayin yanke takarda tare da albashin a gaba, takaitaccen bayani na layi daya, da ma'aikin aikace-aikace kai tsaye wanda ke hade da shugaban daukar ma'aikata. FAQ yana kula da tambayoyin da masu neman aiki ke tambaya, kuma tsarkin amana yana bayanin tsarin tabbatarwa mataki daya. An gina da HTML, CSS, da JavaScript tsirar; babu tsarin, babu dakunan karatu, cikakken amsawa.",
          role: "Injiniyan Frontend & Mai Tsara UI/UX",
          impact: "Tsarin tallan takarda, kidayar mukamai da aka tabbatar, katunan aikin alashi-gaba, aikace-aikace kai tsaye, babu dakunan karatu",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hireground.png",
          githubUrl: "https://github.com/mitchoder07/hireGround",
          liveUrl: "https://hireground.vercel.app",
          category: "landing-page",
        },
        {
          name: "Ballykay Ventures",
          tagline: "Gidan ajin kaji na gaske a Kaduna, shafin canzawa da sayarwa ta WhatsApp da cikakken ainihin alama",
          description:
            "Ballykay Ventures gidan ajin kaji ne na gaske a Kaduna, Najeriya, kuma wannan shine cikakken kasancewar su ta dijital. Shafin da ya dace da canzawa tare da cikakken ainihin alamar kaji. Kowane samfur yana kaiwa zuwa tattaunawar WhatsApp da aka riga aka cika saboda farashin kaji yana canzawa a kowane mako, don haka shafin yana siyarwa ta hanyar tattaunawa, ba ta tsayayyen farashin. Hotunan gaske, bidiyo na kajin gaske, lambobin gaske, babu matsakaci. An tsara shafin don loda cikin sauri akan bayanan waya, jagorantar masu zuwa kai tsaye zuwa tattaunawar WhatsApp tare da sunayen samfur da aka riga aka cika, da kuma canza sha'awa zuwa tattaunawa kai tsaye da gonar. Wannan aikin abokin ciniki ne; repo sirri ne.",
          role: "Injiniyan Frontend & Mai Tsara UI/UX",
          impact: "Tsarin canzawa ta WhatsApp, ainihin alamar kaji, media na gona na gaske, daidaitaccen bayanan waya, aikin abokin ciniki",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/ballykay.png",
          liveUrl: "https://ballykay.vercel.app",
          confidential: true,
          category: "landing-page",
        },
        {
          name: "FLUX: Secure Crypto Wallet",
          tagline: "Asusun kripto na wayar hannu don Yammacin Afirka tare da stablecoins, aika da kuɗi tsakanin ƙasashe, musayar alama, da kuma hanyar shigar naira",
          description:
            "Flux asusun kripto ne na wayar hannu wanda na tsara kuma na gina don kuɗin yau da kullun a Yammacin Afirka. Yana bada damar masu amfani su riƙe stablecoins, aika kuɗi tsakanin ƙasashe, musanya tsakanin alamomi, da sayan kripto da naira, duk a cikin wata duhu, mahalli mai laushi wanda aka kafa akan tsari na Coinbase, Binance, da Trust Wallet. Aikin ya ƙunshi cikakken tsarin samfur: tsara bincike, kwararar masu amfani, allunan Figma 20 masu ƙayyadaddun bayanai, da kuma gina Next.js kai tsaye. Na ɗauki matsaloli na gaske guda uku a matsayin matsalolin tsara: musayar hanyar sadarwa ba daidai ba (zaɓin hanyar sadarwa yanzu a bayyane yake a kowane aikawa da karɓa), dogaro da KYC mai tsawo (an sake tsara shi azaman fom ɗin ci gaba ɗaya tare da bayyananniyar amsa ta nasara), da kuma kwararar musayar da ke ɓoye kuɗin (allan musayar yana nuna ƙimar, kuɗin, da tasirin farashi kafin ka alkawari). Hanyoyi 17, yanayin Zustand da ke sabuntawa nan da nan bayan kowane musayar, aikawa, siye, ko stake, cibiyar tsaro tare da 2FA da PIN na ma'amala, da kuma keɓaɓɓiyar hanyar binciken shari'ar don neman aikin fintech da na gina ta.",
          role: "Mai Tsara Samfur & Mai Haɓaka Frontend",
          impact: "Allunan Figma 20, hanyoyin Next.js 17, aika, karɓa, musaya, saya, stake, 2FA, PIN na ma'amala, hanyar binciken shari'a kai tsaye",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Zustand", "Recharts", "Figma"],
          gradient: "linear-gradient(135deg, #0B0F1A 0%, #7C3AED 50%, #10B981 100%)",
          image: "/portfolio-images/flux.png",
          githubUrl: "https://github.com/mitchoder07/flux",
          liveUrl: "https://flux-crypto.vercel.app",
          category: "web-app",
        },

      ],
    },
    experience: {
      badge: "Kwarewa",
      heading: "Shekaru biyar na tsarawa, gini, da tura.",
      subheading:
        "Daga ayyukan freelance zuwa hidimar NYSC. Kowane matsayi ya koya min wani sashi na fasaha.",
      items: [
        {
          role: "Injiniyan Frontend Freelance",
          company: "Kai",
          period: "2024 - Yanzu",
          description:
            "Gina manhajojin yanar gizo na production da Next.js, TypeScript, Tailwind. Jagoran frontend na dandalin Al-Bashir Academy.",
          achievements: [
            "Tura Al-Bashir Academy LMS da cikakken tsarin tsara da PWA",
            "Gina 50+ abubuwa masu amfani da suka daba a aikin abokan ciniki",
          ],
        },
        {
          role: "Mai Tsara UI/UX Freelance",
          company: "Kai",
          period: "2023 - Yanzu",
          description:
            "Tsara samfurin dijital a Figma. Tsarin tsara, wireframe, prototype.",
          achievements: [
            "Bayar da 20+ tsara Figma a fadin fintech, e-commerce, da ilimi",
            "Gina tsarin tsara mai amfani da token na launi, rubutu, da tazara",
            "Gudanar da gwajin amfani wanda ya shafi yanke shawara na samfur",
          ],
        },
        {
          role: "Sahim IT & Mai Haɓaka Frontend",
          company: "FUHSI (NYSC)",
          period: "2025",
          description:
            "Sahim IT a Federal University of Health Sciences, Ila. Gina ƙananan kayan aikin cikin gida da goyon bayan ma'aikata.",
          achievements: [
            "Warware tikitocin helpdesk na ma'aikata da ɗalibai",
            "Gina ƙananan kayan aikin yanar gizo na cikin gida don aikin shiga",
            "Rubuta tsarin IT ga ƙungiyar",
          ],
        },
        {
          role: "Tafiyar Injiniyantakin Frontend",
          company: "Koyar da kai",
          period: "2021 - 2023",
          description:
            "Fara koyo da HTML, CSS, JavaScript. Gina ayyukan kansa kuma girma zuwa React da Next.js.",
          achievements: [
            "Tura ayyukan kansa ciki har da Baca da Hire Ground",
            "Koyi React, TypeScript, da Tailwind ta hanyar ginin gaske",
            "Ba da gudummawa ga ƙananan tushen buɗe",
          ],
        },
        {
          role: "Matasha AI",
          company: "AI4FS, Jami'ar Summit",
          period: "2023",
          description:
            "Horarwa na AI for Females in STEM. Bincika tushen AI kuma aiwatar da su ga ƙananan ayyuka.",
          achievements: [
            "Kammala tsarin karatun AI na aiki da jagora",
            "Gina ƙananan demo na ML da Python",
            "Gabatar da aikin ƙarshe ga kohort",
          ],
        },
        {
          role: "BSc Tsaro ta Yanar Gizo",
          company: "Alhikmah University, Ilorin",
          period: "2020 - 2024",
          description:
            "Digiri na shekaru hudu a fannin tsaro ta yanar gizo wanda ya kunshi tsaron hanyar sadarwa, cryptography, bincikan dijital, da habaka software mai aminci. Kammala karatun da gogewar aikace-aikace akan gwajin shiga, kimanta raunu, da ayyukan tsaro.",
          achievements: [
            "Kammala karatun da digiri a fannin Tsaro ta Yanar Gizo",
            "Kwarewa a tsaron hanyar sadarwa da bincikan dijital",
            "Gin ayyuka masu mayar da hankali kan tsaro ciki har da kayan aikin rufewa da kalubalen CTF",
          ],
        },

      ],
    },
    openSource: {
      badge: "Tushen Buɗe",
      heading: "Mayar da ita ga fasaha.",
      subheading:
        "Tushen buɗe shine yadda masana'antu ke tasowa. Ina bayar da gudummawa, kula, da rubuta takardun. domin wani ya yi min shi da farko.",
      reposLabel: "Repo na jama'a",
      starsLabel: "Taurari GitHub",
      contribsLabel: "Gudummawa / shekara",
      repos: [
        {
          name: "rafaab",
          description: "Kasuwar e-commerce mai kyau tare da mataimakin sayayya na AI. Paystack, siye mai sauri, bin diddigin a lokaci gaskiya.",
          language: "TypeScript",
          stars: "1",
        },
        {
          name: "baca-Al-qur-an",
          description: "Aplikacin yanar gizo na nazarin Alqur'ani tare da nazarin kalma-da-kalma da yanayin karantawa mai sauyin shiga.",
          language: "JavaScript",
          stars: "1",
        },
        {
          name: "word-guessing-game",
          description: "Cybersecurity word-guessing game with color-coded feedback and on-screen keyboard.",
          language: "JavaScript",
          stars: "0",
        },
        {
          name: "trivera",
          description: "Sanity-powered e-commerce marketplace with variants, location-based delivery, and Paystack checkout.",
          language: "TypeScript",
          stars: "0",
        },
      ],
      viewGithub: "Duba Bayanin GitHub",
    },
    writing: {
      badge: "Tsari",
      heading: "Kararran abubuwa daga fayil din tsari.",
      subheading:
        "Zaɓaɓɓen aikin tsari, bayanin tsari, da binciken UI daga Figma zuwa production.",
      readMore: "Duba kararran abubuwa",
      articles: [
        {
          title: "Rafaab: E-Commerce na Musamman Da Sake Tsara",
          excerpt:
            "Salar asalin zinariya tare da sayayya ta AI. Sayar da cikin gaggawa da kira lokaci, bin diddigin odar gani, da dashboard na mai sayarwa.",
          date: "2026-06-10",
          readTime: "Kararran Figma",
          tag: "E-Commerce",
        },
        {
          title: "Al-Bashir Academy LMS: Tsarin Tsarin Dandamalin Ilimi",
          excerpt:
            "Daga token na launi zuwa dashboard na samarwa. Cikakken tsarin tsari don LMS na jami'a da salar kore-zinariya, dashboard na analitik, da kwararun wayar hannu.",
          date: "2026-04-15",
          readTime: "Kararran Figma",
          tag: "Tsarin Tsari",
        },
        {
          title: "Flyer: Tsarin Talla Mai Tasiri Sosai",
          excerpt:
            "Rubutu mai karfi, toshe launi mai ban sha'awa, da tsari shirye don bugawa. Jerin tallan da aka tsara don kama hankali a kasa da dakika 2.",
          date: "2026-02-20",
          readTime: "Kararran Figma",
          tag: "Tsarin Zane",
        },
        {
          title: "Portfolio v1: Zaɓi launi, fasa lambar sirri",
          excerpt:
            "Wannan tsohon portfolio yana ba ka damar canza kowane launi da kake so a kan allo.",
          date: "2026-01-05",
          readTime: "Kararran Figma",
          tag: "Tsarin Yanar Gizo",
        },
        {
          title: "Landing Pages: Solarin, Solhem & Hale",
          excerpt:
            "Shafuka guda uku na tsarin kwaya, yaruka guda uku na zane daban-daban. Solarin yana ɗaukar aiki a matsayin tarawa tare da kyauwar katin gwanar. Solhem yana numfashi kamar aikin yoga. Hale yana kama da asibitin iyali. Duk uku suna dauke da mockup na CSS kawai, babu dakunan karatu, da tsarawa cikakke.",
          date: "2026-09-05",
          readTime: "Figma Case Study",
          tag: "Tsarin Shafin Landing",
        },
        {
          title: "FLUX: Secure Crypto Wallet Case Study",
          excerpt:
            "Asusun kripto na wayar hannu don Yammacin Afirka. Allunan Figma 20 masu ƙayyadaddun bayanai waɗanda suka haɗa da rajista, KYC, aika, karɓa, musaya, saya, stake, kasuwanni, da cibiyar tsaro. An gina shi kai tsaye da Next.js 16, TypeScript, Zustand, da Recharts. Binciken shari'a wannan yana tafiya ta matsalar, bincike, kwararar masu amfani, da kuma yanke shawara na ƙarshe na tsara.",
          date: "2026-12-09",
          readTime: "Figma Case Study",
          tag: "Tsarin Fintech",
        },
      ],
    },
    testimonials: {
      badge: "Shaidu",
      heading: "Abin da mutanen da na yi aiki tare da su ke cewa.",
      subheading:
        "Kwatancen. Domin portfolio ba tare da su resume ne kawai tare da sunan yanki.",
      items: [
      ],
    },
    contact: {
      badge: "Tuntuɓar",
      heading: "Bari mu gina wani abu mai daraja turawa.",
      subheading:
        "A halin yanzu ina bude don mukaman injiniyan frontend, kwangilolin tsara UI/UX, da zaɓaɓɓen aikin aiki. Faɗa min abin da kake gina.",
      nameLabel: "Sunanka",
      emailLabel: "Adireshin imel",
      messageLabel: "Saƙonka",
      namePlaceholder: "Sunanka",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Faɗa min game da aikinka, matsayi, ko ra'ayi...",
      send: "Aika Saƙo",
      sending: "Ana aikawa...",
      success: "Saƙon aka aika. Zan dawo maka cikin awanni 48.",
      orText: "ko",
      emailMe: "Imel ni kai tsaye",
      bookCall: "Book kiran intro na minti 30",
      downloadResume: "Sauke resume",
      followTitle: "Sani ni wani wuri",
    },
    footer: {
      tagline: "Injiniyan Frontend & Mai Tsara UI/UX. Mai ginawa. Mai turawa.",
      quote: "Kyakkyawan UI ba sihiri ba ne. Sai dai dubu ɗaya na gyare-gyare a natse, yawan kofi, da kuma developer wanda a zahiri ya damu da zanen.",
      builtWith: "An tsara & ginawa da kulawa. Next.js, TypeScript, Tailwind CSS, Figma.",
      rights: "Dukkan haƙƙoƙin an tanada.",
      backToTop: "Komawa sama",
      quickLinks: "Hanyoyi Masu Sauri",
      connect: "Haɗa",
    },
  },

  yo: {
    nav: {
      home: "Ilé",
      about: "Nípa",
      skills: "Ọgbọ́n",
      projects: "Iṣẹ́",
      experience: "Ìrírí",
      openSource: "Orísun Ìmọ̀",
      writing: "Kíkọ",
      design: "Àkóónú",
      testimonials: "Ẹ̀rín",
      contact: "Ìbámu",
      menu: "Atẹ",
    },
    hero: {
      badge: "Ṣíṣe fún iṣẹ́ tí a yàn",
      greeting: "Ẹ n lẹ́, mo jẹ́",
      name: "Abdullah Yusuf",
      akaLabel: "tí a mọ̀ sí",
      brandName: "Upin",
      title: "Onímọ̀-Ẹrọ Frontend & Aláṣẹ UI/UX",
      tagline:
        "Mo n ṣètò àti kọ́ àwọn ìjápọ̀ tó rẹwà àti tó wúlò fún ìwọlé. Láti inú wireframe Figma sí React tó yé tán, mo ń ṣẹ̀dá ọjà tí àwọn olùlò fẹ́ràn.",
      ctaPrimary: "Wo Iṣẹ́ Mi",
      ctaSecondary: "Ṣí Tẹ́mínálì",
      availability: "Ṣíṣe fún ipò frontend & ìdààkọ́",
      stat1Label: "Frontend",
      stat2Label: "Àwọ̀n Ìdà",
      stat3Label: "Awọn Ìfilọlẹ",
      scroll: "Yọ fún ìwárí",
    },
    terminal: {
      title: "Tẹ́mínálì Ìfarahàn",
      subtitle:
        "Èyí kì í ṣe portfolio. Ó jẹ́ shẹ́lì. Tẹ àṣẹ kí o wárí. gbogbo abala jẹ́ fáìlì tí o lè kà.",
      prompt: "upin@portfolio:~$",
      welcome:
        "Káàbọ̀ sí tẹ́mínálì portfolio ìfarahàn Upin. Tẹ 'help' láti rí àwọn àṣẹ tó wà.",
      helpLine1: "Àwọn àṣẹ tó wà:",
      helpLine2: "Ìmọ̀ràn: àwọn àṣẹ kò ṣe pàtàkì bẹ́bẹ̀. Gbìyànjú 'whoami' láti bẹ̀rẹ̀.",
      commands: {
        help: "Fíhàn ìrànwọ́ yìí",
        about: "Ka about.md",
        skills: "Atokọ skills.json",
        projects: "Atokọ projects/",
        experience: "Fíhàn experience.log",
        contact: "Ìwé contact.vcf",
        clear: "Pa tẹ́mínálì mọ́",
        whoami: "Ta ni èmi?",
        ls: "Atokọ àwọn nkan inú directory",
        social: "Fíhàn àwọn ìjápọ̀ ayélujára",
        features: "Ṣawari gbogbo ẹya portfolio",
      },
      outputs: {
        whoami:
          "Abdullah Yusuf (Upin). Onímọ̀-Ẹrọ Frontend & Aláṣẹ UI/UX pẹ̀lú ọdún 5+ n ṣètò àti fí ìjápọ̀ tó wúlò fún ìwọlé rán. Mo n yí wireframe Figma di ọjà React tó yé tán.",
        ls: "about.md skills.json projects/ experience.log contact.vcf social.txt",
        social:
          "GitHub: github.com/mitchoder07 · LinkedIn: linkedin.com/in/mitchoder07 · X: x.com/mitchoder07 · Dribbble: dribbble.com/mitchoder07 · Figma: figma.com/@mitchoder07 · Email: olaniyiaremu2003@gmail.com",
        unknown: "àṣẹ kò rí. Tẹ 'help' fún àwọn àṣẹ tó wà.",
      },
      placeholder: "Tẹ àṣẹ kí o tẹ Enter...",
    },
    about: {
      badge: "Nípa",
      heading: "Aláṣẹ tó ń kọ́ kóòdù. Onímọ̀-ẹrọ tó ń ṣètò.",
      p1: "Mo jẹ́ Abdullah Yusuf, bíbí Upin. Onímọ̀-ẹrọ frontend àti aláṣẹ UI/UX tí ó ti lo ọdún márùn-ún tó kọjá n yí ìbèèrè di àwọn ìjápọ̀ tí àwọn olùlò fẹ́ràn. Iṣẹ́ mi wà láàárín ìdà àti kóòdù: mo ń kòwé wireframe ní Figma ní òwúrọ̀, mo ń kọ́ wọn ní React ní ọ̀sán, àti mo ń ṣ'àfẹ́fẹ́ ìrìn ní alẹ́. Mo gbagbọ pé ọ̀rọ̀ ẹ̀yìn tó dára ń wá láti ọ̀dọ̀ àwọn onímọ̀-ẹrọ tó yé ìdà àti àwọn aláṣẹ tó yé kóòdù.",
      p2: "Èyí tó yà mí sótọ̀ ní pé mo ní ẹ̀gbẹ́ méjèèjì. Mo ti ṣètò àwọn ọ̀nà ìdà àti mo ti fi wọ́n ṣẹ́ nínú production. Mo ti kọ́ àwọn pano analítíìkì pẹ̀lú Recharts, àwọn fọọmu mẹ́jẹ-mẹ́jẹ pẹ̀lú ìfẹ̀rílẹ̀, àti àwọn PWA tó ń ṣiṣẹ́ láìsí ayélujára. Bóyá ó jẹ́ ṣíṣe bọtíní tó dára tàbí kíkọ́ ilé-ìkọ́ ẹ̀rọ, mo mú ìmọ̀-ẹrọ kanna wá.",
      p3: "Nígbà tí n kò ń rán, mo ń kọ́. Mo ń kọ̀wé nípa àwọn ọ̀nà ìdà àti àkóónú frontend, mo ń ṣàkóbá fún àwọn onímọ̀-ẹrọ tó ń bẹ̀rẹ̀, àti mo ń ṣe ìrànwọ́ sí orísun ìmọ̀. Mo gbagbọ pé àwọn onímọ̀-ẹrọ frontend tó dára jù jẹ́ àwọn tó ń ṣàkíyèsi àwọn nkan kéékèèké. Portfolio yìí ni ìgbìyànjú mi láti fihàn ọ̀wọ́ irúfẹ́ àkíyèsí yẹn.",
      highlights: [
        { label: "Ọdún frontend", value: "5+" },
        { label: "Àwọn ìdà Figma", value: "20+" },
        { label: "Àwọn ọ̀ṣọ́ tó kọ́", value: "50+" },
      ],
      coreTitle: "Èyí tí mo mú wá.",
      coreDesc: "Ìdà àti ìmọ̀-ẹrọ, a fi rán pọ̀.",
      coreItems: [
        { title: "Àwọn Ọ̀nà Ìdà", desc: "Àwọn tóǹù launì, sikelì kíkọ̀, ọ̀nà tàrà, àti ilé-ikawe ẹ̀yìn tó ń bọ̀ láti inú production." },
        { title: "Àkóónú Frontend", desc: "Next.js App Router, ẹgbẹ̀ lọ́nà, ọ̀ṣọ́ sẹ́fà, àti àkóónú fóòdà tó ń tòrò." },
        { title: "Ìdà Tó Dára", desc: "Àwọn àkóónú mobile-first tó ń farahàn tó rí tàn lórí gbogbo breakpoint, kì í ṣe ìdàkọ̀róná." },
        { title: "Ìfihàn Dátà", desc: "Àwọn pano Recharts, àwọn góòjí àdánì, àti àwọn ọ̀nà tó wúlò fún ìwọlé tó ń sọ ìtàn." },
        { title: "Ìmọ̀-Wọlé", desc: "Àwọn ọ̀nà WCAG, HTML òtítọ́, kewaye pínpín, àti àkíyèsí olùkà álóò." },
        { title: "Iṣẹ́", desc: "PWA, pínyà-kóòdù, ìmúdára àwòrán, àti Core Web Vitals níhìn-àrò." },
      ],
    },
    skills: {
      badge: "Ọgbọ́n",
      heading: "Ìdà àti kóòdù, láti òpin sí òpin.",
      subheading:
        "N kò ní 'ẹgbẹ́' stack. Mo ní gbogbo ìho, láti Figma sí bincike. Èyí ní mo máa ń fọwọ́ lọ́ọ̀dẹ̀ lójoojúmọ́.",
      categories: {
        frontend: {
          title: "Frontend",
          items: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS 4",
            "Framer Motion",
            "Three.js",
            "Vite",
            "HTML5",
            "CSS3",
            "JavaScript",
          ],
        },
        design: {
          title: "Ìdà",
          items: [
            "Figma",
            "Àwọn Ọ̀nà Ìdà",
            "Wireframing",
            "Prototyping",
            "Ọ̀rọ̀ Àwọ̀",
            "Kíkọ̀",
            "Àwọn Ọ̀nà Tàrà",
            "Ilé-ikawe Ẹ̀yìn",
            "Ìmọ̀-Wọlé",
            "Ìdà Tó Dára",
          ],
        },
        state: {
          title: "State & Dátà",
          items: [
            "Zustand",
            "React Context API",
            "TanStack Query",
            "Recharts",
            "React Hook Form",
            "Zod",
          ],
        },
        components: {
          title: "Àwọn Ẹ̀yìn",
          items: [
            "shadcn/ui",
            "Radix UI",
            "Àwọn Ẹ̀yìn Àdánì",
            "Àwọn Ọ̀rọ̀-sọ̀rọ̀",
            "Àwọn Dropdown",
            "Àwọn Sheet",
            "Àwọn Accordion",
            "Àwọn Fọọmu",
          ],
        },
        tooling: {
          title: "Àwọn Ohun Èlò",
          items: [
            "Git",
            "GitHub Actions",
            "Vercel",
            "PWA",
            "SEO/Metadata API",
            "Print CSS",
            "Ẹ̀yín Dúdú",
            "Storybook",
          ],
        },
        languages: {
          title: "Àwọn Èdè Ìkọ̀wé",
          items: [
            "TypeScript",
            "JavaScript",
            "HTML",
            "CSS",
            "Python",
            "SQL",
            "Bash",
          ],
        },
      },
    },
    projects: {
      badge: "Iṣẹ́ Tí a Yàn",
      heading: "Àwọn iṣẹ́ tó dà, tó kọ́, tó rán.",
      subheading:
        "Àtòjọ àwọn ọjà tí mo ti dà àti kọ́. láti inú àwọn manhajarì-ẹ̀kọ́ sí àwọn kasuwannan e-commerce. Ọ̀kọ̀ọ̀kan wọn kọ́ mi nkan tuntun.",
      viewCode: "Wo Kóòdù",
      viewLive: "Demo Live",
      caseStudy: "Ìwádìí Iṣẹ́",
      role: "Ipò",
      impact: "Ìbámu",
      tech: "Teknọ́lọ́jì",
      featured: "Tí a yàn",
      confidential: "Ìkọ́kọ́",
      items: [
        {
          name: "Al-Bashir Academy LMS Portal",
          tagline: "Manhaja ẹ̀kọ́ production pẹ̀lú ọ̀nà ìdà, analítíìkì, àti PWA",
          description:
            "Ọ̀nà Kòntíròò Kíkọ́-Ẹ̀kọ́ fún Al-Bashir Academy. Mo kọ́ gbogbo frontend: ọ̀nà ìdà (tóǹù launì, kíkọ̀, tàrà), ìkòwé kọ́ọ̀ṣì, kíkọ́ quiz, àwọn pano analítíìkì pẹ̀lú Recharts, àwọn fọọmu mẹ́jẹ-mẹ́jẹ, àti àtìlẹ́yìn PWA. Èyí jẹ́ iṣẹ́ oníṣẹ́-àṣẹ ìkọ́kọ́.",
          role: "Onímọ̀-Ẹrọ Frontend & Aláṣẹ UI/UX",
          impact: "Ọ̀nà ìdà tó yé, 50+ àwọn ẹ̀yìn tó lò, ìdà mobile-first",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Zustand", "TanStack Query", "Recharts"],
          gradient: "linear-gradient(135deg, #006633 0%, #D4AF37 50%, #1a1a2e 100%)",
          confidential: true,
          liveUrl: "https://www.albashiracademy.com",
        },
        {
          name: "Rafaab",
          tagline: "Kasuwan e-commerce tó yé pẹ̀lú olùrànwọ́ ríra AI",
          description:
            "Kasuwan e-commerce tó yé tó kọ́ láti fi Jumia àti AliExpress lẹ́yìn. Ó ní olùrànwọ́ ríra AI tó ń jẹ́ Rafi, títà kínní pẹ̀lú ìkànnì-gba, ìtẹ̀lé-ọ̀nà ọ̀dọ̀ kínní pẹ̀lú àwọn gólòìì àsìkò, pano olùtà, àti ìdásílẹ̀ owó Paystack. Ìdánìmọ̀ fìtà-gòò láti oríṣiríṣi 8.",
          role: "Onímọ̀-Ẹrọ Frontend & Aláṣẹ UI/UX",
          impact: "Olùrànwọ́ AI, títà kínní, ìtẹ̀lé àkókò-gidi, owó Paystack",
          tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion", "Paystack"],
          image: "/portfolio-images/rafaab.png",
          githubUrl: "https://github.com/mitchoder07/rafaab",
          liveUrl: "https://rafaab.vercel.app/",
        },
        {
          name: "Trivera",
          tagline: "Ọjà e-commerce ti Sanity CMS ṣe atilẹyin pẹlu awọn variants, ifijišẹẹri ipo, ati Paystack checkout",
          description:
            "Mo kọ Trivera lati mọ bawo Jumia ati Konga ṣe n ṣeto oju-iwe ọja wọn. Gbogbo ọja n ṣiṣẹ lori Sanity CMS, nitorina fifi ọja tuntun kun tumọ si ṣiṣi Sanity Studio, fikun awọn oko, ati tẹ bọtini publish. Kosi koodu, kosi deploy. Oju-iwe iroyin ọja n ṣakoso awọn variants (awọ, ibi ipamọ), ọkọ kàntiri, awọn aṣayan ifijišẹẹri ipo, iye ọja olutaja, eto idapada, ati alaye idaniloju. Paystack n ṣakoso checkout. Mo fi gbogbo ọkàn mi sí awọn kekere alaye tí ń jẹ́ kí oju-iwe ọja fara mọ́ òde: breadcrumbs, iye awọn àbájáde, awọn idiyele tí a gé, awọn aami ifijišẹẹri ọfẹ, atí yíyọsọ́ láàrin buy-now-vs-add-to-cart. A kọ ọ́ mó àkọsórí nítorí pé ọ̀pọ̀lọpọ̀ àwọn oníṣòwò Nàìjíríà ń wọ oju-iwe wọnyí láti inú foonu wọn.",
          role: "Oníṣẹ́ Frontend & Atúnṣe UI/UX",
          impact: "Sanity CMS backend, béèè GROQ, variants ọja, Paystack checkout, àwòrí olutaja, ifijišẹẹri ipo",
          tech: ["Next.js 16", "React 19", "TypeScript", "Sanity CMS", "Sanity Studio", "GROQ", "Tailwind CSS 4", "Paystack"],
          gradient: "linear-gradient(135deg, #db2777 0%, #f97316 50%, #1a1a2e 100%)",
          image: "/portfolio-images/trivera.png",
          githubUrl: "https://github.com/mitchoder07/trivera",
          liveUrl: "https://trivera-black.vercel.app",
        },
        {
          name: "Cybersecurity Engineer Portfolio",
          tagline: "Akosile aworan pelu oji matrix, idajo CTF, ati iroyin itokan laifo",
          description:
            "Akosile aworan to n afihan ogbon ikoko orisirisi mi pelu irisi hacker to dara. O ni ipese oji matrix to n rin, aworan itokan SVG to n riri pelu iha ere laifo, idajo CTF ibi ti awon abo n tu Base64 lati ri bendera to pamo, iroyin itokan CVE laifo pelu awon ammi iye, ati ifihan awon irinse ikoko. O ni akonu to ti kun pelu ipele iyawoda ti a daabo bo pelu oro asina, emulator terminal kikankinni pelu awon ase ikoko orisirisi 12, ati eko 7-ede pelu atileyin RTL.",
          role: "Onimo-Ero Frontend & Alase UI/UX",
          impact: "Oji matrix, idajo CTF, iroyin CVE, ase 12, eko 7-ede",
          tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Canvas API"],
          gradient: "linear-gradient(135deg, #0a0a0a 0%, #00ff41 50%, #1a1a2e 100%)",
          image: "/portfolio-images/cyber-portfolio.png",
          githubUrl: "https://github.com/mitchoder07/cybersecurity-portfolio",
          liveUrl: "https://cyber-portf0lio.vercel.app",
        },

        {
          name: "Baca",
          tagline: "Ohun èlò ẹ̀kọ́ Quran pẹ̀lú ìtupalẹ̀ ọ̀rọ̀-lọ́rọ̀",
          description:
            "Aplikáǹsì wẹ́ẹ̀bù ẹ̀kọ́ Quran tó ń fún àwọn olùlò láti kà, gbọ́, àti kọ́ pẹ̀lú ìyípadà ọ̀rọ̀-lọ́rọ̀. A kọ́ pẹ̀lú HTML òtítọ́, kewaye tó wúlò fún ìwọlé, àti ọ̀nà kíkà tó ń gbé ìfòkàn-sí. A ṣètò ìlẹ̀rọ̀ mobile-first.",
          role: "Onímọ̀-Ẹrọ Frontend & Aláṣẹ UI/UX",
          impact: "Àkọ́yẹ́wé ọ̀rọ̀-lọ́rọ̀, ìkó-orin, ìlọ ẹ̀kọ́ tó wúlò",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/islam-baca.png",
          githubUrl: "https://github.com/mitchoder07/baca-Al-qur-an",
          liveUrl: "https://baca-al-qur-an.vercel.app",
        },
        {
          name: "Is There Light?",
          tagline: "Atoka agbara lati owo opo fun Naijiria pelu amulo idajo ekun-karo merin",
          description:
            "Naijiria n dojuko ipese agbara to ki i se dede. Is There Light? n fun awon olulo lati fi orisun ipese agbara laifo ka akojo 60+ ni Naijiria nipase mapa Leaflet, pelu imudaju ajosopo ati isoro-roye iko. Amulo idajo merin n setito idajo onitooto: ibo ajosopo, iroyin iwon-igbekale, imo-idajo irin, ipalara iyara, itoka-funra-re awon onise ikoo, ati IP hashing fun ipamo. O tun ni ifasesun NextAuth, pepe isakoso igbekale, idanwo API to wu nipase Stripe pelu ipele 3, ati ifihan ipolowo ore-ise fun awon ile-ise imo-oorun ati inverter.",
          role: "Onimo-Ero Frontend & Alase UI/UX",
          impact: "60+ akojo, amulo merin, ipele API Stripe, pepe igbekale",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Framer Motion", "Leaflet", "NextAuth", "Stripe"],
          gradient: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #1a1a2e 100%)",
          comingSoon: true,
        },        {
          name: "Cyber-Words Guess",
          tagline: "Eré ìròyìn ọ̀rọ̀ sáìbà",
          description:
            "Eré ìròyìn ọ̀rọ̀ tó kọ́ lórí àwọn ọ̀rọ̀ àbò sáìbà. A ṣètò ìlò eré, kíbọọdù lórí-èróò, àti àwọn ìpín àhùnpò àwọ̀. A fi rán gẹ́gẹ́ bíi àpò-ojú-kan pẹ̀lú ìyípadà ìpín rírọ.",
          role: "Onímọ̀-Ẹrọ Frontend & Aláṣẹ UI/UX",
          impact: "Ìlò eré, kíbọọdù lórí-èróò, àhùnpò àwọ̀",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/cyber-words.jpg",
          githubUrl: "https://github.com/mitchoder07/word-guessing-game",
          liveUrl: "https://word-guessing-game-nine.vercel.app/",
        },
        {
          name: "Portfolio v1",
          tagline: "Akosile ateyen mi, yan awo, pa koodu",
          description:
            "Eyọ akosile ateyen mi saaju eyi. Oju-ijoso kan to n ba awon abo lerin pelu yiyan awo kikorikiri lori iboju, pelu agbala ikooko to kun pelu oro-asina to n ri ona nipa fipa koodu. A ko o gege bi iwon ero adapo pelu ifaramo lori oro-ikowe gege, irin-ajo awo, ati ifiyele idamu. A ropo pelu akosile to n wa yi, sugbon o si wa gege bi iranti awose.",
          role: "Onimo-Ero Frontend & Alase UI/UX",
          impact: "Isoro-awọ, agbala ikooko, iwon ero adapo, oro-ikowe gege",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/figma/portfolio-1.png",
          githubUrl: "https://github.com/mitchoder07/upin-portfolio-old-",
          liveUrl: "https://upin-portfolio.vercel.app",
        },
        {
          name: "Solarin",
          tagline: "Àkọsílẹ̀ oníṣẹ́-àwòrán tí a kọ́ gẹ́gẹ́ bí kátálọ́gù ìtaja, iṣẹ́ kọ̀ọ̀kan jẹ́ ẹ̀yà ìkójọpọ̀",
          description:
            "Iṣẹ́ àkànṣe ìdàrò fúnra ẹni. Ọ̀pọ̀lọpọ̀ àkọsílẹ̀ oníṣẹ́-àwòrán dàbí ara wọn, nitorinaa kí ni yóò dà bí ó bà gba iṣẹ́ náà gẹ́gẹ́ bí àwọn ẹ̀yà ìkójọpọ̀? Solarin dáhùn, ojú-ìjọsọ́ kan tí a kọ́ gẹ́gẹ́ bí kátálọ́gù ìtaja níbití a ti ń ṣàfihàn iṣẹ́ kọ̀ọ̀kan gẹ́gẹ́ bí nọ́mbà, ìwé àpilẹ̀kọ̀, nọ́mbà èsì, àti ìgboyà ẹni tí ń wọ̀ sínú nígbà ìyípo. Eto àwọ̀ mẹ́ta (àwọ̀ ewé bọ́ti, kẹ̀rímì gèè, goolu tọ́mbà) pẹ̀lú irúlíwọ́n Fraunces àti IBM Plex Mono fún ohùn kátálọ́gù. Àkọsílẹ̀ kọ̀ọ̀kan, aàmúrà ìdáná, ìdáná ìkékò, ààmì vinyl, káàdì goolu, a kọ́ pátápátá nínú CSS kí ó lè máa yé ní ìyípo kọ̀ọ̀kan. Ìbáṣepọ̀ pẹ̀lú preloader tó ń ka, typography hero tí kò sunwọ̀n, kúrsọ̀ pẹ̀lú àlùpùpù goolu, àti kítì ìjọra. Gbogbo rẹ̀ múni lórí, o sì ń bọ́wọ̀ fún ìmúdára ìgberìga.",
          role: "Onímọ̀-Ẹrọ Frontend & Aláṣẹ UI/UX",
          impact: "Àkọsílẹ́ CSS nìkan, typography tó ń yípo, kúrsọ̀ pẹ̀lú àlùpùpù goolu, UX kátálọ́gù ìtaja",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solarin.png",
          githubUrl: "https://github.com/mitchoder07/solarin",
          liveUrl: "https://solarin-chi.vercel.app",
          category: "landing-page",
        },
        {
          name: "Solhem",
          tagline: "Ojú-ìjọsọ́ yóga studio tó ń jẹ́ bí iṣẹ́ náà, kíkè, tóǹṣe, kí ó sì máa jagun",
          description:
            "Solhem (èyí túmọ̀ sí 'ilé òòrùn' ní Yorùbá Sweden) jẹ́ ìdàrò fún yóga studio tó ní kíkè ní Portland, tó dá lórí òfin kan: ojú-ìjọsọ́ yóò fẹ́ bí iṣẹ́ náà. Òòrùn hero ń mì lórí ìyípo ìṣẹ́ mẹ́rin-ìsọ́pọ̀ mẹ́rin-ífà, pẹ̀lú àkíyèsí 'mú-in' àti 'jáde' tó ń bá a lọ. Àkọlé ń rọ́ kíkè. Káàdì iṣẹ́ ń sunwọ̀n lórí ìyípo Ken Burns tó ń rìn lẹ́. Gbàsílẹ̀ olùkọ́ ń kọ ara rẹ̀ lórí ìwé lórí hover. Ìkànnì ìṣẹ́ ń fẹ̀ ìká lórí ìká. Ohùn tún ń bọ́wọ̀, fílà ìdáná tó dùn, ní yíyan nìkan. Àwọ̀ yánṣá tó dùn, ewé sage, àti fúnà tó kò yé pẹ̀lú Newsreader àti Karla lórí rẹ̀gẹ̀ lẹ̀ẹ̀. Gbogbo ìhín ìyí à ń yé ní CSS nìkan, kì ṣe òyì àwòrán. Gbogbo rẹ̀ múni lórí, ó ń bọ́wọ̀ fún ìmúdára ìgberìga, làíṣe ìwé ìránṣẹ́ òde.",
          role: "Onímọ̀-Ẹrọ Frontend & Aláṣẹ UI/UX",
          impact: "Ìhín hero numfashi, ìyípo CSS, ìwé ìkọ, làíṣe ìgbẹ́kẹ̀le",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solhem.png",
          githubUrl: "https://github.com/mitchoder07/Solhem",
          liveUrl: "https://solhem-rho.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hale",
          tagline: "Oju-ijoso iwoosan ebi to n je bi ile iwoosan; kike, otito, ati yiyara",
          description:
            "Hale je akosile idaro fun iwoosan ebi kekere, to da lori wiwa idajo kan: alaisan n yan dokita lori ikaniyan ni iseju, opolopo oju-ijoso iwoosan si n so won nun lonalona. Nitorina, oju-ijoso yi n je gege bi iwoosan naa. Ede adani re n bo lati inu iwoosan: akopo ECG, ina bulu, eyin ami, kika monospace, ati kiko ni owo ibi ti enia ba ko. Hero pya n pari pelu aaya vitals to n ya laaye pelu liini ECG to n yiyi titi lae. Irin ajo n sise bii pin kaadi to n kun pelu eyin bi o se koja ipin kookan, ati igbese ibewo n te won duro pelu akosile ayewo bi o se n ka won. Okan re ni Eto Itoju: ibewo kookan ni oruko, igun, owo to wa, ati atowoda awon ohun to wa ninu, pelu ipese adako kan to n kun apa foomu ipese. FAQ gba awon ibere to n ge ero ibewo duro, ati aaya idajo n gba awon 911 ka sinu aaya won. Awon aworan merin CSS naa wa. Laisi eko, gbogbo re muni lori, o n bowo fun imudara irin.",
          role: "Onimo-Ero Frontend & Alase UI/UX",
          impact: "ECG hero ihin, kaadi ipin irin, Eto Itoju pelu ipese, aworan CSS, laisi iwe",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hale.png",
          githubUrl: "https://github.com/mitchoder07/Hale",
          liveUrl: "https://hale-gamma.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hire Ground",
          tagline: "Iwe iṣẹ fun awọn tó ń ṣe nkan; àtẹ̀jáde àfihàn, owó han gbangba, kò sí títà dátà",
          description:
            "Hire Ground jẹ́ ojú-ìjọsọ́ ìdàrò fún pẹpẹ iṣẹ́ pẹ̀lú ìlérí kan: àtẹ̀jáde kọ̀ọ̀kan ni a f'áyẹ̀wò, owó kọ̀ọ̀kan sì han níbi tó wà, ìdásílẹ̀ kọ̀okan sì ń lọ sókò tó ń gbà iṣẹ́ náà, kì í ṣe sí ọjà títà dátà rẹ. Ojú-ìjọsọ́ yìí ń ka bí ìpìnlẹ̀ ìròyìn; tìǹká lórí ìwé cream, owó monospace, àti ìgboyà tó ń bọ̀ lórí àtẹ̀. Hero ń ṣ'ètùtù pẹ̀lú akọlé gẹ́gẹ́ àti kọ́ńtà tó ń ka iṣẹ́ àfihàn. Káàdì iṣẹ́ ń ṣàfihàn owó níwájú, ìpínrẹ̀ lóríkan, àti bọ́tìnì ìdásílẹ̀ tó ń lọ sí ọ̀dọ̀ ènìyàn tó ń gbà iṣẹ́. FAQ ń gbé àwọn ìbéèrè tí àwọn oníṣẹ́ ń béèrè, àti ìsọrọ̀-gbòòyà ń ṣàlàyé ìlérí náà. A kọ́ pẹ̀lú HTML, CSS, àti JavaScript; láìsí ìdàgbàsókè, láìsí ìwé, gbogbo rẹ̀ múni lórí.",
          role: "Onímọ̀-Ẹrọ Frontend & Aláṣẹ UI/UX",
          impact: "Ìrísí ìròyìn ìkànìyàn, kọ́ńtà iṣẹ́ àfihàn, káàdì owó-níwájú, ìdásílẹ̀ kán-kan, láìsí ìwé",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hireground.png",
          githubUrl: "https://github.com/mitchoder07/hireGround",
          liveUrl: "https://hireground.vercel.app",
          category: "landing-page",
        },
        {
          name: "Ballykay Ventures",
          tagline: "Fármù adiye gẹ́gẹ́bí àdúrà wa ní Kaduna, ojú-ìjọsọ́ ìyípadà pẹ̀lú títà WhatsApp àkọ́kọ́ àti ìdánimọ̀ àmì tó pé",
          description:
            "Ballykay Ventures jẹ́ fármù adiye gẹ́gẹ́bí àdúrà wa ní Kaduna, Nàìjíríà, àti pé eyi jẹ́ gbogbo ìfarahàn wọn lórí ìkànìyàn. Ojú-ìjọsọ́ tó da lórí ìyípadà pẹ̀lú ìdánimọ̀ àmì adiye tó pé. Ọkọ̀ọ̀kan gbóò ló ń lọ sókò̀ WhatsApp tó ti kún tẹ́lẹ̀ nítorí pé owó adiye ń yípadà lọ́sẹ̀ọ̀sẹ̀, nitorínà ojú-ìjọsọ́ yìí ń tà nípasẹ̀ àròkọ, kì í ṣe nípasẹ̀ owó tó dúró. Àwòrán gẹ́gẹ́bí, fídíò àwọn ẹyẹ gẹ́gẹ́bí, nọ́ńbà gẹ́gẹ́bí, láìsí àbáńtẹ́rù. Ojú-ìjọsọ́ yìí a ṣeé lọ́wọ́sọ́ótọ́ nípa dátà fónù, ó ń gbé àwọn àbọ̀ lọ sókò WhatsApp pẹ̀lú orúkọ gbóò tó ti kún, ó sì ń yí ìfẹ́padà wọn ní ìròyìn tàkòtàkò pẹ̀lú fármù náà. Eyi iṣẹ́ àjọṣepọ̀ alábàáṣepọ̀ ni; repo jẹ́ ìkọ̀kọ̀.",
          role: "Onímọ̀-Ẹrọ Frontend & Aláṣẹ UI/UX",
          impact: "Ìlana WhatsApp-àkọ́kọ́, ìdánimọ̀ àmì adiye, media fármù gẹ́gẹ́bí, dátà fónù tó dá, iṣẹ́ àjọṣepọ̀",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/ballykay.png",
          liveUrl: "https://ballykay.vercel.app",
          confidential: true,
          category: "landing-page",
        },
        {
          name: "FLUX: Secure Crypto Wallet",
          tagline: "Apamọwọ kripto tó ń ṣiṣẹ́ lórí ẹrọ alágbéká fún Gúúṣù Ìwọ̀ Oòrùn Áfríkà pẹ̀lú àwọn ìdámọ̀rìn tó dúró, ìfọránsílẹ̀ lórí òkè-òkun, ìyípadà àmì, àti ìbámu naira",
          description:
            "Flux jẹ́ apamọwọ kripto tó ń ṣiṣẹ́ lórí ẹrọ alágbéká tí mo ṣẹ̀dá àti kọ́ fún owó ọjọ́ ní Gúúṣù Ìwọ̀ Oòrùn Áfríkà. Ó ń gbà àwọn oníṣẹ́ láàyè láti pa àwọn ìdámọ̀rìn tó dúró mọ́, fi owó ràn káríà, yí àwọn àmì padà, àti rá kripto pẹ̀lú naira, gbogbo rẹ̀ nínú ohun èlò alẹ́, tó rẹ̀rìn-ín tó dá lórí ìmọ̀-tótó Coinbase, Binance, àti Trust Wallet. Iṣẹ́ náà ń bo ìyípadà iṣẹ́ kíkún: ìlò ìwádìí, ìsún-ọ̀nà oníṣẹ́, àwọn ojú-ìjọsọ́ Figma 20 tó wà ní ìmọ̀-tótó gíga, àti kíkọ́ Next.js tó ń ṣiṣẹ́. Mo gba ìṣòro méèèta gẹ́gẹ́ bí ìṣòro ìdàrò: ìfọránsílẹ̀ lórí ìkọ̀kọ̀-ìkọ̀kọ̀ (yíyàn ìkọ̀kọ̀ wà nínú àkíyèsí lórí gbogbo ìfọránsílẹ̀ àti ìgbàsílẹ̀), ìdásílẹ̀ KYC tó gun (a tún un ṣẹ̀dá gẹ́gẹ́ bí fọ́ọ̀mù ìdàrò kan pẹ̀lú èsì àṣeyọrí tó ye), àti ìsún-ọ̀nà ìyípadà tó ń pa owó pamọ́ (ojú-ìjọsọ́ ìyípadà ń fìyè àdòdá, owó, àti ipa owó hàn kí o tó ṣèlérí). Àwọn ọ̀nà 17, ìpínlẹ̀ Zustand tó ń ṣàdánímọ̀ lẹ́sẹ̀kẹ́sẹ̀ lẹ́yìn gbogbo ìyípadà, ìfọránsílẹ̀, ìrá, tàbí ìdálọ́wọ́, ibi aṣọ́-àbọ̀ pẹ̀lú 2FA àti PIN ìṣeẹ́, àti ọ̀nà ìdàrọ́ ìṣẹ̀ fún ìwádìí iṣẹ́ fintech tí mo kọ́ ọ́ fún.",
          role: "Aláṣẹ Èyà & Onímọ̀-Ẹrọ Frontend",
          impact: "Àwọn ojú-ìjọsọ́ Figma 20, àwọn ọ̀nà Next.js 17, fi ràn, gba, yí padà, rá, ìdálọ́wọ́, 2FA, PIN ìṣeẹ́, ọ̀nà ìdàrọ́ ìṣẹ̀ tó ń ṣiṣẹ́",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Zustand", "Recharts", "Figma"],
          gradient: "linear-gradient(135deg, #0B0F1A 0%, #7C3AED 50%, #10B981 100%)",
          image: "/portfolio-images/flux.png",
          githubUrl: "https://github.com/mitchoder07/flux",
          liveUrl: "https://flux-crypto.vercel.app",
          category: "web-app",
        },

      ],
    },
    experience: {
      badge: "Ìrírí",
      heading: "Ọdún márùn-ún kíkọ́, fífi rán, àti ìṣàkóso.",
      subheading:
        "Láti inú àwọn iṣẹ́ freelance sí ìṣẹ́ NYSC. Ipò kọ̀ọ̀kan kọ́ mi ọ̀nà ìmọ̀-ẹrọ tó yàtọ̀.",
      items: [
        {
          role: "Onímọ̀-Ẹrọ Frontend Freelance",
          company: "Fúnra-ra",
          period: "2024 - Lọ́wọ́lọ́wọ́",
          description:
            "Kíkọ́ àwọn àpó wẹ́ẹ̀bù production pẹ̀lú Next.js, TypeScript, Tailwind. Mo jẹ́ olùṣàkóso frontend pátákó Al-Bashir Academy.",
          achievements: [
            "Fi Al-Bashir Academy LMS rán pẹ̀lú ọ̀nà ìdà tó yé àti PWA",
            "Kọ́ 50+ àwọn ẹ̀yìn tó lò láàrín àwọn iṣẹ́ oníṣẹ́",
          ],
        },
        {
          role: "Aláṣẹ UI/UX Freelance",
          company: "Fúnra-ra",
          period: "2023 - Lọ́wọ́lọ́wọ́",
          description:
            "Ṣètò àwọn ọjà díjítálì ní Figma. Àwọn ọ̀nà ìdà, àwọn wireframe, àwọn prototype.",
          achievements: [
            "Pèsè 20+ àwọn ìdà Figma láàrín fintech, e-commerce, àti ẹ̀kọ́",
            "Kọ́ àwọn ọ̀nà ìdà tó lò pẹ̀lú tóǹù launì, kíkọ̀, àti tàrà",
            "Ṣe àyẹ̀wò ìmọ̀-lò tó fa ìpinnu ọjà pàtàkì",
          ],
        },
        {
          role: "Ìtìlẹ́yìn IT & Olùdàgbà-sókè Frontend",
          company: "FUHSI (NYSC)",
          period: "2025",
          description:
            "Ìtìlẹ́yìn IT ní Federal University of Health Sciences, Ila. Kíkọ́ àwọn ohun èlò inú àti ìtìlẹ́yìn àwọn osiṣẹ́.",
          achievements: [
            "Yí ọ̀rọ̀ àwọn tìkẹ́ẹ̀tì helpdesk fún àwọn osiṣẹ́ àti àwọn akẹ́kọ̀ọ́",
            "Kọ́ àwọn ohun èlò wẹ́ẹ̀bù inú kéèké fún àwọn iṣẹ́-ṣíṣe kíkọ̀-wọlé",
            "Kọ̀wé àwọn ìlànà IT fún ẹgbẹ́",
          ],
        },
        {
          role: "Ìrìn-Ajò Kíkọ́-Ẹrọ Frontend",
          company: "Mo-kọ́-ra-mi",
          period: "2021 - 2023",
          description:
            "Bẹ̀rẹ̀ kíkọ́ HTML, CSS, JavaScript. Kọ́ àwọn iṣẹ́ fúnra-ra àti dàgbà-sókè sí React àti Next.js.",
          achievements: [
            "Fi àwọn iṣẹ́ fúnra-ra rán pẹ̀lú Baca àti Hire Ground",
            "Kọ́ React, TypeScript, àti Tailwind nípa kíkọ́ àdání",
            "Ṣe ìrànwọ́ sí àwọn ilé-ìkọ́ orísun ìmọ̀ kéèké",
          ],
        },
        {
          role: "Akẹ́kọ̀ọ́ AI",
          company: "AI4FS, Yunifásítì Summit",
          period: "2023",
          description:
            "Ilé-ìkọ́ AI for Females in STEM. Mo wá kó nipa àkósóní AI àti lo ó fún àwọn iṣẹ́ kéèké.",
          achievements: [
            "Parí ẹ̀kọ́ AI àdání pẹ̀lú ìmọ̀ràn",
            "Kọ́ àwọn demo ML kéèké pẹ̀lú Python",
            "Ṣàfihàn iṣẹ́ ìkẹyìn sí ẹgbẹ́",
          ],
        },
        {
          role: "BSc Abo Maayaworan",
          company: "Alhikmah University, Ilorin",
          period: "2020 - 2024",
          description:
            "Odun merin iwe eri ninu abo maayaworan ti o n bo abo ikaniyan, cryptography, forensics dijita, ati idagbasoke software aabo. Jade pelu iriri lowo ninu idanwo iwole, idajo ifaragba, ati ise abo.",
          achievements: [
            "Jade pelu iwe eri ninu Abo Maayaworan",
            "Se akanta abo ikaniyan ati forensics dijita",
            "Ko awon ise abo pelu awon irinse idasoni ati ayewo CTF",
          ],
        },

      ],
    },
    openSource: {
      badge: "Orísun Ìmọ̀",
      heading: "Fífún ìmọ̀-ẹrọ padà.",
      subheading:
        "Orísun ìmọ̀ ni ọ̀nà tí àwọn ile-iṣẹ ń dàgbà-sókè. Mo ń ṣe ìrànwọ́, bámú, àti kọ̀wé. nítorí wọn ṣe fún mi tẹ́lẹ̀.",
      reposLabel: "Àwọn repo gbogbo-ènìyàn",
      starsLabel: "Àwọn ìràwọ̀ GitHub",
      contribsLabel: "Àwọn ìrànwọ́ / ọdún",
      repos: [
        {
          name: "rafaab",
          description: "Kasuwan e-commerce tó yé pẹ̀lú olùrànwọ́ ríra AI. Paystack, títà kínní, ìtẹ̀lé àkókò-gidi.",
          language: "TypeScript",
          stars: "1",
        },
        {
          name: "baca-Al-qur-an",
          description: "Aplikáǹsì wẹ́ẹ̀bù ẹ̀kọ́ Quran pẹ̀lú ìtupalẹ̀ ọ̀rọ̀-lọ́rọ̀ àti ọ̀nà kíkà tó wúlò.",
          language: "JavaScript",
          stars: "1",
        },
        {
          name: "word-guessing-game",
          description: "Cybersecurity word-guessing game with color-coded feedback and on-screen keyboard.",
          language: "JavaScript",
          stars: "0",
        },
        {
          name: "trivera",
          description: "Sanity-powered e-commerce marketplace with variants, location-based delivery, and Paystack checkout.",
          language: "TypeScript",
          stars: "0",
        },
      ],
      viewGithub: "Wo Ìwé GitHub",
    },
    writing: {
      badge: "Àkóónú",
      heading: "Àwọn ìdànjáde láti inú fáìlì àkóónú.",
      subheading:
        "Àwọn iṣẹ́ àkóónú tí a yàn, ìrànwọ́ ìmọ̀, àti ìwárí UI láti Figma sí production.",
      readMore: "Wo ìdànjáde",
      articles: [
        {
          title: "Rafaab: E-Commerce Alákọ̀bájẹ́ Tí A Tún Ṣe",
          excerpt:
            "Ìdánimọ̀ wúrà pẹ̀lú ìràwọ́ AI. Títà kíkankín pẹ̀lú ìkànnì, ìtọ́sọ́nà ìràpadà, àti dashboard olùtà.",
          date: "2026-06-10",
          readTime: "Ìdànjáde Figma",
          tag: "E-Commerce",
        },
        {
          title: "Al-Bashir Academy LMS: Ètò Àkóónú Dandamali Ẹ̀kọ́",
          excerpt:
            "Láti tóǹù launì sí dashboard iṣelọpọ. Ètò àkóónú kíkankín fún LMS yunifásítì pẹ̀lú wúrà-eṣó, dashboard analitik, àti kwararoyé mobile.",
          date: "2026-04-15",
          readTime: "Ìdànjáde Figma",
          tag: "Ètò Àkóónú",
        },
        {
          title: "Flyer: Àkóónú Títà Tó Ni Ìpa",
          excerpt:
            "Kíkọ̀ gígùn, ìpì launì tó ṣàyẹ̀wò, àti àkóónú tó yẹ fún ìtẹ̀. Àkójọ́pọ̀ flyer tí a ṣe láti mú àkíyèsí nínú ìsẹ́jú 2.",
          date: "2026-02-20",
          readTime: "Ìdànjáde Figma",
          tag: "Àkóónú Kíkọ̀",
        },
        {
          title: "Portfolio v1: Yan awọ, pa koodu",
          excerpt:
            "Portfolio atijọ yii jẹ ki o yan eyikeyi awọ ti o fẹ lori iboju.",
          date: "2026-01-05",
          readTime: "Ìdànjáde Figma",
          tag: "Àkóónú Web",
        },
        {
          title: "Landing Pages: Solarin, Solhem & Hale",
          excerpt:
            "Awon oju-ijoso mẹrin ti nkan oriṣiriṣi, ede aro mẹrin ti yato. Solarin n fi iṣẹ han gege bi akojọpọ pẹlu irisi katin gwanin idana. Solhem n mì gege bi iṣẹ yoga. Hale n huwa gege bi ile iwoosan ebi. Gbogbo mẹrin naa wa pẹlu mockup CSS, laisi iwe, ati eto to n bọwọ.",
          date: "2026-09-05",
          readTime: "Figma Case Study",
          tag: "Aro Oju-ijoso",
        },
        {
          title: "FLUX: Secure Crypto Wallet Case Study",
          excerpt:
            "Apamọwọ kripto tó ń ṣiṣẹ́ lórí ẹrọ alágbéká fún Gúúṣù Ìwọ̀ Oòrùn Áfríkà. Àwọn ojú-ìjọsọ́ Figma 20 tó wà ní ìmọ̀-tótó gíga tó ń bo ìforúkọsílẹ̀, KYC, fi ràn, gba, yí padà, rá, ìdálọ́wọ́, ọjà, àti ibi aṣọ́-àbọ̀. A kọ́ ọ́ láàyè pẹ̀lú Next.js 16, TypeScript, Zustand, àti Recharts. Ìdàrọ́ ìṣẹ̀ yìí ń kọ́kọ́ lọ lọ́rẹ́ ìṣòro, ìwádìí, ìsún-ọ̀nà oníṣẹ́, àti ìpinnu ìdàrò ìkẹyìn.",
          date: "2026-12-09",
          readTime: "Figma Case Study",
          tag: "Aro Fintech",
        },
      ],
    },
    testimonials: {
      badge: "Ẹ̀rín",
      heading: "Ìró tí àwọn tó ti bá mi ṣiṣẹ́ ń sọ.",
      subheading:
        "Ìwé-ẹ̀rí. Nítorí portfolio láìsí wọn, résumé ni pẹ̀lú orúkọ ìdáná.",
      items: [
      ],
    },
    contact: {
      badge: "Ìbámu",
      heading: "Ẹ jẹ́ ká bẹ̀rẹ̀ ohun tó yẹ ká rán.",
      subheading:
        "Lọ́wọ́lọ́wọ́ mo wà fún àwọn ipò onímọ̀-ẹrọ frontend, àwọn ìdásílẹ̀ UI/UX, àti iṣẹ́ àdání tó a yàn. Sọ fún mi ohun tó ń bẹ̀.",
      nameLabel: "Orúkọ rẹ",
      emailLabel: "Adírẹ́sì emaili",
      messageLabel: "Àṣẹ́ rẹ",
      namePlaceholder: "Orúkọ rẹ",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Sọ fún mi nípa iṣẹ́ rẹ, ipò, tàbí ìrònú...",
      send: "Fi Àṣẹ́ Rán",
      sending: "Ìfí-rán...",
      success: "Àṣẹ́ rán. Mo ó dáhùn pẹ̀lú rẹ láìjẹ́ gba àwọ̀ 48.",
      orText: "tàbí",
      emailMe: "Emaili mi lọ́wọ́-dọ́tọ́",
      bookCall: "Pè pẹ̀lú ọ̀pọ̀-mínítì 30",
      downloadResume: "Gbà résumé",
      followTitle: "Rí mi níbi mìíràn",
    },
    footer: {
      tagline: "Onímọ̀-Ẹrọ Frontend & Aláṣẹ UI/UX. Oníkọ́. Onífí-rán.",
      quote: "UI tó dára kì í ṣe idan. Ó kàn jẹ́ ẹgbẹẹgbẹ̀rún àtúnṣe ìdákẹ́jẹ́ẹ́, ọ̀pọ̀lọpọ̀ kọ́fíììnnì, àti ẹlẹ́rọ̀ kan tí ó bìkítà nípa àpẹẹrẹ náà tọ̀tọ̀.",
      builtWith: "A ṣètò & kọ́ pẹ̀lú ìtọ́jú. Next.js, TypeScript, Tailwind CSS, Figma.",
      rights: "Gbogbo ẹ̀tọ̀ dábàbà.",
      backToTop: "Padà sí òkè",
      quickLinks: "Àwọn Ìjápọ̀ Yara",
      connect: "Dá pọ̀",
    },
  },

  ja: {
    nav: {
      home: "ホーム",
      about: "私について",
      skills: "スキル",
      projects: "プロジェクト",
      experience: "経歴",
      openSource: "オープンソース",
      writing: "執筆",
      design: "デザイン",
      testimonials: "推薦の声",
      contact: "お問い合わせ",
      menu: "メニュー",
    },
    hero: {
      badge: "厳選された案件の依頼を受付中",
      greeting: "こんにちは、",
      name: "Abdullah Yusuf",
      akaLabel: "通称",
      brandName: "Upin",
      title: "フロントエンドエンジニア & UI/UXデザイナー",
      tagline:
        "美しくアクセシブルなインターフェースを設計・構築します。FigmaのワイヤーフレームからピクセルパーフェクトなReactまで、ユーザーが愛するプロダクトを作ります。",
      ctaPrimary: "作品を見る",
      ctaSecondary: "ターミナルを開く",
      availability: "フロントエンド & デザインの役職募集中",
      stat1Label: "フロントエンド",
      stat2Label: "デザイン",
      stat3Label: "Contributions",
      scroll: "スクロールして探検",
    },
    terminal: {
      title: "インタラクティブターミナル",
      subtitle:
        "これはポートフォリオではありません。シェルです。コマンドを入力して探検してください. 各セクションは読めるファイルです。",
      prompt: "upin@portfolio:~$",
      welcome:
        "Upinのインタラクティブポートフォリオターミナルへようこそ。「help」と入力すると使用可能なコマンドが表示されます。",
      helpLine1: "使用可能なコマンド:",
      helpLine2: "ヒント: コマンドは大文字小文字を区別しません。「whoami」から始めてみてください。",
      commands: {
        help: "このヘルプメッセージを表示",
        about: "about.mdを読む",
        skills: "skills.jsonを一覧表示",
        projects: "projects/を一覧表示",
        experience: "experience.logを表示",
        contact: "contact.vcfを印刷",
        clear: "ターミナルをクリア",
        whoami: "私は誰?",
        ls: "ディレクトリの内容を一覧表示",
        social: "ソーシャルリンクを表示",
        features: "ポートフォリオの全機能を見る",
      },
      outputs: {
        whoami:
          "Abdullah Yusuf (Upin). フロントエンドエンジニア & UI/UXデザイナー。5年以上アクセシブルなインターフェースを設計・リリース。FigmaのワイヤーフレームをピクセルパーフェクトなReactプロダクトに変換します。",
        ls: "about.md skills.json projects/ experience.log contact.vcf social.txt",
        social:
          "GitHub: github.com/mitchoder07 · LinkedIn: linkedin.com/in/mitchoder07 · X: x.com/mitchoder07 · Dribbble: dribbble.com/mitchoder07 · Figma: figma.com/@mitchoder07 · Email: olaniyiaremu2003@gmail.com",
        unknown: "コマンドが見つかりません。「help」と入力して使用可能なコマンドを確認してください。",
      },
      placeholder: "コマンドを入力してEnterを押してください...",
    },
    about: {
      badge: "私について",
      heading: "コードを書くデザイナー。デザインするエンジニア。",
      p1: "私はAbdullah Yusuf、Upinとして知られています。過去5年間、アイデアをユーザーが愛するインターフェースに変えてきたフロントエンドエンジニア兼UI/UXデザイナーです。私の仕事はデザインとコードの交点にあります。朝にFigmaでワイヤーフレームを描き、午後にReactで構築し、夕方にアニメーションを磨きます。偉大なプロダクトはデザインを理解するエンジニアとコードを理解するデザイナーから生まれると信じています。",
      p2: "私を際立たせるのは、両側を所有していることです。デザインシステムを設計し、本番で実装してきました。Rechartsを使った分析ダッシュボード、バリデーション付きの多段階フォーム、オフラインで動くPWAを構築してきました。ボタンの手触りからコンポーネントライブラリの設計まで、同じ職人技を持ち込みます。",
      p3: "出荷していない時は、学んでいます。デザインシステムとフロントエンドアーキテクチャについて書き、志ある開発者をメンターし、オープンソースに貢献しています。最高のフロントエンドエンジニアは詳細に執着すると信じています。このポートフォリオは、その執着がどのようなものかをお見せする試みです。",
      highlights: [
        { label: "フロントエンド年数", value: "5+" },
        { label: "Figmaデザイン", value: "20+" },
        { label: "構築コンポーネント", value: "50+" },
      ],
      coreTitle: "私がもたらすもの。",
      coreDesc: "デザインとエンジニアリング、一緒に届けます。",
      coreItems: [
        { title: "デザインシステム", desc: "カラートークン、タイポグラフィスケール、スペーシングシステム、本番リリース済みのコンポーネントライブラリ。" },
        { title: "フロントエンドアーキテクチャ", desc: "Next.js App Router、ルートグループ、サーバーコンポーネント、スケールするフォルダ構造。" },
        { title: "レスポンシブデザイン", desc: "全ブレークポイントで意図的に見えるモバイルファーストレイアウト、単なる積み上げではない。" },
        { title: "データ可視化", desc: "Rechartsダッシュボード、カスタムゲージ、ストーリーを語るアクセシブルなチャート。" },
        { title: "アクセシビリティ", desc: "WCAG準拠パターン、セマンティックHTML、キーボードナビ、スクリーンリーダー配慮。" },
        { title: "パフォーマンス", desc: "PWA、コード分割、画像最適化、緑のCore Web Vitals。" },
      ],
    },
    skills: {
      badge: "スキル",
      heading: "デザインとコード、エンドツーエンド。",
      subheading:
        "スタックの「側」はありません。Figmaからブラウザまで、全表面を所有しています。これが毎日使っているものです。",
      categories: {
        frontend: {
          title: "フロントエンド",
          items: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS 4",
            "Framer Motion",
            "Three.js",
            "Vite",
            "HTML5",
            "CSS3",
            "JavaScript",
          ],
        },
        design: {
          title: "デザイン",
          items: [
            "Figma",
            "デザインシステム",
            "ワイヤーフレーミング",
            "プロトタイピング",
            "カラー理論",
            "タイポグラフィ",
            "スペーシングシステム",
            "コンポーネントライブラリ",
            "アクセシビリティ",
            "レスポンシブデザイン",
          ],
        },
        state: {
          title: "状態 & データ",
          items: [
            "Zustand",
            "React Context API",
            "TanStack Query",
            "Recharts",
            "React Hook Form",
            "Zod",
          ],
        },
        components: {
          title: "コンポーネント",
          items: [
            "shadcn/ui",
            "Radix UI",
            "カスタムコンポーネント",
            "ダイアログ",
            "ドロップダウン",
            "シート",
            "アコーディオン",
            "フォーム",
          ],
        },
        tooling: {
          title: "ツール",
          items: [
            "Git",
            "GitHub Actions",
            "Vercel",
            "PWA",
            "SEO/Metadata API",
            "Print CSS",
            "ダークモード",
            "Storybook",
          ],
        },
        languages: {
          title: "プログラミング言語",
          items: [
            "TypeScript",
            "JavaScript",
            "HTML",
            "CSS",
            "Python",
            "SQL",
            "Bash",
          ],
        },
      },
    },
    projects: {
      badge: "選考作品",
      heading: "設計・構築・リリースされたプロジェクト。",
      subheading:
        "私が設計・構築したプロダクトの厳選. 教育プラットフォームからEコマース市場まで。それぞれが私に新しいことを教えてくれました。",
      viewCode: "コードを見る",
      viewLive: "ライブデモ",
      caseStudy: "ケーススタディ",
      role: "役割",
      impact: "インパクト",
      tech: "技術",
      featured: "注目",
      confidential: "機密",
      comingSoon: "近日公開",
      items: [
        {
          name: "Al-Bashir Academy LMS Portal",
          tagline: "デザインシステム、分析、PWAを備えた本番教育プラットフォーム",
          description:
            "Al-Bashir Academy向けのフル機能LMS。フロントエンド全体を構築: デザインシステム（カラートークン、タイポグラフィ、スペーシング）、コース管理、クイズビルダー、Recharts分析ダッシュボード、多段階フォーム、PWAサポート。これは機密クライアントプロジェクトです。",
          role: "フロントエンドエンジニア & UI/UXデザイナー",
          impact: "完全なデザインシステム、50以上の再利用可能コンポーネント、モバイルファーストレスポンシブ",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Zustand", "TanStack Query", "Recharts"],
          gradient: "linear-gradient(135deg, #006633 0%, #D4AF37 50%, #1a1a2e 100%)",
          confidential: true,
          liveUrl: "https://www.albashiracademy.com",
        },
        {
          name: "Rafaab",
          tagline: "AIショッピングアシスタント付きプレミアムEコマース市場",
          description:
            "JumiaとAliExpressを凌駕するために構築されたプレミアムEコマース市場。RafiというAIショッピングアシスタント、ライブカウントダウン付きフラッシュセール、ビジュアルタイムライン付きの完全な注文追跡、セラーダッシュボード、Paystack決済統合を備えています。8つの製品カテゴリーにわたる distinctive な金のアミュレットブランドアイデンティティ。",
          role: "フロントエンドエンジニア & UI/UXデザイナー",
          impact: "AIアシスタント、フラッシュセール、リアルタイム追跡、Paystack決済",
          tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion", "Paystack"],
          image: "/portfolio-images/rafaab.png",
          githubUrl: "https://github.com/mitchoder07/rafaab",
          liveUrl: "https://rafaab.vercel.app/",
        },
        {
          name: "Trivera",
          tagline: "Sanity CMSをバックエンドに使ったEコマースマーケットプレイス。バリエーション、地域別配送、Paystack決済に対応",
          description:
            "Triveraは、JumiaやKongaが商品ページをどう構築しているかを知りたくて作ったEコマースサイトです。商品、カテゴリ、出品者、レビューはすべてSanity CMSに保存されていて、Sanity Studioから新しい商品を追加するときはフィールドを埋めて公開ボタンを押すだけ。コードもデプロイも不要です。商品詳細ページは、バリエーション（色、ストレージ）、数量ステッパー、地域別の配送オプション、出品者評価、返品ポリシー、保証情報を処理します。決済はPaystack。パンくずリスト、レビュー数、割引価格、送料無料バッジ、今すぐ購入とカートに追加の分離など、商品ページを本物らしく見せる細かいディテールにこだわりました。ナイジェリアの買い物客の大半がスマホからアクセスするので、モバイルファーストで構築しています。",
          role: "フロントエンドエンジニア & UI/UXデザイナー",
          impact: "Sanity CMSバックエンド、GROQクエリ、商品バリエーション、Paystack決済、出品者プロフィール、地域別配送",
          tech: ["Next.js 16", "React 19", "TypeScript", "Sanity CMS", "Sanity Studio", "GROQ", "Tailwind CSS 4", "Paystack"],
          gradient: "linear-gradient(135deg, #db2777 0%, #f97316 50%, #1a1a2e 100%)",
          image: "/portfolio-images/trivera.png",
          githubUrl: "https://github.com/mitchoder07/trivera",
          liveUrl: "https://trivera-black.vercel.app",
        },
        {
          name: "Cybersecurity Engineer Portfolio",
          tagline: "マトリックス雨、CTFチャレンジ、ライブ脅威フィード付きのターミナル風ポートフォリオ",
          description:
            "私のサイバーセキュリティ専門知識を、純粋なハッカー美学で示すターミナル風ポートフォリオ。ライブマトリックス雨の背景、リアルタイム攻撃可視化を備えたアニメーションSVG脅威マップ、訪問者がBase64をデコードして隠されたフラグを見つけるインタラクティブなCTFチャレンジ、重大度インジケーター付きのライブCVE脅威フィード、セキュリティツールアーモナルショーケースを備えています。パスフレーズで保護されたクリアランスレベルのロックされたコンテンツ、12のサイバーセキュリティコマンドを備えたフルターミナルエミュレータ、RTLアラビア語対応の7言語国際化が含まれます。",
          role: "フロントエンドエンジニア & UI/UXデザイナー",
          impact: "マトリックス雨、CTFチャレンジ、ライブCVEフィード、12のターミナルコマンド、7言語i18n",
          tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Canvas API"],
          gradient: "linear-gradient(135deg, #0a0a0a 0%, #00ff41 50%, #1a1a2e 100%)",
          image: "/portfolio-images/cyber-portfolio.png",
          githubUrl: "https://github.com/mitchoder07/cybersecurity-portfolio",
          liveUrl: "https://cyber-portf0lio.vercel.app",
        },

        {
          name: "Baca",
          tagline: "単語ごとの分析を備えたクルアーン学習ツール",
          description:
            "単語ごとの内訳で読み、聞き、学べるクルアーン学習Webアプリ。セマンティックHTML、アクセシブルなナビゲーション、集中を尊重する読書モードで構築。モバイルファーストでレイアウトを設計。",
          role: "フロントエンドエンジニア & UI/UXデザイナー",
          impact: "単語ごとのリーダー、オーディオ再生、アクセシブルな学習フロー",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/islam-baca.png",
          githubUrl: "https://github.com/mitchoder07/baca-Al-qur-an",
          liveUrl: "https://baca-al-qur-an.vercel.app",
        },
        {
          name: "Is There Light?",
          tagline: "ナイジェリア向けのクラウドソーシング電力トラッカー、6層の嘘防止エンジン搭載",
          description:
            "ナイジェリアは不安定な電力供給に直面しています。Is There Light?は、インタラクティブなLeafletマップを通じて、ナイジェリアの60以上の地域のリアルタイム電力状況をクラウドソーシングで収集し、コンセンサスベースの更新と停電予測を提供します。6層の嘘防止インテグリティエンジンがデータの信頼性を保ちます: コンセンサス投票、信頼度加重レポート、評判スコアリング、レート制限、疑わしい報告者の自動フラグ付け、プライバシーのためのIPハッシュ化。NextAuth認証、信頼リーダーボード、3階層のStripe決済API、ソーラー・インバーター企業向けのパートナー広告掲載も含まれます。",
          role: "フロントエンドエンジニア & UI/UXデザイナー",
          impact: "60以上の地域、6層インテグリティエンジン、Stripe API階層、信頼リーダーボード",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Framer Motion", "Leaflet", "NextAuth", "Stripe"],
          gradient: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #1a1a2e 100%)",
          comingSoon: true,
        },        {
          name: "Cyber-Words Guess",
          tagline: "サイバーワード推しゲーム",
          description:
            "サイバーセキュリティ用語を中心に構築された単語推しゲーム。ゲームループ、オンスクリーンキーボード、色分けされたフィードバック状態を設計。スムーズな状態遷移を持つシングルページアプリとしてリリース。",
          role: "フロントエンドエンジニア & UI/UXデザイナー",
          impact: "ゲームループ、オンスクリーンキーボード、色分けフィードバック",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/cyber-words.jpg",
          githubUrl: "https://github.com/mitchoder07/word-guessing-game",
          liveUrl: "https://word-guessing-game-nine.vercel.app/",
        },
        {
          name: "Portfolio v1",
          tagline: "私の以前のポートフォリオ, 色を選んで、コードを解読",
          description:
            "これは今のポートフォリオの前の私の以前のポートフォリオです。訪問者が画面上に好きな色を自由に散りばめられる遊び心のあるシングルページサイトで、コードを解読してロックを解除するパスワード保護のシークレットエリアがあります。モバイルファーストで、大胆なタイポグラフィ、カラー遊び、少しのミステリーに焦点を当てて構築しました。今見ているポートフォリオに置き換えられましたが、デザインのタイムカプセルとしてまだ成立しています。",
          role: "フロントエンドエンジニア & UI/UXデザイナー",
          impact: "カラーテーマ、パスワード保護エリア、モバイルファースト、大胆なタイポグラフィ",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/figma/portfolio-1.png",
          githubUrl: "https://github.com/mitchoder07/upin-portfolio-old-",
          liveUrl: "https://upin-portfolio.vercel.app",
        },
        {
          name: "Solarin",
          tagline: "オークションカタログのように構築されたデザイナーポートフォリオ, 各プロジェクトはコレクタブルのロット",
          description:
            "自主コンセプトプロジェクト。ほとんどのデザイナーポートフォリオは似通っているので、作品をコレクタブルとして扱ったらどうなるか？Solarinがそれに答えます, 各プロジェクトが番号、エディトリアル、成果数値、スクロール時にスラムインするゴムスタンプ付きのロットとして提示される、オークションカタログのように構築されたランディングページ。3色システム（ボトルグリーン、ウォームクリーム、ブラスゴールド）にFrauncesディスプレイとIBM Plex Monoカタログボイス。すべてのモックアップ, ホテルの看板、コーヒーパッケージ、ヴァイナルスリーブ、ゴールドデビットカード, はCSSのみで構築され、どのズームでも鮮明。カウントプリローダー、キネティックヒーロー、ゴールドインクトレイルのカスタムカーソル、フルスクリーンモックアップキット。完全レスポンシブ、モーション削減対応。",
          role: "フロントエンドエンジニア & UI/UXデザイナー",
          impact: "CSSのみのモックアップ、キネティックタイポグラフィ、ゴールドトレイルカーソル、オークションUX",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solarin.png",
          githubUrl: "https://github.com/mitchoder07/solarin",
          liveUrl: "https://solarin-chi.vercel.app",
          category: "landing-page",
        },
        {
          name: "Solhem",
          tagline: "練習のように感じるヨガスタジオのランディングページ, 静かで、意図的で、穏やか",
          description:
            "Solhem（スウェーデン語で「太陽の家」）はポートランドの静かなヨガスタジオのコンセプトで、一つのルールの上に設計されています：ページは練習のように感じるべき。ヒーローの太陽は実際の4秒吸入・4秒呼出サイクルで呼吸し、吸入・呼出キャプションが同期。見出しは静かにフェードアップ。プラクティスカードはゆっくりとしたKen Burnsペースでズーム。先生の引用はホバー時に一文字ずつタイピング。週間スケジュールは行ごとに展開。サウンドデザインも控えめ, 厳密にオプトインの柔らかい歌鉢のチャイム。ウォームサンド、セージグリーン、オフホワイトのパレットにNewsreaderとKarla。すべてのシーンはCSSのみで描画。完全レスポンシブ、モーション削減対応、外部ライブラリゼロ。",
          role: "フロントエンドエンジニア & UI/UXデザイナー",
          impact: "呼吸するヒーロー、CSSシーン、タイプライター引用、依存関係ゼロ",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solhem.png",
          githubUrl: "https://github.com/mitchoder07/Solhem",
          liveUrl: "https://solhem-rho.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hale",
          tagline: "クリニックのように振る舞う家族診療所のランディングページ; 落ち着いて、誠実で、効率的",
          description:
            "Haleは小規模な家族診療所のコンセプトランディングページで、一つの観察の上に構築されています：患者は数秒でオンラインで医師を選び、ほとんどのクリニックウェブサイトは即座に患者を失います。なので、ページはそれが代表する診療所のように振る舞います。デザイン言語はクリニックから直接借用しています：ECGチャート用紙グリッド、インクネイビー、一つの信号赤、モノスペース読み取り値、人間が書く場所の手書き。ヒーローは永遠にスキャンするECGライン付きのライブバイタルストリップで終わります。ナビゲーションは各セクションを通過すると赤く塗りつぶされるチャート仕切りタブのように機能し、受診ステップは読むと自動的にチェックボックスで完了します。中心はケアメニュー：各受診には名前、所要時間、固定の全込み価格、内容の展開可能なリストがあり、ワンタップ予約で予約フォームに事前入力されます。FAQは受付の電話を詰まらせる質問を吸収し、緊急ストリップは911通話を適切な場所に保ちます。4つの純CSSモックアッププレートが同梱。ライブラリ不要、完全レスポンシブ、モーション削減対応。",
          role: "フロントエンドエンジニア & UI/UXデザイナー",
          impact: "ECGヒーローアニメーション、チャートタブナビ、ケアメニュー予約機能、CSSモックアップ、ライブラリ不要",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hale.png",
          githubUrl: "https://github.com/mitchoder07/Hale",
          liveUrl: "https://hale-gamma.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hire Ground",
          tagline: "作る人のための求人新聞; 人間確認済み、給与公開、データ転売なし",
          description:
            "Hire Groundは求人ボードのコンセプトランディングページで、一つの約束に基づいています：すべての求人は人間が確認し、すべての給与は見える場所に印刷され、すべての応募はデータ転売市場ではなく実際の採用担当者に行きます。ページは新聞の求人広告セクションのように読めます; クリーム色の紙にインク、等幅フォントの価格タグ、スクロール時にスラムインする承認スタンプ。ヒーローは太い見出しと確認済みポジションのライブカウンターでトーンを設定。求人カードは編集切り抜きとして配置され、給与が前面中央、一行サマリー、採用担当者への直接応募ボタン付き。FAQは求職者が実際に聞く質問を処理し、信頼ストリップが確認プロセスをステップバイステップで分解。純粋なHTML、CSS、JavaScriptで構築; フレームワーク不要、ライブラリ不要、完全レスポンシブ。",
          role: "フロントエンドエンジニア & UI/UXデザイナー",
          impact: "新聞求人美学、確認済み求人カウンター、給与先行カード、直接応募フロー、ライブラリ不要",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hireground.png",
          githubUrl: "https://github.com/mitchoder07/hireGround",
          liveUrl: "https://hireground.vercel.app",
          category: "landing-page",
        },
        {
          name: "Ballykay Ventures",
          tagline: "カドゥナの実際の養鶏場、WhatsAppファースト販売と完全ブランドアイデンティティのコンバージョンランディングページ",
          description:
            "Ballykay Venturesはナイジェリアのカドゥナにある実際の養鶏場で、これが彼らの完全なデジタルプレゼンスです。コンバージョン重視のランディングページと完全な鶏のロゴアイデンティティを組み合わせています。鶏の価格は毎週変わるため、すべての製品は事前入力されたWhatsAppチャットに誘導され、サイトは静的な価格タグではなく会話を通じて販売します。実際の写真、実際の鳥の動画、実際の数字、仲介者なし。ページはモバイルデータで高速読み込みするよう設計され、製品名が事前入力されたWhatsAppチャットへ訪問者を直接導き、好奇心を農場との直接会話に変換します。これはクライアントプロジェクトです。リポジトリは非公開です。",
          role: "フロントエンドエンジニア & UI/UXデザイナー",
          impact: "WhatsAppファーストコンバージョンフロー、鶏ロゴアイデンティティ、実際の農場メディア、モバイルデータ最適化、クライアントワーク",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/ballykay.png",
          liveUrl: "https://ballykay.vercel.app",
          confidential: true,
          category: "landing-page",
        },
        {
          name: "FLUX: Secure Crypto Wallet",
          tagline: "西アフリカ向けモバイルファーストの暗号ウォレット。ステーブルコイン、国境を越える送金、トークンスワップ、ナイラ入金に対応",
          description:
            "Fluxは西アフリカの日常のお金のために私が設計・構築した、モバイルファーストの暗号ウォレットです。ユーザーはステーブルコインを保有し、国境を越えて送金し、トークン間でスワップし、ナイラで暗号通貨を購入できます。すべてがCoinbase、Binance、Trust Walletの明確さをモデルにした、ひとつのダークで落ち着いたインターフェースの中にあります。プロジェクトは完全なプロダクトサイクルを網羅しています: リサーチの枠組み、ユーザーフロー、20枚の高解像度Figmaスクリーン、そしてNext.jsのライブビルド。私は3つの現実のペインポイントをデザインの課題として扱いました: 誤ったネットワークへの送金（ネットワーク選択はすべての送受信で明示的になりました）、長いKYCの離脱（明確な成功フィードバックを持つひとつのプログレッシブフォームとして再設計）、手数料を隠すスワップフロー（スワップ画面はコミットする前にレート、手数料、価格インパクトを表示します）。17のルート、スワップ、送金、購入、ステーキングの後に即座に更新されるZustandステート、2FAとトランザクションPINを備えたセキュリティセンター、そしてフィンテックの求職応募のために構築した専用のケーススタディルート。",
          role: "プロダクトデザイナー & フロントエンドデベロッパー",
          impact: "20のFigmaスクリーン、17のNext.jsルート、送金、受取、スワップ、購入、ステーキング、2FA、トランザクションPIN、ライブケーススタディルート",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Zustand", "Recharts", "Figma"],
          gradient: "linear-gradient(135deg, #0B0F1A 0%, #7C3AED 50%, #10B981 100%)",
          image: "/portfolio-images/flux.png",
          githubUrl: "https://github.com/mitchoder07/flux",
          liveUrl: "https://flux-crypto.vercel.app",
          category: "web-app",
        },

      ],
    },
    experience: {
      badge: "経歴",
      heading: "設計・構築・リードの5年間。",
      subheading:
        "フリーランスの案件からNYSCサービスまで。各役割が職務の異なる側面を教えてくれました。",
      items: [
        {
          role: "フリーランスフロントエンドエンジニア",
          company: "自営",
          period: "2024 - 現在",
          description:
            "Next.js、TypeScript、Tailwindで本番Webアプリを構築。Al-Bashir Academyのフロントエンドをリード。",
          achievements: [
            "完全なデザインシステムとPWAでAl-Bashir Academy LMSをリリース",
            "クライアントプロジェクトで再利用される50以上のコンポーネントを構築",
          ],
        },
        {
          role: "フリーランスUI/UXデザイナー",
          company: "自営",
          period: "2023 - 現在",
          description:
            "Figmaでデジタルプロダクトを設計。デザインシステム、ワイヤーフレーム、プロトタイプ。",
          achievements: [
            "フィンテック、Eコマース、教育で20以上のFigmaデザインを納品",
            "カラー、タイポグラフィ、スペーシングトークンで再利用可能なデザインシステムを構築",
            "主要なプロダクト意思決定を導くユーザビリティテストを実施",
          ],
        },
        {
          role: "ITサポート & フロントエンド開発者",
          company: "FUHSI (NYSC)",
          period: "2025",
          description:
            "Federal University of Health Sciences, IlaでのITサポート。社内ツールを構築しスタッフをサポート。",
          achievements: [
            "スタッフと学生のヘルプデスクチケットを解決",
            "入試ワークフロー用の小さな社内Webツールを構築",
            "チーム向けにIT手順を文書化",
          ],
        },
        {
          role: "フロントエンドエンジニアリングの旅",
          company: "独学",
          period: "2021 - 2023",
          description:
            "HTML、CSS、JavaScriptの学習を開始。個人プロジェクトを構築し、ReactとNext.jsに成長。",
          achievements: [
            "BacaとHire Groundを含む個人プロジェクトをリリース",
            "実際の構築を通じてReact、TypeScript、Tailwindを学習",
            "小さなオープンソースリポジトリに貢献",
          ],
        },
        {
          role: "AIインターン",
          company: "AI4FS, Summit University",
          period: "2023",
          description:
            "AI for Females in STEMインターンシップ。AIの基礎を探求し、小さなプロジェクトに適用。",
          achievements: [
            "メンターシップ付きの応用AIカリキュラムを完了",
            "Pythonで小さなMLデモを構築",
            "コホートに最終プロジェクトを発表",
          ],
        },
        {
          role: "サイバーセキュリティ学士",
          company: "Alhikmah University, Ilorin",
          period: "2020 - 2024",
          description:
            "ネットワークセキュリティ、暗号学、デジタルフォレンジクス、セキュアソフトウェア開発を網羅する4年制サイバーセキュリティ学位。ペネトレーションテスト、脆弱性評価、セキュリティ運用の実践的経験を積んで卒業。",
          achievements: [
            "サイバーセキュリティ学位を取得",
            "ネットワークセキュリティとデジタルフォレンジクスを専攻",
            "暗号化ツールやCTFチャレンジなどセキュリティ特化プロジェクトを構築",
          ],
        },

      ],
    },
    openSource: {
      badge: "オープンソース",
      heading: "職人技に還元する。",
      subheading:
        "オープンソースは業界がレベルアップする方法です。私は貢献し、メンテナンスし、ドキュメントを書きます. 最初に私のために誰かがやってくれたからです。",
      reposLabel: "公開リポジトリ",
      starsLabel: "GitHubスター",
      contribsLabel: "年間貢献",
      repos: [
        {
          name: "rafaab",
          description: "AIショッピングアシスタント付きプレミアムEコマース市場。Paystack、フラッシュセール、リアルタイム追跡。",
          language: "TypeScript",
          stars: "1",
        },
        {
          name: "baca-Al-qur-an",
          description: "単語ごとの分析とアクセシブルな読書モードを備えたクルアーン学習Webアプリ。",
          language: "JavaScript",
          stars: "1",
        },
        {
          name: "word-guessing-game",
          description: "Cybersecurity word-guessing game with color-coded feedback and on-screen keyboard.",
          language: "JavaScript",
          stars: "0",
        },
        {
          name: "trivera",
          description: "Sanity-powered e-commerce marketplace with variants, location-based delivery, and Paystack checkout.",
          language: "TypeScript",
          stars: "0",
        },
      ],
      viewGithub: "GitHubプロフィールを見る",
    },
    writing: {
      badge: "デザイン",
      heading: "デザインファイルからのケーススタディ。",
      subheading:
        "厳選されたデザイン作品、プロセスノート、Figmaから本番までのUI探索。",
      readMore: "ケーススタディを見る",
      articles: [
        {
          title: "Rafaab: プレミアムECの再構築",
          excerpt:
            "金色のアミュレットブランドアイデンティティとAIショッピングの融合。ライブカウントダウン付きフラッシュセール、視覚的注文追跡、セラーダッシュボード。",
          date: "2026-06-10",
          readTime: "Figmaケーススタディ",
          tag: "EC",
        },
        {
          title: "Al-Bashir Academy LMS: 教育プラットフォームのデザインシステム",
          excerpt:
            "カラートークンから本番ダッシュボードまで。緑と金のブランディング、分析ダッシュボード、PWA対応モバイルフローを備えた大学LMSの完全なデザインシステム。",
          date: "2026-04-15",
          readTime: "Figmaケーススタディ",
          tag: "デザインシステム",
        },
        {
          title: "Flyers: 高インパクトのプロモーションデザイン",
          excerpt:
            "大胆なタイポグラフィ、鮮やかな色のブロック、印刷対応レイアウト。2秒以内に注目を集めるプロモーションフライヤーシリーズ。",
          date: "2026-02-20",
          readTime: "Figmaケーススタディ",
          tag: "グラフィックデザイン",
        },
        {
          title: "Portfolio v1: 色を選んで、コードを解読",
          excerpt:
            "この旧ポートフォリオでは、画面に好きな色を自由に散りばめられます。",
          date: "2026-01-05",
          readTime: "Figmaケーススタディ",
          tag: "Webデザイン",
        },
        {
          title: "ランディングページ：Solarin、Solhem & Hale",
          excerpt:
            "3つのコンセプトランディングページ、3つの全く異なるデザイン言語。Solarinは作品をオークションカタログの美学でコレクタブルとして扱います。Solhemはヨガの練習のように呼吸します。Haleは家族診療所のように振る舞います。3つすべてに純CSSモックアップ、ライブラリ不要、完全レスポンシブレイアウトが同梱されています。",
          date: "2026-09-05",
          readTime: "Figma Case Study",
          tag: "ランディングページデザイン",
        },
        {
          title: "FLUX：セキュア暗号ウォレットのケーススタディ",
          excerpt:
            "西アフリカ向けのモバイルファースト暗号ウォレット。オンボーディング、KYC、送金、受取、スワップ、購入、ステーキング、市場、セキュリティセンターを網羅する20枚の高解像度Figmaスクリーン。Next.js 16、TypeScript、Zustand、Rechartsでライブ構築。ケーススタディは問題、リサーチ、ユーザーフロー、最終的なデザイン決定を順を追って説明します。",
          date: "2026-12-09",
          readTime: "Figma Case Study",
          tag: "フィンテックデザイン",
        },
      ],
    },
    testimonials: {
      badge: "推薦の声",
      heading: "一緒に働いた人々の言葉。",
      subheading:
        "証拠。それらのないポートフォリオは、ドメイン名を持つレジュメに過ぎません。",
      items: [
      ],
    },
    contact: {
      badge: "お問い合わせ",
      heading: "出荷する価値のあるものを一緒に作りましょう。",
      subheading:
        "現在、フロントエンドエンジニアリングの役職、UI/UXデザイン契約、厳選されたプロジェクトワークにオープンです。何を構築しているか教えてください。",
      nameLabel: "お名前",
      emailLabel: "メールアドレス",
      messageLabel: "メッセージ",
      namePlaceholder: "お名前",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "プロジェクト、ポジション、アイデアについて教えてください...",
      send: "メッセージを送信",
      sending: "送信中...",
      success: "メッセージが送信されました。48時間以内に返信します。",
      orText: "または",
      emailMe: "直接メールする",
      bookCall: "30分の初回通話を予約",
      downloadResume: "履歴書をダウンロード",
      followTitle: "他の場所で見つけてください",
    },
    footer: {
      tagline: "フロントエンドエンジニア & UI/UXデザイナー。ビルダー。シッパー。",
      quote: "優れたUIは魔法じゃない。ただ、千回の静かな試行錯誤と、大量のカフェイン、そしてデザインを本気で気にかける開発者がいるだけだ。",
      builtWith: "丁寧に設計・構築。Next.js、TypeScript、Tailwind CSS、Figma。",
      rights: "全著作権所有。",
      backToTop: "トップに戻る",
      quickLinks: "クイックリンク",
      connect: "つながる",
    },
  },

  ar: {
    nav: {
      home: "الرئيسية",
      about: "نبذة",
      skills: "المهارات",
      projects: "المشاريع",
      experience: "الخبرة",
      openSource: "المصدر المفتوح",
      writing: "الكتابة",
      design: "التصميم",
      testimonials: "التوصيات",
      contact: "تواصل",
      menu: "القائمة",
    },
    hero: {
      badge: "متاح لمشاريع مختارة",
      greeting: "مرحباً، أنا",
      name: "عبد الله يوسف",
      akaLabel: "المعروف بـ",
      brandName: "Upin",
      title: "مهندس واجهات أمامية & مصمم UI/UX",
      tagline:
        "أصمم وأبني واجهات جميلة يسهل الوصول إليها. من مخططات Figma إلى React بدقة البكسل، أصنع منتجات يحبها المستخدمون.",
      ctaPrimary: "شاهد أعمالي",
      ctaSecondary: "افتح الطرفية",
      availability: "منفتح على أدوار الواجهة الأمامية والتصميم",
      stat1Label: "الواجهة الأمامية",
      stat2Label: "التصاميم",
      stat3Label: "المساهمات",
      scroll: "مرر للاستكشاف",
    },
    terminal: {
      title: "طرفية تفاعلية",
      subtitle:
        "هذه ليست معرض أعمال. إنها صدفة. اكتب أمراً واستكشف. كل قسم هو ملف يمكنك قراءته.",
      prompt: "upin@portfolio:~$",
      welcome:
        "مرحباً بك في طرفية معرض Upin التفاعلي. اكتب 'help' لرؤية الأوامر المتاحة.",
      helpLine1: "الأوامر المتاحة:",
      helpLine2: "نصيحة: الأوامر غير حساسة لحالة الأحرف. جرب 'whoami' للبدء.",
      commands: {
        help: "اعرض رسالة المساعدة هذه",
        about: "اقرأ about.md",
        skills: "اعرض skills.json",
        projects: "اعرض projects/",
        experience: "اعرض experience.log",
        contact: "اطبع contact.vcf",
        clear: "امسح الطرفية",
        whoami: "من أنا؟",
        ls: "اعرض محتويات الدليل",
        social: "اعرض روابط التواصل",
        features: "استكشف كل ميزة في معرض الأعمال",
      },
      outputs: {
        whoami:
          "عبد الله يوسف (Upin). مهندس واجهات أمامية & مصمم UI/UX بخبرة 5+ سنوات في تصميم وتسليم واجهات يسهل الوصول إليها. أحول مخططات Figma إلى منتجات React بدقة البكسل.",
        ls: "about.md skills.json projects/ experience.log contact.vcf social.txt",
        social:
          "GitHub: github.com/mitchoder07 · LinkedIn: linkedin.com/in/mitchoder07 · X: x.com/mitchoder07 · Dribbble: dribbble.com/mitchoder07 · Figma: figma.com/@mitchoder07 · Email: olaniyiaremu2003@gmail.com",
        unknown: "الأمر غير موجود. اكتب 'help' للأوامر المتاحة.",
      },
      placeholder: "اكتب أمراً واضغط Enter...",
    },
    about: {
      badge: "نبذة",
      heading: "مصمم يكتب الكود. مهندس يصمم.",
      p1: "أنا عبد الله يوسف (Upin). مهندس واجهات أمامية ومصمم UI/UX قضى السنوات الخمس الماضية في تحويل الأفكار إلى واجهات يحبها المستخدمون. عملي يعيش عند تقاطع التصميم والكود: أرسم المخططات في Figma في الصباح، أبنيها في React بعد الظهر، وأصقل الحركات في المساء. أؤمن أن المنتجات العظيمة تأتي من مهندسين يفهمون التصميم ومصممين يفهمون الكود.",
      p2: "ما يميزني هو أنني أمتلك الجانبين. لقد صممت أنظمة تصميم ونفذتها في الإنتاج. بنيت لوحات تحليلات بـ Recharts، نماذج متعددة الخطوات مع التحقق، وتطبيقات PWA تعمل دون اتصال. سواء كان الأمر جعل زر يشعر بالصحة أو تصميم مكتبة مكونات، أجلب نفس الحرفية.",
      p3: "عندما لا أكون أطلق المنتجات، أكون أتعلم. أكتب عن أنظمة التصميم ومعمارية الواجهة الأمامية، أرشد المطورين الطموحين، وأساهم في المصدر المفتوح. أؤمن أن أفضل مهندسي الواجهة الأمامية مهووسون بالتفاصيل. هذا المعرض هو محاولتي لإظهار كيف يبدو هذا الهوس.",
      highlights: [
        { label: "سنوات الواجهة الأمامية", value: "5+" },
        { label: "تصاميم Figma", value: "20+" },
        { label: "مكونات مبنية", value: "50+" },
      ],
      coreTitle: "ما أقدمه.",
      coreDesc: "التصميم والهندسة، مسلّمة معاً.",
      coreItems: [
        { title: "أنظمة التصميم", desc: "رموز الألوان، مقاييس الطباعة، أنظمة المسافات، ومكتبات المكونات المُسلّمة للإنتاج." },
        { title: "معمارية الواجهة الأمامية", desc: "Next.js App Router، مجموعات المسارات، مكونات الخادم، وهياكل مجلدات تتوسع." },
        { title: "التصميم المتجاوب", desc: "تخطيطات mobile-first تبدو مقصودة عند كل نقطة توقف، وليست مجرد مكدسة." },
        { title: "تصور البيانات", desc: "لوحات Recharts، مقاييس مخصصة، ورسوم بيانية يسهل الوصول إليها تروي قصة." },
        { title: "إمكانية الوصول", desc: "أنماط متوافقة مع WCAG، HTML دلالي، تنقل بلوحة المفاتيح، وعناية بقارئ الشاشة." },
        { title: "الأداء", desc: "PWA، تقسيم الكود، تحسين الصور، ومؤشرات Core Web Vitals في الأخضر." },
      ],
    },
    skills: {
      badge: "المهارات",
      heading: "التصميم والكود، من البداية للنهاية.",
      subheading:
        "ليس لدي 'جانب' من المكدس. أمتلك السطح كله، من Figma إلى المتصفح. هذا ما أستخدمه يومياً.",
      categories: {
        frontend: {
          title: "الواجهة الأمامية",
          items: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS 4",
            "Framer Motion",
            "Three.js",
            "Vite",
            "HTML5",
            "CSS3",
            "JavaScript",
          ],
        },
        design: {
          title: "التصميم",
          items: [
            "Figma",
            "أنظمة التصميم",
            "المخططات السلكية",
            "النماذج الأولية",
            "نظرية الألوان",
            "الطباعة",
            "أنظمة المسافات",
            "مكتبات المكونات",
            "إمكانية الوصول",
            "التصميم المتجاوب",
          ],
        },
        state: {
          title: "الحالة والبيانات",
          items: [
            "Zustand",
            "React Context API",
            "TanStack Query",
            "Recharts",
            "React Hook Form",
            "Zod",
          ],
        },
        components: {
          title: "المكونات",
          items: [
            "shadcn/ui",
            "Radix UI",
            "مكونات مخصصة",
            "حوارات",
            "قوائم منسدلة",
            "أوراق",
            "أكورديون",
            "نماذج",
          ],
        },
        tooling: {
          title: "الأدوات",
          items: [
            "Git",
            "GitHub Actions",
            "Vercel",
            "PWA",
            "SEO/Metadata API",
            "Print CSS",
            "الوضع الداكن",
            "Storybook",
          ],
        },
        languages: {
          title: "لغات البرمجة",
          items: [
            "TypeScript",
            "JavaScript",
            "HTML",
            "CSS",
            "Python",
            "SQL",
            "Bash",
          ],
        },
      },
    },
    projects: {
      badge: "أعمال مختارة",
      heading: "مشاريع صُممت، بُنيت، وأُطلقت.",
      subheading:
        "مجموعة منتقاة من المنتجات التي صممتها وبنيتها. من منصات التعليم إلى أسواق التجارة الإلكترونية. كل واحد علّمني شيئاً جديداً.",
      viewCode: "عرض الكود",
      viewLive: "عرض مباشر",
      caseStudy: "دراسة حالة",
      role: "الدور",
      impact: "الأثر",
      tech: "التقنيات",
      featured: "مميز",
      confidential: "سري",
      comingSoon: "قريباً",
      items: [
        {
          name: "Al-Bashir Academy LMS Portal",
          tagline: "منصة تعليم إنتاجية مع نظام تصميم وتحليلات وPWA",
          description:
            "نظام إدارة تعلم كامل الميزات لأكاديمية Al-Bashir Academy. بنيت الواجهة الأمامية بالكامل: نظام تصميم (رموز الألوان، الطباعة، المسافات)، إدارة المقررات، منشئ الاختبارات، لوحات التحليلات مع Recharts، نماذج متعددة الخطوات، ودعم PWA. هذا مشروع عميل سري.",
          role: "مهندس واجهات أمامية & مصمم UI/UX",
          impact: "نظام تصميم كامل، 50+ مكون قابل لإعادة الاستخدام، تصميم متجاوب mobile-first",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Zustand", "TanStack Query", "Recharts"],
          gradient: "linear-gradient(135deg, #006633 0%, #D4AF37 50%, #1a1a2e 100%)",
          confidential: true,
          liveUrl: "https://www.albashiracademy.com",
        },
        {
          name: "Rafaab",
          tagline: "سوق تجارة إلكترونية فاخرة مع مساعد تسوق AI",
          description:
            "سوق تجارة إلكترونية فاخرة بُني ليتفوق على Jumia و AliExpress. يتميز بمساعد تسوق AI يسمى Rafi، مبيعات سريعة مع عد تنازلي مباشر، تتبع طلبات كامل مع خطوط زمنية مرئية، لوحة تحكم للبائعين، وتكامل دفع Paystack. هوية علامة تميمة ذهبية مميزة عبر 8 فئات منتجات.",
          role: "مهندس واجهات أمامية & مصمم UI/UX",
          impact: "مساعد AI، مبيعات سريعة، تتبع فوري، مدفوعات Paystack",
          tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion", "Paystack"],
          image: "/portfolio-images/rafaab.png",
          githubUrl: "https://github.com/mitchoder07/rafaab",
          liveUrl: "https://rafaab.vercel.app/",
        },
        {
          name: "Trivera",
          tagline: "سوق إلكتروني مدعوم بـ Sanity CMS مع خيارات المنتجات، التوصيل حسب الموقع، ودفع Paystack",
          description:
            "بنيت Trivera لأفهم كيف تنظم Jumia و Konga صفحات منتجاتها. السوق بالكامل يعمل على Sanity CMS، لذا إضافة منتج جديد تعني فتح Sanity Studio، تعبئة الحقول، والضغط على publish. لا كود، لا نشر. صفحة تفاصيل المنتج تتعامل مع الخيارات (اللون، السعة)، عداد الكمية، خيارات التوصيل حسب الموقع، تقييمات البائع، سياسات الإرجاع، ومعلومات الضمان. Paystack يتكفل بالدفع. ركزت على التفاصيل الصغيرة التي تجعل صفحات المنتجات تبدو حقيقية: فتات الخبز، عدد المراجعات، الأسعار المشطوبة، شارات الشحن المجاني، والفصل بين الشراء الآن وإضافة إلى السلة. بنيته للجوال أولاً لأن معظم المتسوقين النيجيريين يتصفحون هذه المواقع من هواتفهم.",
          role: "مهندس الواجهة الأمامية & مصمم UI/UX",
          impact: "خلفية Sanity CMS، استعلامات GROQ، خيارات المنتجات، دفع Paystack، ملفات البائعين، التوصيل حسب الموقع",
          tech: ["Next.js 16", "React 19", "TypeScript", "Sanity CMS", "Sanity Studio", "GROQ", "Tailwind CSS 4", "Paystack"],
          gradient: "linear-gradient(135deg, #db2777 0%, #f97316 50%, #1a1a2e 100%)",
          image: "/portfolio-images/trivera.png",
          githubUrl: "https://github.com/mitchoder07/trivera",
          liveUrl: "https://trivera-black.vercel.app",
        },
        {
          name: "Cybersecurity Engineer Portfolio",
          tagline: "معرض أعمال بأسلوب الطرفية مع مطر المصفوفة، تحدي CTF، ونبذ التهديدات المباشرة",
          description:
            "معرض أعمال بأسلوب الطرفية يعرض خبرتي في الأمن السيبراني بجماليات هاكر نقية. يتميز بخلفية مطر مصفوفة مباشرة، خريطة تهديدات SVG متحركة مع تصور هجمات في الوقت الفعلي، تحدي CTF تفاعلي حيث يفك الزوار تشفير Base64 للعثور على علم مخفي، نبذ تهديدات CVE مباشرة مع مؤشرات الخطورة، وعرض ترسانة أدوات الأمان. يشمل محتوى مقفل بمستويات تخليص محمية بكلمة مرور، محاكي طرفية كامل بـ 12 أمر أمن سيبراني، وتدويل بـ 7 لغات مع دعم RTL للعربية.",
          role: "مهندس واجهات أمامية & مصمم UI/UX",
          impact: "مطر المصفوفة، تحدي CTF، نبذ CVE، 12 أمر طرفية، 7 لغات",
          tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Canvas API"],
          gradient: "linear-gradient(135deg, #0a0a0a 0%, #00ff41 50%, #1a1a2e 100%)",
          image: "/portfolio-images/cyber-portfolio.png",
          githubUrl: "https://github.com/mitchoder07/cybersecurity-portfolio",
          liveUrl: "https://cyber-portf0lio.vercel.app",
        },

        {
          name: "Baca",
          tagline: "أداة دراسة القرآن مع تحليل كلمة بكلمة",
          description:
            "تطبيق ويب لدراسة القرآن يتيح للمستخدمين القراءة والاستماع والتعلم مع تفكيك كلمة بكلمة. بُني بـ HTML دلالي، تنقل يسهل الوصول إليه، ووضع قراءة يحترم التركيز. صُمم التخطيط mobile-first.",
          role: "مهندس واجهات أمامية & مصمم UI/UX",
          impact: "قارئ كلمة بكلمة، تشغيل صوتي، تدفق دراسة يسهل الوصول إليه",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/islam-baca.png",
          githubUrl: "https://github.com/mitchoder07/baca-Al-qur-an",
          liveUrl: "https://baca-al-qur-an.vercel.app",
        },
        {
          name: "Is There Light?",
          tagline: "متتبع كهرباء مصدره الجمهور لنيجيريا بمحرك نزاهة مضاد للكذب من ست طبقات",
          description:
            "تواجه نيجيريا إمدادات كهربائية متقطعة. Is There Light? يتيح للمستخدمين المساهمة في حالة الكهرباء في الوقت الفعلي عبر أكثر من 60 حياً نيجيرياً عبر خريطة Leaflet تفاعلية، مع تحديثات قائمة على الإجماع والتنبؤ بانقطاعات الكهرباء. محرك نزاهة مضاد للكذب من ست طبقات يحافظ على صدق البيانات: تصويت الإجماع، تقارير مرجحة بالثقة، تسجيل السمعة، تحديد المعدل، وضع علامات تلقائية على المراسلين المشبوهين، وتشفير IP للخصوصية. يشمل أيضاً مصادقة NextAuth، لوحة صدارة الثقة، واجهة برمجة API مدفوعة من Stripe بـ 3 مستويات، وإعلانات شركاء لشركات الطاقة الشمسية والإنفرتر.",
          role: "مهندس واجهات أمامية & مصمم UI/UX",
          impact: "60+ حياً، محرك نزاهة 6 طبقات، مستويات API Stripe، لوحة صدارة الثقة",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Framer Motion", "Leaflet", "NextAuth", "Stripe"],
          gradient: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #1a1a2e 100%)",
          comingSoon: true,
        },        {
          name: "Cyber-Words Guess",
          tagline: "لعبة تخمين كلمة الأمن السيبراني",
          description:
            "لعبة تخمين كلمات بُنيت حول مصطلحات الأمن السيبراني. صُمم حلقة اللعبة، لوحة المفاتيح على الشاشة، وحالات التغذية الراجعة المرمزة بالألوان. أُطلقت كتطبيق صفحة واحدة مع انتقالات حالة سلسة.",
          role: "مهندس واجهات أمامية & مصمم UI/UX",
          impact: "حلقة اللعبة، لوحة مفاتيح على الشاشة، تغذية راجعة ملونة",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/cyber-words.jpg",
          githubUrl: "https://github.com/mitchoder07/word-guessing-game",
          liveUrl: "https://word-guessing-game-nine.vercel.app/",
        },
        {
          name: "Portfolio v1",
          tagline: "معرضي السابق, اختر لوناً، فك الرمز",
          description:
            "هذا كان معرضي السابق قبل هذا الحالي. موقع من صفحة واحدة مرح يتيح للزوار رش أي لون يحبونه عبر الشاشة، مع منطقة سرية محمية بكلمة مرور تفتحها بفك رمز. بُني للموبايل أولاً مع التركيز على الطباعة الجريئة، اللعب بالألوان، ولمسة من الغموض. استُبدل بالمعرض الذي تنظر إليه الآن، لكنه لا يزال يقف كبسولة زمنية للتصميم.",
          role: "مهندس واجهات أمامية & مصمم UI/UX",
          impact: "سمات الألوان، منطقة سرية محمية، موبايل أولاً، طباعة جريئة",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/figma/portfolio-1.png",
          githubUrl: "https://github.com/mitchoder07/upin-portfolio-old-",
          liveUrl: "https://upin-portfolio.vercel.app",
        },
        {
          name: "Solarin",
          tagline: "معرض أعمال مصمم مبني ككتالوج مزاد, كل مشروع هو قطعة قابلة للتحصيل",
          description:
            "مشروع مفهوم ذاتي. معظم معارض المصممين تبدو متشابهة، فكيف سيبدو واحد إذا عامل العمل كقطع قابلة للتحصيل؟ سولارين يجيب, صفحة هبوط مبنية ككتالوج مزاد حيث يُعرض كل مشروع كقطعة برقم وكتابة تحريرية ورقم نتيجة وختم مطاطي يضرب عند التمرير. نظام ثلاثي الألوان (أخضر داكن، كريم دافئ، ذهبي نحاسي) مع خط Fraunces للعرض وIBM Plex Mono لصوت الكتالوج. كل نموذج, لافتات الفندق، تغليف القهوة، أغلفة الفينيل، بطاقة ذهبية, مبني بالكامل في CSS ليبقى حادًا عند أي تكبير. التفاعل يشمل عداد تحميل، طباعة حركية، مؤشر مخصص بمسار حبر ذهبي، وعرض شاشة كاملة. متجاوب بالكامل وداعم لتقليل الحركة.",
          role: "مهندس واجهات أمامية & مصمم UI/UX",
          impact: "نماذج CSS فقط، طباعة حركية، مؤشر مخصص بمسار ذهبي، تجربة كتالوج مزاد",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solarin.png",
          githubUrl: "https://github.com/mitchoder07/solarin",
          liveUrl: "https://solarin-chi.vercel.app",
          category: "landing-page",
        },
        {
          name: "Solhem",
          tagline: "صفحة هبوط لاستوديو يوغا تشعر كالممارسة, هادئة، مقصودة، وصامتة",
          description:
            "سولهيم (بالسويدية تعني 'بيت الشمس') مفهوم لاستوديو يوغا هادئ في بورتلاند، مصمم حول قاعدة واحدة: يجب أن تشعر الصفحة كالممارسة. شمس البطل تتنفس بدورة حقيقية أربع ثوانٍ شهيق، أربع ثوانٍ زفير، مع تعليقات شهيق وزفير متزامنة. العناوين تظهر بنعومة. بطاقات الممارسة تتكبر بوتيرة كين بيرنس البطيئة. اقتباسات المعلمين تطبع نفسها حرفًا بحرف عند التحويم. الجدول الأسبوعي يتوسع صفًا بصف. حتى تصميم الصوت مهذب, رنين وعاء غنائي ناعم، اختياري فقط. لوحة رمل دافئ، أخضر مريمية، وأبيض ناصع مع Newsreader وKarla. كل مشهد مرسوم بـ CSS نقي. متجاوب بالكامل، داعم لتقليل الحركة، بدون مكتبات خارجية.",
          role: "مهندس واجهات أمامية & مصمم UI/UX",
          impact: "بطل يتنفس، مشاهد CSS، اقتباسات آلية، بدون اعتماديات",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solhem.png",
          githubUrl: "https://github.com/mitchoder07/Solhem",
          liveUrl: "https://solhem-rho.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hale",
          tagline: "صفحة هبوط لعيادة عائلية تتصرف كالعيادة; هادئة وصادقة وفعالة",
          description:
            "هيل صفحة هبوط مفهومية لعيادة عائلية صغيرة، مبنية على ملاحظة واحدة: المرضى يختارون الأطباء عبر الإنترنت في ثوانٍ، ومعظم مواقع العيادات تفقدهم فورًا. لذا تتصرف الصفحة مثل الممارسة التي تمثلها. لغة التصميم تقترض مباشرة من العيادة: شبكة ورق رسم تخطيط القلب ECG، كحلي داكن، أحمر إشارة واحد، قراءات أحادية المسافة، وكتابة يدوية حيث يكتب الإنسان. ينتهي البطل بشريط علامات حيوية مباشر مع خط ECG يمسح للأبد. يعمل التنقل مثل علامات تبويب تقسيم الرسم التي تمتلئ بالأحمر عند المرور بكل قسم، وخطوات الزيارة تكتمل ذاتيًا بمربعات اختيار أثناء قراءتها. القطعة المركزية هي قائمة الرعاية: لكل زيارة اسم ومدة وسعر شامل ثابت وقائمة قابلة للتوسيع لما هو متضمن، مع حجز بنقرة واحدة يملأ نموذج الموعد مسبقًا. يمتص الأسئلة الشائعة الأسئلة التي تعيق هاتف الاستقبال، ويحتفظ شريط الطوارئ بمكالمات 911 في مكانها. أربع لوحات نموذج CSS نقية تأتي معها. بدون مكتبات، متجاوب بالكامل، داعم لتقليل الحركة.",
          role: "مهندس واجهات أمامية & مصمم UI/UX",
          impact: "رسوم بطل ECG، تنقل تبويب الرسم، قائمة الرعاية مع حجز، ألواح CSS، بدون مكتبات",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hale.png",
          githubUrl: "https://github.com/mitchoder07/Hale",
          liveUrl: "https://hale-gamma.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hire Ground",
          tagline: "صحيفة وظائف لمن يبنون الأشياء; إعلانات موثقة، رواتب ظاهرة، بلا بيع بيانات",
          description:
            "هاير جراوند صفحة هبوط مفهومية للوحة وظائف بوعد بسيط: كل إعلان موثق من قبل إنسان، كل راتب مطبوع حيث تراه، وكل طلب يذهب إلى مسؤول توظيف حقيقي وليس إلى سوق إعادة بيع بياناتك. تُقرأ الصفحة كقسم إعلانات صحفية; حبر على ورق كريمي، وسوم أسعار بأحادية المسافة، وأختام موافقة تضرب عند التمرير. يحدد البطل النبرة بعنوان رئيسي جريء وعداد مباشر للوظائف الموثقة. تُ arranged بطاقات الوظائف كقصاصات تحريرية مع الراتب في المقدمة، ملخص من سطر واحد، وزر تقديم مباشر يربط بمسؤول التوظيف. يمتص قسم الأسئلة الشائعة الأسئلة التي يطرحها الباحثون عن عمل فعلاً، ويقسم شريط الثقة عملية التحقق خطوة بخطوة. بُني بـ HTML و CSS و JavaScript نقي; بدون أطر عمل، بدون مكتبات، متجاوب بالكامل.",
          role: "مهندس واجهات أمامية & مصمم UI/UX",
          impact: "جمالية إعلانات الصحف، عداد وظائف موثق، بطاقات راتب-أولاً، تقديم مباشر، بدون مكتبات",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hireground.png",
          githubUrl: "https://github.com/mitchoder07/hireGround",
          liveUrl: "https://hireground.vercel.app",
          category: "landing-page",
        },
        {
          name: "Ballykay Ventures",
          tagline: "مزرعة دواجن حقيقية في كادونا، صفحة هبوط تحويلية مع مبيعات واتساب أولاً وهوية علامة كاملة",
          description:
            "باليكاي فينتشرز مزرعة دواجن حقيقية في كادونا، نيجيريا، وهذا هو حضورهم الرقمي الكامل. صفحة هبوط تركز على التحويل مقترنة بهوية شعار دجاج كاملة. كل منتج يؤدي إلى محادثة واتساب معبأة مسبقًا لأن أسعار الدواجن تتغير أسبوعيًا، لذا الموقع يبيع عبر المحادثة وليس عبر أسعار ثابتة. صور حقيقية، فيديو حقيقي للطيور، أرقام حقيقية، بلا وسطاء. الصفحة مصممة للتحميل السريع على بيانات الهاتف المحمول، وتوجيه الزوار مباشرة إلى محادثة واتساب مع أسماء منتجات معبأة مسبقًا، وتحويل الفضول إلى محادثة مباشرة مع المزرعة. هذا مشروع عميل؛ المستودع خاص.",
          role: "مهندس واجهات أمامية & مصمم UI/UX",
          impact: "تدفق تحويل واتساب أولاً، هوية شعار دجاج، وسائط مزرعة حقيقية، محسّن لبيانات الهاتف، عمل عميل",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/ballykay.png",
          liveUrl: "https://ballykay.vercel.app",
          confidential: true,
          category: "landing-page",
        },
        {
          name: "FLUX: Secure Crypto Wallet",
          tagline: "محفظة عملات مشفرة للجوال أولاً لغرب أفريقيا مع عملات مستقرة، وإرسال عبر الحدود، وتبادل الرموز، ونقطة دخول النيرا",
          description:
            "Flux محفظة عملات مشفرة للجوال أولاً صممتها وبنيتها للمال اليومي في غرب أفريقيا. تتيح للمستخدمين الاحتفاظ بالعملات المستقرة، وإرسال المال عبر الحدود، والتبديل بين الرموز، وشراء العملات المشفرة بالنيرا، كل ذلك داخل واجهة داكنة وهادئة مبنية على وضوح Coinbase وBinance وTrust Wallet. يغطي المشروع دورة المنتج الكاملة: تأطير البحث، وتدفقات المستخدم، و20 شاشة Figma عالية الدقة، وبناء Next.js مباشر. عالجت ثلاث مشاكل حقيقية كتحديات تصميم: التحويلات عبر الشبكة الخاطئة (اختيار الشبكة أصبح صريحًا في كل إرسال واستقبال)، انقطاعات KYC الطويلة (أعيد تصميمها كنموذج تقدمي واحد مع تغذية راجعة واضحة للنجاح)، وتدفقات التبديل التي تخفي الرسوم (شاشة التبديل تعرض السعر والرسوم وتأثير السعر قبل الالتزام). 17 مسارًا، حالة Zustand تتحدث فورًا بعد كل تبديل أو إرسال أو شراء أو رهن، مركز أمان مع 2FA ورقم تعريف المعاملة، ومسار دراسة حالة مخصص لتقديم وظيفة الفنتك الذي بنيته من أجله.",
          role: "مصمم منتج & مطور واجهات أمامية",
          impact: "20 شاشة Figma، 17 مسار Next.js، إرسال، استقبال، تبديل، شراء، رهن، 2FA، رقم تعريف المعاملة، مسار دراسة حالة مباشر",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Zustand", "Recharts", "Figma"],
          gradient: "linear-gradient(135deg, #0B0F1A 0%, #7C3AED 50%, #10B981 100%)",
          image: "/portfolio-images/flux.png",
          githubUrl: "https://github.com/mitchoder07/flux",
          liveUrl: "https://flux-crypto.vercel.app",
          category: "web-app",
        },

      ],
    },
    experience: {
      badge: "الخبرة",
      heading: "خمس سنوات من التصميم والبناء والإطلاق.",
      subheading:
        "من عقود العمل الحر إلى خدمة NYSC. كل دور علّمني جانباً مختلفاً من الحرفة.",
      items: [
        {
          role: "مهندس واجهات أمامية حر",
          company: "عمل ذاتي",
          period: "2024 - حتى الآن",
          description:
            "بناء تطبيقات ويب إنتاجية مع Next.js، TypeScript، Tailwind. قُدت واجهة منصة Al-Bashir Academy.",
          achievements: [
            "أطلقت Al-Bashir Academy LMS مع نظام تصميم كامل وPWA",
            "بنيت 50+ مكون قابل لإعادة الاستخدام عبر مشاريع العملاء",
          ],
        },
        {
          role: "مصمم UI/UX حر",
          company: "عمل ذاتي",
          period: "2023 - حتى الآن",
          description:
            "تصميم منتجات رقمية في Figma. أنظمة تصميم، مخططات سلكية، نماذج أولية.",
          achievements: [
            "سلّمت 20+ تصميم Figma عبر fintech والتجارة الإلكترونية والتعليم",
            "بنيت أنظمة تصميم قابلة لإعادة الاستخدام مع رموز الألوان والطباعة والمسافات",
            "أجريت اختبارات قابلية استخدام أثّرت على قرارات المنتج الرئيسية",
          ],
        },
        {
          role: "دعم IT ومطور واجهات أمامية",
          company: "FUHSI (NYSC)",
          period: "2025",
          description:
            "دعم IT في Federal University of Health Sciences, Ila. بنيت أدوات داخلية ودعمت الموظفين.",
          achievements: [
            "حلّمت تذاكر مكتب المساعدة للموظفين والطلاب",
            "بنيت أدوات ويب داخلية صغيرة لسير عمل القبول",
            "وثّقت إجراءات IT للفريق",
          ],
        },
        {
          role: "رحلة هندسة الواجهة الأمامية",
          company: "تعلم ذاتي",
          period: "2021 - 2023",
          description:
            "بدأت بتعلم HTML، CSS، JavaScript. بنيت مشاريع شخصية ونمت إلى React و Next.js.",
          achievements: [
            "أطلقت مشاريع شخصية بما فيها Baca و Hire Ground",
            "تعلمت React، TypeScript، و Tailwind عبر بناء حقيقي",
            "ساهمت في مستودعات مفتوحة المصدر صغيرة",
          ],
        },
        {
          role: "متدرب AI",
          company: "AI4FS, جامعة Summit",
          period: "2023",
          description:
            "تدريب AI for Females in STEM. استكشفت أساسيات AI وطبّقتها على مشاريع صغيرة.",
          achievements: [
            "أكملت منهج AI تطبيقي مع إرشاد",
            "بنيت عروض ML صغيرة بـ Python",
            "قدمت المشروع النهائي للفوج",
          ],
        },
        {
          role: "بكالوريوس الأمن السيبراني",
          company: "Alhikmah University, Ilorin",
          period: "2020 - 2024",
          description:
            "درجة بكالوريوس لمدة أربع سنوات في الأمن السيبراني تغطي أمان الشبكات والتشفير والطب الشرعي الرقمي وتطوير البرمجيات الآمنة. تخرج بخبرة عملية في اختبار الاختراق وتقييم الثغرات وعمليات الأمن.",
          achievements: [
            "تخرج بدرجة في الأمن السيبراني",
            "تخصص في أمان الشبكات والطب الشرعي الرقمي",
            "بنى مشاريع أمنية بما في ذلك أدوات التشفير وتحديات CTF",
          ],
        },

      ],
    },
    openSource: {
      badge: "المصدر المفتوح",
      heading: "العطاء للحرفة.",
      subheading:
        "المصدر المفتوح هو كيف تتطور الصناعة. أساهم وأحافظ وأوثّق. لأن شخصاً ما فعل ذلك من أجلي أولاً.",
      reposLabel: "مستودعات عامة",
      starsLabel: "نجوم GitHub",
      contribsLabel: "مساهمات / سنة",
      repos: [
        {
          name: "rafaab",
          description: "سوق تجارة إلكترونية فاخرة مع مساعد تسوق AI. Paystack، مبيعات سريعة، تتبع فوري.",
          language: "TypeScript",
          stars: "1",
        },
        {
          name: "baca-Al-qur-an",
          description: "تطبيق ويب لدراسة القرآن مع تحليل كلمة بكلمة ووضع قراءة يسهل الوصول إليه.",
          language: "JavaScript",
          stars: "1",
        },
        {
          name: "word-guessing-game",
          description: "Cybersecurity word-guessing game with color-coded feedback and on-screen keyboard.",
          language: "JavaScript",
          stars: "0",
        },
        {
          name: "trivera",
          description: "Sanity-powered e-commerce marketplace with variants, location-based delivery, and Paystack checkout.",
          language: "TypeScript",
          stars: "0",
        },
      ],
      viewGithub: "عرض ملف GitHub",
    },
    writing: {
      badge: "التصميم",
      heading: "دراسات حالة من ملف التصميم.",
      subheading:
        "أعمال تصميم مختارة وملاحظات العملية واستكشافات الواجهة من Figma إلى الإنتاج.",
      readMore: "عرض دراسة الحالة",
      articles: [
        {
          title: "Rafaab: إعادة تصور التجارة الإلكترونية الفاخرة",
          excerpt:
            "هوية علامة تجارية بتميمة ذهبية تلتقي بالتسوق الذكي. مبيعات سريعة بعدادات مباشرة، تتبع طلبات مرئي، ولوحة تحكم للبائعين.",
          date: "2026-06-10",
          readTime: "دراسة حالة Figma",
          tag: "تجارة إلكترونية",
        },
        {
          title: "Al-Bashir Academy LMS: نظام تصميم منصة التعليم",
          excerpt:
            "من رموز الألوان إلى لوحات الإنتاج. نظام تصميم كامل لمنصة LMS جامعية بهوية خضراء-ذهبية، لوحات تحليلات، وتدفقات جوال جاهزة PWA.",
          date: "2026-04-15",
          readTime: "دراسة حالة Figma",
          tag: "نظام تصميم",
        },
        {
          title: "Flyers: تصميم ترويجي عالي التأثير",
          excerpt:
            "طباعة جريئة، كتل ألوان لافتة، وتخطيطات جاهزة للطباعة. سلسلة flyer مصممة لجذب الانتباه في أقل من ثانيتين.",
          date: "2026-02-20",
          readTime: "دراسة حالة Figma",
          tag: "تصميم جرافيك",
        },
        {
          title: "المحفظة الإصدار 1: اختر لوناً، افك شفرة",
          excerpt:
            "هذه المحفظة القديمة تتيح لك اختيار أي لون تحبه على الشاشة.",
          date: "2026-01-05",
          readTime: "دراسة حالة Figma",
          tag: "تصميم ويب",
        },
        {
          title: "صفحات الهبوط: Solarin و Solhem و Hale",
          excerpt:
            "ثلاث صفحات هبوط مفهومية، ثلاث لغات تصميم مختلفة تمامًا. سولارين يعامل العمل كقطع قابلة للتحصيل بجماليات كتالوج المزاد. سولهيم يتنفس كتمرين يوغا. هيل يتصرف كعيادة عائلية. الثلاثة جميعها تأتي بنماذج CSS نقية وبدون مكتبات وتخطيطات متجاوبة بالكامل.",
          date: "2026-09-05",
          readTime: "Figma Case Study",
          tag: "تصميم صفحات الهبوط",
        },
        {
          title: "دراسة حالة FLUX: محفظة عملات مشفرة آمنة",
          excerpt:
            "محفظة عملات مشفرة للجوال أولاً لغرب أفريقيا. 20 شاشة Figma عالية الدقة تغطي التسجيل وKYC والإرسال والاستقبال والتبديل والشراء والرهن والأسواق ومركز الأمان. مبنية مباشرة بـNext.js 16 وTypeScript وZustand وRecharts. دراسة الحالة هذه تمر عبر المشكلة والبحث وتدفقات المستخدم وقرارات التصميم النهائية.",
          date: "2026-12-09",
          readTime: "Figma Case Study",
          tag: "تصميم الفنتك",
        },
      ],
    },
    testimonials: {
      badge: "التوصيات",
      heading: "ما يقوله من عملت معهم.",
      subheading:
        "إيصالات. لأن معرض أعمال بدونها هو مجرد سيرة ذاتية باسم نطاق.",
      items: [
      ],
    },
    contact: {
      badge: "تواصل",
      heading: "لنبنِ شيئاً يستحق الإطلاق.",
      subheading:
        "حالياً منفتح على أدوار هندسة الواجهة الأمامية، عقود تصميم UI/UX، وعمل مشاريع مختار. أخبرني ماذا تبني.",
      nameLabel: "اسمك",
      emailLabel: "البريد الإلكتروني",
      messageLabel: "رسالتك",
      namePlaceholder: "اسمك",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "أخبرني عن مشروعك أو دورك أو فكرتك...",
      send: "إرسال الرسالة",
      sending: "جارٍ الإرسال...",
      success: "تم إرسال الرسالة. سأرد عليك خلال 48 ساعة.",
      orText: "أو",
      emailMe: "راسلني مباشرة",
      bookCall: "احجز مكالمة تعريفية 30 دقيقة",
      downloadResume: "تحميل السيرة الذاتية",
      followTitle: "تجدني في مكان آخر",
    },
    footer: {
      tagline: "مهندس واجهات أمامية & مصمم UI/UX. باني. مسلّم.",
      quote: "واجهة المستخدم (UI) الرائعة ليست سحراً. إنها مجرد ألف تعديل هادئ، الكثير من الكافيين، ومطور يهتم فعلاً بالتصميم.",
      builtWith: "صُمم وبُني بعناية. Next.js، TypeScript، Tailwind CSS، Figma.",
      rights: "جميع الحقوق محفوظة.",
      backToTop: "العودة للأعلى",
      quickLinks: "روابط سريعة",
      connect: "تواصل",
    },
  },

  zh: {
    nav: {
      home: "首页",
      about: "关于",
      skills: "技能",
      projects: "项目",
      experience: "经历",
      openSource: "开源",
      writing: "写作",
      design: "设计",
      testimonials: "推荐",
      contact: "联系",
      menu: "菜单",
    },
    hero: {
      badge: "接受精选委托",
      greeting: "你好,我是",
      name: "Abdullah Yusuf",
      akaLabel: "又名",
      brandName: "Upin",
      title: "前端工程师 & UI/UX 设计师",
      tagline:
        "我设计并构建美观、可访问的界面。从 Figma 线框到像素级完美的 React,我打造用户喜爱的产品。",
      ctaPrimary: "查看作品",
      ctaSecondary: "打开终端",
      availability: "接受前端与设计职位",
      stat1Label: "前端",
      stat2Label: "设计",
      stat3Label: "贡献",
      scroll: "滚动探索",
    },
    terminal: {
      title: "交互式终端",
      subtitle:
        "这不是作品集。这是一个 shell。输入命令来探索. 每个章节都是你可以读取的文件。",
      prompt: "upin@portfolio:~$",
      welcome:
        "欢迎来到 Upin 的交互式作品集终端。输入 'help' 查看可用命令。",
      helpLine1: "可用命令:",
      helpLine2: "提示: 命令不区分大小写。试试 'whoami' 开始。",
      commands: {
        help: "显示此帮助信息",
        about: "读取 about.md",
        skills: "列出 skills.json",
        projects: "列出 projects/",
        experience: "显示 experience.log",
        contact: "打印 contact.vcf",
        clear: "清空终端",
        whoami: "我是谁?",
        ls: "列出目录内容",
        social: "显示社交链接",
        features: "浏览作品集的所有功能",
      },
      outputs: {
        whoami:
          "Abdullah Yusuf(Upin)。前端工程师 & UI/UX 设计师,5年以上设计与交付可访问界面的经验。我把 Figma 线框转化为像素级完美的 React 产品。",
        ls: "about.md skills.json projects/ experience.log contact.vcf social.txt",
        social:
          "GitHub: github.com/mitchoder07 · LinkedIn: linkedin.com/in/mitchoder07 · X: x.com/mitchoder07 · Dribbble: dribbble.com/mitchoder07 · Figma: figma.com/@mitchoder07 · Email: olaniyiaremu2003@gmail.com",
        unknown: "命令未找到。输入 'help' 查看可用命令。",
      },
      placeholder: "输入命令并按 Enter...",
    },
    about: {
      badge: "关于",
      heading: "会写代码的设计师。会设计的工程师。",
      p1: "我是 Abdullah Yusuf,又名 Upin。一名前端工程师和 UI/UX 设计师,过去五年一直在把想法变成用户喜爱的界面。我的工作在设计与代码的交汇处:早上在 Figma 画线框,下午用 React 实现,傍晚打磨动画。我相信伟大的产品来自懂设计的工程师和懂代码的设计师。",
      p2: "让我与众不同的是我同时拥有两面。我设计过设计系统并在生产中实现它们。我用 Recharts 构建分析仪表板,构建带验证的多步表单,以及离线可用的 PWA。无论是让按钮手感对、还是架构组件库,我都带来同样的工艺。",
      p3: "不交付产品的时候,我在学习。我写关于设计系统和前端架构的文章,指导有志开发者,贡献开源。我相信最好的前端工程师对细节有执念。这个作品集是我尝试向你展示这种执念的样子。",
      highlights: [
        { label: "前端年数", value: "5+" },
        { label: "Figma 设计", value: "20+" },
        { label: "构建组件", value: "50+" },
      ],
      coreTitle: "我能带来什么。",
      coreDesc: "设计与工程,一起交付。",
      coreItems: [
        { title: "设计系统", desc: "颜色令牌、排版尺度、间距系统,以及交付到生产的组件库。" },
        { title: "前端架构", desc: "Next.js App Router、路由组、服务器组件,以及可扩展的文件夹结构。" },
        { title: "响应式设计", desc: "移动优先的布局,在每个断点都看起来是有意为之,而不是简单堆叠。" },
        { title: "数据可视化", desc: "Recharts 仪表板、自定义仪表,以及会讲故事的可达图表。" },
        { title: "可访问性", desc: "WCAG 合规模式、语义 HTML、键盘导航,以及屏幕阅读器关怀。" },
        { title: "性能", desc: "PWA、代码分割、图像优化,以及绿色 Core Web Vitals。" },
      ],
    },
    skills: {
      badge: "技能",
      heading: "设计与代码,端到端。",
      subheading:
        "我没有技术栈的'一面'。我拥有整个表面,从 Figma 到浏览器。这是我每天使用的。",
      categories: {
        frontend: {
          title: "前端",
          items: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS 4",
            "Framer Motion",
            "Three.js",
            "Vite",
            "HTML5",
            "CSS3",
            "JavaScript",
          ],
        },
        design: {
          title: "设计",
          items: [
            "Figma",
            "设计系统",
            "线框图",
            "原型设计",
            "色彩理论",
            "排版",
            "间距系统",
            "组件库",
            "可访问性",
            "响应式设计",
          ],
        },
        state: {
          title: "状态与数据",
          items: [
            "Zustand",
            "React Context API",
            "TanStack Query",
            "Recharts",
            "React Hook Form",
            "Zod",
          ],
        },
        components: {
          title: "组件",
          items: [
            "shadcn/ui",
            "Radix UI",
            "自定义组件",
            "对话框",
            "下拉菜单",
            "Sheet",
            "折叠面板",
            "表单",
          ],
        },
        tooling: {
          title: "工具链",
          items: [
            "Git",
            "GitHub Actions",
            "Vercel",
            "PWA",
            "SEO/Metadata API",
            "Print CSS",
            "暗色模式",
            "Storybook",
          ],
        },
        languages: {
          title: "编程语言",
          items: [
            "TypeScript",
            "JavaScript",
            "HTML",
            "CSS",
            "Python",
            "SQL",
            "Bash",
          ],
        },
      },
    },
    projects: {
      badge: "精选作品",
      heading: "设计、构建并交付的项目。",
      subheading:
        "我设计与构建的精选产品. 从教育平台到电商市场。每一个都教会我新东西。",
      viewCode: "查看代码",
      viewLive: "在线演示",
      caseStudy: "案例研究",
      role: "角色",
      impact: "影响",
      tech: "技术",
      featured: "精选",
      confidential: "机密",
      comingSoon: "即将推出",
      items: [
        {
          name: "Al-Bashir Academy LMS Portal",
          tagline: "生产级教育平台,带设计系统、分析和 PWA",
          description:
            "为 Al-Bashir Academy 构建的全功能学习管理系统。构建了整个前端:设计系统(颜色令牌、排版、间距)、课程管理、测验构建器、Recharts 分析仪表板、多步表单和 PWA 支持。这是一个机密客户项目。",
          role: "前端工程师 & UI/UX 设计师",
          impact: "完整设计系统,50+ 可复用组件,移动优先响应式",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Zustand", "TanStack Query", "Recharts"],
          gradient: "linear-gradient(135deg, #006633 0%, #D4AF37 50%, #1a1a2e 100%)",
          confidential: true,
          liveUrl: "https://www.albashiracademy.com",
        },
        {
          name: "Rafaab",
          tagline: "带 AI 购物助手的高端电商市场",
          description:
            "为超越 Jumia 和 AliExpress 而构建的高端电商市场。包含名为 Rafi 的 AI 购物助手、带实时倒计时的闪购、带可视化时间线的完整订单跟踪、卖家仪表板,以及 Paystack 支付集成。在 8 个产品类别中保持独特的金色护身符品牌识别。",
          role: "前端工程师 & UI/UX 设计师",
          impact: "AI 助手、闪购、实时跟踪、Paystack 支付",
          tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion", "Paystack"],
          image: "/portfolio-images/rafaab.png",
          githubUrl: "https://github.com/mitchoder07/rafaab",
          liveUrl: "https://rafaab.vercel.app/",
        },
        {
          name: "Trivera",
          tagline: "用 Sanity CMS 做后端的电商市场，支持商品变体、按地点配送和 Paystack 支付",
          description:
            "做 Trivera 是为了搞清楚 Jumia 和 Konga 的商品页面是怎么搭的。整个市场跑在 Sanity CMS 上，加一个新商品只需要打开 Sanity Studio，填好字段，按下 publish。不用动代码，不用重新部署。商品详情页处理变体（颜色、容量）、数量步进、按地点的配送选项、卖家评分、退货政策、保修信息。结账走 Paystack。我抠了那些让商品页面感觉真实的小细节：面包屑、评论数、划掉的原价、免邮标签、立即购买和加入购物车的分離。移动端优先，因为大多数尼日利亚买家是从手机上访问这些网站的。",
          role: "前端工程师 & UI/UX 设计师",
          impact: "Sanity CMS 后端、GROQ 查询、商品变体、Paystack 结账、卖家资料、按地点配送",
          tech: ["Next.js 16", "React 19", "TypeScript", "Sanity CMS", "Sanity Studio", "GROQ", "Tailwind CSS 4", "Paystack"],
          gradient: "linear-gradient(135deg, #db2777 0%, #f97316 50%, #1a1a2e 100%)",
          image: "/portfolio-images/trivera.png",
          githubUrl: "https://github.com/mitchoder07/trivera",
          liveUrl: "https://trivera-black.vercel.app",
        },
        {
          name: "Cybersecurity Engineer Portfolio",
          tagline: "终端风格作品集，带矩阵雨、CTF挑战和实时威胁推送",
          description:
            "一个终端风格的作品集，以纯粹的骇客美学展示我的网络安全专业能力。特色包括实时矩阵雨背景、带实时攻击可视化的动画SVG威胁地图、访客解码Base64寻找隐藏flag的互动CTF挑战、带严重性指标的实时CVE威胁推送，以及安全工具军械库展示。包含密码保护的解锁等级锁定内容、12条网络安全命令的完整终端模拟器，以及支持RTL阿拉伯语的7语言国际化。",
          role: "前端工程师 & UI/UX 设计师",
          impact: "矩阵雨、CTF挑战、实时CVE推送、12条终端命令、7语言国际化",
          tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Canvas API"],
          gradient: "linear-gradient(135deg, #0a0a0a 0%, #00ff41 50%, #1a1a2e 100%)",
          image: "/portfolio-images/cyber-portfolio.png",
          githubUrl: "https://github.com/mitchoder07/cybersecurity-portfolio",
          liveUrl: "https://cyber-portf0lio.vercel.app",
        },

        {
          name: "Baca",
          tagline: "带逐词分析的古兰经学习工具",
          description:
            "一个古兰经学习 Web 应用,让用户可以逐词分解阅读、聆听和学习。用语义 HTML、可访问导航,以及尊重焦点的阅读模式构建。布局以移动优先设计。",
          role: "前端工程师 & UI/UX 设计师",
          impact: "逐词阅读器、音频播放、可访问学习流程",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/islam-baca.png",
          githubUrl: "https://github.com/mitchoder07/baca-Al-qur-an",
          liveUrl: "https://baca-al-qur-an.vercel.app",
        },
        {
          name: "Is There Light?",
          tagline: "尼日利亚众包电力追踪器，配备六层防伪诚信引擎",
          description:
            "尼日利亚面临不稳定的电力供应。Is There Light? 通过交互式Leaflet地图，让用户众包实时电力状态，覆盖尼日利亚60多个社区，提供基于共识的更新和停电预测。六层防伪诚信引擎确保数据真实：共识投票、信任加权报告、声誉评分、速率限制、可疑报告者自动标记，以及隐私保护的IP哈希。还包括NextAuth认证、信任排行榜、Stripe驱动的3层API高级结账，以及太阳能和逆变器公司的合作伙伴广告位。",
          role: "前端工程师 & UI/UX 设计师",
          impact: "60+社区、6层诚信引擎、Stripe API层级、信任排行榜",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Framer Motion", "Leaflet", "NextAuth", "Stripe"],
          gradient: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #1a1a2e 100%)",
          comingSoon: true,
        },        {
          name: "Cyber-Words Guess",
          tagline: "猜网络安全词汇游戏",
          description:
            "围绕网络安全术语构建的猜词游戏。设计了游戏循环、屏幕键盘,以及颜色编码的反馈状态。以平滑状态过渡的单页应用交付。",
          role: "前端工程师 & UI/UX 设计师",
          impact: "游戏循环、屏幕键盘、颜色编码反馈",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/cyber-words.jpg",
          githubUrl: "https://github.com/mitchoder07/word-guessing-game",
          liveUrl: "https://word-guessing-game-nine.vercel.app/",
        },
        {
          name: "Portfolio v1",
          tagline: "我的前一个作品集, 选颜色，破解密码",
          description:
            "这是我在这个之前的旧作品集。一个俏皮的单页网站，让访客在屏幕上随意泼洒任何颜色，还有一个通过破解密码解锁的密码保护秘密区域。以移动优先构建，注重大胆排版、色彩游戏和一丝神秘感。已被你现在看到的这个作品集取代，但它仍然是一个设计时间胶囊。",
          role: "前端工程师 & UI/UX 设计师",
          impact: "色彩主题、密码保护区域、移动优先、大胆排版",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/figma/portfolio-1.png",
          githubUrl: "https://github.com/mitchoder07/upin-portfolio-old-",
          liveUrl: "https://upin-portfolio.vercel.app",
        },
        {
          name: "Solarin",
          tagline: "设计师作品集，构建如拍卖目录, 每个项目都是收藏品",
          description:
            "自主概念项目。大多数设计师作品集看起来都一样，如果把作品当作收藏品来展示会怎样？Solarin 回答了这个问题, 一个构建如拍卖目录的着陆页，每个项目都以编号、编辑文案、成果数字和滚动时砸入的橡皮印章呈现。三色系统（深瓶绿、暖奶油、黄铜金）配 Fraunces 展示字体和 IBM Plex Mono 目录语调。每个模型, 酒店标识、咖啡包装、黑胶封套、金卡, 全部纯 CSS 构建，任何缩放都保持锐利。交互包括计数预加载器、动态英雄排版、带金色墨迹的自定义光标和全屏模型套件。完全响应式，支持减弱动画。",
          role: "前端工程师 & UI/UX 设计师",
          impact: "纯CSS模型、动态排版、金色光标轨迹、拍卖目录UX",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solarin.png",
          githubUrl: "https://github.com/mitchoder07/solarin",
          liveUrl: "https://solarin-chi.vercel.app",
          category: "landing-page",
        },
        {
          name: "Solhem",
          tagline: "瑜伽工作室着陆页，感觉像练习本身, 平静、有意、安静",
          description:
            "Solhem（瑞典语意为'太阳之家'）是波特兰一个安静瑜伽工作室的概念，围绕一个规则设计：页面应该感觉像练习本身。英雄太阳以真实的四秒吸、四秒呼节奏呼吸，吸气和呼气字幕同步。标题柔和淡入。练习卡片以极慢的 Ken Burns 节奏缩放。老师引用在悬停时逐字打出。每周课表逐行展开。声音设计也礼貌, 柔和的颂钵铃声，严格可选。暖沙、鼠尾草绿和灰白配色，配 Newsreader 和 Karla。每个场景纯 CSS 绘制。完全响应式，支持减弱动画，零外部库。",
          role: "前端工程师 & UI/UX 设计师",
          impact: "呼吸英雄动画、CSS场景、打字引用、零依赖",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/solhem.png",
          githubUrl: "https://github.com/mitchoder07/Solhem",
          liveUrl: "https://solhem-rho.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hale",
          tagline: "家庭诊所着陆页，表现如诊所本身; 平静、诚实、高效",
          description:
            "Hale 是一个小型家庭诊所的概念着陆页，基于一个观察：患者在网上几秒内就选择医生，而大多数诊所网站会立刻失去他们。所以页面表现得像它代表的诊所一样。设计语言直接借用自诊所：ECG心图纸网格、墨蓝、一个信号红、等宽读数、以及人类会书写地方的手写字体。英雄部分以一条永远扫描的ECG线生命体征条结束。导航像病历分隔标签一样工作，当你经过每个部分时填满红色，就诊步骤在你阅读时自动用复选框勾选。核心是护理菜单：每次就诊都有名称、时长、固定全包价格和可展开的内容列表，一键预约自动填写预约表单。常见问题吸收了堵塞前台电话的问题，紧急条将911呼叫放在该放的地方。四个纯CSS模型板随附。零库、完全响应式、支持减弱动画。",
          role: "前端工程师 & UI/UX 设计师",
          impact: "ECG英雄动画、图表标签导航、护理菜单预约、CSS模型板、零库",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hale.png",
          githubUrl: "https://github.com/mitchoder07/Hale",
          liveUrl: "https://hale-gamma.vercel.app",
          category: "landing-page",
        },
        {
          name: "Hire Ground",
          tagline: "为造物者打造的招聘报纸; 人工验证、薪资透明、零数据转售",
          description:
            "Hire Ground 是一个招聘看板的概念着陆页，基于一个简单的承诺：每条招聘信息都由人工验证，每个薪资都印在你看得见的地方，每个申请都直接发送给真正的招聘负责人，而不是进入你的数据转售市场。页面读起来像报纸的分类广告版面; 奶油色纸上的墨水、等宽字体的价格标签、滚动时砸入的批准印章。英雄部分以粗体刊头和验证职位的实时计数器定下基调。工作卡片以编辑剪报形式排列，薪资居中靠前，一行摘要，直接申请按钮链接到招聘负责人。常见问题部分处理求职者真正会问的问题，信任条逐步分解验证流程。纯HTML、CSS和JavaScript构建; 无框架、无库、完全响应式。",
          role: "前端工程师 & UI/UX 设计师",
          impact: "报纸分类美学、验证职位计数器、薪资先行卡片、直接申请流程、零库",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/hireground.png",
          githubUrl: "https://github.com/mitchoder07/hireGround",
          liveUrl: "https://hireground.vercel.app",
          category: "landing-page",
        },
        {
          name: "Ballykay Ventures",
          tagline: "卡杜纳的真实家禽农场，WhatsApp优先销售和完整品牌标识的转化着陆页",
          description:
            "Ballykay Ventures是尼日利亚卡杜纳的一家真实家禽农场，这是他们的完整数字形象。一个以转化为核心的着陆页配上完整的母鸡品牌标识。每个产品都链接到预填的WhatsApp聊天，因为家禽价格每周变化，所以网站通过对话销售，而不是静态价格标签。真实照片、真实鸟类视频、真实数字、零中间商。页面设计为在移动数据上快速加载，引导访客直接进入带有预填产品名称的WhatsApp聊天，将好奇心转化为与农场的直接对话。这是一个客户项目，仓库是私有的。",
          role: "前端工程师 & UI/UX 设计师",
          impact: "WhatsApp优先转化流程、母鸡品牌标识、真实农场媒体、移动数据优化、客户工作",
          tech: ["HTML5", "CSS3", "JavaScript"],
          image: "/portfolio-images/ballykay.png",
          liveUrl: "https://ballykay.vercel.app",
          confidential: true,
          category: "landing-page",
        },
        {
          name: "FLUX: Secure Crypto Wallet",
          tagline: "面向西非的移动优先加密钱包，支持稳定币、跨境转账、代币兑换和奈拉入金",
          description:
            "Flux 是我为西非的日常金钱设计并构建的移动优先加密钱包。它让用户持有稳定币、跨境转账、在代币之间兑换，以及用奈拉购买加密货币，所有功能都在一个借鉴了 Coinbase、Binance 和 Trust Wallet 清晰度的暗色宁静界面中。项目涵盖完整的产品周期：调研框架、用户流程、20 个高保真 Figma 屏幕以及一个 Next.js 实时构建。我把三个真实痛点当作设计问题来处理：错误网络转账（网络选择现在在每次发送和接收时都明确显示）、漫长的 KYC 流失（重新设计为单一渐进式表单，带有清晰的成功反馈）、以及隐藏费用的兑换流程（兑换屏幕在您提交前显示汇率、费用和价格影响）。17 个路由、Zustand 状态在每次兑换、发送、购买或质押后即时更新、配备 2FA 和交易 PIN 的安全中心，以及一个为 fintech 求职申请而构建的专门案例研究路由。",
          role: "产品设计师 & 前端开发者",
          impact: "20 个 Figma 屏幕、17 个 Next.js 路由、发送、接收、兑换、购买、质押、2FA、交易 PIN、实时案例研究路由",
          tech: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Zustand", "Recharts", "Figma"],
          gradient: "linear-gradient(135deg, #0B0F1A 0%, #7C3AED 50%, #10B981 100%)",
          image: "/portfolio-images/flux.png",
          githubUrl: "https://github.com/mitchoder07/flux",
          liveUrl: "https://flux-crypto.vercel.app",
          category: "web-app",
        },

      ],
    },
    experience: {
      badge: "经历",
      heading: "五年设计、构建与交付。",
      subheading:
        "从自由职业到 NYSC 服务。每个角色都教会我手艺的不同层面。",
      items: [
        {
          role: "自由职业前端工程师",
          company: "自雇",
          period: "2024 - 至今",
          description:
            "用 Next.js、TypeScript、Tailwind 构建生产 Web 应用。领导 Al-Bashir Academy 前端。",
          achievements: [
            "交付带完整设计系统和 PWA 的 Al-Bashir Academy LMS",
            "构建 50+ 跨客户项目复用的组件",
          ],
        },
        {
          role: "自由职业 UI/UX 设计师",
          company: "自雇",
          period: "2023 - 至今",
          description:
            "在 Figma 中设计数字产品。设计系统、线框、原型。",
          achievements: [
            "跨金融科技、电商和教育交付 20+ Figma 设计",
            "构建带颜色、排版和间距令牌的可复用设计系统",
            "运行影响关键产品决策的可用性测试",
          ],
        },
        {
          role: "IT 支持 & 前端开发者",
          company: "FUHSI (NYSC)",
          period: "2025",
          description:
            "在 Federal University of Health Sciences, Ila 担任 IT 支持。构建内部工具并支持员工。",
          achievements: [
            "解决员工和学生的帮助台工单",
            "为招生工作流构建小型内部 Web 工具",
            "为团队记录 IT 流程",
          ],
        },
        {
          role: "前端工程之旅",
          company: "自学",
          period: "2021 - 2023",
          description:
            "开始学习 HTML、CSS、JavaScript。构建个人项目并成长为 React 和 Next.js。",
          achievements: [
            "交付个人项目,包括 Baca 和 Hire Ground",
            "通过真实构建学习 React、TypeScript 和 Tailwind",
            "为小型开源仓库做贡献",
          ],
        },
        {
          role: "AI 实习生",
          company: "AI4FS, Summit 大学",
          period: "2023",
          description:
            "AI for Females in STEM 实习。探索 AI 基础并应用到小项目。",
          achievements: [
            "在有导师指导下完成应用 AI 课程",
            "用 Python 构建小型 ML 演示",
            "向同期展示最终项目",
          ],
        },
        {
          role: "网络安全学士",
          company: "Alhikmah University, Ilorin",
          period: "2020 - 2024",
          description:
            "四年制网络安全学位，涵盖网络安全、密码学、数字取证和安全软件开发。毕业时具备渗透测试、漏洞评估和安全运营的实践经验。",
          achievements: [
            "获得网络安全学位",
            "专攻网络安全和数字取证",
            "构建安全相关项目，包括加密工具和CTF挑战",
          ],
        },

      ],
    },
    openSource: {
      badge: "开源",
      heading: "回馈手艺。",
      subheading:
        "开源是行业提升的方式。我贡献、维护和文档化. 因为有人先为我做了。",
      reposLabel: "公开仓库",
      starsLabel: "GitHub 星标",
      contribsLabel: "年度贡献",
      repos: [
        {
          name: "rafaab",
          description: "带 AI 购物助手的高端电商市场。Paystack、闪购、实时跟踪。",
          language: "TypeScript",
          stars: "1",
        },
        {
          name: "baca-Al-qur-an",
          description: "带逐词分析和可访问阅读模式的古兰经学习 Web 应用。",
          language: "JavaScript",
          stars: "1",
        },
        {
          name: "word-guessing-game",
          description: "Cybersecurity word-guessing game with color-coded feedback and on-screen keyboard.",
          language: "JavaScript",
          stars: "0",
        },
        {
          name: "trivera",
          description: "Sanity-powered e-commerce marketplace with variants, location-based delivery, and Paystack checkout.",
          language: "TypeScript",
          stars: "0",
        },
      ],
      viewGithub: "查看 GitHub 主页",
    },
    writing: {
      badge: "设计",
      heading: "来自设计文件的案例研究。",
      subheading:
        "精选设计作品、流程笔记和从Figma到生产的UI探索。",
      readMore: "查看案例研究",
      articles: [
        {
          title: "Rafaab: 高端电商的重新构想",
          excerpt:
            "金色护身符品牌标识与AI购物相遇。限时抢购带实时倒计时、可视化订单追踪和卖家仪表板。",
          date: "2026-06-10",
          readTime: "Figma案例研究",
          tag: "电商",
        },
        {
          title: "Al-Bashir Academy LMS: 教育平台设计系统",
          excerpt:
            "从颜色令牌到生产仪表板。为大学LMS打造的完整设计系统，绿金品牌、分析仪表板和PWA就绪的移动流程。",
          date: "2026-04-15",
          readTime: "Figma案例研究",
          tag: "设计系统",
        },
        {
          title: "Flyers: 高冲击力推广设计",
          excerpt:
            "大胆排版、醒目色块、印刷就绪的布局。一系列旨在2秒内抓住注意力的推广传单。",
          date: "2026-02-20",
          readTime: "Figma案例研究",
          tag: "平面设计",
        },
        {
          title: "作品集 v1：选颜色，破密码",
          excerpt:
            "这个旧版作品集让你随意在屏幕上泼洒任何颜色。",
          date: "2026-01-05",
          readTime: "Figma案例研究",
          tag: "网页设计",
        },
        {
          title: "着陆页：Solarin、Solhem 和 Hale",
          excerpt:
            "三个概念着陆页，三种完全不同的设计语言。Solarin以拍卖目录的美学将作品视为收藏品。Solhem像瑜伽练习一样呼吸。Hale表现得像家庭诊所。三个都附带纯CSS模型、零库、完全响应式布局。",
          date: "2026-09-05",
          readTime: "Figma Case Study",
          tag: "着陆页设计",
        },
        {
          title: "FLUX：安全加密钱包案例研究",
          excerpt:
            "面向西非的移动优先加密钱包。20 个高保真 Figma 屏幕，涵盖入门引导、KYC、发送、接收、兑换、购买、质押、市场和安全中心。使用 Next.js 16、TypeScript、Zustand 和 Recharts 实时构建。本案例研究逐步梳理问题、调研、用户流程和最终设计决策。",
          date: "2026-12-09",
          readTime: "Figma Case Study",
          tag: "金融科技设计",
        },
      ],
    },
    testimonials: {
      badge: "推荐",
      heading: "与我共事过的人怎么说。",
      subheading:
        "证据。因为没有它们的简历只是带域名的简历。",
      items: [
      ],
    },
    contact: {
      badge: "联系",
      heading: "让我们一起构建值得交付的东西。",
      subheading:
        "我目前对前端工程职位、UI/UX 设计合同和精选项目工作持开放态度。告诉我你在构建什么。",
      nameLabel: "你的名字",
      emailLabel: "电子邮箱",
      messageLabel: "你的留言",
      namePlaceholder: "你的名字",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "告诉我你的项目、职位或想法...",
      send: "发送留言",
      sending: "发送中...",
      success: "留言已发送。我会在 48 小时内回复。",
      orText: "或",
      emailMe: "直接发邮件给我",
      bookCall: "预约 30 分钟介绍电话",
      downloadResume: "下载简历",
      followTitle: "在别处找到我",
    },
    footer: {
      tagline: "前端工程师 & UI/UX 设计师。构建者。交付者。",
      quote: "优秀的 UI 并不是魔法。它不过是上千次默默的迭代、大量的咖啡因，以及一位真正在乎设计的开发者。",
      builtWith: "用心设计与构建。Next.js、TypeScript、Tailwind CSS、Figma。",
      rights: "保留所有权利。",
      backToTop: "回到顶部",
      quickLinks: "快速链接",
      connect: "连接",
    },
  },
};
