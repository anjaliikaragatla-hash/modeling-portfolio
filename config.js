// Single configuration file for Anjali Karagatla's modeling portfolio.
// Replace image paths in each outfit's `photos` array with your real JPG/WebP/PNG files.
// Add or remove outfits (or photos within an outfit) freely — the gallery adapts automatically.

window.SITE_CONFIG = {
  name: "Anjali Karagatla",
  eyebrow: "Editorial & Fitness Portfolio",
  tagline: "Modeling Portfolio",

  summary: [
    "Hyderabad / Vijayawada",
    "152.4 cm"
  ],

  navigation: [
    { label: "Portfolio", href: "#gallery" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" }
  ],

  about: {
    index: "02",
    heading: "About",
    statement: "Fresher with no prior modeling experience, based in Hyderabad and Vijayawada, seeking meaningful modeling opportunities.",
    bio: "I am a fitness and lifestyle creator open to fitness modeling, editorial concepts, and commercial collaborations."
  },

  details: {
    heading: "Details",
    items: [
      { label: "Location", value: "Hyderabad / Vijayawada" },
      { label: "Height", value: "152.4 cm" },
      { label: "Measurements", value: "32 – 25 – 36" },
      { label: "Bust", value: "32" },
      { label: "Waist", value: "25" },
      { label: "Hips", value: "36" },
      { label: "Eyes", value: "Black" },
      { label: "Hair", value: "Black — waist length, thick, straight" }
    ]
  },

  contact: {
    index: "03",
    heading: "Contact",
    note: "Available for direct bookings, fitness modeling, and collaborations.",
    email: "anjalikaragatla12@gmail.com",
    instagram: {
      label: "@anjaliii_karagatla",
      url: "https://www.instagram.com/anjaliii_karagatla/"
    },
    pdf: {
      label: "Download Portfolio PDF",
      url: "assets/Anjali-Karagatla-Portfolio.pdf",
      filename: "Anjali-Karagatla-Portfolio.pdf"
    }
  },

  // Each item below represents ONE outfit (look).
  // The first image (`photos[0]`) is the cover shown in the masonry grid with a subtle stack hint.
  // Clicking the cover opens a scrollable full-screen viewer with every photo in that outfit.
  outfits: [
    {
      id: "look-01",
      title: "Look 01",
      subtitle: "[Outfit Title]",
      aspect: "tall",
      photos: [
        { src: "assets/images/look-01-01.svg", alt: "Look 01 photo 1", caption: "Cover Frame" },
        { src: "assets/images/look-01-02.svg", alt: "Look 01 photo 2", caption: "Frame 02" },
        { src: "assets/images/look-01-03.svg", alt: "Look 01 photo 3", caption: "Frame 03" },
        { src: "assets/images/look-01-04.svg", alt: "Look 01 photo 4", caption: "Frame 04" }
      ]
    },
    {
      id: "look-02",
      title: "Look 02",
      subtitle: "[Outfit Title]",
      aspect: "portrait",
      photos: [
        { src: "assets/images/look-02-01.svg", alt: "Look 02 photo 1", caption: "Cover Frame" },
        { src: "assets/images/look-02-02.svg", alt: "Look 02 photo 2", caption: "Frame 02" },
        { src: "assets/images/look-02-03.svg", alt: "Look 02 photo 3", caption: "Frame 03" }
      ]
    },
    {
      id: "look-03",
      title: "Look 03",
      subtitle: "[Outfit Title]",
      aspect: "editorial",
      photos: [
        { src: "assets/images/look-03-01.svg", alt: "Look 03 photo 1", caption: "Cover Frame" },
        { src: "assets/images/look-03-02.svg", alt: "Look 03 photo 2", caption: "Frame 02" },
        { src: "assets/images/look-03-03.svg", alt: "Look 03 photo 3", caption: "Frame 03" }
      ]
    },
    {
      id: "look-04",
      title: "Look 04",
      subtitle: "[Outfit Title]",
      aspect: "landscape",
      photos: [
        { src: "assets/images/look-04-01.svg", alt: "Look 04 photo 1", caption: "Cover Frame" },
        { src: "assets/images/look-04-02.svg", alt: "Look 04 photo 2", caption: "Frame 02" },
        { src: "assets/images/look-04-03.svg", alt: "Look 04 photo 3", caption: "Frame 03" }
      ]
    },
    {
      id: "look-05",
      title: "Look 05",
      subtitle: "[Outfit Title]",
      aspect: "square",
      photos: [
        { src: "assets/images/look-05-01.svg", alt: "Look 05 photo 1", caption: "Cover Frame" },
        { src: "assets/images/look-05-02.svg", alt: "Look 05 photo 2", caption: "Frame 02" },
        { src: "assets/images/look-05-03.svg", alt: "Look 05 photo 3", caption: "Frame 03" }
      ]
    },
    {
      id: "look-06",
      title: "Look 06",
      subtitle: "[Outfit Title]",
      aspect: "tall",
      photos: [
        { src: "assets/images/look-06-01.svg", alt: "Look 06 photo 1", caption: "Cover Frame" },
        { src: "assets/images/look-06-02.svg", alt: "Look 06 photo 2", caption: "Frame 02" },
        { src: "assets/images/look-06-03.svg", alt: "Look 06 photo 3", caption: "Frame 03" },
        { src: "assets/images/look-06-04.svg", alt: "Look 06 photo 4", caption: "Frame 04" }
      ]
    },
    {
      id: "look-07",
      title: "Look 07",
      subtitle: "[Outfit Title]",
      aspect: "portrait",
      photos: [
        { src: "assets/images/look-07-01.svg", alt: "Look 07 photo 1", caption: "Cover Frame" },
        { src: "assets/images/look-07-02.svg", alt: "Look 07 photo 2", caption: "Frame 02" },
        { src: "assets/images/look-07-03.svg", alt: "Look 07 photo 3", caption: "Frame 03" }
      ]
    },
    {
      id: "look-08",
      title: "Look 08",
      subtitle: "[Outfit Title]",
      aspect: "editorial",
      photos: [
        { src: "assets/images/look-08-01.svg", alt: "Look 08 photo 1", caption: "Cover Frame" },
        { src: "assets/images/look-08-02.svg", alt: "Look 08 photo 2", caption: "Frame 02" },
        { src: "assets/images/look-08-03.svg", alt: "Look 08 photo 3", caption: "Frame 03" }
      ]
    }
  ],

  footer: {
    text: "© 2027 Anjali Karagatla. All rights reserved."
  }
};
