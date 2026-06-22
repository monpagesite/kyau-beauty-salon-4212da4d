export const siteContent = {
  business: {
    name: "Kyau Beauty Salon",
    phone: "080-4567-8901",
    email: "hello@kyaubeauty.com",
    address: "Lagos, Nigeria",
    hours: {
      weekday: "Monday - Friday: 9:00 AM - 7:00 PM",
      saturday: "Saturday: 10:00 AM - 6:00 PM",
      sunday: "Sunday: Closed"
    },
    social: {
      instagram: "https://instagram.com/kyaubeauty",
      facebook: "https://facebook.com/kyaubeauty",
      whatsapp: "https://wa.me/2348045678901"
    }
  },

  header: {
    logo: "Kyau Beauty",
    nav: [
      { label: "Services", href: "#services" },
      { label: "Gallery", href: "#gallery" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" }
    ],
    cta: "080-4567-8901"
  },

  hero: {
    badge: "Trusted by Lagos Brides",
    headline: "Your Beauty, Perfected by Expert Hands",
    subtext: "From everyday radiance to unforgettable bridal elegance — we bring your vision to life with premium products, skilled artistry, and a warm, welcoming touch.",
    ctaPrimary: "Book Your Appointment",
    ctaSecondary: "Call Us Now",
    trustBadge: "Rated 5.0 by 200+ happy clients",
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1600&q=80"
  },

  services: {
    overline: "Our Services",
    heading: "Transformative Beauty Experiences",
    subtext: "From bridal perfection to everyday glow — every service designed with you in mind.",
    items: [
      {
        id: "bridal",
        icon: "Sparkles",
        title: "Bridal Makeup Packages",
        description: "Your dream wedding look brought to life. Full glam, trials, touch-ups, and flawless execution on your special day using premium international brands.",
        pricing: "From ₦45,000",
        features: ["Pre-wedding trial", "Day-of styling", "Touch-up kit included"],
        featured: true
      },
      {
        id: "skincare",
        icon: "Heart",
        title: "Skincare Treatments",
        description: "Facials, deep cleansing, and brightening therapies tailored to your unique skin. Reveal your natural radiance.",
        pricing: "From ₦8,000",
        features: [],
        featured: false
      },
      {
        id: "hair",
        icon: "Scissors",
        title: "Hair Styling & Services",
        description: "Expert braiding, weaving, cuts, color, and special-occasion styles that turn heads.",
        pricing: "From ₦5,000",
        features: [],
        featured: false
      },
      {
        id: "consultation",
        icon: "User",
        title: "Personal Consultations",
        description: "One-on-one sessions to design your ideal look, from makeup to skincare routines.",
        pricing: "Complimentary with service",
        features: [],
        featured: false
      },
      {
        id: "products",
        icon: "Star",
        title: "Premium Products",
        description: "We use only trusted, high-quality international brands for results that last.",
        pricing: "Ask about our product line",
        features: [],
        featured: false
      }
    ]
  },

  gallery: {
    overline: "Real Results",
    heading: "Witness the Transformation",
    subtext: "Before and after moments that speak louder than words — real clients, real confidence.",
    images: [
      {
        id: 1,
        before: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
        after: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
        caption: "Bridal Glam Transformation"
      },
      {
        id: 2,
        before: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
        after: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=800&q=80",
        caption: "Natural Beauty Enhancement"
      },
      {
        id: 3,
        before: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80",
        after: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80",
        caption: "Special Occasion Makeup"
      },
      {
        id: 4,
        before: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
        after: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80",
        caption: "Skincare Treatment Results"
      }
    ]
  },

  testimonials: {
    overline: "Client Stories",
    heading: "Trusted by Brides Across Lagos",
    subtext: "Don't just take our word for it — hear from the women who trusted us with their most important moments.",
    items: [
      {
        id: 1,
        name: "Amara Okafor",
        role: "Bride, 2024",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
        quote: "I felt like an absolute queen on my wedding day. The team at Kyau listened to every detail and brought my vision to life flawlessly. My makeup lasted through tears, hugs, and dancing!",
        rating: 5
      },
      {
        id: 2,
        name: "Chioma Adeleke",
        role: "Regular Client",
        image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=400&q=80",
        quote: "I've been coming here for over a year and the consistency is incredible. My skin has never looked better, and I always leave feeling pampered and confident.",
        rating: 5
      },
      {
        id: 3,
        name: "Folake Williams",
        role: "Bride, 2023",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
        quote: "From the trial to the big day, everything was perfect. They made me feel so comfortable and beautiful. I still get compliments on my wedding photos a year later!",
        rating: 5
      }
    ]
  },

  about: {
    overline: "About Us",
    heading: "Where Expertise Meets Elegance",
    subtext: "Founded with a passion for celebrating natural beauty, Kyau Beauty Salon has become Lagos's trusted destination for brides and beauty enthusiasts who demand excellence.",
    story: "Our team of certified beauty professionals brings years of international training and local expertise to every appointment. We believe beauty is personal — that's why we take the time to understand your unique features, preferences, and vision before creating a look that's authentically you.",
    credentials: [
      "Certified professional makeup artists",
      "International product partnerships",
      "Over 500 satisfied brides",
      "Trained in advanced skincare techniques"
    ],
    brands: [
      "MAC Cosmetics",
      "Fenty Beauty",
      "Anastasia Beverly Hills",
      "La Roche-Posay",
      "The Ordinary"
    ],
    imageUrl: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80"
  },

  contact: {
    overline: "Get In Touch",
    heading: "Ready for Your Transformation?",
    subtext: "Book your appointment today and experience the Kyau difference. Whether it's your wedding day or a confidence boost, we're here for you.",
    form: {
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      phonePlaceholder: "Phone Number",
      servicePlaceholder: "Select a Service",
      datePlaceholder: "Preferred Date",
      messagePlaceholder: "Tell us about your vision...",
      submitButton: "Request Appointment"
    },
    services: [
      "Bridal Makeup Package",
      "Skincare Treatment",
      "Hair Styling",
      "Personal Consultation",
      "Other"
    ]
  },

  footer: {
    tagline: "Your beauty, our passion — celebrating confidence one client at a time.",
    quickLinks: [
      { label: "Services", href: "#services" },
      { label: "Gallery", href: "#gallery" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" }
    ],
    copyright: "© 2024 Kyau Beauty Salon. All rights reserved."
  }
} as const;

export type SiteContent = typeof siteContent;
