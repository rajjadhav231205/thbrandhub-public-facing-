
/* -------------------------------------------------------
   HOSTELLER SHARED BLUE + YELLOW COLOUR DIRECTION
------------------------------------------------------- */

export const HOSTELLER_COLOURS = {
  yellow: "#FFE700",
  dayBlue: "#0183E0",
  nightBlue: "#01396B",
};

function getTimeSignals(values = {}) {
  const keys = [
    "timeOfDay",
    "time",
    "lighting",
    "lightingCondition",
    "lightingConditions",
    "naturalLight",
    "lightCondition",
    "environmentLighting",
    "dayPart",
    "sceneTime",
  ];

  const selected = keys
    .map((key) => values[key])
    .filter((value) => typeof value === "string")
    .join(" ");

  const contextual = [
    values.sceneBrief,
    values.mood,
    values.photoDirection,
    values.specificDetails,
    values.detailsToInclude,
    values.weather,
  ]
    .filter((value) => typeof value === "string")
    .join(" ");

  return `${selected} ${contextual}`.toLowerCase();
}

function detectTimeOfDay(values = {}) {
  const selectedTime = [
    values.timeOfDay,
    values.time,
    values.dayPart,
    values.sceneTime,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  const signals = getTimeSignals(values);

  // Night takes priority over other lighting descriptions.
  if (
    /\b(night|nighttime|midnight|after dark|blue hour|late night)\b/.test(
      signals
    )
  ) {
    return "night";
  }

  if (
    /\b(evening|sunset|dusk|twilight|golden hour|sunrise|dawn)\b/.test(
      selectedTime
    ) ||
    /\b(sunset|dusk|twilight|blue hour|golden hour|sunrise|dawn)\b/.test(
      signals
    )
  ) {
    return "transition";
  }

  if (
    /\b(day|daytime|daylight|morning|afternoon|midday|noon)\b/.test(
      signals
    ) ||
    /\b(sunny|bright natural daylight)\b/.test(signals)
  ) {
    return "day";
  }

  return "adaptive";
}

export function buildBrandColorDirection(
  values = {},
  { category = "general" } = {}
) {
  const time = detectTimeOfDay(values);

  let skyDirection = "";

  if (time === "day") {
    skyDirection = `
DAYTIME BLUE — APPROVED REFERENCE COLOUR

Use vibrant, clear azure blue inspired by ${HOSTELLER_COLOURS.dayBlue}.

Where the sky is visible:
- Keep the sky distinctly blue, rich and vibrant.
- Use natural atmospheric variation, realistic gradients and believable clouds.
- Keep the blue bright and clean, inspired by the supplied daytime reference.
- Avoid pale grey, washed-out cyan or dull overcast blue when the selected
  weather is clear or sunny.
- Do not turn the entire photograph blue.
`;
  } else if (time === "night") {
    skyDirection = `
NIGHTTIME BLUE — APPROVED REFERENCE COLOUR

Use deep twilight blue inspired by ${HOSTELLER_COLOURS.nightBlue}.

Where the sky is visible:
- Keep the night sky deep, rich and visibly blue rather than completely black.
- Preserve natural atmospheric depth and subtle tonal variation.
- Allow warm practical lights, windows and string lights to contrast
  naturally against the deep blue.
- Where a distant horizon exists, retain a believable warm twilight glow.
- Do not create an artificial solid-blue sky or a blue colour filter.
`;
  } else if (time === "transition") {
    skyDirection = `
EVENING AND TRANSITIONAL BLUE

Create a natural transition between daylight and night.

Where the sky is visible:
- Use deep blue inspired by ${HOSTELLER_COLOURS.nightBlue}
  in the upper sky.
- Blend naturally towards a warm, softly illuminated horizon
  when the scene supports a sunset or twilight.
- Preserve the actual mood of the selected time and weather.
- Use warm practical lighting to create contrast with the blue sky.
- Do not create an artificial gradient or force a sunset into a scene
  that does not call for one.
`;
  } else {
    skyDirection = `
ADAPTIVE DAY / NIGHT BLUE

Determine the lighting from the selected time, lighting conditions
and written scene brief.

DAY:
Use vibrant azure blue inspired by ${HOSTELLER_COLOURS.dayBlue}
where a daytime sky is visible.

NIGHT:
Use deep twilight blue inspired by ${HOSTELLER_COLOURS.nightBlue}
where a nighttime sky is visible.

EVENING:
Use a natural transition from deep blue to a warm horizon
where appropriate.

Do not arbitrarily change the selected time of day. Do not introduce
a sky into an indoor or enclosed scene.
`;
  }

  let categoryDirection = "";

  switch (category) {
    case "interior":
      categoryDirection = `
INTERIOR APPLICATION

Blue should appear naturally through an existing outdoor view
visible through actual windows, doors or open architectural spaces.

Do not invent windows, balconies or outdoor views.

Blue may appear in subtle existing decor or materials where appropriate,
but do not paint the entire interior blue or overpower the warm
wood-and-yellow Hosteller identity.

Preserve accurate room architecture and the reference photograph.
`;
      break;

    case "food":
      categoryDirection = `
FOOD PHOTOGRAPHY APPLICATION

Keep the food itself completely natural and true to its actual colours.

Never tint ingredients, beverages, sauces, bread, cooked food
or edible elements blue.

Use blue only in suitable surrounding elements:
- A visible daytime or nighttime sky in an outdoor setting.
- The environment or background.
- Subtle non-food styling or table details where appropriate.
- Natural ambient light when the scene supports it.

The dish remains the visual hero. Protect its natural colour,
texture, appetising appearance and accurate presentation.
`;
      break;

    case "people":
      categoryDirection = `
PEOPLE PHOTOGRAPHY APPLICATION

Maintain natural skin tones, realistic clothing colours
and accurate human appearance.

Do not tint faces, skin, hands or the entire image blue.

Use the blue palette in the visible sky, background,
surrounding environment or natural ambient light.

Keep yellow accents visible where they suit the scene.
The people and their experience remain the main subject.
`;
      break;

    case "travel":
    case "exterior":
    case "scenery":
      categoryDirection = `
DESTINATION AND EXTERIOR APPLICATION

Where sky is visible, make the approved blue colour direction
clearly recognisable.

Keep the destination, architecture, water, vegetation and landscape
in their natural colours.

Blue should complement the destination rather than obscure
its real geographical and architectural character.
`;
      break;

    case "mix":
      categoryDirection = `
COMBINED INTERIOR AND EXTERIOR APPLICATION

Use the selected day, night or transitional blue direction
where the exterior sky is visible.

Connect the outside blue tones naturally with the interior.

Maintain the actual interior materials, warm lighting,
natural wood and visible yellow accents.

Do not introduce artificial blue walls or windows.
`;
      break;

    case "freehand":
      categoryDirection = `
FREEHAND APPLICATION

Respect the user's written concept and selected time of day.

Apply the approved day or night blue direction wherever
the environment makes it visually appropriate.

Do not let the colour system replace the user's subject,
composition or creative intent.
`;
      break;

    case "events":
      categoryDirection = `
EVENT PHOTOGRAPHY APPLICATION

For outdoor events, use the approved day or night blue
in the visible sky.

For indoor events, use blue only as a natural environmental
or lighting detail when appropriate to the event.

Do not force concert-style blue lighting into ordinary
social gatherings. Keep people, activities and atmosphere natural.
`;
      break;

    default:
      categoryDirection = `
GENERAL PHOTOGRAPHY APPLICATION

Use the blue palette as a secondary visual colour.
Keep subjects and materials in their natural colours.
Apply blue only where it genuinely belongs in the environment.
`;
  }

  return `
HOSTELLER SHARED COLOUR SYSTEM — ALL PHOTOGRAPHY CATEGORIES

PRIMARY BRAND COLOUR:
The exact Hosteller yellow is ${HOSTELLER_COLOURS.yellow}.
Keep yellow as the primary brand accent.

SECONDARY COLOUR:
Blue is the secondary dominant colour in the photographic identity.

APPROVED BLUE REFERENCES:
- Day blue: ${HOSTELLER_COLOURS.dayBlue}
- Night blue: ${HOSTELLER_COLOURS.nightBlue}

COLOUR BALANCE:
- Yellow and blue should create a clear, vibrant visual contrast.
- Preserve natural colours in people, food, architecture and landscapes.
- Use blue strongly where it naturally belongs, especially in visible skies.
- Do not apply a uniform blue filter over the image.
- Do not turn every object blue.
- Avoid introducing unrelated purple, cyan or teal colour casts.

${skyDirection}

${categoryDirection}

FINAL COLOUR CHECK:
The photograph should feel vibrant, warm, premium and naturally captured.
Yellow remains the recognisable Hosteller signature, while blue
creates the complementary secondary colour identity.
`;
}
/* -------------------------------------------------------
   COMPACT CHATGPT IMAGE PROMPT CONTEXT
------------------------------------------------------- */

export function buildCompactChatGPTVisualContext({
  location = "",
  timeOfDay = "",
  category = "exterior",
} = {}) {
  const place = String(location).toLowerCase();
  const time = String(timeOfDay).toLowerCase();
  const isInterior = category === "interior";

  let destination =
    "Use authentic details that belong to the entered location. Do not invent landmarks or property features.";

  if (/\budaipur\b/.test(place)) {
    destination = isInterior
      ? "Udaipur / Mewar: subtle Mewari textiles, local craft, warm stone or plaster and carved wood. Use a lake or palace view only if it exists in the actual property."
      : "Udaipur / Mewar: lakes, ghats, palaces, havelis, Aravalli hills, pale stone and carved balconies where they genuinely fit the selected place.";
  } else if (
    /\b(goa|panaji|panjim|margao|candolim|calangute|anjuna|vagator|palolem|baga|assagao)\b/.test(place)
  ) {
    destination = isInterior
      ? "Goa: airy coastal materials, natural timber, cane or rattan, lime-washed finishes and laterite details only where the actual property supports them. Do not invent sea views."
      : "Goa: beaches, sand, Arabian Sea, coconut palms, red laterite stone and terracotta roofs where locally appropriate. Avoid forcing colonial architecture onto every building.";
  } else if (
    /\b(kerala|munnar|wayanad|alappuzha|alleppey|kochi|fort kochi|kumarakom|varkala|kovalam|thekkady|idukki|vagamon|ponmudi)\b/.test(place)
  ) {
    const hillLocation =
      /\b(munnar|wayanad|idukki|vagamon|ponmudi|thekkady)\b/.test(place);

    destination = isInterior
      ? "Kerala: natural timber, cane, tropical greenery and subtle tiled-roof or verandah references where the actual building supports them. Show outdoor scenery only through real openings."
      : hillLocation
        ? "Kerala hill region: Western Ghats, rolling green hills, mist, tea or coffee plantations and tropical vegetation. Do not add beaches or backwaters to a hill scene."
        : "Kerala: coconut palms, tropical greenery, backwaters and coastal beaches where appropriate to the specific locality.";
  }

  let blue =
    "Use #0183E0 for a natural daytime sky and #01396B for a deep blue night sky. Follow the selected time; do not mix them.";

  if (/\b(night|nighttime|midnight|after dark|blue hour|late night)\b/.test(time)) {
    blue =
      "Night: use a deep, visibly blue sky inspired by #01396B, with realistic dark detail and warm practical lights. Do not make the sky black.";
  } else if (/\b(evening|sunset|dusk|twilight|golden hour|blue hour)\b/.test(time)) {
    blue =
      "Evening: use deep blue inspired by #01396B above a natural warm horizon; keep the transition realistic.";
  } else if (/\b(morning|afternoon|midday|noon|day|daylight)\b/.test(time)) {
    blue =
      "Day: use a clear, vibrant sky inspired by #0183E0, with natural gradients and believable clouds.";
  }

  const application = isInterior
    ? "For interiors, blue may appear only through an existing window, door or real outdoor opening. Do not invent a view or tint the room blue."
    : "Use blue mainly in the visible sky and natural environment. Do not apply a blue filter to the whole image.";

  return `${destination} ${blue} ${application}`;
}
