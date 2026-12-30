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

const clay = (label, category, subcategory, tags) => {
  const name = label.toLowerCase().replaceAll(' ', '-');
  return { name, label, category, subcategory, tags, file: `/icons/3d/${name}.png` };
};

export const custom3D = [
  // stays
  clay('Hostel Building', 'stays', 'Property', ['hostel', 'property']),
  clay('Hotel Building', 'stays', 'Property', ['hotel', 'stay']),
  clay('Dormitory Bed', 'stays', 'Rooms & Beds', ['dorm', 'shared', 'single']),
  clay('Bunk Bed', 'stays', 'Rooms & Beds', ['hostel', 'dormitory', 'accommodation']),
  clay('Private Bed', 'stays', 'Rooms & Beds', ['double', 'sleep']),
  clay('Room Key', 'stays', 'Rooms & Beds', ['access', 'hotel', 'check in']),
  clay('Keycard', 'stays', 'Rooms & Beds', ['access', 'entry', 'card']),
  clay('Room Door', 'stays', 'Rooms & Beds', ['entrance', 'access']),
  clay('Reception Bell', 'stays', 'Property', ['check in', 'front desk', 'service']),
  clay('Front Desk', 'stays', 'Property', ['reception', 'counter']),
  clay('Luggage Rack', 'stays', 'Property', ['baggage', 'suitcase']),
  clay('Locker', 'stays', 'Safety & Security', ['secure', 'storage']),
  clay('Shower', 'stays', 'Amenities', ['bath', 'water']),
  clay('Bathtub', 'stays', 'Amenities', ['bath', 'tub']),
  clay('Toilet', 'stays', 'Amenities', ['wc', 'restroom']),
  clay('Wash Basin', 'stays', 'Amenities', ['sink', 'tap']),
  clay('Towel', 'stays', 'Housekeeping', ['linen', 'bath']),
  clay('Soap Dispenser', 'stays', 'Housekeeping', ['handwash', 'bathroom']),
  clay('Hair Dryer', 'stays', 'Housekeeping', ['hairdryer', 'bathroom']),
  clay('Washing Machine', 'stays', 'Housekeeping', ['laundry', 'clothes']),
  clay('Clothes Hanger', 'stays', 'Rooms & Beds', ['clothing', 'closet']),
  clay('Wardrobe', 'stays', 'Rooms & Beds', ['cupboard', 'closet']),
  clay('Air Conditioner', 'stays', 'Amenities', ['ac', 'cooling']),
  clay('Ceiling Fan', 'stays', 'Amenities', ['cooling', 'air']),
  clay('Wi-Fi Router', 'stays', 'Amenities', ['wifi', 'wireless', 'internet']),
  clay('Power Outlet', 'stays', 'Amenities', ['electricity', 'socket', 'plug']),
  clay('Water Dispenser', 'stays', 'Amenities', ['water', 'refill']),
  clay('Elevator', 'stays', 'Accessibility', ['lift', 'access']),
  clay('CCTV Camera', 'stays', 'Safety & Security', ['surveillance', 'security']),
  clay('First Aid Kit', 'stays', 'Safety & Security', ['medical', 'emergency']),
  clay('Fire Extinguisher', 'stays', 'Safety & Security', ['fire', 'emergency']),
  clay('Cleaning Bucket', 'stays', 'Housekeeping', ['mop', 'housekeeping']),
  // travel
  clay('Travel Backpack', 'travel', 'Luggage', ['bag', 'hiking', 'rucksack']),
  clay('Duffel Bag', 'travel', 'Luggage', ['duffle', 'gym', 'luggage']),
  clay('Suitcase', 'travel', 'Luggage', ['trolley', 'bag', 'wheels']),
  clay('Luggage Tag', 'travel', 'Luggage', ['baggage', 'label']),
  clay('Passport', 'travel', 'Travel Essentials', ['visa', 'identity', 'international']),
  clay('Boarding Pass', 'travel', 'Travel Essentials', ['flight', 'ticket']),
  clay('Airplane', 'travel', 'Transport', ['plane', 'flight', 'aircraft']),
  clay('Bus', 'travel', 'Transport', ['coach', 'road trip', 'shuttle']),
  clay('Train', 'travel', 'Transport', ['railway', 'metro']),
  clay('Scooter', 'travel', 'Transport', ['bike', 'rental']),
  clay('Bicycle', 'travel', 'Transport', ['bike', 'cycle']),
  clay('Car', 'travel', 'Transport', ['vehicle', 'rental']),
  clay('Taxi', 'travel', 'Transport', ['cab', 'ride']),
  clay('Ferry', 'travel', 'Transport', ['boat', 'ship']),
  clay('Travel Map', 'travel', 'Navigation', ['directions', 'guide']),
  clay('Location Pin', 'travel', 'Navigation', ['gps', 'marker']),
  clay('Compass', 'travel', 'Navigation', ['direction', 'north']),
  clay('Direction Sign', 'travel', 'Navigation', ['signpost', 'directions']),
  clay('Mountain Peak', 'travel', 'Mountains & Nature', ['hill', 'summit']),
  clay('Beach Umbrella', 'travel', 'Destinations', ['beach', 'sea', 'coast']),
  clay('Palm Tree', 'travel', 'Destinations', ['tropical', 'island']),
  clay('Forest Tree', 'travel', 'Mountains & Nature', ['pine', 'woods']),
  clay('Waterfall', 'travel', 'Mountains & Nature', ['falls', 'cascade']),
  clay('River', 'travel', 'Mountains & Nature', ['stream', 'water']),
  clay('Lake', 'travel', 'Mountains & Nature', ['water', 'nature']),
  clay('Desert Dunes', 'travel', 'Mountains & Nature', ['sand', 'desert']),
  clay('Globe', 'travel', 'Destinations', ['world', 'earth']),
  clay('Road Trip Route', 'travel', 'Navigation', ['drive', 'itinerary']),
  // experiences
  clay('Hiking Boots', 'experiences', 'Trekking & Hiking', ['trek', 'shoes']),
  clay('Trekking Backpack', 'experiences', 'Trekking & Hiking', ['rucksack', 'bag']),
  clay('Hiking Stick', 'experiences', 'Trekking & Hiking', ['poles', 'walking']),
  clay('Camping Tent', 'experiences', 'Camping', ['outdoor', 'camp']),
  clay('Campfire', 'experiences', 'Camping', ['fire', 'wood']),
  clay('Camping Lantern', 'experiences', 'Camping', ['light', 'lamp', 'outdoors']),
  clay('Sleeping Bag', 'experiences', 'Camping', ['camp', 'bedding']),
  clay('Mountain Bicycle', 'experiences', 'Adventure', ['mtb', 'bike', 'cycle']),
  clay('Paraglider', 'experiences', 'Adventure', ['paragliding', 'flight']),
  clay('Rock Climbing', 'experiences', 'Adventure', ['climb', 'boulder']),
  clay('Kayak', 'experiences', 'Adventure', ['canoe', 'paddle']),
  clay('Surfboard', 'experiences', 'Adventure', ['surf', 'waves']),
  clay('Life Jacket', 'experiences', 'Adventure', ['vest', 'water', 'safety']),
  clay('Snorkel Mask', 'experiences', 'Adventure', ['diving', 'goggles']),
  clay('Binoculars', 'experiences', 'Sightseeing', ['birdwatching', 'explore', 'nature']),
  clay('Telescope', 'experiences', 'Sightseeing', ['stars', 'astronomy']),
  clay('Camera', 'experiences', 'Sightseeing', ['photography', 'lens', 'photo']),
  clay('Photo Frame', 'experiences', 'Sightseeing', ['picture', 'image']),
  clay('Bonfire Marshmallow', 'experiences', 'Food Experiences', ['campfire', 'snack']),
  clay('Guitar', 'experiences', 'Nightlife & Events', ['music', 'jam', 'acoustic']),
  clay('Music Speaker', 'experiences', 'Nightlife & Events', ['sound', 'audio']),
  clay('DJ Turntable', 'experiences', 'Nightlife & Events', ['music', 'party', 'vinyl']),
  clay('Party Balloons', 'experiences', 'Nightlife & Events', ['celebration', 'birthday']),
  clay('Disco Ball', 'experiences', 'Nightlife & Events', ['dance', 'party']),
  clay('Festival Mask', 'experiences', 'Nightlife & Events', ['masquerade', 'carnival']),
  clay('Party Hat', 'experiences', 'Nightlife & Events', ['birthday', 'celebration']),
  clay('Board Game', 'experiences', 'Recreation', ['chess', 'tabletop']),
  clay('Playing Cards', 'experiences', 'Recreation', ['poker', 'game']),
  clay('Dice', 'experiences', 'Recreation', ['game', 'dice']),
  clay('Badminton Racket', 'experiences', 'Recreation', ['sport', 'shuttlecock']),
  clay('Yoga Mat', 'experiences', 'Recreation', ['exercise', 'wellness']),
  clay('Fishing Rod', 'experiences', 'Recreation', ['angling', 'fish']),
  // booking
  clay('Booking Calendar', 'booking', 'Reservations', ['dates', 'schedule', 'check in']),
  clay('Date Picker', 'booking', 'Reservations', ['check', 'in', 'dates']),
  clay('Reservation Ticket', 'booking', 'Tickets & Passes', ['admission', 'pass']),
  clay('Booking Confirmation', 'booking', 'Reservations', ['success', 'confirmed']),
  clay('Payment Card', 'booking', 'Payments', ['debit', 'contactless']),
  clay('Payment Terminal', 'booking', 'Payments', ['pos', 'machine']),
  clay('Digital Wallet', 'booking', 'Wallet & Rewards', ['upi', 'mobile']),
  clay('Cash Notes', 'booking', 'Payments', ['money', 'bundle', 'currency']),
  clay('Coins', 'booking', 'Payments', ['rupee', 'money']),
  clay('Coin Stack', 'booking', 'Payments', ['rupee', 'savings', 'money']),
  clay('Gift Box', 'booking', 'Wallet & Rewards', ['present', 'offer', 'surprise']),
  clay('Discount Tag', 'booking', 'Pricing & Offers', ['sale', 'offer']),
  clay('Coupon Ticket', 'booking', 'Pricing & Offers', ['voucher', 'promo']),
  clay('Price Tag', 'booking', 'Pricing & Offers', ['cost', 'label']),
  clay('Receipt', 'booking', 'Refunds & Receipts', ['bill', 'purchase']),
  clay('Invoice', 'booking', 'Refunds & Receipts', ['bill', 'tax']),
  clay('Refund', 'booking', 'Refunds & Receipts', ['return', 'money']),
  clay('QR Code', 'booking', 'Payments', ['scan', 'upi']),
  clay('Shopping Bag', 'booking', 'Pricing & Offers', ['shop', 'purchase']),
  clay('Credit Card', 'booking', 'Payments', ['bank', 'card']),
  clay('Wallet', 'booking', 'Wallet & Rewards', ['money', 'purse']),
  clay('Clock', 'booking', 'Reservations', ['time', 'alarm', 'deadline']),
  // community
  clay('Traveller Character', 'community', 'People & Profiles', ['person', 'solo']),
  clay('Traveller Duo', 'community', 'Groups & Friends', ['couple', 'pair']),
  clay('Group of Friends', 'community', 'Groups & Friends', ['people', 'group']),
  clay('Community Circle', 'community', 'Groups & Friends', ['people', 'gathering']),
  clay('User Profile', 'community', 'People & Profiles', ['account', 'person']),
  clay('Profile Badge', 'community', 'People & Profiles', ['id', 'identity']),
  clay('Friendship Handshake', 'community', 'Communication', ['agreement', 'welcome']),
  clay('Chat Bubble', 'community', 'Communication', ['message', 'people', 'conversation']),
  clay('Message Envelope', 'community', 'Communication', ['mail', 'email']),
  clay('Phone Call', 'community', 'Communication', ['contact', 'telephone']),
  clay('Heart', 'community', 'Reviews & Ratings', ['love', 'favourite']),
  clay('Star Rating', 'community', 'Reviews & Ratings', ['feedback', 'stars']),
  clay('Review Document', 'community', 'Reviews & Ratings', ['feedback', 'testimonial']),
  clay('Support Headset', 'community', 'Support', ['help', 'call', 'headphones']),
  clay('Volunteer Hands', 'community', 'Support', ['help', 'charity']),
  clay('Social Connection Network', 'community', 'Groups & Friends', ['people', 'share']),
  // work-living
  clay('Laptop', 'work-living', 'Remote Work', ['computer', 'workation', 'coliving']),
  clay('Desktop Computer', 'work-living', 'Remote Work', ['pc', 'desktop']),
  clay('Monitor', 'work-living', 'Remote Work', ['screen', 'display']),
  clay('Keyboard', 'work-living', 'Remote Work', ['typing', 'computer']),
  clay('Mouse', 'work-living', 'Remote Work', ['computer', 'pointer']),
  clay('Office Desk', 'work-living', 'Workspaces', ['workspace', 'office']),
  clay('Ergonomic Chair', 'work-living', 'Workspaces', ['seat', 'office']),
  clay('Desk Lamp', 'work-living', 'Workspaces', ['light', 'workation', 'reading']),
  clay('Coffee Mug', 'work-living', 'Long Stays', ['stanley', 'jar', 'tumbler', 'cup', 'workation']),
  clay('Notebook', 'work-living', 'Remote Work', ['journal', 'diary']),
  clay('Pen', 'work-living', 'Remote Work', ['write', 'stationery']),
  clay('Desk Calendar', 'work-living', 'Workspaces', ['schedule', 'date']),
  clay('Wi-Fi Signal', 'work-living', 'Connectivity', ['wifi', 'wireless', 'internet']),
  clay('Power Bank', 'work-living', 'Connectivity', ['charger', 'battery']),
  clay('Headphones', 'work-living', 'Remote Work', ['audio', 'music']),
  clay('Video Call Screen', 'work-living', 'Remote Work', ['meeting', 'conference']),
  clay('Meeting Table', 'work-living', 'Workspaces', ['conference', 'coworking']),
  clay('Bookshelf', 'work-living', 'Long Stays', ['books', 'library']),
  clay('House Plant', 'work-living', 'Wellness', ['indoor', 'green']),
  clay('Laundry Basket', 'work-living', 'Long Stays', ['clothes', 'washing']),
  // media
  clay('Video Camera', 'media', 'Video', ['video', 'recording']),
  clay('Film Camera', 'media', 'Video', ['cinema', 'movie']),
  clay('Photo Album', 'media', 'Photography', ['pictures', 'memory']),
  clay('Image Gallery', 'media', 'Photography', ['photos', 'images']),
  clay('Microphone', 'media', 'Audio & Music', ['mic', 'audio']),
  clay('Podcast Microphone', 'media', 'Audio & Music', ['recording', 'mic', 'voice']),
  clay('Music Notes', 'media', 'Audio & Music', ['song', 'sound']),
  clay('Headphone Player', 'media', 'Audio & Music', ['music', 'audio']),
  clay('Newspaper', 'media', 'Editorial', ['news', 'press']),
  clay('Open Book', 'media', 'Editorial', ['read', 'library']),
  clay('Megaphone', 'media', 'Content Creation', ['announce', 'loudspeaker', 'broadcast']),
  clay('Social Media Phone', 'media', 'Social Media', ['mobile', 'post']),
  // interface
  clay('Search Magnifying Glass', 'interface', 'Search & Filters', ['find', 'lens', 'zoom']),
  clay('Filter Funnel', 'interface', 'Search & Filters', ['sort', 'refine']),
  clay('Notification Bell', 'interface', 'Notifications', ['alerts', 'reminder']),
  clay('Settings Gear', 'interface', 'Settings', ['preferences', 'cog']),
  clay('Download Tray', 'interface', 'Actions', ['save', 'import']),
  clay('Upload Cloud', 'interface', 'Actions', ['sync', 'file']),
  clay('Cloud Storage', 'interface', 'Utilities', ['backup', 'drive']),
  clay('Lock', 'interface', 'Security', ['privacy', 'padlock', 'password']),
  clay('Shield Check', 'interface', 'Security', ['safe', 'verified']),
  clay('Warning Sign', 'interface', 'Status & Feedback', ['alert', 'caution']),
  clay('Information Symbol', 'interface', 'Status & Feedback', ['info', 'details']),
  clay('Help Lifebuoy', 'interface', 'Utilities', ['support', 'rescue']),
  clay('Checkmark Badge', 'interface', 'Status & Feedback', ['success', 'verified']),
  clay('Loading Hourglass', 'interface', 'Status & Feedback', ['wait', 'timer', 'sand']),
  clay('Battery', 'interface', 'Utilities', ['energy', 'power']),
  clay('Flashlight', 'interface', 'Utilities', ['torch', 'light']),
  clay('Binocular Viewfinder', 'interface', 'Utilities', ['focus', 'explore']),
  clay('Sparkle', 'interface', 'Utilities', ['magic', 'featured']),
];


// ==================================================
// LIBRARY COUNTS
// ==================================================

export const phosphorIconCount = iconCatalog.length;
export const custom3DCount = custom3D.length;
