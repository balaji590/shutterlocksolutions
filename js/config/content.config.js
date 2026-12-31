/**
 * ==========================================================================
 * SHUTTERLOCKSOLUTIONS — CONTENT CONFIGURATION
 * ==========================================================================
 * This is the ONLY file that should change for routine content updates:
 * phone number, email, services, FAQ, process steps, WhatsApp message, etc.
 *
 * Nothing below is rendered directly in HTML — every section in index.html
 * is built at runtime by js/components.js reading this object (Page Object
 * Model pattern: DATA -> COMPONENT BUILDER -> DOM).
 *
 * Do NOT hardcode business content anywhere else in the codebase.
 * ==========================================================================
 */
window.SITE_CONTENT = {

  siteUrl: "https://shutterlocksolutions.com/",

  brand: {
    name: "ShutterLockSolutions",
    tagline: "Digital solutions designed to help businesses grow.",
    logoSrc: "assets/logo-shutterlock.png", // relative to site root; components prefix with basePath when needed
  },

  contact: {
    phoneDisplay: "+91 95664 08789",
    phoneE164: "+919566408789",       // used for tel: links
    whatsappNumber: "919566408789",    // used for wa.me links (no + or spaces)
    whatsappMessage: "Hi ShutterLockSolutions, I'm interested in building a digital solution for my business.",
    email: "shutterlocksolutions@gmail.com",
  },

  social: {
    instagram: "https://www.instagram.com/shutterlock.ai/",
    facebook: "https://www.facebook.com/shutterlockai",
    youtube: "https://www.youtube.com/@shutterlockai",
  },

  nav: [
    { label: "Services", href: "#services" },
    { label: "How We Work", href: "#process" },
    { label: "Our Work", href: "#work" },
    { label: "Designs", href: "/designs/" },
    { label: "About", href: "#why" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "Digital Solutions For Growing Businesses",
    headline: "Your business deserves a stronger digital presence.",
    headlineAccentWords: 2, // number of trailing words (from headline) to highlight in accent color
    lead: "From websites, online stores and mobile apps to billing software, digital marketing, SEO, video editing and AI-powered videos — we build digital solutions that help businesses grow.",
    ctaPrimary: { label: "Start Your Project", href: "#contact" },
    ctaSecondary: { label: "Explore Our Services", href: "#services" },
    // Designs that take turns on the laptop and the phone (assets/home/).
    screens: [
      { name: "Fine jewellery", lap: "jewels", ph: "app-stay1" },
      { name: "Late night café", lap: "cafe", ph: "app-cafe1" },
      { name: "Hill stay", lap: "hillstay", ph: "app-stay2" },
      { name: "Headphone launch", lap: "gadgets", ph: "app-shop1" },
      { name: "Strength gym", lap: "gym", ph: "app-gym2" },
      { name: "Daily skincare", lap: "beauty", ph: "app-cafe3" },
    ],
  },

  valueStrip: {
    heading: "One Partner. Multiple Digital Solutions.",
  },

  /**
   * ------------------------------------------------------------------------
   * JOURNEY — curved digital-growth roadmap. Reuses the same 4-stage
   * concept as `process` below (Understand/Plan/Build/Grow) but with its
   * own copy, since this section replaces "The Reality" problem-list with
   * a different framing (the journey itself, not a pain-point list) while
   * `process` continues to power the separate "How We Work" section.
   * ------------------------------------------------------------------------
   */
  journey: {
    tag: "The Journey",
    heading: "Your digital growth is a journey, not a single service.",
    accentWord: "not a single service.",
    lead: "We connect the right digital capabilities at every stage — from understanding your business to building and growing it online.",
    steps: [
      { num: "01", title: "Understand", description: "Your business, audience and goals.", icon: "compass" },
      { num: "02", title: "Plan", description: "The right digital strategy for your next step.", icon: "route" },
      { num: "03", title: "Build", description: "Websites, commerce and business tools that work together.", icon: "code" },
      { num: "04", title: "Grow", description: "Marketing, SEO and content that move your business forward.", icon: "rocket" },
    ],
  },

  services: {
    tag: "What We Do",
    heading: "Everything your business needs to grow online.",
    items: [
      {
        num: "01",
        title: "Website Development",
        description: "Modern, responsive websites that turn visitors into customers.",
        slug: "website-development",
        tile: { img: "web", bg: "#2a5296", fg: "#ffffff", wide: true },
        icon: "website",
      },
      {
        num: "02",
        title: "E-commerce",
        description: "Online stores designed for browsing, trust and conversion.",
        slug: "ecommerce",
        tile: { img: "shop", bg: "#d9834a", fg: "#22100a" },
        icon: "cart",
      },
      {
        num: "03",
        title: "App Development",
        description: "Android and iPhone apps for orders, bookings, billing and your team.",
        slug: "app-development",
        tile: { img: "app", bg: "#d9b066", fg: "#231703" },
        icon: "code",
      },
      {
        num: "04",
        title: "Billing Software",
        description: "Practical software that simplifies billing and business operations.",
        slug: "billing-software",
        tile: { img: "bill", bg: "#1d7a5e", fg: "#ffffff" },
        icon: "invoice",
      },
      {
        num: "05",
        title: "Digital Marketing",
        description: "Reach the right audience and build a stronger digital presence.",
        slug: "digital-marketing",
        tile: { img: "mkt", bg: "#d63d38", fg: "#ffffff" },
        icon: "megaphone",
      },
      {
        num: "06",
        title: "SEO",
        description: "Improve discoverability so customers find your business online.",
        slug: "seo",
        tile: { img: "seo", bg: "#a9c0b1", fg: "#12302c" },
        icon: "search",
      },
      {
        num: "07",
        title: "AI Promotional Videos",
        description: "Scroll-stopping promotional videos created and edited with AI, built for your business.",
        slug: "ai-promotional-videos",
        tile: { img: "vid", bg: "#3d3370", fg: "#ffffff", wide: true },
        icon: "video",
      },
    ],
  },

  quiz: {
    tag: "Not Sure Where to Start?",
    heading: "Find the right service in 2 quick questions.",
    lead: "Answer a couple of questions and we'll point you to what fits your business.",
    retakeLabel: "Start Over",
    resultCtaPrimary: "View This Service",
    resultCtaSecondary: "Talk on WhatsApp",
    step1: {
      question: "What best describes your situation right now?",
      options: [
        { label: "I don't have a website yet", result: "website-development" },
        { label: "I want to sell products online", result: "ecommerce" },
        { label: "I want an app for my customers or my team", result: "app-development" },
        { label: "I need to simplify billing or operations", result: "billing-software" },
        { label: "I want to promote my business with video", result: "ai-promotional-videos" },
        { label: "I have a website but not enough customers", next: "step2" },
      ],
    },
    step2: {
      question: "What matters more right now?",
      options: [
        { label: "Getting found on Google search", result: "seo" },
        { label: "Reaching people through ads and social media", result: "digital-marketing" },
      ],
    },
  },

  why: {
    tag: "Why ShutterLockSolutions",
    heading: "Not just what looks good — what your business actually needs.",
    items: [
      { num: "01", title: "Business First", description: "We focus on what the business needs, not just what looks good." },
      { num: "02", title: "Built Around Your Goals", description: "Every solution we build has a clear purpose behind it." },
      { num: "03", title: "Modern & Responsive", description: "Designed for today's customers, across mobile and desktop." },
      { num: "04", title: "Long-Term Thinking", description: "We build solutions that can evolve as your business grows." },
    ],
  },

  process: {
    tag: "How We Work",
    heading: "From first call to going live.",
    // Existing wording kept — it's concise and makes no delivery promises.
    // `label` is a short "what happens at this stage" cue; `icon` maps to
    // the PROCESS_ICONS registry in js/components/homeSections.js.
    steps: [
      { num: "01", title: "Understand", description: "We understand your business, audience and goals.", label: "You share your goals", icon: "discover" },
      { num: "02", title: "Plan", description: "We define the right digital solution for you.", label: "We propose the approach", icon: "plan" },
      { num: "03", title: "Build", description: "We design and develop the full experience.", label: "We design and develop", icon: "build" },
      { num: "04", title: "Grow", description: "We help you improve your digital presence over time.", label: "Live, then improved", icon: "grow" },
    ],
  },

  // Sample reels. Add a video path to each item; the section stays hidden until
  // at least one item has a video.
  reels: {
    tag: "Our Edits",
    heading: "Watch the work before you book.",
    items: [
      { group: "edit", label: "Talking Head Reel", video: "assets/reels/plugins.mp4", poster: "assets/reels/plugins.jpg" },
      { group: "edit", label: "Tutorial Reel", video: "assets/reels/pr-tips.mp4", poster: "assets/reels/pr-tips.jpg" },
      { group: "ai", label: "AI Promo Video", video: "assets/reels/muse-ads.mp4", poster: "assets/reels/muse-ads.jpg" },
      { group: "edit", label: "Motion Graphics Reel", video: "assets/reels/map-recap.mp4", poster: "assets/reels/map-recap.jpg" },
      { group: "ai", label: "AI Phone Explainer", video: "assets/reels/widget.mp4", poster: "assets/reels/widget.jpg" },
      { group: "ai", label: "AI Character Explainer", video: "assets/reels/face-fix.mp4", poster: "assets/reels/face-fix.jpg" },
    ],
  },

  // designs/ page. Images live in assets/designs/<img>.webp (1200px wide).
  designs: {
    heading: "See it before we build it.",
    lead: "Websites and mobile apps, designed first. You pick the look and ask for changes, then we build it.",
    note: "These are design concepts. The names, prices, ratings and numbers inside them are samples.",
    home: ["hillstay", "app-shop", "gadgets", "homes"], // shown on the home page
    groups: [["all", "All designs"], ["shops", "Shops"], ["food", "Food"], ["services", "Services and stays"], ["apps", "Mobile apps"]],
    // `bg` and `fg` colour the gallery tile.
    projects: [
      { key: "jewels", group: "shops", title: "Fine jewellery", kind: "Jewellery store", bg: "#1d3470", fg: "#f4ead6", text: "A close-up of the ring fills the first screen, then the collection and an old gold exchange.", views: [{ label: "Home", img: "jewels", h: 1976 }] },
      { key: "beauty", group: "shops", title: "Daily skincare", kind: "Skincare and cosmetics", bg: "#f1d5c2", fg: "#3a130a", text: "One bottle, four ingredients and nothing to scroll past.", views: [{ label: "Home", img: "beauty", h: 1861 }] },
      { key: "hillstay", group: "services", title: "Hill stay", kind: "Resort and cottages", bg: "#c3cfc2", fg: "#1b2a22", text: "Morning mist on the first screen, with the booking bar ready to use.", views: [{ label: "Home", img: "hillstay", h: 2328 }] },
      { key: "homes", group: "services", title: "Interiors studio", kind: "Interiors and builders", bg: "#343d30", fg: "#ece8dc", text: "A full room with notes on each piece, and a clear week by week plan.", views: [{ label: "Home", img: "homes", h: 1811 }] },
      { key: "app-cafe", group: "apps", app: true, title: "Café app", kind: "Order, pay and collect", bg: "#efe0ca", fg: "#2a160a", text: "Pick, pay and collect.", views: [{ label: "Screens", img: "app-cafe", h: 1033 }] },
      { key: "app-shop", group: "apps", app: true, title: "Shop owner app", kind: "Billing, stock and daily sales", bg: "#ffdc7d", fg: "#10241d", text: "Billing, stock and sales on your phone.", views: [{ label: "Screens", img: "app-shop", h: 1033 }] },
      { key: "cafe", group: "food", title: "Late night café", kind: "Café and takeaway", bg: "#c4672b", fg: "#1a0e06", text: "One cup, warm light, and the menu right below it.", views: [{ label: "Home", img: "cafe", h: 1882 }] },
      { key: "gym", group: "services", title: "Strength gym", kind: "Gym and fitness", bg: "#ff5a1f", fg: "#0a0605", text: "Two words, one dumbbell, three simple plans.", views: [{ label: "Home", img: "gym", h: 1927 }] },
      { key: "gadgets", group: "shops", title: "Headphone launch", kind: "Mobiles and electronics", bg: "#1d1c1e", fg: "#f0a765", text: "A product launch page with the details people ask about.", views: [{ label: "Home", img: "gadgets", h: 2012 }] },
      { key: "app-stay", group: "apps", app: true, title: "Stay booking app", kind: "Cottages, dates and directions", bg: "#a9bcae", fg: "#1b2a22", text: "Choose, book and get there.", views: [{ label: "Screens", img: "app-stay", h: 1033 }] },
      { key: "app-gym", group: "apps", app: true, title: "Gym app", kind: "Workouts, attendance and renewals", bg: "#232327", fg: "#ff9468", text: "Workouts, attendance and renewals.", views: [{ label: "Screens", img: "app-gym", h: 1033 }] },
      { key: "cakes", group: "food", title: "Cake shop in Tamil", kind: "Bakery and cakes", bg: "#c5152b", fg: "#ffffff", text: "A complete Tamil design, for customers who read Tamil first.", views: [{ label: "Home", img: "cakes", h: 1630 }] },
      {
        key: "store", group: "shops", bg: "#12403c", fg: "#ffffff", title: "Eyewear store", kind: "Online store with stock admin",
        text: "A full online shop for an optical showroom: offers on the home page, filters, lens options, online payment and a stock screen for the owner.",
        views: [
          { label: "Home", img: "store-home-motion", h: 2815 }, { label: "Category", img: "store-category", h: 1496 },
          { label: "Product", img: "store-product", h: 1602 }, { label: "Checkout", img: "store-checkout", h: 1120 },
          { label: "Stock admin", img: "store-admin", h: 750 }, { label: "Home, second option", img: "store-home", h: 1753 },
        ],
      },
      {
        key: "silk", cover: 1, group: "shops", bg: "#6d1525", fg: "#f7e3b5", title: "Heritage silk", kind: "Silk saree store",
        text: "A rich, traditional look for a silk saree store, with collections sorted by occasion and a WhatsApp enquiry button on every page.",
        views: [{ label: "Home", img: "silk-home", w: 1536, h: 1024 }, { label: "Collections", img: "silk-collections", w: 760, h: 1024 }, { label: "About", img: "silk-about", w: 764, h: 1024 }],
      },
      {
        key: "menswear", group: "shops", bg: "#e4dccb", fg: "#1c1b19", title: "Everyday menswear", kind: "Menswear store",
        text: "A clean online store for a men's clothing shop, from the first look to an order sent on WhatsApp.",
        views: [{ label: "Home", img: "menswear-home", w: 962, h: 1241 }, { label: "Collections", img: "menswear-collections", w: 962, h: 984 }, { label: "Product", img: "menswear-product", w: 962, h: 1221 }, { label: "Offers", img: "menswear-offers", w: 962, h: 1219 }, { label: "Search and filters", img: "menswear-search", w: 962, h: 1196 }, { label: "Cart to WhatsApp", img: "menswear-cart", w: 962, h: 1142 }, { label: "New arrivals", img: "menswear-new", w: 962, h: 1134 }],
      },
      {
        key: "handloom", group: "shops", bg: "#75573a", fg: "#fff8ee", title: "Ivory handloom", kind: "Handloom saree brand",
        text: "A soft, premium look for a saree brand, built around one idea: see yourself in the saree before you buy.",
        views: [{ label: "Home", img: "handloom-home", w: 741, h: 1110 }, { label: "Collection", img: "handloom-collection", w: 741, h: 1110 }, { label: "Try it on", img: "handloom-experience", w: 741, h: 1110 }, { label: "The promise", img: "handloom-promise", w: 741, h: 1110 }, { label: "Collection, second option", img: "handloom-collection-2", w: 741, h: 1110 }, { label: "Our story", img: "handloom-story-2", w: 741, h: 1110 }],
      },
      {
        key: "dj", group: "services", bg: "#1a1030", fg: "#ffffff", title: "DJ and events", kind: "One website, four looks",
        text: "The same website drawn in four styles, so the client could choose a direction before any building started.",
        views: [
          { label: "Neon", img: "dj-neon", h: 2441 }, { label: "Gold", img: "dj-gold", h: 2492 },
          { label: "Festival", img: "dj-pop", h: 2417 }, { label: "Minimal", img: "dj-minimal", h: 2648 },
        ],
      },
    ],
    built: { title: "Built and live", text: "Eco Connex is a client store we designed and built. Open it and try the search, the cart and the WhatsApp checkout.", cta: "Open ecoconnex.in", href: "https://ecoconnex.in", img: "../assets/work/eco-scroll.webp", w: 1120, h: 3264 },
  },

  // Project planner: taps become a ready WhatsApp message.
  plan: {
    tag: "Plan Your Project",
    heading: "Tap what you need. Your message writes itself.",
    needLabel: "What do you need?",
    needs: ["Business website", "Online store", "Mobile app", "Billing software", "AI promo video", "Reel editing", "Google ranking (SEO)", "Social media marketing"],
    bizLabel: "Your business",
    bizPlaceholder: "Example: textile shop in Arani",
    whenLabel: "When do you want to start?",
    whens: ["This week", "This month", "Just exploring"],
    sendLabel: "Send on WhatsApp",
    note: "Opens WhatsApp with this message. You can edit it before sending.",
  },

  // Preferred call time in the contact section.
  callback: {
    heading: "Prefer a call? Pick a time.",
    slots: ["Morning", "Afternoon", "Evening"],
    sendLabel: "Request this call",
    note: "We'll confirm the exact time on WhatsApp.",
  },

  work: {
    tag: "Our Work",
    // Tabs above the preview. "site" shows the project below; the other two
    // show the reels with the matching `group`.
    tabs: [
      { key: "site", label: "Websites", icon: "website" },
      { key: "ai", label: "AI Videos", icon: "video", cta: { label: "See AI Videos", href: "ai-video/" } },
      { key: "edit", label: "Video Editing", icon: "play", cta: { label: "Start Your Project", href: "#contact" } },
    ],
    heading: "Built for real business goals.",
    emptyState: {
      title: "Our Work Is Growing",
      description: "We're currently building out our portfolio alongside new client projects. If you'd like to be one of our early showcase businesses, let's talk.",
      cta: { label: "Start a project with us", href: "#contact" },
    },
    // Reusable case-study schema. The first project with featured:true renders
    // as the large case study; any additional projects can be added to this
    // array later without changing the component.
    hasProjects: true,
    projects: [
      {
        featured: true,
        title: "Eco Connex",
        category: "EV Spare Parts E-commerce",
        // Every claim below was verified against the live site before being
        // listed here. Do not add capabilities that aren't actually shipped.
        description:
          "An e-commerce site for an EV spare parts supplier in Tiruvannamalai — built so riders, workshops and dealers can browse genuine parts and place an order without friction.",
        capabilities: [
          "Product catalogue",
          "Category navigation",
          "Shopping cart",
          "WhatsApp checkout",
          "Dealer / bulk enquiry",
          "Responsive design",
          "On-page SEO",
        ],
        meta: [
          { label: "Industry", value: "EV / Automotive" },
          { label: "Project", value: "E-commerce Website" },
          { label: "Focus", value: "Web Development + SEO" },
        ],
        previewUrl: "ecoconnex.in",
        previewImage: "assets/ecoconnex-preview.jpg",
        previewImageAlt: "Screenshot of the Eco Connex homepage — an EV spare parts online store with product categories, a hero banner and shop-now call to action.",
        // Full-page captures that glide inside the frame.
        tour: { desktop: "assets/work/eco-scroll.webp", phone: "assets/work/eco-scroll-phone.webp" },
        link: "https://ecoconnex.in",
        ctaLabel: "View Project",
      },
    ],
  },

  // Homepage teaser for the AI Promotional Videos service. Capability
  // labels are the same real ones from servicesDetail["ai-promotional-videos"]
  // .features.items — not separately invented copy. Kept short since the
  // full detail lives on the service page (this section links there).
  aiVideoSection: {
    tag: "AI Promotional Videos",
    heading: "Make your brand move.",
    headingAccentWords: 1,
    lead: "Scroll-stopping promotional videos created and edited with AI — built around your business and ready in 1 to 2 days once we have your details.",
    capabilities: ["AI-Generated Footage", "Editing & Pacing", "Platform-Ready Formats", "Ready in 1 to 2 days"],
    ctaLabel: "Create Your Video",
  },

  transform: {
    tag: "The Shift",
    heading: "From just having a business — to being found, trusted and chosen.",
    before: {
      label: "Before",
      title: "Just Having A Business",
      points: [
        "No proper website",
        "Scattered, manual processes",
        "Hard to find online",
        "Inconsistent branding",
      ],
    },
    after: {
      label: "After",
      title: "A Business People Can Find, Trust & Buy From",
      points: [
        "Professional, fast website",
        "Organised billing & operations",
        "Visible in search results",
        "A consistent digital ecosystem",
      ],
    },
  },

  faq: {
    tag: "FAQ",
    heading: "Questions Before You Get Started?",
    lead: "Here are a few things businesses usually want to know before starting a digital project.",
    items: [
      { q: "What type of websites do you build?", a: "We build modern, responsive business websites tailored to the business, audience and goals." },
      { q: "Do you build e-commerce websites?", a: "Yes. We can build e-commerce experiences designed around products, customers, payments and business requirements." },
      { q: "Do you build mobile apps?", a: "Yes. We design and build Android and iPhone apps. We show you the screens first, and start building once you approve them." },
      { q: "Can you build a website from scratch?", a: "Yes. We can take a project from initial idea and planning through design, development and launch." },
      { q: "Do you provide billing software?", a: "Yes. We provide practical billing software solutions based on the business workflow and requirements." },
      { q: "Do you provide SEO and digital marketing?", a: "Yes. SEO and digital marketing can be provided as part of a broader digital growth strategy or as individual services." },
      { q: "How long does a website take to build?", a: "The timeline depends on the scope, number of pages, features, content and integrations. After understanding the requirements, we can provide a realistic timeline." },
      { q: "Can you maintain the website after launch?", a: "Yes. Ongoing maintenance and improvements can be discussed based on the business requirements." },
      { q: "How do I get started?", a: "Simply tell us about your business and what you are trying to achieve. We will understand your requirements and suggest the right solution." },
    ],
  },

  cta: {
    heading: "Have a project in mind?",
    lead: "Tell us what you're building. We'll understand your requirements and help you choose the right digital solution.",
    ctaPrimary: { label: "Start Your Project", href: "#contact" },
    ctaSecondary: { label: "WhatsApp Us" }, // href built from contact.whatsappNumber
  },

  quickEnquiry: {
    tabLabel: "Quick Enquiry",
    heading: "Get a fast callback",
    lead: "Leave your details and we'll call you back — no long form to fill.",
    submitLabel: "Request Callback",
    submitLabelSending: "Sending…",
    submitLabelSuccess: "Thanks — we'll call you back soon.",
    submitLabelError: "Something went wrong — try WhatsApp instead.",
  },

  contactSection: {
    tag: "Get In Touch",
    heading: "Start the conversation.",
    lead: "Share a few details about your business and what you're trying to achieve. We'll come back to you with the right next step.",
    // Short, honest reassurance points — no response-time or outcome promises.
    reassurance: [
      "No obligation — an enquiry isn't a commitment",
      "We'll point you to the right service, even if it's a smaller one",
      "Your details are only used to reply to this enquiry",
    ],
    form: {
      // Get this from https://formspree.io after creating a form — looks
      // like "https://formspree.io/f/xxxxxabcd". Leave empty to disable
      // real submission (form will show a local-only confirmation instead).
      endpoint: "https://formspree.io/f/maewpenj",
      // `name` values are exactly what Formspree receives — do NOT rename
      // them without updating the Formspree form. `label` is the visible label.
      fields: [
        { name: "name",     label: "Your name",                   type: "text",     autocomplete: "name",         required: true, half: true },
        { name: "business", label: "Business name",               type: "text",     autocomplete: "organization", required: true, half: true },
        { name: "phone",    label: "Phone number",                type: "tel",      autocomplete: "tel",          required: true, half: true },
        { name: "email",    label: "Email address",               type: "email",    autocomplete: "email",        required: true, half: true },
        { name: "service",  label: "Service required",            type: "select",   required: true },
        { name: "message",  label: "Tell us about your business", type: "textarea", required: true, rows: 4 },
      ],
      servicePlaceholder: "Select a service",
      submitLabel: "Start the Conversation",
      submitLabelSending: "Sending…",
      submitLabelSuccess: "Message sent ✓",
      submitLabelError: "Something went wrong — try again",
      submitNote: "We'll review your enquiry and get back to you.",
      requiredNote: "Fields marked * are required.",
      services: ["Website Development", "E-commerce", "App Development", "Billing Software", "Digital Marketing", "SEO", "Not sure yet"],
    },
  },

  /**
   * ------------------------------------------------------------------------
   * LEGAL — Privacy Policy content. Kept factual and specific to what this
   * site actually does: Formspree for form delivery, Google Analytics for
   * traffic, WhatsApp for chat. No boilerplate clauses for things the site
   * doesn't do (no cookies banner copy, no ad-tracking language, etc.).
   * ------------------------------------------------------------------------
   */
  legal: {
    privacy: {
      heading: "Privacy Policy",
      updated: "Last updated: August 2026",
      sections: [
        {
          heading: "Who we are",
          paragraphs: [
            "ShutterLockSolutions (\"we\", \"us\") provides website development, e-commerce, app development, billing software, digital marketing, SEO and AI promotional video services. This policy explains what information we collect through this website and how we use it.",
          ],
        },
        {
          heading: "Information we collect",
          paragraphs: [
            "When you submit the contact form or the Quick Enquiry popup, we collect the details you provide — typically your name, phone number, email address, and any message or service you select. This is sent directly to us via Formspree, our form-handling provider, so we can respond to your enquiry.",
            "We do not ask for or store payment details, passwords, or any sensitive personal information through this website.",
          ],
        },
        {
          heading: "Analytics",
          paragraphs: [
            "We use Google Analytics to understand how visitors use this website — for example, which pages are viewed and roughly how visitors found us. Google Analytics uses cookies and collects information such as your approximate location, device type, and browsing behaviour on this site. This data is aggregated and used to improve the website; we do not use it to identify you personally.",
            "You can opt out of Google Analytics tracking using the Google Analytics Opt-out Browser Add-on, available at tools.google.com/dlpage/gaoptout.",
          ],
        },
        {
          heading: "WhatsApp and phone contact",
          paragraphs: [
            "If you contact us via WhatsApp or phone, that conversation is subject to WhatsApp's and your mobile carrier's own privacy practices, not this website's.",
          ],
        },
        {
          heading: "How we use your information",
          paragraphs: [
            "We use the details you submit solely to respond to your enquiry, discuss your project, and — if you go ahead — deliver the service you've asked for. We do not sell or rent your information to third parties.",
          ],
        },
        {
          heading: "Third-party services",
          paragraphs: [
            "This site uses Formspree (form delivery), Google Analytics (traffic insights), Google Fonts (typography), and Cloudflare (hosting/CDN). Each of these providers may process limited technical data (such as your IP address) as part of delivering their service.",
          ],
        },
        {
          heading: "Contact us",
          paragraphs: [
            "If you have questions about this policy or want your information removed from our records, contact us at shutterlocksolutions@gmail.com or call +91 95664 08789.",
          ],
        },
      ],
    },
  },

  footer: {
    quickLinks: [
      { label: "Home", href: "#top" },
      { label: "Services", href: "#services" },
      { label: "Our Work", href: "#work" },
      { label: "Designs", href: "/designs/" },
      { label: "About", href: "#why" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
    bottomNote: "Built for businesses ready to grow online.",
    year: new Date().getFullYear(),
  },

  /**
   * ------------------------------------------------------------------------
   * SERVICE PAGES — single source of truth for /services/<slug>/
   * ------------------------------------------------------------------------
   * Every service page is rendered by the SAME reusable ServicePage
   * component (js/components/servicePage.js) using ONE of the objects
   * below. To add a new service page in future:
   *   1. Add a new object here, keyed by slug.
   *   2. Create /services/<slug>/index.html copying an existing shell
   *      (only the <body data-service-slug="..."> value changes).
   * No component code needs to change for a new service.
   * ------------------------------------------------------------------------
   */
  servicesDetail: {

    "website-development": {
      slug: "website-development",
      navLabel: "Website Development",
      seo: {
        title: "Website Development Company | ShutterLockSolutions",
        description: "Need a new website for your business? We design and create modern, responsive websites built around your business, your customers and your goals.",
      },
      hero: {
        eyebrow: "Website Development",
        banner: "website-development-banner",
        headline: "Your website should work as hard as your business.",
        headlineAccentWords: 3,
        description: "Modern, responsive websites designed around your business, your customers and your goals.",
        ctaPrimary: { label: "Start Your Project" },
        ctaSecondary: { label: "Talk on WhatsApp" },
      },
      problem: {
        tag: "The Problem",
        heading: "An outdated website quietly costs you customers.",
        points: [
          "Looks dated on modern devices",
          "Poor mobile experience",
          "Confusing navigation",
          "Slow to load",
          "Unclear customer journey",
          "Low visitor trust",
        ],
      },
      solution: {
        tag: "Our Approach",
        heading: "Websites built around business goals, not just visuals.",
        body: "We design and build websites with your customers' journey in mind — clear navigation, fast performance, responsive layouts, and structure that's easy to maintain and grow as your business grows.",
      },
      features: {
        tag: "What's Included",
        heading: "Capabilities built into every website.",
        items: [
          { num: "01", title: "Responsive Design", description: "Looks and works correctly across mobile, tablet, laptop and desktop." },
          { num: "02", title: "Fast Performance", description: "Optimised loading so visitors don't drop off before the page appears." },
          { num: "03", title: "SEO-Ready Structure", description: "Semantic HTML and clean structure built to be discoverable." },
          { num: "04", title: "Conversion-Focused UX", description: "Clear pathways that guide visitors toward contacting you." },
        ],
      },
      benefits: {
        tag: "Business Outcome",
        heading: "What a stronger website means for your business.",
        points: [
          "Build stronger customer trust",
          "Make the business easier to discover",
          "Improve customer experience",
          "Create a professional online presence",
          "Make future growth easier",
        ],
      },
      faqs: [
        { q: "Do I need to provide the website content myself?", a: "We can work with content you provide, or help shape it together — either way, the structure and design are built around your business." },
        { q: "Will the website work well on mobile?", a: "Yes. Every website is designed responsive-first so it works properly across mobile, tablet and desktop." },
        { q: "Can the website be updated later?", a: "Yes. Websites are built to be maintainable, and updates or improvements can be discussed as your business evolves." },
      ],
      cta: {
        heading: "Ready to build a website that works as hard as you do?",
        lead: "Let's talk about what your business needs.",
      },
    },

    "ecommerce": {
      slug: "ecommerce",
      navLabel: "E-commerce",
      seo: {
        title: "E-commerce Website Development | ShutterLockSolutions",
        description: "Want to sell online? We build e-commerce websites and online stores designed around products, customers, payments and business requirements.",
      },
      hero: {
        eyebrow: "E-commerce Development",
        banner: "ecommerce-banner",
        headline: "An online store people can actually shop on.",
        headlineAccentWords: 3,
        description: "Product discovery, cart and checkout designed around how customers actually shop.",
        ctaPrimary: { label: "Start Your Project" },
        ctaSecondary: { label: "Talk on WhatsApp" },
      },
      problem: {
        tag: "The Problem",
        heading: "A hard-to-shop store loses sales before checkout.",
        points: [
          "Confusing product discovery",
          "Weak search and filtering",
          "Clunky cart experience",
          "Difficult checkout flow",
          "Poor mobile shopping experience",
          "Low buyer confidence",
        ],
      },
      solution: {
        tag: "Our Approach",
        heading: "Stores designed around browsing, trust and conversion.",
        body: "We structure categories, search and product pages around how customers actually shop, and design cart and checkout to reduce friction — so more visits turn into completed orders.",
      },
      features: {
        tag: "What's Included",
        heading: "Capabilities built into every store.",
        items: [
          { num: "01", title: "Product Discovery", description: "Clear categories and search so customers find what they want quickly." },
          { num: "02", title: "Cart & Checkout", description: "A streamlined path from product page to completed order." },
          { num: "03", title: "Mobile Shopping", description: "Designed for the majority of customers shopping from their phone." },
          { num: "04", title: "Customer Experience", description: "Product pages and flows built around buyer confidence." },
        ],
      },
      benefits: {
        tag: "Business Outcome",
        heading: "What a better store means for your business.",
        points: [
          "Sell to customers online, not just in person",
          "Reduce drop-off during checkout",
          "Give customers a trustworthy shopping experience",
          "Make products easier to discover",
          "Create a store that can grow with your catalogue",
        ],
      },
      faqs: [
        { q: "Can I manage products myself after launch?", a: "Yes, the store is set up so you can manage your product catalogue going forward." },
        { q: "Do you handle payment setup?", a: "Payment methods are configured as part of the build based on what your business needs." },
        { q: "Can the store grow as I add more products?", a: "Yes. The structure is built to scale as your catalogue and traffic grow." },
      ],
      cta: {
        heading: "Ready to sell online without the friction?",
        lead: "Let's talk about what your store needs.",
      },
    },

    "app-development": {
      slug: "app-development",
      navLabel: "App Development",
      seo: {
        title: "Mobile App Development, Android and iPhone | ShutterLockSolutions",
        description: "We design and build Android and iPhone apps for shops, cafés, gyms, stays and service businesses. See your app screens before we build anything.",
      },
      hero: {
        eyebrow: "App Development",
        banner: "app-development-banner",
        headline: "Your business, one tap away on every phone.",
        headlineAccentWords: 3,
        description: "Android and iPhone apps for orders, bookings, billing and your team. You see and approve every screen before we build.",
        ctaPrimary: { label: "Start Your Project" },
        ctaSecondary: { label: "Talk on WhatsApp" },
      },
      problem: {
        tag: "The Problem",
        heading: "Calls, chats and notebooks stop working as you grow.",
        points: [
          "Orders get lost in chat messages",
          "Customers call just to ask the status",
          "Regular customers have no easy way to reorder",
          "Bookings are written in a notebook",
          "Staff and owner see different numbers",
          "Renewals and reminders are missed",
        ],
      },
      solution: {
        tag: "Our Approach",
        heading: "We draw the screens first, then build the app.",
        body: "We start with what your customer or staff needs to do in the app, and draw those screens. You try them on your own phone and ask for changes. Building starts only when the screens feel right to you.",
      },
      features: {
        tag: "What's Included",
        heading: "What we take care of.",
        items: [
          { num: "01", title: "Screen Design", description: "Every screen in your colours, shown on a phone before building starts." },
          { num: "02", title: "Android and iPhone", description: "One app planned for both, so all your customers can use it." },
          { num: "03", title: "Payments and Alerts", description: "UPI and card payments, order updates and reminders where you need them." },
          { num: "04", title: "Owner's View", description: "A simple place for you to manage orders, items and customers." },
        ],
      },
      benefits: {
        tag: "Business Outcome",
        heading: "What an app changes for you.",
        points: [
          "Regular customers can reorder in a few taps",
          "Fewer calls about timing and status",
          "Bookings and bills in one place",
          "Offers and reminders reach people directly",
          "You can check the business from anywhere",
        ],
      },
      faqs: [
        { q: "Can I see the app before you build it?", a: "Yes. We design the main screens first and you can open them on your phone. Our Designs page has four app concepts you can look at now." },
        { q: "Do I need both Android and iPhone?", a: "Not always. We look at what your customers use and suggest where to start." },
        { q: "Will the app be on Play Store and App Store?", a: "Yes, we help you publish it. The stores charge their own account fees and review each app before it goes live." },
        { q: "How long does an app take?", a: "It depends on the number of screens and features. We give you a timeline once the screens are decided." },
        { q: "Can the app work with my website?", a: "Yes. The app and website can share the same products, orders and customers." },
      ],
      cta: {
        heading: "What should your app do first?",
        lead: "Tell us in one line. We'll show you how it could look.",
      },
    },

    "billing-software": {
      slug: "billing-software",
      navLabel: "Billing Software",
      seo: {
        title: "Billing Software Development | ShutterLockSolutions",
        description: "Simplify invoicing, customer records and business operations with practical billing software built around your workflow.",
      },
      hero: {
        eyebrow: "Billing Software",
        banner: "billing-banner",
        headline: "Billing that matches how your business actually works.",
        headlineAccentWords: 3,
        description: "Practical software that simplifies invoicing, customer records and business operations.",
        ctaPrimary: { label: "Start Your Project" },
        ctaSecondary: { label: "Talk on WhatsApp" },
      },
      problem: {
        tag: "The Problem",
        heading: "Manual billing quietly slows the whole business down.",
        points: [
          "Manual, error-prone invoicing",
          "Scattered customer records",
          "No consistent billing process",
          "Time lost on repetitive paperwork",
          "Difficult to track what's pending",
          "Hard to hand off or scale",
        ],
      },
      solution: {
        tag: "Our Approach",
        heading: "Practical software built around your billing workflow.",
        body: "We build billing tools around the way your business actually operates — not a generic template — so invoicing, customer records and day-to-day operations become simpler to manage.",
      },
      features: {
        tag: "What's Included",
        heading: "Capabilities built into every billing solution.",
        items: [
          { num: "01", title: "Invoicing", description: "Create and manage invoices without repetitive manual work." },
          { num: "02", title: "Customer Records", description: "Keep customer and billing information organised in one place." },
          { num: "03", title: "Business Operations", description: "Workflows shaped around how your business actually runs." },
          { num: "04", title: "Reporting", description: "Visibility into billing activity where applicable to your business." },
        ],
      },
      benefits: {
        tag: "Business Outcome",
        heading: "What better billing means for your business.",
        points: [
          "Spend less time on repetitive paperwork",
          "Reduce billing errors",
          "Keep customer records organised",
          "Get a clearer view of business operations",
          "Make day-to-day operations easier to manage",
        ],
      },
      faqs: [
        { q: "Will the software match how my business already works?", a: "Yes. We build around your existing billing workflow rather than forcing a generic template." },
        { q: "Can it grow as my business grows?", a: "Yes, solutions are built with future changes in mind." },
        { q: "Do you provide support after setup?", a: "Ongoing support and improvements can be discussed based on your requirements." },
      ],
      cta: {
        heading: "Ready to simplify your billing?",
        lead: "Let's talk about your current process.",
      },
    },

    "digital-marketing": {
      slug: "digital-marketing",
      navLabel: "Digital Marketing",
      seo: {
        title: "Digital Marketing Services | ShutterLockSolutions",
        description: "Reach the right audience and build a stronger digital presence with digital marketing services shaped around your business goals.",
      },
      hero: {
        eyebrow: "Digital Marketing",
        banner: "digital-marketing-banner",
        headline: "Reach the customers who are already looking for you.",
        headlineAccentWords: 4,
        description: "Reach the right audience and build a stronger digital presence around your business.",
        ctaPrimary: { label: "Start Your Project" },
        ctaSecondary: { label: "Talk on WhatsApp" },
      },
      problem: {
        tag: "The Problem",
        heading: "Being online isn't the same as being visible.",
        points: [
          "Low online visibility",
          "Inconsistent brand presence",
          "No clear content strategy",
          "Difficult to reach the right audience",
          "Unclear customer acquisition path",
          "Scattered messaging across platforms",
        ],
      },
      solution: {
        tag: "Our Approach",
        heading: "Marketing built around audience and business goals.",
        body: "We approach digital marketing around who your customers actually are — audience, content and campaign strategy shaped to build a consistent, recognisable presence for your business.",
      },
      features: {
        tag: "What's Included",
        heading: "Capabilities built into every marketing engagement.",
        items: [
          { num: "01", title: "Audience Strategy", description: "Understanding who your customers are and where they spend time." },
          { num: "02", title: "Content Direction", description: "Messaging and content shaped around your brand and audience." },
          { num: "03", title: "Campaign Strategy", description: "Structured campaigns built around business goals." },
          { num: "04", title: "Brand Presence", description: "A more consistent presence across the channels that matter." },
        ],
      },
      benefits: {
        tag: "Business Outcome",
        heading: "What stronger marketing means for your business.",
        points: [
          "Reach the audience most relevant to your business",
          "Build a more consistent brand presence",
          "Create a clearer customer acquisition path",
          "Make your business more recognisable",
          "Support long-term digital growth",
        ],
      },
      faqs: [
        { q: "Do you guarantee specific results?", a: "No — we don't make guaranteed-results claims. We focus on strategy built around your audience and goals." },
        { q: "Which platforms do you work with?", a: "This depends on where your audience actually is; we can discuss the right channels for your business." },
        { q: "Can this work alongside my existing website?", a: "Yes, digital marketing is designed to work alongside your existing or new digital presence." },
      ],
      cta: {
        heading: "Ready to build a stronger digital presence?",
        lead: "Let's talk about your audience and goals.",
      },
    },

    "seo": {
      slug: "seo",
      navLabel: "SEO",
      seo: {
        title: "SEO Services | Rank Higher on Google | ShutterLockSolutions",
        description: "Improve your search visibility on Google with technical and on-page SEO built for long-term organic growth.",
      },
      hero: {
        eyebrow: "SEO",
        banner: "seo-banner",
        headline: "Make your business easy for customers to find.",
        headlineAccentWords: 3,
        description: "Technical and on-page SEO built for long-term, organic search visibility.",
        ctaPrimary: { label: "Start Your Project" },
        ctaSecondary: { label: "Talk on WhatsApp" },
      },
      problem: {
        tag: "The Problem",
        heading: "If customers can't find you in search, you're invisible.",
        points: [
          "Low search visibility",
          "Weak technical SEO foundation",
          "Unclear on-page structure",
          "Content that misses search intent",
          "Falling behind competitors in search",
          "No long-term organic strategy",
        ],
      },
      solution: {
        tag: "Our Approach",
        heading: "SEO built on structure, intent and consistency.",
        body: "We focus on the technical and on-page fundamentals — site structure, content clarity and search intent — that support sustainable, long-term organic visibility rather than short-lived tricks.",
      },
      features: {
        tag: "What's Included",
        heading: "Capabilities built into every SEO engagement.",
        items: [
          { num: "01", title: "Technical SEO", description: "A clean, crawlable foundation search engines can understand." },
          { num: "02", title: "On-Page SEO", description: "Content and structure aligned with what customers search for." },
          { num: "03", title: "Search Intent", description: "Content shaped around what your customers are actually looking for." },
          { num: "04", title: "Long-Term Growth", description: "An organic approach built to compound over time." },
        ],
      },
      benefits: {
        tag: "Business Outcome",
        heading: "What better SEO means for your business.",
        points: [
          "Make it easier for customers to discover you",
          "Build long-term organic visibility",
          "Improve how search engines understand your site",
          "Support content that matches customer intent",
          "Reduce reliance on paid visibility alone",
        ],
      },
      faqs: [
        { q: "Can you guarantee a #1 Google ranking?", a: "No — no ethical SEO provider can guarantee specific rankings. We focus on strong technical and on-page fundamentals for sustainable visibility." },
        { q: "How long does SEO take to show results?", a: "Organic SEO is a long-term approach; timelines depend on your starting point, competition and consistency." },
        { q: "Does SEO work without a new website?", a: "SEO can often be applied to an existing website, depending on its current structure and condition." },
      ],
      cta: {
        heading: "Ready to become easier to find?",
        lead: "Let's talk about your current visibility.",
      },
    },

    "ai-promotional-videos": {
      slug: "ai-promotional-videos",
      navLabel: "AI Promotional Videos",
      seo: {
        title: "AI Promotional Video Creation | ShutterLockSolutions",
        description: "Get scroll-stopping promotional videos created and edited with AI for your business, ready in 1 to 2 days. No studio required.",
      },
      hero: {
        eyebrow: "AI Promotional Videos",
        headline: "Promotional videos, without the studio and the wait.",
        headlineAccentWords: 4,
        description: "Scroll-stopping promotional videos created and edited with AI, built around your business and your products.",
        ctaPrimary: { label: "Start Your Project" },
        ctaSecondary: { label: "Talk on WhatsApp" },
      },
      problem: {
        tag: "The Problem",
        heading: "Good video content is powerful — and usually out of reach.",
        points: [
          "Studio shoots are expensive and slow",
          "No in-house editing skill or time",
          "Social platforms reward video, not photos",
          "Generic templates don't reflect the business",
          "Hard to produce content consistently",
          "Competitors are already posting video",
        ],
      },
      solution: {
        tag: "Our Approach",
        heading: "AI-assisted video, shaped around your business.",
        body: "We use AI video generation and editing tools to produce promotional videos for your products, services or brand — built around your actual business rather than a generic template, ready in 1 to 2 days once we have your details, with no studio or film crew.",
      },
      features: {
        tag: "What's Included",
        heading: "Capabilities built into every video engagement.",
        items: [
          { num: "01", title: "AI-Generated Footage", description: "Promotional visuals created with AI tools, shaped around your products or services." },
          { num: "02", title: "Editing & Pacing", description: "Footage cut, paced and structured for attention on social and ads." },
          { num: "03", title: "Platform-Ready Formats", description: "Exported for the placements you need — reels, stories, ads, or web." },
          { num: "04", title: "Ready in 1 to 2 Days", description: "Counted from when we have all your details. No studio booking or film crew." },
        ],
      },
      benefits: {
        tag: "Business Outcome",
        heading: "What promotional video means for your business.",
        points: [
          "Show up where your customers already scroll",
          "Promote products without a studio shoot",
          "Post more consistently on social platforms",
          "Give ads and landing pages a stronger visual hook",
          "Stand out from competitors still using only photos",
        ],
      },
      faqs: [
        { q: "Is the video fully AI-generated, or edited from my own footage?", a: "Both are possible — we can generate promotional footage with AI, edit footage you already have, or combine the two depending on what fits your business." },
        { q: "What is the video used for?", a: "Typically social media (reels/stories), paid ads, or a website — we shape the format and length around where it will be used." },
        { q: "How long does a video take to produce?", a: "1 to 2 days, counted from when we have all your details." },
        { q: "Do I need to provide footage or a script?", a: "Not necessarily — we can work from a script or brief you provide, or help shape the concept together." },
      ],
      cta: {
        heading: "Ready to put your business in motion?",
        lead: "Let's talk about what you want to promote.",
      },
    },
  },
};
