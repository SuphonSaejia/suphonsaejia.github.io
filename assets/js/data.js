/* ------------------------------------------------------------------
   Portfolio content — edit this file to update the website.
   Images live in assets/img/ (use the file name without ".jpg").
------------------------------------------------------------------- */

window.PORTFOLIO = {
  projects: [
    {
      id: "fastwork",
      title: "Fastwork.com",
      subtitle: "Portfolio & jobs app, built from scratch",
      company: "Changesea Pte. Ltd. (Fastwork)",
      role: "Software Engineer II",
      period: "2026 – Present",
      category: "Marketplace",
      tint: "#141414",
      icon: "icon-fastwork",
      dark: true,
      summary:
        "Built the new Fastwork.com mobile application from the ground up and delivered the complete app within a 4-month timeline.",
      highlights: [
        "<b>End-to-end mobile development</b> — built the new Fastwork.com app from scratch and shipped it in <b>4 months</b>.",
        "<b>Search &amp; Discovery</b> — high-performance Homepage and Storefront experiences: optimized UI rendering, list virtualization and state management for high-traffic customer journeys."
      ],
      screens: ["fw-1", "fw-2", "fw-3", "fw-4", "fw-5"],
      screenLabels: ["Explore", "Seller profile", "Service", "Post", "Search filter"],
      figma: "fw-figma",
      tags: ["Flutter", "Search & Discovery", "List virtualization", "State management", "Performance"],
      stores: {
        ios: "https://apps.apple.com/th/app/fastwork-com-portfolio-jobs/id6803826504",
        android: "https://play.google.com/store/apps/details?id=com.fastwork.pro"
      },
      links: [{ label: "fastwork.com", url: "https://fastwork.com" }]
    },
    {
      id: "fastwork-marketplace",
      title: "Fastwork Marketplace",
      subtitle: "Hire-freelancers marketplace app",
      company: "Changesea Pte. Ltd. (Fastwork)",
      role: "Software Engineer II",
      period: "2026 – Present",
      category: "Marketplace",
      tint: "#0568FF",
      icon: "icon-fastwork-marketplace",
      code: true,
      summary:
        "Fastwork's long-running freelance-hiring app, where clients search, chat with and pay verified freelancers across hundreds of service categories.",
      highlights: [
        "<b>Server-Driven UI</b> — architected <b>FastBrief</b>, a JSON-driven dynamic form engine so the server controls the UI without shipping a new app release.",
        "<b>Modular architecture</b> — refactored a monolithic Flutter codebase into reusable packages with Dependency Injection.",
        "<b>Testing &amp; code quality</b> — set up unit testing for core packages and made legacy modules testable to reduce regressions."
      ],
      screens: ["fwm-1", "fwm-2", "fwm-3", "fwm-4", "fwm-5"],
      cardScreens: ["fwm-2", "fwm-1", "fwm-3"],
      screenLabels: ["Home", "Search results", "Service", "FastBrief intro", "FastBrief form"],
      figma: "fwm-figma",
      tags: ["Flutter", "Server-Driven UI", "Modular packages", "Dependency Injection", "Unit testing"],
      stores: {
        ios: "https://apps.apple.com/th/app/fastwork-hire-freelancers/id1154830520",
        android: "https://play.google.com/store/apps/details?id=com.fastwork.app"
      }
    },
    {
      id: "oho-chat",
      title: "Oho Chat",
      subtitle: "Omnichannel customer-chat inbox",
      company: "Oho Experience Co., Ltd.",
      role: "Senior Software Engineer (Flutter)",
      period: "2022 – 2026",
      category: "SaaS · Chat",
      tint: "#F0574F",
      icon: "icon-oho",
      summary:
        "One inbox for admin teams to answer customer chats from LINE, Facebook and other channels — faster replies, everything in one place.",
      highlights: [
        "<b>Architected and maintained</b> a scalable Oho Chat app with <b>Clean Architecture</b> and <b>GetX</b>, keeping business logic decoupled from UI.",
        "<b>Real-time chat module</b> — worked with backend to optimize <b>WebSocket</b> connections and API payloads for lower latency and better sync.",
        "<b>Automated CI/CD</b> with <b>GitLab CI</b> and <b>Fastlane</b> for iOS and Android builds, enabling seamless OTA updates.",
        "<b>Stability</b> — used <b>Firebase Crashlytics</b> to find and fix rendering bottlenecks and crashes, significantly reducing crash rates.",
        "<b>Modular Flutter libraries</b> published on <b>pub.dev</b> to standardize internal tooling and reuse code across projects — e.g. <a class=\"inline-link\" href=\"https://pub.dev/packages/ohochat_address\" target=\"_blank\" rel=\"noopener\">ohochat_address</a>, a Thai address package with full 160/160 pub points."
      ],
      screens: ["oho-1", "oho-2", "oho-3", "oho-4"],
      figma: "oho-figma",
      tags: ["Flutter", "GetX", "Clean Architecture", "WebSocket", "GitLab CI", "Fastlane", "Crashlytics"],
      links: [{ label: "ohochat_address on pub.dev", url: "https://pub.dev/packages/ohochat_address" }],
      stores: {
        ios: "https://apps.apple.com/us/app/oho-chat/id1584095110",
        android: "https://play.google.com/store/apps/details?id=com.boonmeelab.ohochat"
      }
    },
    {
      id: "go-krungsri",
      title: "GO by Krungsri Auto",
      subtitle: "Lifestyle super-app for car owners",
      company: "Lansing Business Systems Co., Ltd.",
      client: "Ayudhya Capital Auto Lease PCL",
      role: "Flutter Developer",
      period: "2021 – 2022",
      category: "Automotive · Finance",
      tint: "#FFC21A",
      icon: "icon-go",
      summary:
        "A lifestyle app for Krungsri Auto customers, every car owner and anyone looking to buy a car in Thailand.",
      highlights: [
        "<b>Hybrid development</b> — embedded Flutter modules into the existing native iOS and Android apps.",
        "<b>Secure communication bridge</b> with <b>Method Channels</b> for efficient two-way data flow between Flutter and native layers.",
        "<b>Performance</b> — resolved rendering bottlenecks and reduced UI latency for a native-like experience.",
        "<b>Stability</b> — managed Flutter Engine lifecycles to minimize crashes during module transitions."
      ],
      screens: ["go-1", "go-2", "go-3"],
      figma: "go-figma",
      tags: ["Flutter add-to-app", "Swift", "Kotlin", "Method Channels", "Engine lifecycle"],
      stores: {
        ios: "https://apps.apple.com/th/app/go-by-krungsri-auto/id1489440875",
        android: "https://play.google.com/store/apps/details?id=com.krungsriauto.superapp.go"
      }
    },
    {
      id: "gb-wallet",
      title: "GB Wallet",
      subtitle: "E-wallet for every payment",
      company: "Natachat Co., Ltd.",
      role: "Mobile Developer",
      period: "2020 – 2021",
      category: "Fintech",
      tint: "#0F3C6E",
      icon: "icon-gbwallet",
      dark: true,
      summary:
        "One e-wallet for every payment — transfers, top-ups, games, travel and promotions — built for the spending lifestyle of a new generation.",
      highlights: [
        "<b>Secure payment gateway integration</b> and transaction management to high security standards.",
        "<b>Core features and pixel-perfect UI</b>, integrating RESTful APIs for secure transactions and data sync.",
        "<b>Release lifecycle</b> — delivered stable, optimized builds for Android and iOS.",
        "<b>Unit &amp; integration testing</b> to keep the experience smooth across devices."
      ],
      screens: ["gbwallet-1", "gbwallet-2", "gbwallet-3"],
      figma: "gbwallet-figma",
      tags: ["Flutter", "REST API", "Payment gateway", "Security", "Testing"],
      stores: {
        ios: "https://apps.apple.com/th/app/gb-wallet/id1543890382",
        android: "https://play.google.com/store/apps/details?id=com.gbprimepay.gbwallet"
      }
    },
    {
      id: "santapay",
      title: "SantaPay",
      subtitle: "Buy Now, Pay Later shopping",
      company: "Natachat Co., Ltd.",
      role: "Mobile Developer",
      period: "2020 – 2021",
      category: "E-commerce · BNPL",
      tint: "#F2264B",
      icon: "icon-santapay",
      dark: true,
      summary:
        "SantaPay is a “Buy Now, Pay Later” (BNPL) shopping app — browse stores and products, then pay later.",
      highlights: [
        "<b>End-to-end shopping experience</b> — store browsing, categories and product pages.",
        "<b>Product catalog management</b> and <b>payment integration</b>.",
        "<b>Pixel-perfect UI</b> built from Figma, connected to RESTful APIs.",
        "<b>Release lifecycle</b> for both Android and iOS."
      ],
      screens: ["santapay-1", "santapay-2", "santapay-3"],
      figma: "santapay-figma",
      tags: ["Flutter", "E-commerce", "Payment integration", "REST API"],
      stores: {
        ios: "https://apps.apple.com/th/app/santapay/id6443444403",
        android: "https://play.google.com/store/apps/details?id=com.santapay.dev"
      }
    },
    {
      id: "c-site",
      title: "C-Site",
      subtitle: "Construction site management",
      company: "Internal application",
      role: "Mobile Developer",
      category: "Enterprise",
      tint: "#3F8EDB",
      dark: true,
      summary:
        "Mobile app for construction teams: sign in, follow project progress on a dashboard and check in site activities step by step.",
      highlights: [
        "<b>Project dashboard</b> with progress charts and status summaries.",
        "<b>Activity check-in flow</b> for each stage of site work.",
        "<b>UI built from Figma</b> across mobile screens."
      ],
      screens: ["csite-1", "csite-2", "csite-3"],
      figma: "csite-figma",
      tags: ["Flutter", "Enterprise", "Dashboard", "REST API"]
    },
    {
      id: "logo-liv",
      title: "Logo LIV",
      subtitle: "Logo maker app",
      company: "Internal application",
      role: "Mobile Developer",
      category: "Creative tool",
      tint: "#EE5A2F",
      dark: true,
      summary:
        "A logo maker: pick a template, then edit text, shapes and colours on a canvas to create a logo.",
      highlights: [
        "<b>Template gallery</b> and a canvas-style editor for text, shapes and colours.",
        "<b>Custom UI components</b> — text styling controls (font, alignment, letter and line spacing) and colour pickers.",
        "<b>UI built from Figma</b> design boards."
      ],
      screens: ["logoliv-1", "logoliv-2", "logoliv-3"],
      figma: "logoliv-figma",
      tags: ["Flutter", "Custom UI components", "Editor"]
    },

    // Side projects: shown on the website only. "personal: true" keeps them out of present.html.
    {
      id: "simwealth",
      title: "SimWealth",
      subtitle: "Personal finance coach app",
      company: "Side project",
      role: "Flutter Developer",
      period: "2026 – Present",
      category: "Fintech",
      tint: "#3157D5",
      icon: "icon-simwealth",
      personal: true,
      summary:
        "A calm money coach that scores your financial health, turns a monthly budget into what you can spend today, and plans your savings goals — in Thai and English.",
      highlights: [
        "<b>Financial-health score</b> from 0 to 100, built from savings rate, emergency-fund cover, spending discipline and debt, with tips to raise it.",
        "<b>Goals you can simulate</b> — try a bigger monthly amount, a lump sum or another saving style before you commit.",
        "<b>On-device slip OCR</b> with ML Kit reads bank-transfer slips from the camera, gallery or share sheet; nothing is uploaded and it works offline.",
        "<b>Native features</b> — home-screen widgets and share extensions on iOS and Android, daily reminders and push announcements.",
        "<b>Privacy by design</b> — the ledger stays on the device, and tests fail the build if analytics could carry money data."
      ],
      screens: ["sw-1", "sw-2", "sw-3", "sw-4", "sw-5", "sw-6"],
      cardScreens: ["sw-1", "sw-6", "sw-4"],
      screenLabels: ["Welcome", "Pick a goal", "Plan story", "Explore the plan", "Goals", "Goal detail"],
      tags: ["Flutter", "Riverpod", "drift (SQLite)", "ML Kit OCR", "Home widgets", "Firebase"],
      stores: {
        ios: "https://apps.apple.com/th/app/simwealth/id6797268065",
        android: "https://play.google.com/store/apps/details?id=com.simwealth.app"
      },
      links: [{ label: "simwealth.co", url: "https://simwealth.co/" }]
    },
    {
      id: "shipsheet",
      title: "ShipSheet",
      subtitle: "AI invoice-to-customs-data web app",
      company: "Side project",
      role: "Solo Developer",
      period: "2026",
      category: "AI · Web app",
      tint: "#E4E1FF",
      icon: "icon-shipsheet",
      personal: true,
      web: true,
      summary:
        "A web app that turns supplier invoices — PDF or photo — into checked, ready-to-use data for import customs declarations.",
      highlights: [
        "<b>AI document reading</b> — Gemini through <b>Firebase AI Logic</b> reads the header and every line of an invoice.",
        "<b>Secure by default</b> — no API key in the browser; <b>App Check</b> (reCAPTCHA Enterprise) rejects calls that don’t come from the site.",
        "<b>Three layers of checks</b> — quantity × price and totals, the supplier’s past invoices, and customs codes such as 8-digit HS codes.",
        "<b>Live operations</b> — <b>Remote Config</b> switches AI models with fallbacks and turns on a maintenance page without a redeploy.",
        "<b>Ready to use</b> — copy each field into the declaration or export Excel, CSV or TXT; files stay in the browser and go to Gemini only to be read."
      ],
      screens: ["ship-1", "ship-2", "ship-3"],
      screenLabels: ["Home", "How it works", "What it catches"],
      tags: ["Flutter Web", "Firebase", "Gemini", "App Check", "Remote Config", "MVVM"],
      links: [{ label: "shipsheet.web.app", url: "https://shipsheet.web.app" }]
    }
  ],

  experience: [
    {
      role: "Software Engineer II",
      company: "Changesea Pte. Ltd. (Fastwork)",
      period: "2026 – Present",
      initials: "fw",
      photo: "team-fastwork",
      projects: ["fastwork", "fastwork-marketplace"],
      bullets: [
        "Built the new <b>Fastwork.com</b> mobile app from the ground up, delivered within <b>4 months</b>.",
        "High-performance <b>Search &amp; Discovery</b> for Homepage and Storefront: UI rendering, list virtualization, state management.",
        "Architected <b>FastBrief</b>, a JSON-driven <b>Server-Driven UI</b> form engine — no app release needed for new forms.",
        "Refactored a monolithic Flutter codebase into <b>modular packages</b> with Dependency Injection.",
        "Established <b>unit testing</b> for core packages and improved legacy module testability."
      ]
    },
    {
      role: "Senior Software Engineer (Flutter)",
      company: "Oho Experience Co., Ltd.",
      period: "2022 – 2026",
      photo: "team-oho",
      projects: ["oho-chat"],
      bullets: [
        "Architected and maintained <b>Oho Chat</b> with <b>Clean Architecture</b> and <b>GetX</b>.",
        "Real-time chat module — optimized <b>WebSocket</b> connections and API payloads with the backend team.",
        "Automated <b>CI/CD</b> with <b>GitLab CI</b> + <b>Fastlane</b> for iOS and Android, plus OTA updates.",
        "Reduced crash rates using <b>Firebase Crashlytics</b> to fix rendering bottlenecks and stability issues.",
        "Published modular <b>Flutter libraries on pub.dev</b> for internal tooling and code reuse, such as <a class=\"inline-link\" href=\"https://pub.dev/packages/ohochat_address\" target=\"_blank\" rel=\"noopener\">ohochat_address</a>."
      ]
    },
    {
      role: "Flutter Developer",
      company: "Lansing Business Systems Co., Ltd.",
      period: "2021 – 2022",
      photo: "team-krungsri",
      note: "Client: Ayudhya Capital Auto Lease PCL (Krungsri Auto)",
      projects: ["go-krungsri"],
      bullets: [
        "Hybrid strategy for <b>GO by Krungsri Auto</b> — embedded Flutter modules into native iOS and Android apps.",
        "Secure <b>Method Channel</b> bridge for two-way data flow between Flutter and native layers.",
        "Reduced UI latency and resolved rendering bottlenecks for a native-like experience.",
        "Managed <b>Flutter Engine lifecycles</b> to minimize crashes during module transitions."
      ]
    },
    {
      role: "Mobile Developer",
      company: "Natachat Co., Ltd.",
      period: "2020 – 2021",
      photo: "team-natachat",
      projects: ["gb-wallet", "santapay"],
      bullets: [
        "Delivered end-to-end mobile apps for <b>Fintech (GB Wallet)</b> and <b>E-commerce (SantaPay)</b>.",
        "Core features and pixel-perfect UIs with RESTful APIs for secure transactions and data sync.",
        "Managed the complete <b>release lifecycle</b> for Android and iOS.",
        "<b>Unit &amp; integration testing</b> to minimize bugs across devices."
      ]
    }
  ],

  skills: [
    {
      title: "Languages & Frameworks",
      icon: "code",
      items: ["Flutter (Dart)", "Swift (iOS)", "Kotlin / Java (Android)", "Native modules (Method Channels)"]
    },
    {
      title: "Architecture & State",
      icon: "layers",
      items: ["Clean Architecture", "Server-Driven UI (SDUI)", "Modular Architecture", "Dependency Injection", "GetX", "Custom UI Components", "Design Patterns", "SOLID"]
    },
    {
      title: "DevOps & CI/CD",
      icon: "rocket",
      items: ["GitLab CI/CD", "GoCD", "Fastlane", "OTA Updates", "Automated deployment pipelines"]
    },
    {
      title: "Testing & Performance",
      icon: "gauge",
      items: ["Unit Testing", "Integration Testing", "E2E Testing", "Performance Optimization", "Memory Profiling", "UI Rendering Optimization", "List Virtualization", "Firebase Crashlytics"]
    },
    {
      title: "Tools",
      icon: "tool",
      items: ["Git (GitHub / GitLab)", "Sourcetree", "Postman", "Proxyman", "Pixel Perfect"]
    }
  ]
};
