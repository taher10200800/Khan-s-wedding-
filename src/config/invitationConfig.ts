export interface ProgramEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  note: string;
}

export interface PreWeddingEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  mapsQuery: string;
}

export interface InvitationConfig {
  brandTitle: string;
  coverPrompt: string;
  announcementKicker: string;
  groom: {
    name: string;
    parentLine: string;
    credentials: string;
  };
  bride: {
    name: string;
    parentLine: string;
    credentials: string;
  };
  familyWelcomeMessage: string;
  weddingDate: {
    // Configure your actual ISO date & time here so the live countdown & calendar stay accurate.
    targetISO: string;
    durationHours: number;
    displayDate: string;
    displayDay: string;
    displayTime: string;
    scratchRevealHeadline: string;
    scratchRevealedSubtitle: string;
  };
  venue: {
    name: string;
    addressLine: string;
    mapsQuery: string;
  };
  programTimeline: ProgramEvent[];
  dressCode: {
    womenTitle: string;
    womenDescription: string;
    menTitle: string;
    menDescription: string;
    paletteSwatches: { name: string; hex: string }[];
  };
  guestNotes: {
    transportation: string;
    accommodation: string;
    gifts: string;
  };
  preWeddingEvents: PreWeddingEvent[];
  rsvp: {
    deadlineText: string;
    eventOptions: string[];
  };
  finalMessage: {
    headline: string;
    familySignOff: string;
    shareMessage: string;
  };
  audio: {
    // Optional: place a licensed MP3/OGG file in public/audio/ and set its path here (e.g. "/audio/wedding-theme.mp3").
    // When empty, a gentle copyright-free ambient harp melody plays via Web Audio API upon guest interaction.
    customAudioUrl: string;
    trackLabel: string;
  };
}

/**
 * KHAN'S INVITATION — Editable Wedding Details
 * Replace these clean placeholders with your final family, couple, date, and venue information.
 */
export const invitationConfig: InvitationConfig = {
  brandTitle: "Khan's Invitation",
  coverPrompt: "TAP TO OPEN",
  announcementKicker: "We're getting married",

  groom: {
    name: "Groom Name",
    parentLine: "Son of Parents' Names",
    credentials: "Qualification · Profession",
  },

  bride: {
    name: "Bride Name",
    parentLine: "Daughter of Parents' Names",
    credentials: "Qualification · Profession",
  },

  familyWelcomeMessage:
    "We are honored to welcome you to the Wedding Ceremony of Groom Name & Bride Name. As they begin their journey together in faith and love, we thank you for being part of this blessed occasion.",

  weddingDate: {
    // Configurable future target ISO timestamp for live countdown & .ics calendar download
    targetISO: "2027-02-10T10:30:00",
    durationHours: 5,
    displayDate: "Wedding Date Placeholder",
    displayDay: "Day of Celebration",
    displayTime: "10:30 AM",
    scratchRevealHeadline: "Scratch to Reveal",
    scratchRevealedSubtitle: "Our forever begins",
  },

  venue: {
    name: "Wedding Venue Name",
    addressLine: "Venue Street Address, City",
    mapsQuery: "Wedding Venue City Centre",
  },

  programTimeline: [
    {
      id: "arrival",
      title: "Guest Arrival",
      date: "Wedding Date",
      time: "10:00 AM",
      venue: "Main Courtyard",
      note: "We warmly welcome you with refreshments.",
    },
    {
      id: "ceremony",
      title: "Wedding Ceremony",
      date: "Wedding Date",
      time: "10:30 AM",
      venue: "Wedding Venue Name",
      note: "Your presence and blessings mean the world to us.",
    },
    {
      id: "reception",
      title: "Wedding Reception",
      date: "Wedding Date",
      time: "7:30 PM",
      venue: "Grand Banquet Hall",
      note: "Join us for dinner, celebration, and cherished memories.",
    },
  ],

  dressCode: {
    womenTitle: "Women",
    womenDescription:
      "Elegant formal or traditional attire in soft blush, champagne, sage, or jewel tones.",
    menTitle: "Men",
    menDescription:
      "Classic tailored suit or traditional formal wear in warm neutral or dark tones.",
    paletteSwatches: [
      { name: "Blush Rose", hex: "#E5B9B0" },
      { name: "Soft Peach", hex: "#ECC8B1" },
      { name: "Champagne Gold", hex: "#C8AF82" },
      { name: "Botanical Olive", hex: "#717552" },
    ],
  },

  guestNotes: {
    transportation:
      "Shuttle or valet details can be listed here for guests arriving at the venue.",
    accommodation:
      "Recommended nearby hotel and guest stay booking details can be placed here.",
    gifts:
      "Your love, prayers, and presence are the greatest gifts we could ever ask for.",
  },

  preWeddingEvents: [
    {
      id: "mehndi",
      title: "Mehndi",
      subtitle: "An Evening of Henna & Music",
      date: "Pre-Wedding Date Placeholder",
      time: "6:30 PM",
      venue: "Family Residence / Garden Lawn",
      description:
        "Celebrate with intricate henna, warm florals, and joyful family gatherings.",
      mapsQuery: "Mehndi Venue Location",
    },
    {
      id: "haldi",
      title: "Haldi",
      subtitle: "Morning Blessings & Turmerics",
      date: "Pre-Wedding Date Placeholder",
      time: "11:00 AM",
      venue: "Courtyard Terrace",
      description:
        "A bright morning ceremony filled with sunshine, marigolds, and heartfelt blessings.",
      mapsQuery: "Haldi Venue Location",
    },
  ],

  rsvp: {
    deadlineText: "Kindly respond at your earliest convenience.",
    eventOptions: ["Mehndi", "Haldi", "Wedding Ceremony", "Reception"],
  },

  finalMessage: {
    headline: "We can't wait to celebrate with you!",
    familySignOff: "With love and gratitude from the Khan Family & Bride's Family",
    shareMessage:
      "You are warmly invited to Khan's Invitation! Open the digital wedding invitation for event details and RSVP:",
  },

  audio: {
    customAudioUrl: "",
    trackLabel: "Ambient Melody",
  },
};
