
function matchesLocation(location, aliases) {
  const normalized = (location || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return aliases.some((alias) => {
    const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`\\b${escaped}\\b`).test(normalized);
  });
}

export function buildDestinationContext(
  location,
  { scene = "exterior", peopleVisible = false } = {}
) {
  if (!location?.trim()) return "";

  const isInterior = scene === "interior";

  const peopleNote = peopleVisible
    ? `
PEOPLE AND CLOTHING:
Where people are visible, use natural, destination-appropriate clothing.
Regional or traditional clothing may be included subtly when it suits
the activity and setting. Avoid dressing every person in ceremonial
or stereotypical clothing.
`
    : "";

  const realismNote = `
DESTINATION CONTEXT RULES:
- Treat these as visual reference cues, not a mandatory checklist.
- Select only details that genuinely suit the entered location and scene.
- Do not force every landmark, landscape or architectural feature into one image.
- Do not invent views, windows, balconies, facilities or architectural features.
- If an actual Hosteller property reference image is attached, its real
  architecture, layout and identity take priority over destination cues.
- Keep the destination recognisable through subtle, believable local details.
${peopleNote}
`;

  // UDAIPUR

  if (matchesLocation(location, ["udaipur"])) {
    return `
DESTINATION VISUAL CONTEXT — UDAIPUR, RAJASTHAN

Use the distinctive visual character of Udaipur and the Mewar region.

${isInterior ? `
INTERIOR CUES:
- Subtle Rajasthani and Mewari influence through textiles, locally inspired
  craft details, warm stone or plaster finishes and carved wood accents.
- Traditional patterned fabrics, handcrafted cushions and tasteful regional
  decorative details can add a sense of place.
- If the actual property has a lake-facing view, use the existing view
  naturally. Do not invent windows or turn an ordinary room into a palace.
- Palace, haveli and jharokha-inspired details should appear only where
  appropriate to the actual property or reference photograph.
` : `
EXTERIOR CUES:
- Udaipur's lakes, including Lake Pichola and Fateh Sagar, where relevant.
- Aravalli hills as a natural geographical backdrop where visible.
- Historic palaces, havelis, ghats, courtyards and heritage streets.
- White marble, pale plaster, traditional stonework, carved balconies
  and jharokha-style architectural details where appropriate.
- A recognisable blend of lakeside heritage and Rajasthan's traditional
  architectural character.
`}

CULTURAL DETAILS:
If people are visible and the scene supports it, include tasteful
Rajasthani or Mewari ethnic wear, traditional textiles and locally
appropriate clothing. Keep it natural and contemporary rather than
turning the image into a costume shoot.

${realismNote}
`;
  }

  // GOA

  if (
    matchesLocation(location, [
      "goa",
      "panaji",
      "panjim",
      "margao",
      "candolim",
      "calangute",
      "anjuna",
      "vagator",
      "palolem",
      "baga",
      "assagao",
    ])
  ) {
    return `
DESTINATION VISUAL CONTEXT — GOA

Use the distinctive coastal and architectural character of Goa.

${isInterior ? `
INTERIOR CUES:
- Natural timber, cane and rattan furniture, breathable fabrics and
  relaxed coastal materials where they suit the actual space.
- Laterite-red stone, lime-washed finishes and terracotta details
  where supported by the property's architecture.
- Portuguese-influenced or Indo-Portuguese details may be used subtly
  where appropriate to the location and actual property.
- Open, airy tropical interiors and warm natural daylight.
- Coconut palms, greenery or coastal views may appear through existing
  windows or openings only. Never invent a view.
` : `
EXTERIOR CUES:
- Sandy beaches, the Arabian Sea and coastal scenery where relevant.
- Coconut palms, swaying palm trees and tropical coastal vegetation.
- Red laterite stone walls and locally characteristic laterite construction.
- Terracotta roof tiles, traditional timber details and Portuguese-influenced
  or Indo-Portuguese architecture where appropriate.
- A relaxed coastal atmosphere with natural sand, greenery and sea light.
`}

Avoid making every Goan building look colonial. Use local architectural
details only where they genuinely suit the selected property.

${realismNote}
`;
  }

  // KERALA

  if (
    matchesLocation(location, [
      "kerala",
      "munnar",
      "wayanad",
      "alappuzha",
      "alleppey",
      "kochi",
      "fort kochi",
      "kumarakom",
      "varkala",
      "kovalam",
      "thekkady",
      "idukki",
      "vagamon",
      "ponmudi",
    ])
  ) {
    const isHillLocation = matchesLocation(location, [
      "munnar",
      "wayanad",
      "idukki",
      "vagamon",
      "ponmudi",
      "thekkady",
    ]);

    return `
DESTINATION VISUAL CONTEXT — KERALA

Use Kerala's distinctive tropical, coastal and regional character.

${isInterior ? `
INTERIOR CUES:
- Natural timber, warm wood grain, cane and other locally suitable materials.
- Traditional Kerala architectural references such as sloping tiled roofs,
  timber detailing, covered verandahs and open courtyards only where
  appropriate to the actual building.
- Tropical plants and natural greenery where they fit the space.
- A calm, airy atmosphere with natural light and realistic ventilation.
- Backwaters, coconut palms, beaches or hill scenery may appear through
  existing windows and openings only. Do not invent a view.
` : `
EXTERIOR CUES:
- Coconut palms, tropical trees and lush green vegetation.
- Backwaters, canals and palm-fringed waterways where relevant.
- Sandy beaches and the Arabian Sea along coastal destinations.
- Western Ghats hills, misty mountain landscapes and tea or coffee
  plantations for relevant hill locations.
- Traditional Kerala architecture where appropriate, including sloping
  clay-tiled roofs, timber details, covered verandahs and courtyards.
`}

${isHillLocation ? `
HILL-LOCATION EMPHASIS:
The entered location suggests a Kerala hill destination. Prioritise
Western Ghats landscapes, rolling green hills, plantations and misty
mountain atmosphere where relevant. Do not force beach or backwater
imagery into a hill-station scene.
` : `
LOCATION EMPHASIS:
Choose between coastal, backwater, urban or green tropical surroundings
according to the actual locality and selected property setting. Do not
combine beaches, backwaters and mountains into one unrealistic scene.
`}

${realismNote}
`;
  }

  return "";
}
