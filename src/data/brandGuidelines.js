const base = 'https://th-brand-foundation.vercel.app/guidelines';

export const BRAND_RELEASE = {
  version: '2.5',
  date: '25 November 2026',
  owner: 'Brand & Creative',
  url: 'https://th-brand-foundation.vercel.app',
  brandFile: 'https://th-brand-foundation.vercel.app/brand.md',
};

export const BRAND_GUIDELINES = [
  {
    id: 'introduction', number: '01', title: 'Introduction', category: 'Overview',
    summary: 'A backpacker hostel brand built around the people you meet. This foundation describes how The Hosteller looks, sounds and behaves.',
    sourceUrl: `${base}/introduction`,
    highlights: [
      { title: 'People, not beds', body: 'A bed is the ticket, not the product. Design and communication should focus on who guests will meet, not thread count or square footage.' },
      { title: 'Belonging is earned by proof', body: 'Build the moments that create belonging: Connection, Presence and Recognition. Do not simply claim the feeling.' },
      { title: 'One house, one front door', body: 'The Hosteller is the masterbrand. Sub-brands carry the endorsement “by The Hosteller” in the same lockup.' },
    ],
    sections: [
      { title: 'Who we are', body: 'We put the right strangers in the same room. Stays, food and experiences are built around the people guests will meet.' },
      { title: 'The close', body: 'You arrive a stranger. You leave with your people.' },
      { title: 'How to use this foundation', body: 'Use it whenever you make something in The Hosteller’s name, from an app screen to a facade board. Rules are fixed; layouts are starting points.' },
    ],
  },
  {
    id: 'strategy', number: '02', title: 'Strategy', category: 'Overview',
    summary: 'Belonging is the strategic spine. It is created through three designed moments, not asserted as a marketing claim.',
    sourceUrl: `${base}/strategy`,
    highlights: [
      { title: 'Connection', eyebrow: 'At arrival', body: 'The room makes the first move. Shared tables, rituals and introductions help guests cross the first social barrier.' },
      { title: 'Presence', eyebrow: 'In every place', body: 'A tribe is already there. The room should feel populated by people worth meeting wherever a guest arrives.' },
      { title: 'Recognition', eyebrow: 'On return', body: 'The seat stays warm. Returning guests should feel expected and remembered.' },
    ],
    sections: [
      { title: 'Rally cry', body: 'Go meet your people.', bullets: ['Use for flags, end frames and sign-offs.'] },
      { title: 'Approved lines', bullets: ['You arrive a stranger. You leave with your people.', 'People make the stories. Places just hold them.', 'We put the right strangers in the same room.', 'Everywhere you go, your people are already there.', 'We get you into India, through its people.'] },
      { title: 'Brand family', body: 'The Hosteller leads. BAM, MYNGL, STEPOUT and ROAM are endorsed by The Hosteller. Sub-brand colour remains on that sub-brand’s own surfaces.' },
    ],
  },
  {
    id: 'logo', number: '03', title: 'Logo', category: 'Identity',
    summary: 'Use the genuine V4 master files. The wordmark and backpacker mark are single-colour vectors that recolour cleanly to approved grounds.',
    sourceUrl: `${base}/logo`,
    highlights: [
      { title: 'Wordmark', body: 'The primary lockup. The two travellers form the double L of Hosteller.' },
      { title: 'Backpacker mark', body: 'The two travellers on their own. Use it instead of the wordmark, never beside it in the same composition.' },
      { title: 'Clearspace', body: 'Keep at least one cap height of the wordmark clear on every side.' },
    ],
    sections: [
      { title: 'Approved grounds', bullets: ['Ink on Cream for editorial and documents.', 'Cream on Ink for dark scenes and masterbrand covers.', 'Ink on Yellow for stickers, merch and the close.', 'Ink on Soft Tint for quiet support surfaces.'] },
      { title: 'Never do this', bullets: ['Stretch, squash, rotate or outline the mark.', 'Add shadows, gradients, effects, circles or patches.', 'Use unapproved colours or let the mark disappear into a busy photograph.', 'Redraw, trace, retype or AI-generate either mark.'] },
      { title: 'Permanent applications', body: 'Before the logo is applied to fabricated or permanent work, such as facade boards or lit signs, send the artwork to Brand & Creative for review.' },
    ],
  },
  {
    id: 'typography', number: '05', title: 'Typography', category: 'Identity',
    summary: 'Three type families only: Roboto Slab for display, DM Sans for body and interface, IBM Plex Mono for codes and data.',
    sourceUrl: `${base}/typography`,
    typefaces: [
      { name: 'Roboto Slab', role: 'Display, titles, headings and card headings', weights: '400 Regular, 500 Medium', note: 'Large display is Regular. Medium may emphasise one line. Never Bold.', sample: 'Go meet your people.' },
      { name: 'DM Sans', role: 'Body, UI, buttons, labels and prices', weights: '400 Regular, 500 Medium, 700 Strong', note: 'Kickers are 700, uppercase and tracked. Body copy has no added letter spacing.', sample: 'The friend already inside. The room that makes the first move.' },
      { name: 'IBM Plex Mono', role: 'Codes, data, sources and document labels', weights: '400 Regular', note: 'Small, uppercase and tracked +0.12em. Never use it for headings or kickers.', sample: 'SOURCE · BRAND & CREATIVE · 2026' },
    ],
    sections: [
      { title: 'Hierarchy', bullets: ['Display: Roboto Slab 400, 44–88px, line-height 1.02.', 'Headline: Roboto Slab 400, 30–52px, line-height 1.06.', 'Sub-head: Roboto Slab 500, 22–28px.', 'Card heading: Roboto Slab 500, 18–20px.', 'Body: DM Sans 400, 16–18px, line-height 1.45.', 'Kicker: DM Sans 700, 11–12px, uppercase, 0.14em tracking.', 'Data: IBM Plex Mono 400, 10–11px, uppercase, 0.12em tracking.'] },
      { title: 'Craft rules', bullets: ['No ALL CAPS headlines.', 'The close always breaks into two complete lines.', 'Prices and the rupee sign always use DM Sans.', 'Polaroid captions use Caveat, never mono.'] },
    ],
  },
  {
    id: 'motion', number: '06', title: 'Motion', category: 'Design system',
    summary: 'Motion is tactile and interaction-led. One orchestrated entrance, then stillness. Feedback is immediate and settles calmly.',
    sourceUrl: `${base}/motion`,
    metrics: [
      { value: '700ms', label: 'Entrance' }, { value: '80ms', label: 'Sibling stagger' },
      { value: '16px', label: 'Entrance rise' }, { value: '3px', label: 'Hover lift' },
    ],
    highlights: [
      { title: 'Tactile and interaction-led', body: 'Motion follows a tap, scroll or arrival and feels pressed. Raised buttons sink on press; cards lift on hover.' },
      { title: 'One moment per screen', body: 'One orchestrated entrance, then stillness. Do not animate everything at once.' },
      { title: 'Easeful, never bouncy', body: 'No spring overshoot or wobble. Things settle.' },
      { title: 'Light follows the hand', body: 'A soft, low-strength Yellow light may gather near the pointer on hover.' },
      { title: 'Direction means something', body: 'Forward moves right, back moves left, sheets rise from below and close downward.' },
      { title: 'Quick to answer, calm to settle', body: 'Feedback starts as soon as a finger lands, then settles quietly.' },
    ],
    sections: [
      { title: 'Approved easing', body: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      { title: 'Interaction states', bullets: ['Resting: show the natural surface.', 'Hover: lift 3px and deepen the shadow.', 'Press: sink 2px and tighten the shadow.', 'Keyboard focus: 2px Ink ring with 2px offset; never remove focus.'] },
      { title: 'Motion restrictions', bullets: ['No decorative loops except loading states.', 'No parallax in new work.', 'No spin, flash, shake or bounce on large areas.', 'Respect prefers-reduced-motion and keep all content visible in its resting state.'] },
      { title: 'Gradient Lab note', body: 'Continuous gradient loops and effect experiments in this studio are exploratory previews. They are not automatically approved Hosteller motion. Brand-facing work should follow the one-entrance-then-stillness principle.' },
    ],
  },
  {
    id: 'layout', number: '07', title: 'Layout', category: 'Design system',
    summary: 'A 4px rhythm, generous margins, small type and squircles. Design for a 390px phone first, then expand to wide layouts.',
    sourceUrl: `${base}/layout`,
    metrics: [
      { value: '4px', label: 'Base rhythm' }, { value: '390px', label: 'First viewport' },
      { value: '44px', label: 'Target size' }, { value: '22px', label: 'Card radius' },
    ],
    sections: [
      { title: 'Spacing scale', bullets: ['4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128px'] },
      { title: 'Shape system', bullets: ['Card: 22px radius.', 'Button: 14px radius.', 'Squircle plate: superellipse n=5, about 30% softened corners.', 'Chip: fully rounded, reserved for status and small tags.', 'Circles are for people and avatars, not badges.'] },
      { title: 'Responsive rules', bullets: ['Design at 390px first.', 'Use 12-column layouts for wide screens.', 'Aim for 44px interaction targets, never below 24px.', 'Use whole columns and generous section spacing.'] },
      { title: 'Document decks', body: 'Presentation-style decks use landscape 297 × 167mm, Ink cover, Cream interior pages and Yellow close. A4 and other formats keep their own layouts.' },
    ],
  },
  {
    id: 'components', number: '08', title: 'Components', category: 'Design system',
    summary: 'The component system uses Roboto Slab headings, DM Sans UI, warm surfaces and premium depth. Components should be reusable and precise.',
    sourceUrl: `${base}/components`,
    highlights: [
      { title: 'Raised Ink button', body: 'The primary action on a light surface. Ink face, subtle sheen, hard base and soft drop shadow.' },
      { title: 'Raised Yellow button', body: 'The primary action on a dark card only. Yellow fill with Ink text.' },
      { title: 'Warm card surface', body: 'Card #FFFEF8 on Cream with a 1px warm line #EFE3A9 and a two-layer warm shadow.' },
      { title: 'Kickers and chips', body: 'DM Sans kickers with a small Yellow spot. Status chips combine text and shape, never colour alone.' },
    ],
    sections: [
      { title: 'Buttons', bullets: ['One primary action per surface.', 'Primary on light: raised Ink with a Yellow arrow chip.', 'Primary on dark: raised Yellow with Ink text.', 'Secondary: card surface with grey boundary; never a Yellow outline.', 'Hover lifts 3px; press sinks 2px; focus is a visible ring.'] },
      { title: 'Cards and depth', bullets: ['Warm paper surface, warm 1px line and soft layered shadow.', 'Equal padding on each side.', 'Keep surfaces clear and preserve readable contrast behind content.', 'Depth comes from shadow and light, never hard black offset patches.'] },
      { title: 'Inputs and navigation', bullets: ['Inputs read debossed; the visible boundary uses Secondary grey.', 'Focus: 2px Ink ring on light, 2px Yellow ring on Ink.', 'Glass is selective: navigation, controls and floating chrome only, with a solid fallback.'] },
    ],
  },
  {
    id: 'photography', number: '09', title: 'Photography', category: 'Visual language',
    summary: 'Candid moments under a big sky, a varied mix of people, and one natural touch of Yellow. Never stock, never posed.',
    sourceUrl: `${base}/photography`,
    highlights: [
      { title: 'Candid, hyper-real', body: 'Catch people mid-conversation, mid-arrival or mid-experience. Nobody is posing or grinning at the camera.' },
      { title: 'Varied lenses', body: 'Mix close, eye-level, overhead, low-angle and occasional 0.5× wide frames. Not every image is fisheye.' },
      { title: 'A natural Yellow object', body: 'Find a bag, mug, jacket, chair or backpack in the scene. A Yellow wash is not a substitute.' },
      { title: 'Everyone different', body: 'A varied mix of people, each styled as themselves. No matching outfits or repeated faces across a campaign.' },
    ],
    sections: [
      { title: 'Real or conceptual', bullets: ['When a property, destination, room or price is named, use recent real photography of that place.', 'AI-generated images must be labelled conceptual and keep source metadata.', 'Conceptual images never stand in for a real guest, review, property or before-and-after.', 'Replace conceptual imagery with real photography before property-specific work goes live.'] },
      { title: 'Five shot types', bullets: ['Close: hands, chai, a face mid-laugh.', 'Low angle: arrivals, trails and groups in motion.', 'High and overhead: circles, tables and groups.', '0.5× wide: place and scale, used selectively.', 'Eye-level candid: conversations as they happen.'] },
      { title: 'Treatment', bullets: ['Emotional surfaces may use Polaroid framing with a handwritten caption.', 'Transactional surfaces use clean rectangles.', 'Never mix both frame treatments on one page.', 'Keep faces whole, proportions true and type off faces.', 'Correct exposure and white balance, then stop. No filters or heavy vignettes on real photos.'] },
    ],
  },
  {
    id: 'illustration', number: '10', title: 'Illustration & 3D', category: 'Visual language',
    summary: 'Flat vector illustration is not used on master surfaces. Where photography cannot carry the idea, use matte, soft-touch clay 3D.',
    sourceUrl: `${base}/illustration`,
    highlights: [
      { title: 'Material', body: 'Matte, soft-touch clay. Never glossy and never metallic shine.' },
      { title: 'Colour', body: 'Bodies use Cream, Ivory or brand Yellow. Realistic colour is reserved for metal, glass, wood and food.' },
      { title: 'Camera', body: 'Isometric three-quarter view angled to the viewer’s left, about 35° rotation and 30° elevation.' },
      { title: 'Ground', body: 'Generate on light grey #F2F2F2 so assets can be cut out cleanly. Do not bake text into the artwork.' },
    ],
    sections: [
      { title: 'Depth rules', bullets: ['Depth comes from material, lighting and a soft contact shadow.', 'Use the approved solid palette and material-led lighting; do not add unapproved decorative gradient recipes.', 'No flat vector illustration on master surfaces.', 'No hard black offset patches or thick pill patches behind labels.', 'Icons shown in a row belong to one family and share visual size.'] },
      { title: 'Black detailing', body: 'Matte black is reserved for small details such as tyres, canopies, grilles, cords and keyholes. Human figures may be black.' },
    ],
  },
  {
    id: 'iconography', number: '11', title: 'Iconography', category: 'Visual language',
    summary: 'Two icon languages, each with a clear job: Phosphor system icons for interface and wayfinding, premium clay 3D for meaning.',
    sourceUrl: `${base}/iconography`,
    highlights: [
      { title: 'System icons', body: 'Use Phosphor for navigation, buttons, states, amenities and wayfinding.' },
      { title: 'Two approved plates', body: 'A white glyph on an Ink squircle, or a dark outline glyph on a Yellow squircle.' },
      { title: 'Clay 3D for meaning', body: 'Use the approved Asset Library family when an icon carries meaning rather than acting as a control.' },
    ],
    sections: [
      { title: 'System icon rules', bullets: ['Squircle plates, never circles.', 'Plate radius about 30% of its size; glyph about half the plate.', 'Regular weight for outline glyphs; Bold only below 16px.', 'Icons in signatures and small marks sit directly on the ground.', 'The old broken-line website style and off-register Yellow blob are retired.'] },
      { title: 'Clay 3D rules', body: 'Use one family, one camera, one material family and one light. Show icons isolated on the surface with a soft contact shadow, never in a box or on a plate.' },
    ],
  },
  {
    id: 'language', number: '12', title: 'Language', category: 'Expression',
    summary: 'The voice sounds like the friend already inside: warm, expressive, people-first and unmistakably of here. Operational messages remain literal and exact.',
    sourceUrl: `${base}/language`,
    highlights: [
      { title: 'Like the friend already inside', body: 'If it sounds like a press release, it is wrong.' },
      { title: 'People, not product', body: 'Talk about who guests will meet, not thread count or square footage.' },
      { title: 'Dares, never warns', body: 'Sell the pull of going, never the fear of missing out.' },
      { title: 'Unmistakably of here', body: 'Use natural Hinglish where it fits. Avoid borrowed polish.' },
    ],
    sections: [
      { title: 'Words we reach for', bullets: ['Your people', 'The common room', 'Come back', 'Meet', 'Share', 'Properties, never cities', 'Plain verbs'] },
      { title: 'Words we leave out', bullets: ['Wanderlust', 'Hidden gem', 'Unforgettable', 'Curated', 'Seamless', 'World-class', 'Leverage', 'Synergy', 'Elevate', 'Super app'] },
      { title: 'House style', bullets: ['Sentence case, not ALL CAPS headlines.', 'No em dashes. Use a comma, colon or full stop.', 'No rankings or superlatives without a cleared source.', 'Hinglish where natural on WhatsApp and social; plain English in documents.', 'Operational facts must be exact and literal.'] },
    ],
  },
  {
    id: 'applications', number: '13', title: 'Applications', category: 'Expression',
    summary: 'The brand appears across CRM, signage, social, product, documents and email. Each surface has its own rules and source-of-truth files.',
    sourceUrl: `${base}/applications`,
    highlights: [
      { title: 'CRM emailers', body: 'Lifecycle emails lead the design language: clear headline hierarchy, raised Ink button, warm cards and useful 3D icons.' },
      { title: 'Social', body: 'Content IP runs across GO, KNOW, FEEL, LIVE and US. Covers use a soft gradient and the icon logo top left.' },
      { title: 'Product', body: 'Booking surfaces use one raised Ink primary action. Design mobile-first and keep targets accessible.' },
      { title: 'Signage', body: 'Use the Yellow production specification and fabrication brief. Permanent work requires Brand & Creative review.' },
    ],
    sections: [
      { title: 'Social production', bullets: ['Build social and performance creative natively in Canva with live editable text.', 'Use #GoMeetYourPeople.', 'No imported PDF pages as artwork.', 'No slide pagination; use a plain SWIPE cue with an arrow where relevant.'] },
      { title: 'Product and digital', bullets: ['One primary action per surface.', 'Prices and the rupee sign use DM Sans.', 'Aim for 44px targets, never below 24px.', 'Glass only on navigation, controls and floating chrome, with a solid fallback.'] },
      { title: 'Documents and handover', bullets: ['Decks use landscape 297 × 167mm, Ink cover, Cream pages and Yellow close.', 'Keep fonts embedded and text editable.', 'Verify every page after PDF export.', 'Use genuine SVG logos from Brand.'] },
      { title: 'Fabrication', body: 'PANTONE 102 C custom match is the print reference. Specify gloss, carry the corner radius on a named dieline layer and approve a physical sample in daylight.' },
    ],
  },
  {
    id: 'resources', number: '14', title: 'Resources', category: 'Resources',
    summary: 'The brand hub is the source for current files, statuses and rules. This local guide is a working companion, not a replacement for the official source.',
    sourceUrl: `${base}/resources`,
    highlights: [
      { title: 'Approved', body: 'Signed off. Use it as written.' },
      { title: 'Flexible', body: 'A rule with room for a considered application.' },
      { title: 'Candidate / Ask first', body: 'Proposed and in review. Ask before using on permanent work.' },
      { title: 'Pending / Retired', body: 'Pending means do not invent the missing asset or approval. Retired material is kept for history and must not be used in new work.' },
    ],
    sections: [
      { title: 'Official downloads', bullets: ['Wordmark SVG and backpacker mark SVG from the Brand & Asset Library.', 'Palette as CSS and JSON.', 'Design tokens JSON covering colour, type, spacing, radii and motion.', 'Brand file for AI, which contains the current rules and file links.'] },
      { title: 'Source of truth', body: 'Brand rules are owned by Brand & Creative. The official Foundation release is version 2.5, dated 25 November 2026. Check the live source before permanent or public-facing work.' },
      { title: 'Rule register', body: 'The register records each rule’s ID, owner, source, status and date. Candidate or pending items are not treated as approved assets.' },
    ],
  },
];

export const GUIDELINE_NAV_GROUPS = [
  { id: 'overview', label: 'Overview', items: [
    { id: 'introduction', label: 'Introduction' }, { id: 'strategy', label: 'Strategy' },
  ] },
  { id: 'identity', label: 'Identity', items: [
    { id: 'logo', label: 'Logo' }, { id: 'typography', label: 'Typography' },
  ] },
  { id: 'design-system', label: 'Design system', items: [
    { id: 'motion', label: 'Motion' }, { id: 'layout', label: 'Layout' }, { id: 'components', label: 'Components' },
  ] },
  { id: 'visual-language', label: 'Visual language', items: [
    { id: 'photography', label: 'Photography' }, { id: 'illustration', label: 'Illustration & 3D' }, { id: 'iconography', label: 'Iconography' },
  ] },
  { id: 'expression', label: 'Expression', items: [
    { id: 'language', label: 'Language' }, { id: 'applications', label: 'Applications' },
  ] },
  { id: 'resources', label: 'Resources', items: [
    { id: 'resources', label: 'Downloads & rule register' },
  ] },
];

export const getGuideline = (id) => BRAND_GUIDELINES.find((page) => page.id === id);
