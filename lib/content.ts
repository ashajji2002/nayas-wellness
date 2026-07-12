// Placeholder links — update these before launching.
export const links = {
  whatsapp: "https://wa.me/13212039535?text=Hi%20Asmae%2C%20I%20would%20like%20to%20learn%20more%20about%20Naya's%20Wellness.",
  whatsappCta: "https://wa.me/13212039535?text=Hi%20Asmae%2C%20I%20am%20ready%20to%20book%20a%20discovery%20call.",
  calendly: "https://calendly.com/YOUR_USERNAME/discovery", // TODO: update with your Calendly link
  stripe: "https://buy.stripe.com/YOUR_PAYMENT_LINK", // TODO: update with your Stripe payment link
  mainWebsite: "https://www.YOUR_DOMAIN.com", // TODO: update with your main website
  instagram: "https://instagram.com/YOUR_HANDLE", // TODO: optional
  linkedin: "https://linkedin.com/in/YOUR_PROFILE", // TODO: optional
} as const;

export const brand = {
  name: "Naya's Wellness",
  tagline: "Longevity · Biohacking · Emotional healing · Moroccan wellness",
  founderName: "Asmae Hajji",
  founderTitle: "Cardiac Sonographer · FDN Practitioner · Longevity Coach",
  location: "Florida, USA",
} as const;

export const hero = {
  headline: "Live longer. Feel deeper. Come back to yourself.",
  subheadline:
    "A premium longevity experience for successful professionals who are ready to restore vitality, regulate their nervous system, and optimize their health — guided by clinical expertise, functional nutrition, and the wisdom of Moroccan healing.",
  ctaPrimary: "Book your discovery call",
  ctaSecondary: "Message me on WhatsApp",
  reassurance: "Free 30-minute call · No commitment · Personalized to you",
} as const;

export const problem = {
  label: "Who I address",
  headline: "Built success. Lost vitality. Now ready for a new chapter.",
  description:
    "You have achieved professionally. Yet you may feel exhausted, inflamed, emotionally overwhelmed, or disconnected from your body. Conventional healthcare manages symptoms. I help you address the roots — metabolism, nervous system, emotional patterns, and environment — so you can perform and age on your own terms.",
  audience: [
    { label: "Executives", description: "High-stakes roles with high-stress bodies." },
    { label: "Entrepreneurs", description: "Burnout and erratic health habits." },
    { label: "Healthcare professionals", description: "Givers who rarely prioritize themselves." },
    { label: "High-performing women & men", description: "Ready to invest in preventive longevity." },
  ],
  cta: "See if this is for you",
} as const;

export const method = {
  label: "My approach",
  headline: "Where modern science meets Moroccan healing.",
  description:
    "After nearly two decades in cardiac sonography, I saw the limits of disease-centered care. Today I integrate Functional Diagnostic Nutrition, biohacking, heart-brain coherence, emotional healing, and immersive Moroccan retreats to create a whole-person transformation.",
  steps: [
    {
      number: "01",
      title: "Assess",
      description:
        "We start with functional lab insights and a full lifestyle review — sleep, stress, nutrition, movement, and emotional load.",
    },
    {
      number: "02",
      title: "Regulate",
      description:
        "Nervous system regulation, heart-brain coherence, breathwork, and targeted protocols restore resilience at the source.",
    },
    {
      number: "03",
      title: "Optimize",
      description:
        "Personalized nutrition, recovery, biohacking tools, and longevity habits tailored to your biology and goals.",
    },
    {
      number: "04",
      title: "Immerse",
      description:
        "Optional luxury Morocco retreats — Atlantic coast, Atlas Mountains, Sahara — where transformation deepens through culture and nature.",
    },
  ],
} as const;

export const services = {
  label: "Services",
  headline: "Choose your path",
  description:
    "Every offering combines clinical precision, functional depth, and human care. All programs are personalized and private.",
  items: [
    {
      title: "Functional Diagnostic Nutrition Program",
      price: "$2,500 – $6,000",
      description:
        "A personalized health optimization journey using functional labs, nutrition, sleep, stress, and lifestyle protocols.",
        cta: "Apply now",
      featured: false,
    },
    {
      title: "Biohacking & Longevity Coaching",
      price: "$3,000 – $10,000",
      description:
        "Performance optimization with evidence-informed biohacking tools, longevity strategies, and ongoing private coaching.",
        cta: "Apply now",
      featured: true,
    },
    {
      title: "Premium Morocco Wellness Retreat",
      price: "$7,000 – $15,000+",
      description:
        "An immersive luxury retreat combining functional nutrition, biohacking, hammam, medicinal plants, breathwork, and emotional healing.",
        cta: "Request details",
      featured: false,
    },
  ],
} as const;

export const bio = {
  label: "About Asmae",
  headline: "From cardiac imaging to whole-person healing.",
  paragraphs: [
    "I was born into an entrepreneurial family where service and excellence were non-negotiable. I came to the United States to become a physician, built several successful businesses, and ultimately spent nearly two decades as a cardiac sonographer — helping thousands of patients while deepening my understanding of the human heart.",
    "That clinical path revealed a gap: healthcare is exceptional at diagnosing disease, yet often lacks the time and tools to restore the root causes of vitality. So I returned to entrepreneurship with a new mission — to create a premium wellness company where modern science, Moroccan heritage, emotional healing, and longevity meet.",
  ],
  credentials: [
    "Experienced Cardiac Sonographer",
    "Functional Diagnostic Nutrition Practitioner",
    "Heart-Brain Coherence & Emotional Healing",
    "Biohacking & Longevity Science",
    "Moroccan Wellness Traditions",
  ],
  cta: "Book a discovery call",
} as const;

export const testimonial = {
  label: "Result",
  quote:
    "Working with Asmae helped me reconnect with my body in a way years of conventional advice never did. I sleep better, manage stress differently, and finally feel like my health is moving forward with my ambition.",
  author: "Executive client, 52",
  note: "Individual results vary. This is one client's experience.",
} as const;

export const faq = {
  label: "FAQ",
  headline: "Common questions",
  questions: [
    {
      q: "Who is Naya's Wellness for?",
      a: "Successful professionals, executives, entrepreneurs, and healthcare leaders aged 40–65 who want to optimize energy, resilience, metabolic health, and longevity through personalized, high-touch coaching.",
    },
    {
      q: "Do you replace my physician?",
      a: "No. My work is educational and coaching-focused. I use functional insights and lifestyle interventions to complement — not replace — conventional medical care. Always consult your physician for medical decisions.",
    },
    {
      q: "Are the retreats mandatory?",
      a: "Not at all. Many clients begin with remote coaching or FDN programs. Retreats are an optional immersive layer for those ready to accelerate transformation in Morocco.",
    },
    {
      q: "What makes your approach different?",
      a: "I combine clinical cardiac experience, Functional Diagnostic Nutrition, biohacking, heart-brain coherence, psychosomatic healing, and Moroccan wellness traditions into one integrated experience — body, mind, environment, and culture.",
    },
    {
      q: "How do I get started?",
      a: "Book a free discovery call or message me on WhatsApp. We will discuss your goals, review fit, and outline the right first step for you.",
    },
  ],
} as const;

export const contact = {
  label: "Contact",
  headline: "Ready to reclaim your vitality?",
  description:
    "Choose the simplest way to begin. I personally review every inquiry and reply within one business day.",
  methods: [
    {
      title: "WhatsApp",
      description: "Fast, private, direct messaging.",
      cta: "Message on WhatsApp",
      href: links.whatsapp,
    },
    {
      title: "Discovery call",
      description: "Free 30-minute call to explore fit and next steps.",
      cta: "Book on Calendly",
      href: links.calendly,
    },
    {
      title: "Secure payment",
      description: "Already decided? Complete your enrollment securely via Stripe.",
      cta: "Pay with Stripe",
      href: links.stripe,
    },
  ],
} as const;

export const footer = {
  headline: "Naya's Wellness",
  tagline: "Longevity · Biohacking · Emotional healing · Moroccan wellness",
  disclaimer:
    "The content on this site is for educational and informational purposes only and does not constitute medical advice. Always consult a qualified healthcare provider for personal medical decisions.",
  copyright: `© ${new Date().getFullYear()} Naya's Wellness. All rights reserved.`,
} as const;
