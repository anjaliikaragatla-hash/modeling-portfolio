// Single configuration file for Anjali Karagatla's modeling portfolio.
// Replace image paths in each outfit's `photos` array with your real JPG/WebP/PNG files.
// Add or remove outfits (or photos within an outfit) freely — the gallery adapts automatically.

window.SITE_CONFIG = {
  name: "Anjali Karagatla",
  eyebrow: "Modeling Portfolio",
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
    statement: "Fresher with no prior modeling experience, based in Hyderabad and Vijayawada, open to all kinds of modeling opportunities.",
    bio: "Also a fitness and lifestyle creator with a confident presence on the ramp walk. Open to runway, commercial, print, editorial, traditional, lifestyle, and fitness projects."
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
    note: "Open to direct bookings and collaborations across all modeling categories, including runway and ramp walk.",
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
      title: "Evening Gown",
      subtitle: "Embellished Corset Silhouette",
      aspect: "tall",
      photos: [
        { src: "assets/images/look-01-01.jpg", alt: "Anjali Karagatla — Evening gown cover", caption: "Cover Frame" },
        { src: "assets/images/look-01-02.jpg", alt: "Anjali Karagatla — Evening gown golden hour", caption: "Frame 02" },
        { src: "assets/images/look-01-03.jpg", alt: "Anjali Karagatla — Evening gown back profile", caption: "Frame 03" },
        { src: "assets/images/look-01-04.jpg", alt: "Anjali Karagatla — Evening gown standing", caption: "Frame 04" },
        { src: "assets/images/look-01-05.jpg", alt: "Anjali Karagatla — Evening gown sunglasses portrait", caption: "Frame 05" },
        { src: "assets/images/look-01-06.jpg", alt: "Anjali Karagatla — Evening gown three-quarter", caption: "Frame 06" },
        { src: "assets/images/look-01-07.jpg", alt: "Anjali Karagatla — Evening gown soft pose", caption: "Frame 07" },
        { src: "assets/images/look-01-08.jpg", alt: "Anjali Karagatla — Evening gown side profile", caption: "Frame 08" }
      ]
    },
    {
      id: "look-02",
      title: "Traditional",
      subtitle: "Sarees & Half-Sarees",
      aspect: "tall",
      photos: [
        { src: "assets/images/look-02-01.jpg", alt: "Anjali Karagatla — Traditional look cover", caption: "Cover Frame" },
        { src: "assets/images/look-02-02.jpg", alt: "Anjali Karagatla — Red silk saree portrait", caption: "Frame 02" },
        { src: "assets/images/look-02-03.jpg", alt: "Anjali Karagatla — Red silk saree candid", caption: "Frame 03" },
        { src: "assets/images/look-02-04.jpg", alt: "Anjali Karagatla — Red silk saree full length", caption: "Frame 04" },
        { src: "assets/images/look-02-05.jpg", alt: "Anjali Karagatla — Red silk saree standing", caption: "Frame 05" },
        { src: "assets/images/look-02-06.jpg", alt: "Anjali Karagatla — Lavender half-saree seated", caption: "Frame 06" },
        { src: "assets/images/look-02-07.jpg", alt: "Anjali Karagatla — Magenta & green half-saree", caption: "Frame 07" },
        { src: "assets/images/look-02-08.jpg", alt: "Anjali Karagatla — Magenta & green half-saree portrait", caption: "Frame 08" },
        { src: "assets/images/look-02-09.jpg", alt: "Anjali Karagatla — Magenta & green half-saree detail", caption: "Frame 09" }
      ]
    },
    {
      id: "look-03",
      title: "Casual & Side Profile",
      subtitle: "Natural Light & Monochrome",
      aspect: "tall",
      photos: [
        { src: "assets/images/look-03-01.jpg", alt: "Anjali Karagatla — Monochrome portrait cover", caption: "Cover Frame" },
        { src: "assets/images/look-03-02.jpg", alt: "Anjali Karagatla — Side profile charcoal wall", caption: "Side Profile" },
        { src: "assets/images/look-03-03.jpg", alt: "Anjali Karagatla — Seated lawn editorial", caption: "Frame 03" },
        { src: "assets/images/look-03-04.jpg", alt: "Anjali Karagatla — Outdoor foliage portrait", caption: "Frame 04" },
        { src: "assets/images/look-03-05.jpg", alt: "Anjali Karagatla — Monochrome film close-up", caption: "Frame 05" },
        { src: "assets/images/look-03-06.jpg", alt: "Anjali Karagatla — Evening close-up portrait", caption: "Frame 06" },
        { src: "assets/images/look-03-07.jpg", alt: "Anjali Karagatla — Casual evening portrait", caption: "Frame 07" },
        { src: "assets/images/look-03-08.jpg", alt: "Anjali Karagatla — Casual candid frame", caption: "Frame 08" }
      ]
    },
    {
      id: "look-04",
      title: "Midnight Gown",
      subtitle: "Draped Evening Silhouette",
      aspect: "tall",
      photos: [
        { src: "assets/images/look-04-01.jpg", alt: "Anjali Karagatla — Midnight blue gown cover", caption: "Cover Frame" },
        { src: "assets/images/look-04-02.jpg", alt: "Anjali Karagatla — Midnight blue gown over-shoulder profile", caption: "Back Profile" },
        { src: "assets/images/look-04-03.jpg", alt: "Anjali Karagatla — Midnight blue gown portrait", caption: "Frame 03" },
        { src: "assets/images/look-04-04.jpg", alt: "Anjali Karagatla — Midnight blue gown soft pose", caption: "Frame 04" },
        { src: "assets/images/look-04-05.jpg", alt: "Anjali Karagatla — Midnight blue gown full length", caption: "Frame 05" }
      ]
    }
  ],

  footer: {
    text: "© 2027 Anjali Karagatla. All rights reserved."
  }
};
