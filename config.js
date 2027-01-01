// Single configuration file for Anjali Karagatla's modeling portfolio.
// Replace bracketed values and image paths with your real details and photos.

window.SITE_CONFIG = {
  name: "Anjali Karagatla",
  tagline: "Modeling Portfolio",

  // Summary line displayed beneath the Gallery heading (inspired by editorial comp cards).
  // Set any item to "" to omit it automatically.
  summary: [
    "[Location]",
    "[Height]",
    "[Dress Size]"
  ],

  navigation: [
    { label: "Gallery", href: "#gallery" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
    { label: "Credits", href: "#credits" }
  ],

  categories: ["All", "Fashion", "Beauty", "Lifestyle", "Fitness"],

  about: {
    heading: "About",
    bio: "[Add a concise biography here — location, representation status, modeling focus, and availability for editorial, commercial, beauty, lifestyle, or fitness bookings.]"
  },

  details: {
    heading: "Details",
    items: [
      { label: "Location", value: "[City, State / Country]" },
      { label: "Height", value: "[Height]" },
      { label: "Bust", value: "[Bust]" },
      { label: "Waist", value: "[Waist]" },
      { label: "Hips", value: "[Hips]" },
      { label: "Eyes", value: "[Eye Color]" },
      { label: "Hair", value: "[Hair Color / Texture]" },
      { label: "Shoe", value: "[Shoe Size]" }
    ]
  },

  contact: {
    heading: "Contact",
    note: "Available for direct bookings, collaborations, and agency inquiries.",
    email: "[email@example.com]",
    instagram: {
      label: "[@instagram_handle]",
      url: "https://instagram.com/"
    },
    pdf: {
      label: "Download Portfolio PDF",
      url: "assets/Anjali-Karagatla-Portfolio.pdf",
      filename: "Anjali-Karagatla-Portfolio.pdf"
    }
  },

  credits: {
    heading: "Credits",
    note: "Replace the placeholders below with verified collaborations, publications, and creative teams.",
    items: [
      { role: "Photography", name: "[Photographer Name]", project: "[Project / Series]" },
      { role: "Styling", name: "[Stylist Name]", project: "[Project / Series]" },
      { role: "Hair & Makeup", name: "[HMUA Name]", project: "[Project / Series]" },
      { role: "Publication / Brand", name: "[Publication or Brand]", project: "[Project / Series]" }
    ]
  },

  // Replace each placeholder SVG in assets/images/ with your own optimized JPG/WebP/PNG.
  // Recommended: keep width ~1200-1800px for crisp lightbox display and fast loading.
  // aspect values control placeholder ratio before image loads: "portrait" (3:4), "tall" (2:3), "editorial" (4:5), "square" (1:1), "landscape" (4:3).
  gallery: [
    {
      id: "fashion-01",
      src: "assets/images/fashion-01.svg",
      alt: "Fashion placeholder 01",
      category: "Fashion",
      aspect: "tall",
      caption: "Fashion 01 — [Replace with photo]"
    },
    {
      id: "beauty-01",
      src: "assets/images/beauty-01.svg",
      alt: "Beauty placeholder 01",
      category: "Beauty",
      aspect: "portrait",
      caption: "Beauty 01 — [Replace with photo]"
    },
    {
      id: "lifestyle-01",
      src: "assets/images/lifestyle-01.svg",
      alt: "Lifestyle placeholder 01",
      category: "Lifestyle",
      aspect: "editorial",
      caption: "Lifestyle 01 — [Replace with photo]"
    },
    {
      id: "fitness-01",
      src: "assets/images/fitness-01.svg",
      alt: "Fitness placeholder 01",
      category: "Fitness",
      aspect: "landscape",
      caption: "Fitness 01 — [Replace with photo]"
    },
    {
      id: "beauty-02",
      src: "assets/images/beauty-02.svg",
      alt: "Beauty placeholder 02",
      category: "Beauty",
      aspect: "square",
      caption: "Beauty 02 — [Replace with photo]"
    },
    {
      id: "fashion-02",
      src: "assets/images/fashion-02.svg",
      alt: "Fashion placeholder 02",
      category: "Fashion",
      aspect: "portrait",
      caption: "Fashion 02 — [Replace with photo]"
    },
    {
      id: "fitness-02",
      src: "assets/images/fitness-02.svg",
      alt: "Fitness placeholder 02",
      category: "Fitness",
      aspect: "tall",
      caption: "Fitness 02 — [Replace with photo]"
    },
    {
      id: "lifestyle-02",
      src: "assets/images/lifestyle-02.svg",
      alt: "Lifestyle placeholder 02",
      category: "Lifestyle",
      aspect: "square",
      caption: "Lifestyle 02 — [Replace with photo]"
    },
    {
      id: "fashion-03",
      src: "assets/images/fashion-03.svg",
      alt: "Fashion placeholder 03",
      category: "Fashion",
      aspect: "landscape",
      caption: "Fashion 03 — [Replace with photo]"
    },
    {
      id: "lifestyle-03",
      src: "assets/images/lifestyle-03.svg",
      alt: "Lifestyle placeholder 03",
      category: "Lifestyle",
      aspect: "portrait",
      caption: "Lifestyle 03 — [Replace with photo]"
    },
    {
      id: "beauty-03",
      src: "assets/images/beauty-03.svg",
      alt: "Beauty placeholder 03",
      category: "Beauty",
      aspect: "tall",
      caption: "Beauty 03 — [Replace with photo]"
    },
    {
      id: "fitness-03",
      src: "assets/images/fitness-03.svg",
      alt: "Fitness placeholder 03",
      category: "Fitness",
      aspect: "editorial",
      caption: "Fitness 03 — [Replace with photo]"
    }
  ],

  footer: {
    text: "© 2026 Anjali Karagatla. All rights reserved."
  }
};
