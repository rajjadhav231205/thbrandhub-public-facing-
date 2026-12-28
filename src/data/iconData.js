import PHOSPHOR_NAMES from './phosphorNames.json';

// Local Phosphor SVG library. All six weights are bundled under public/icons/phosphor.
const toComponentName = (slug) => slug.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('');
const titleFromSlug = (slug) => slug.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');

// EIGHT HOSTELLER CATEGORIES
// ==================================================

export const categoryData = [
  {
    id: "stays",
    label: "Stays",
    subtopics: [
      "Property",
      "Rooms & Beds",
      "Amenities",
      "Food & Dining",
      "Housekeeping",
      "Safety & Security",
      "Accessibility"
    ]
  },
  {
    id: "travel",
    label: "Travel",
    subtopics: [
      "Destinations",
      "Mountains & Nature",
      "Transport",
      "Navigation",
      "Luggage",
      "Travel Essentials"
    ]
  },
  {
    id: "experiences",
    label: "Experiences",
    subtopics: [
      "Adventure",
      "Trekking & Hiking",
      "Camping",
      "Sightseeing",
      "Food Experiences",
      "Nightlife & Events",
      "Recreation"
    ]
  },
  {
    id: "booking",
    label: "Booking",
    subtopics: [
      "Reservations",
      "Payments",
      "Pricing & Offers",
      "Wallet & Rewards",
      "Tickets & Passes",
      "Refunds & Receipts"
    ]
  },
  {
    id: "community",
    label: "Community",
    subtopics: [
      "People & Profiles",
      "Groups & Friends",
      "Communication",
      "Reviews & Ratings",
      "Support"
    ]
  },
  {
    id: "work-living",
    label: "Work & Living",
    subtopics: [
      "Workspaces",
      "Remote Work",
      "Connectivity",
      "Long Stays",
      "Wellness"
    ]
  },
  {
    id: "media",
    label: "Media",
    subtopics: [
      "Photography",
      "Video",
      "Audio & Music",
      "Editorial",
      "Social Media",
      "Content Creation"
    ]
  },
  {
    id: "interface",
    label: "Interface",
    subtopics: [
      "Navigation",
      "Search & Filters",
      "Actions",
      "Settings",
      "Notifications",
      "Status & Feedback",
      "Security",
      "Utilities"
    ]
  }
];


// ==================================================
// ICON CLASSIFICATION
// Assigns icons to relevant Hosteller categories.
// Unmatched icons go into Interface / Utilities.
// ==================================================

const classificationRules = [
  {
    category: "stays",
    subtopic: "Rooms & Beds",
    keywords: [
      "bed", "bunk", "mattress", "pillow", "bedroom",
      "bedside", "crib", "cribbage", "blanket", "sleep",
      "couch", "sofa", "chair", "desk", "lamp"
    ]
  },
  {
    category: "stays",
    subtopic: "Property",
    keywords: [
      "house", "building", "buildings", "hotel",
      "hostel", "door", "key", "storefront",
      "castle", "warehouse", "apartment", "office"
    ]
  },
  {
    category: "stays",
    subtopic: "Amenities",
    keywords: [
      "wifi", "shower", "bathtub", "toilet", "plug",
      "fan", "aircondition", "washingmachine", "towel",
      "soap", "hairdryer", "television", "tv",
      "elevator", "stove", "refrigerator"
    ]
  },
  {
    category: "stays",
    subtopic: "Food & Dining",
    keywords: [
      "coffee", "cup", "mug", "fork", "knife",
      "spoon", "restaurant", "pizza", "burger",
      "food", "wine", "beer", "bowl", "chef",
      "cooking", "bread", "cake", "cookingpot",
      "drink", "glass", "bottle"
    ]
  },
  {
    category: "stays",
    subtopic: "Housekeeping",
    keywords: [
      "broom", "brush", "bucket", "trash",
      "recycle", "clean", "vacuum", "washing",
      "laundry", "spray", "mop", "wrench",
      "hammer", "toolbox"
    ]
  },
  {
    category: "stays",
    subtopic: "Safety & Security",
    keywords: [
      "shield", "lock", "unlock", "security",
      "firstaid", "medical", "fire", "alarm",
      "camera", "safety", "lifebuoy", "lifering",
      "police", "emergency", "password"
    ]
  },
  {
    category: "stays",
    subtopic: "Accessibility",
    keywords: [
      "wheelchair", "accessibility", "handicap",
      "braille", "hearing", "signlanguage"
    ]
  },

  {
    category: "travel",
    subtopic: "Transport",
    keywords: [
      "airplane", "aircraft", "car", "bus", "train",
      "tram", "subway", "bicycle", "bike", "scooter",
      "motorcycle", "boat", "ship", "taxi", "van",
      "truck", "helicopter", "rocket", "ferry",
      "ambulance", "fuel", "gasstation", "traffic",
      "steering", "wheel", "parking"
    ]
  },
  {
    category: "travel",
    subtopic: "Navigation",
    keywords: [
      "map", "pin", "compass", "navigation",
      "location", "gps", "route", "direction",
      "signpost", "crosshair", "waypoint"
    ]
  },
  {
    category: "travel",
    subtopic: "Destinations",
    keywords: [
      "globe", "earth", "world", "flag", "landmark",
      "monument", "lighthouse", "city", "island",
      "bridge", "tower", "statue"
    ]
  },
  {
    category: "travel",
    subtopic: "Mountains & Nature",
    keywords: [
      "mountain", "tree", "forest", "sun", "moon",
      "cloud", "flower", "plant", "leaf", "cactus",
      "palm", "wave", "ocean", "beach", "river",
      "waterfall", "snow", "campfire", "rain",
      "sunrise", "sunset", "wind", "nature"
    ]
  },
  {
    category: "travel",
    subtopic: "Luggage",
    keywords: [
      "backpack", "luggage", "suitcase", "bag",
      "briefcase", "handbag", "duffel", "travelbag"
    ]
  },
  {
    category: "travel",
    subtopic: "Travel Essentials",
    keywords: [
      "passport", "boarding", "ticket", "camera",
      "binocular", "sunglasses", "hat", "umbrella",
      "flashlight", "torch", "travel"
    ]
  },

  {
    category: "experiences",
    subtopic: "Adventure",
    keywords: [
      "adventure", "climbing", "parachute", "surf",
      "kayak", "rafting", "ski", "skateboard",
      "rollercoaster", "zipline", "rope", "diving"
    ]
  },
  {
    category: "experiences",
    subtopic: "Trekking & Hiking",
    keywords: [
      "hiking", "trekking", "walking", "hikingboot",
      "mountaineering", "trail", "walkingstick"
    ]
  },
  {
    category: "experiences",
    subtopic: "Camping",
    keywords: [
      "tent", "camping", "campfire", "lantern",
      "sleepingbag", "campground"
    ]
  },
  {
    category: "experiences",
    subtopic: "Sightseeing",
    keywords: [
      "binocular", "telescope", "view", "landscape",
      "sightseeing", "museum", "art", "landmark"
    ]
  },
  {
    category: "experiences",
    subtopic: "Food Experiences",
    keywords: [
      "wine", "beer", "cocktail", "martini",
      "chef", "cooking", "pizza", "coffee",
      "food", "restaurant"
    ]
  },
  {
    category: "experiences",
    subtopic: "Nightlife & Events",
    keywords: [
      "music", "microphone", "speaker", "disco",
      "party", "confetti", "balloon", "drinks",
      "guitar", "dj", "concert", "moon"
    ]
  },
  {
    category: "experiences",
    subtopic: "Recreation",
    keywords: [
      "game", "ball", "football", "basketball",
      "tennis", "volleyball", "trophy", "medal",
      "dice", "cards", "puzzle", "fitness",
      "barbell", "dumbbell", "yoga", "swimming"
    ]
  },

  {
    category: "booking",
    subtopic: "Reservations",
    keywords: [
      "calendar", "booking", "reservation",
      "clock", "hourglass", "schedule", "date",
      "checkin", "checkout"
    ]
  },
  {
    category: "booking",
    subtopic: "Payments",
    keywords: [
      "creditcard", "bank", "wallet", "money",
      "cash", "currency", "coins", "payment",
      "receipt", "invoice", "qr", "barcode",
      "paypal", "rupee", "dollar", "euro"
    ]
  },
  {
    category: "booking",
    subtopic: "Pricing & Offers",
    keywords: [
      "tag", "percent", "discount", "coupon",
      "sale", "price", "offer", "ticket",
      "gift", "voucher"
    ]
  },
  {
    category: "booking",
    subtopic: "Wallet & Rewards",
    keywords: [
      "wallet", "gift", "medal", "trophy",
      "star", "coin", "reward", "crown"
    ]
  },
  {
    category: "booking",
    subtopic: "Tickets & Passes",
    keywords: [
      "ticket", "pass", "boarding", "qr",
      "barcode", "identificationcard"
    ]
  },
  {
    category: "booking",
    subtopic: "Refunds & Receipts",
    keywords: [
      "receipt", "invoice", "refund",
      "receipt", "arrowscounterclockwise"
    ]
  },

  {
    category: "community",
    subtopic: "People & Profiles",
    keywords: [
      "user", "person", "people", "avatar",
      "identification", "profile", "face",
      "smiley", "gender", "personsimple"
    ]
  },
  {
    category: "community",
    subtopic: "Groups & Friends",
    keywords: [
      "users", "group", "team", "community",
      "handshake", "friends", "network",
      "share", "people"
    ]
  },
  {
    category: "community",
    subtopic: "Communication",
    keywords: [
      "chat", "message", "envelope", "mail",
      "phone", "call", "telegram", "whatsapp",
      "megaphone", "comment", "conversation",
      "paperplane", "speech"
    ]
  },
  {
    category: "community",
    subtopic: "Reviews & Ratings",
    keywords: [
      "star", "heart", "thumbsup", "thumbsdown",
      "review", "rating", "like", "dislike",
      "smiley", "medal"
    ]
  },
  {
    category: "community",
    subtopic: "Support",
    keywords: [
      "question", "lifebuoy", "headset",
      "support", "help", "hand", "info"
    ]
  },

  {
    category: "work-living",
    subtopic: "Workspaces",
    keywords: [
      "briefcase", "desk", "office", "chair",
      "printer", "monitor", "building", "coffee"
    ]
  },
  {
    category: "work-living",
    subtopic: "Remote Work",
    keywords: [
      "laptop", "computer", "keyboard", "mouse",
      "notebook", "monitor", "code", "terminal"
    ]
  },
  {
    category: "work-living",
    subtopic: "Connectivity",
    keywords: [
      "wifi", "bluetooth", "network", "signal",
      "router", "internet", "cloud"
    ]
  },
  {
    category: "work-living",
    subtopic: "Long Stays",
    keywords: [
      "calendar", "clock", "house", "bed",
      "luggage", "suitcase", "building"
    ]
  },
  {
    category: "work-living",
    subtopic: "Wellness",
    keywords: [
      "heart", "barbell", "dumbbell", "yoga",
      "meditation", "leaf", "plant", "sun",
      "firstaid", "brain", "activity"
    ]
  },

  {
    category: "media",
    subtopic: "Photography",
    keywords: [
      "camera", "image", "picture", "photo",
      "aperture", "gallery", "imagesquare",
      "polaroid", "slideshow"
    ]
  },
  {
    category: "media",
    subtopic: "Video",
    keywords: [
      "video", "film", "movie", "play",
      "youtube", "clapperboard", "videocamera",
      "monitorplay", "airplay"
    ]
  },
  {
    category: "media",
    subtopic: "Audio & Music",
    keywords: [
      "music", "speaker", "headphones",
      "microphone", "guitar", "piano",
      "waveform", "audio", "sound", "radio"
    ]
  },
  {
    category: "media",
    subtopic: "Editorial",
    keywords: [
      "newspaper", "book", "article", "text",
      "notebook", "read", "rss", "magazine"
    ]
  },
  {
    category: "media",
    subtopic: "Social Media",
    keywords: [
      "instagram", "facebook", "twitter",
      "tiktok", "youtube", "linkedin",
      "share", "hashtag"
    ]
  },
  {
    category: "media",
    subtopic: "Content Creation",
    keywords: [
      "pencil", "paint", "brush", "palette",
      "pen", "edit", "crop", "design",
      "magicwand", "sparkle"
    ]
  }
];


// ==================================================
// CATEGORY CLASSIFIER
// ==================================================

const normalize = (value = "") =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

const classifyIcon = (iconName) => {
  const normalizedName = normalize(iconName);

  for (const rule of classificationRules) {
    const matches = rule.keywords.some((keyword) =>
      normalizedName.includes(normalize(keyword))
    );

    if (matches) {
      return {
        category: rule.category,
        subcategory: rule.subtopic
      };
    }
  }

  return {
    category: "interface",
    subcategory: "Utilities"
  };
};


// ==================================================
// ==================================================
// LOAD ALL PHOSPHOR ICONS FROM LOCAL SVG ASSETS
// ==================================================

export const iconCatalog = PHOSPHOR_NAMES.map((slug) => {
  const classification = classifyIcon(toComponentName(slug));
  return {
    name: slug,
    label: titleFromSlug(slug),
    category: classification.category,
    subcategory: classification.subcategory,
    tags: [
      slug.replace(/-/g, ' '),
      classification.subcategory.toLowerCase(),
      classification.category
    ],
    type: 'phosphor',
    file: `/icons/phosphor/regular/${slug}.svg`
  };
}).sort((a, b) => a.label.localeCompare(b.label));

// CATEGORY FILTERS
// ==================================================

export const categories = [
  ["all", "All icons"],
  ...categoryData.map(({ id, label }) => [id, label])
];


// ==================================================
// AVAILABLE WEIGHTS
// ==================================================

export const weights = [
  "Regular",
  "Light",
  "Thin",
  "Bold",
  "Fill",
  "Duotone"
];


// ==================================================
// CUSTOM 3D ICONS
// ==================================================

export const custom3D = [
  {
    name: "hostel-bed",
    label: "Hostel bed",
    category: "stays",
    subcategory: "Rooms & Beds",
    file: "/icons/3d/hostel-bed.svg",
    tags: ["bed", "stay", "room", "dorm"]
  },
  {
    name: "travel-backpack",
    label: "Travel backpack",
    category: "travel",
    subcategory: "Luggage",
    file: "/icons/3d/travel-backpack.svg",
    tags: ["bag", "travel", "luggage"]
  },
  {
    name: "location-pin",
    label: "Location pin",
    category: "travel",
    subcategory: "Navigation",
    file: "/icons/3d/location-pin.svg",
    tags: ["map", "place", "location"]
  },
  {
    name: "coffee-cup",
    label: "Coffee cup",
    category: "stays",
    subcategory: "Food & Dining",
    file: "/icons/3d/coffee-cup.svg",
    tags: ["cafe", "drink", "coffee"]
  },
  {
    name: "scooter",
    label: "Scooter",
    category: "travel",
    subcategory: "Transport",
    file: "/icons/3d/scooter.svg",
    tags: ["ride", "mobility", "vehicle"]
  },
  {
    name: "sunrise",
    label: "Sunrise",
    category: "experiences",
    subcategory: "Mountains & Nature",
    file: "/icons/3d/sunrise.svg",
    tags: ["sun", "morning", "nature"]
  },
  {
    name: "ticket",
    label: "Ticket",
    category: "booking",
    subcategory: "Tickets & Passes",
    file: "/icons/3d/ticket.svg",
    tags: ["booking", "entry", "pass"]
  },
  {
    name: "wifi",
    label: "Wi-fi",
    category: "stays",
    subcategory: "Amenities",
    file: "/icons/3d/wifi.svg",
    tags: ["internet", "connectivity", "wifi"]
  }
];


// ==================================================
// LIBRARY COUNTS
// ==================================================

export const phosphorIconCount = iconCatalog.length;
export const custom3DCount = custom3D.length;
