/**
 * ============================================================================
 * WEDDING INVITATION CONFIGURATION — EDIT EVERYTHING HERE
 * ============================================================================
 * Edit any text, date, time, venue, photos, music, or links below.
 * Save the file and refresh your browser to see changes immediately.
 */

window.INVITATION_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. COUPLE DETAILS
  // --------------------------------------------------------------------------
  couple: {
    brideName: "Hadiya",
    groomName: "Jaseem Jaleel",
    monogram: "H & J",
    tagline: "Two Souls • One Destiny • Written by Allah",
    subtitle: "In the Name of Allah, the Most Gracious, the Most Merciful",
    bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    bismillahTranslation: "Bismillahir Rahmanir Rahim",
    nikahTitle: "THE NIKAH CEREMONY OF",
  },

  // --------------------------------------------------------------------------
  // 2. WEDDING DATE, TIME & COUNTDOWN TARGET
  // --------------------------------------------------------------------------
  event: {
    // Format used for Countdown Timer (ISO 8601 with timezone, e.g. +05:30 for IST)
    isoDateTime: "2027-01-15T12:30:00+05:30",

    // Display Date & Time strings
    dateFull: "Friday, 15 January 2027",
    dateShort: "15 • 01 • 2027",
    day: "15",
    month: "01",
    year: "2027",
    monthName: "January",
    weekday: "Friday",
    time: "12:30 PM",
    ceremonyLabel: "Nikah Ceremony & Celebration",
    hijriNote: "Rajab 1448 AH (InshaAllah)",
  },

  // --------------------------------------------------------------------------
  // 3. VENUE & LOCATION LINKS
  // --------------------------------------------------------------------------
  venue: {
    sectionTitle: "The Venue",
    name: "Hayath Auditorium",
    addressLine: "Join us at Hayath Auditorium as we begin our blessed journey together.",
    timingNote: "Nikah & Celebration • 12:30 PM Onwards",
    mapUrl: "https://maps.app.goo.gl/dnxbEZ7m8BHBb9rN6",
    mapButtonText: "View Location on Google Maps",
  },

  // --------------------------------------------------------------------------
  // 4. OPENING COVER & INTERACTIVE PROMPTS
  // --------------------------------------------------------------------------
  cover: {
    preTitle: "You Are Cordially Invited To The Wedding Of",
    tapPrompt: "Tap to Open",
    coverHint: "With Blessings & Duas",
  },

  // --------------------------------------------------------------------------
  // 5. EMOTIONAL INVITATION MESSAGE & QURANIC VERSE
  // --------------------------------------------------------------------------
  message: {
    quranArabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    quranTranslation:
      "“And among His signs is that He created for you mates from among yourselves, that you may dwell in tranquility with them, and He has put love and mercy between your hearts.”",
    quranReference: "Surah Ar-Rum • 30:21",

    greeting: "Dear Family & Loved Ones,",
    paragraphs: [
      "With grateful hearts and boundless gratitude to Allah (SWT), we invite you to share in the joy of our sacred union.",
      "As two hearts unite in faith, love, and mercy, your presence and heartfelt duas mean the world to us as we begin our forever together.",
    ],
    duaQuote: "BarakAllahu Lakuma wa Baraka ‘Alaikuma wa Jama‘a Bainakuma fi Khair",
    duaTranslation:
      "May Allah bless you both, shower His blessings upon you, and unite you together in goodness.",
  },

  // --------------------------------------------------------------------------
  // 6. SCRATCH-TO-REVEAL DATE SECTION
  // --------------------------------------------------------------------------
  scratchSection: {
    eyebrow: "Save The Date",
    title: "Reveal Our Special Day",
    instruction: "✦ Scratch the golden seal to reveal the date ✦",
    fallbackButtonText: "Tap to Reveal",
    revealedBadge: "Alhamdulillah • Mark Your Calendar",
    revealedSubtext: "Friday, 15 January 2027 • 12:30 PM",
  },

  // --------------------------------------------------------------------------
  // 7. COUNTDOWN SECTION
  // --------------------------------------------------------------------------
  countdown: {
    eyebrow: "Counting Down The Moments",
    title: "The Celebration Begins In",
    completedMessage: "Alhamdulillah • Our Forever Has Begun!",
  },

  // --------------------------------------------------------------------------
  // 8. COUPLE PHOTO & GALLERY SECTIONS (Illustrated Islamic Couple Artwork)
  // --------------------------------------------------------------------------
  photos: {
    heroIllustration: "assets/images/couple-hero.jpg",
    heroAlt: "Illustrated Muslim groom in kufi cap and bride in modest hijab beneath a golden floral arch",

    storyTitle: "Together In Faith",
    storySubtitle: "United by Qadr, Guided by Dua",
    storyCaption:
      "Written in the heavens long before our paths ever crossed — walking forward together in tranquility, modesty, and grace.",
    storyIllustration: "assets/images/couple-dua.jpg",
    storyAlt: "Illustrated Muslim couple making wedding dua in a lantern-lit garden",

    galleryEyebrow: "Illustrated Moments",
    galleryTitle: "A Glimpse of Forever",
    gallery: [
      {
        src: "assets/images/couple-hero.jpg",
        caption: "Beneath the Sacred Arch",
        subtitle: "Hadiya & Jaseem Jaleel",
      },
      {
        src: "assets/images/couple-dua.jpg",
        caption: "Hands Raised in Dua",
        subtitle: "A prayer for barakah & eternal mercy",
      },
      {
        src: "assets/images/couple-garden.jpg",
        caption: "The Sacred Garden Walk",
        subtitle: "Stepping into a lifetime together",
      },
      {
        src: "assets/images/couple-nikah.jpg",
        caption: "Qubool Hai • Forever",
        subtitle: "15 January 2027 • Hayath Auditorium",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 9. BACKGROUND MUSIC
  // --------------------------------------------------------------------------
  music: {
    // To use your own uploaded MP3, place it in assets/audio/ and set src below:
    // Example: src: "assets/audio/wedding-nasheed.mp3"
    // Leave src as "" to use the built-in soothing celestial harp & ambient pad synthesizer.
    src: "",
    autoPlayOnOpen: true,
    volume: 0.45,
    labelPlaying: "Nasheed Ambient",
    labelPaused: "Music Paused",
  },

  // --------------------------------------------------------------------------
  // 10. WHATSAPP SHARING & FOOTER
  // --------------------------------------------------------------------------
  sharing: {
    whatsappButtonText: "Share Invitation on WhatsApp",
    calendarButtonText: "Add to Calendar",
    whatsappMessage:
      "Assalamu Alaikum! You are warmly invited to the Wedding of Hadiya & Jaseem Jaleel on Friday, 15 January 2027 at 12:30 PM at Hayath Auditorium. View our digital invitation here:",
  },

  footer: {
    note: "We look forward to celebrating with your prayers and presence.",
    signature: "With Love & Duas — Hadiya & Jaseem Jaleel",
  },
};
