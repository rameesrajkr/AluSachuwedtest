/**
 * Central Wedding Configuration
 * -----------------------------
 * Edit any event detail, copy, link, or optional family information in this single file.
 * Optional fields left as empty strings ("") are automatically hidden in the interface.
 */

export interface OptionalReceptionConfig {
  enabled: boolean;
  title: string;
  dateDisplay: string;
  timeDisplay: string;
  venueName: string;
  venueAddress: string;
  mapUrl: string;
}

export interface WeddingConfig {
  couple: {
    bride: string;
    groom: string;
    displayTitle: string;
  };
  blessing: {
    /** Swap to "With the blessings of the Almighty" if preferred */
    openingLine: string;
    heroIntro: string;
  };
  ceremony: {
    name: string;
    subtitle: string;
    dayOfWeek: string;
    dateDisplay: string;
    fullDateDisplay: string;
    timeDisplay: string;
    timeWithZone: string;
    /** Exact ceremony start timestamp locked to IST (+05:30 / Asia/Kolkata) */
    startIsoIst: string;
    /** Duration in minutes for calendar event export */
    durationMinutes: number;
    /** Precomputed UTC timestamps (08:00 AM - 10:00 AM IST = 02:30 - 04:30 UTC) */
    icsStartUtc: string;
    icsEndUtc: string;
    templeName: string;
    locationShort: string;
    mapUrl: string;
    /** Safe public embed URL centered on Guruvayoor Temple, Kerala */
    mapEmbedUrl: string;
  };
  countdown: {
    heading: string;
    subheading: string;
    celebrationMessage: string;
    celebrationSubtext: string;
  };
  invitation: {
    heading: string;
    paragraphs: string[];
  };
  venue: {
    heading: string;
    description: string;
    directionsLabel: string;
  };
  actions: {
    heading: string;
    subheading: string;
    whatsappMessagePrefix: string;
  };
  closing: {
    quote: string;
    signOff: string;
    footerNote: string;
  };
  cover: {
    monogram: string;
    tapLabel: string;
    ariaLabel: string;
  };
  assets: {
    templeArtwork: string;
    nilavilakkuArtwork: string;
    ogPreview: string;
    coverEnvelopePaper: string;
    coverWaxSeal: string;
  };
  /**
   * OPTIONAL PLACEHOLDERS
   * Fill any of these values whenever you wish to display them.
   * Leave empty to keep them hidden.
   */
  optional: {
    brideParents: string; // e.g., "Daughter of ..."
    groomParents: string; // e.g., "Son of ..."
    contactName: string; // e.g., "Family Contact"
    contactPhone: string; // e.g., "+91 98XXX XXXXX"
    musicUrl: string; // Optional path/URL to a soft background MP3 (uses gentle built-in ambient melody if empty)
    reception: OptionalReceptionConfig;
  };
}

export const WEDDING_CONFIG: WeddingConfig = {
  couple: {
    bride: 'Aleesha',
    groom: 'Ramees Raj',
    displayTitle: 'Aleesha weds Ramees Raj',
  },
  blessing: {
    openingLine: 'Om Shri Ganeshaya Namah',
    heroIntro: 'Together with our families, we joyfully invite you to the wedding of',
  },
  ceremony: {
    name: 'Thalikettu',
    subtitle: 'Traditional Hindu Wedding Ceremony',
    dayOfWeek: 'Saturday',
    dateDisplay: '09 January 2027',
    fullDateDisplay: 'Saturday, 09 January 2027',
    timeDisplay: '8:00 AM',
    timeWithZone: '8:00 AM IST',
    startIsoIst: '2027-01-09T08:00:00+05:30',
    durationMinutes: 120,
    icsStartUtc: '20270109T023000Z',
    icsEndUtc: '20270109T043000Z',
    templeName: 'Guruvayoor Temple',
    locationShort: 'Guruvayoor Temple, Kerala',
    mapUrl: 'https://maps.app.goo.gl/Gx83R87Snn3ni4hC9',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Guruvayoor+Temple,+Kerala&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  countdown: {
    heading: 'Counting Down to the Sacred Morning',
    subheading: 'All times shown are set to Indian Standard Time (IST)',
    celebrationMessage: 'Today we are married!',
    celebrationSubtext:
      'Thank you for holding Aleesha and Ramees Raj in your prayers and blessings.',
  },
  invitation: {
    heading: 'With Joyful Hearts',
    paragraphs: [
      'As two lives and two families come together in sacred harmony, we would be deeply honoured by your gracious presence at the Thalikettu ceremony of Aleesha and Ramees Raj.',
      'Your warmth, prayers, and blessings at the sanctum of Guruvayoor Temple will make the beginning of our new journey truly cherished.',
    ],
  },
  venue: {
    heading: 'The Sacred Venue',
    description:
      'Set in the serene morning aura of Guruvayoor Temple, Kerala — where the chime of temple bells, the glow of brass lamps, and the fragrance of fresh jasmine welcome a lifelong bond.',
    directionsLabel: 'Get Directions',
  },
  actions: {
    heading: 'Save the Date & Share',
    subheading:
      'Keep the ceremony details close at hand or share this invitation with loved ones.',
    whatsappMessagePrefix:
      'With love and blessings, we warmly invite you to the wedding (Thalikettu) of Aleesha & Ramees Raj on Saturday, 09 January 2027 at 8:00 AM at Guruvayoor Temple, Kerala.',
  },
  closing: {
    quote:
      'May this union be blessed with enduring peace, quiet joy, and grace through every season of life.',
    signOff: 'With love and blessings, the families of Aleesha and Ramees Raj',
    footerNote: 'Made with love',
  },
  cover: {
    monogram: 'A&R',
    tapLabel: 'Tap to Open',
    ariaLabel: 'Open the wedding invitation of Aleesha and Ramees Raj',
  },
  assets: {
    templeArtwork: '/src/assets/images/guruvayoor_temple_morning_1796743261213.jpg',
    nilavilakkuArtwork: '/src/assets/images/kerala_wedding_nilavilakku_1796743280140.jpg',
    ogPreview: '/src/assets/images/wedding_og_preview_1796743318336.jpg',
    coverEnvelopePaper: '/src/assets/images/cover_envelope_paper_1796894373041.jpg',
    coverWaxSeal: '/src/assets/images/cover_wax_seal_ar_1796894369407.jpg',
  },
  optional: {
    brideParents: '',
    groomParents: '',
    contactName: '',
    contactPhone: '',
    musicUrl: '',
    reception: {
      enabled: false,
      title: 'Wedding Reception',
      dateDisplay: '',
      timeDisplay: '',
      venueName: '',
      venueAddress: '',
      mapUrl: '',
    },
  },
};
