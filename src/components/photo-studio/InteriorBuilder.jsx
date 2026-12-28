
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowCounterClockwise,
  Check,
  Copy,
  Eye,
  Bed,
  Buildings,
  Sparkle,
} from "@phosphor-icons/react";

import "./InteriorBuilder.css";
import "./ExteriorWizard.css";

import {
  ReferenceImageUpload,
  CopyImageButton,
} from "./ReferenceImageTools";

import { buildDestinationContext } from "./destinationContext";
import {
  buildBrandColorDirection,
  buildCompactChatGPTVisualContext,
} from "./assets/brandColorDirection";

/* -------------------------------------------------------
   SETTINGS
------------------------------------------------------- */

const HOSTELLER_YELLOW = "#FFE700";
const CHATGPT_LIMIT = 1800;

const modelOptions = [
  { value: "chatgpt", label: "ChatGPT" },
  { value: "gemini", label: "Gemini Nano Banana" },
  { value: "claude", label: "Claude" },
];

const initialValues = {
  includesHostellerProperty: "",
  propertyName: "",
  location: "",
  propertyArea: "",
  interiorSpace: "",
  roomConfiguration: "",
  guestPresence: "",
  guestGender: "",
  lighting: "",
  weather: "",
  lensChoice: "",
  specificDetails: "",
  photographicFilter: "Natural / Original",
  aiModel: "chatgpt",
};

/* -------------------------------------------------------
   OPTIONS
------------------------------------------------------- */

const options = {
  propertyArea: [
    "City centre",
    "Mountains",
    "Beach",
    "Forest",
    "Countryside",
    "Heritage area",
    "Lakeside",
    "Coastal",
  ],

  interiorSpace: [
    "Room",
    "Reception",
    "Café / cafeteria",
    "Lounge",
    "Washroom",
    "Common area",
    "Swimming pool",
    "Other indoor space",
  ],

  roomConfiguration: [
    "4-bed dorm",
    "6-bed dorm",
    "8-bed dorm",
    "12-bed dorm",
    "Private room",
    "Suite room",
  ],

  guestPresence: [
    "No guests",
    "1–2 guests",
    "Small group (3–5)",
    "Larger group (6+)",
  ],

  guestGender: [
    "Male",
    "Female",
    "Mixed",
    "Not specified",
  ],

  lighting: [
    "Morning",
    "Afternoon",
    "Evening",
    "Night",
    "Artificial",
  ],

  weather: [
    "Sunny",
    "Cloudy",
    "Rainy",
    "Foggy",
  ],

  lensChoice: [
    "0.5x — Ultra-wide phone lens",
    "18mm — Ultra-wide",
    "24mm — Wide-angle",
    "30mm — Natural wide",
    "35mm — Documentary",
    "50mm — Natural perspective",
    "60mm — Detail",
    "85mm — Portrait / compressed",
    "Fisheye — Creative distortion",
  ],

  lensDescriptions: {
    "0.5x — Ultra-wide phone lens":
      "Captures a very wide room, similar to a phone's 0.5x camera.",

    "18mm — Ultra-wide":
      "Shows more of the room with a dramatic wide perspective.",

    "24mm — Wide-angle":
      "A wide view for showing most of the interior.",

    "30mm — Natural wide":
      "A balanced editorial look with controlled distortion.",

    "35mm — Documentary":
      "A natural travel-photography perspective.",

    "50mm — Natural perspective":
      "A balanced view with natural-looking proportions.",

    "60mm — Detail":
      "A tighter view for furniture and selected details.",

    "85mm — Portrait / compressed":
      "Focuses on people or objects with a softer background.",

    "Fisheye — Creative distortion":
      "A strongly curved, immersive wide-angle effect.",
  },
};

const photographicFilters = [
  "Natural / Original",
  "Golden Vintage",
  "Black & White Grain",
  "Flash Photography",
];

/* -------------------------------------------------------
   HELPERS
------------------------------------------------------- */

function shortText(value, max = 90) {
  const clean = String(value || "").trim();

  return clean.length > max
    ? `${clean.slice(0, max - 1).trim()}…`
    : clean;
}

function fitChatGPTPrompt(base, optionalLines = []) {
  let result = base.trim();

  optionalLines.forEach((line) => {
    if (!line) return;

    const next = `${result}\n${line}`;

    if (next.length <= CHATGPT_LIMIT) {
      result = next;
    }
  });

  return result.slice(0, CHATGPT_LIMIT).trimEnd();
}

function getLensDirection(lens) {
  if (!lens) {
    return "Use a natural, balanced lens perspective without strong distortion.";
  }

  return `${lens}. Follow the selected focal length's natural optical characteristics. Do not change the reference photo's original camera angle or crop.`;
}

function getFilterDirection(filter) {
  if (filter === "Golden Vintage") {
    return "Golden Vintage: subtle honey highlights, warm midtones, gentle glow and fine 35mm grain. Keep the interior bright, clear and detailed. No sepia or heavy orange tint.";
  }

  if (filter === "Black & White Grain") {
    return `Neutral monochrome, charcoal blacks, silver highlights and fine 35mm grain. Exactly two small physical accents in ${HOSTELLER_YELLOW}; all else strictly monochrome.`;
  }

  if (filter === "Flash Photography") {
    return "Flash Photography: direct on-camera flash, crisp foreground, bright subjects, punchy highlights, defined natural shadows and candid editorial energy. Preserve realistic ambient light and natural skin tones. No flashlight beam, torch effect, excessive glare or blown-out faces.";
  }

  return "Natural / Original: preserve natural colours, realistic skin tones, original brightness, balanced contrast and detailed textures.";
}

function getGuestDirection(values) {
  if (
    !values.guestPresence ||
    values.guestPresence === "No guests"
  ) {
    return "No guests visible. Do not add people.";
  }

  return `Visible guests: ${values.guestPresence}${
    values.guestGender
      ? `, ${values.guestGender} mix`
      : ""
  }. Show natural expressions, realistic anatomy, detailed clothing and genuine interaction with the space.`;
}

/* -------------------------------------------------------
   CHATGPT INTERIOR PROMPT
   MAXIMUM 1800 CHARACTERS
------------------------------------------------------- */

function buildCompactChatGPTInteriorPrompt(
  values,
  hasReferenceImage
) {
  const isHosteller =
    values.includesHostellerProperty === "Yes";

  const isBlackAndWhite =
    values.photographicFilter === "Black & White Grain";

  const referenceInstructions = hasReferenceImage
    ? `EDIT THE ATTACHED INTERIOR PHOTO. Do not recreate it.

PRESERVE THE SPACE
Keep its complete original composition, crop, camera angle, perspective, architecture, layout, furniture, beds, materials, colours, windows, doors, ceiling, floor, decor, lighting, brightness and shadows. Keep every visible object in its exact position. Never remove, replace, redesign, move or invent anything. Preserve existing signs and lettering exactly.

ONLY ADD REQUESTED GUESTS
Do not change anything else.`
    : `CREATE ONE photorealistic hostel interior photograph from the brief. Follow the selected interior space and room setup when applicable. Do not invent unrelated facilities or architecture.`;

  const base = `$imagegen
${referenceInstructions}

PEOPLE QUALITY
Show only the selected number of guests. Integrate them naturally with correct scale, perspective, lighting and shadows. Faces must be clear, detailed and recognisable. Natural expressions, realistic skin, hands, anatomy and clothing. No blurry, waxy, duplicated or distorted people.

INTERIOR REALISM
Furniture, beds, bunk frames, mattresses, doors and cupboards must have correct geometry and physical construction. No floating objects, impossible layouts, warped furniture or intersecting people.

HOSTELLER VISUAL IDENTITY
Use rich natural wood, warm earthy neutrals, realistic textures and exact yellow #FFE700. For new images, include at least two clearly visible yellow interior accents. For reference edits, preserve existing colours and details without redesigning the room.

LIGHTING AND QUALITY
Professional hospitality editorial photography. Warm natural highlights, realistic skin tones, crisp details, balanced exposure and believable shadows.`;

  let destination = "";

  try {
    destination = buildCompactChatGPTVisualContext({
      location: values.location,
      timeOfDay: values.lighting,
      category: "interior",
    });
  } catch {
    destination = "";
  }

  const roomDirection =
    values.interiorSpace === "Room"
      ? `ROOM SETUP: ${values.roomConfiguration || "Not specified"}`
      : "No dorm beds or sleeping furniture unless specifically requested.";

  const filter = getFilterDirection(
    values.photographicFilter
  );

  const optionalLines = [
    values.propertyName &&
      `PROPERTY: ${shortText(values.propertyName, 65)}`,

    values.location &&
      `LOCATION: ${shortText(values.location, 65)}`,

    values.propertyArea &&
      `SETTING: ${values.propertyArea}`,

    values.interiorSpace &&
      `INTERIOR SPACE: ${values.interiorSpace}`,

    roomDirection,

    getGuestDirection(values),

    values.lighting &&
      `LIGHTING: ${values.lighting}`,

    values.weather &&
      `WEATHER OUTSIDE: ${values.weather}`,

    values.lensChoice &&
      `LENS: ${getLensDirection(values.lensChoice)}`,

    values.specificDetails &&
      `SPECIFIC DETAILS: ${shortText(values.specificDetails, 115)}`,

    destination &&
      `DESTINATION: ${shortText(destination, 105)}`,

    `FILTER: ${shortText(filter, 160)}`,

    isBlackAndWhite
      ? "Keep exactly two small yellow accents; all else monochrome."
      : values.photographicFilter === "Flash Photography"
        ? "Use direct camera flash, not a flashlight beam. Keep faces detailed and correctly exposed."
        : "For reference edits, preserve original colours. For new images, include visible #FFE700 accents.",

    isHosteller
      ? "The actual Hosteller reference is the source of truth."
      : "Create an authentic hostel interior, not a specific existing property.",

    hasReferenceImage
      ? "Only requested guests may be added. Do not change the space."
      : "Return one complete, realistic photograph.",
  ];

  return fitChatGPTPrompt(base, optionalLines);
}

/* -------------------------------------------------------
   FIXED VISUAL IDENTITY
------------------------------------------------------- */

function buildVisualIdentity() {
  return `
HOSTELLER VISUAL IDENTITY

Use rich natural wood, warm earthy neutrals, realistic textures and exact brand yellow ${HOSTELLER_YELLOW}.

New images must include at least two clearly visible yellow interior accents, such as curtains, cushions, upholstery, bedding or lampshades.

Do not substitute mustard, gold, amber, ochre, beige or cream. Do not apply a flat yellow filter.

Use warm, believable daylight and practical lighting. Preserve details in highlights and shadows.

Professional hospitality editorial photography. Crisp detail, realistic fabric, wood grain, flooring, reflections, shadows, natural skin tones and balanced exposure.

Capture natural guest movement, genuine expressions and candid interactions.

Keep the selected interior space as the main subject. Avoid unnecessary clutter.

No invented logos, brand names, emblems, signage, lettering, readable text or watermarks.
`;
}

/* -------------------------------------------------------
   SPATIAL REALISM
------------------------------------------------------- */

function buildSpatialLogic() {
  return `
STRICT PHYSICAL AND SPATIAL REALISM

ROOM GEOMETRY:
Walls, floors, ceilings, windows and doors must connect correctly. Maintain consistent perspective, scale, proportions and vanishing points. Keep furniture aligned and provide realistic circulation space.

FURNITURE:
Beds, bunk beds, mattresses, cupboards, wardrobes, tables, chairs and shelves must have physically correct construction. Bunk beds must have realistic platforms, ladders, railings and supports. Objects must not float, intersect, merge or appear disconnected.

HUMAN ANATOMY:
Every person must have correct proportions, natural posture and physically possible interaction with furniture. No intersecting bodies, floating limbs, malformed hands or impossible poses.

OBJECT CONSISTENCY:
No duplicated furniture, warped architectural lines, distorted bed frames or disconnected handles.

FINAL CHECK:
Every person, piece of furniture and architectural element must be physically possible. Prioritise accuracy over decorative complexity.
`;
}

/* -------------------------------------------------------
   MODEL INSTRUCTIONS
------------------------------------------------------- */

function buildModelInstructions(model) {
  if (model === "gemini") {
    return `
IMAGE GENERATION — GEMINI NANO BANANA

Generate ONE photorealistic hospitality interior photograph using the complete brief.

Follow the selected interior space, room configuration when applicable, guest count, lens, lighting and photographic finish.

BRAND:
Use exact ${HOSTELLER_YELLOW} on at least two clearly visible interior accents in new images. No mustard, gold, amber or ochre.

GUESTS:
Follow the selected guest count exactly. Use realistic anatomy, expressions, clothing and natural interaction. Do not add extra people.

INTERIOR SPACE:
Only include dorm configurations and sleeping furniture when Room is selected. Do not insert beds into reception, cafe, lounge, washroom, common area or swimming pool.

LENS:
Follow the selected focal length. Avoid unwanted distortion unless fisheye is selected.

REFERENCE:
When an actual interior photograph is attached, treat it as the source of truth. Preserve its space layout, furniture, architecture, materials and details. Do not redesign the property.

PHYSICAL ACCURACY:
Maintain realistic geometry, furniture proportions, human anatomy and object placement. Avoid warped furniture, floating objects, duplicated elements and impossible layouts.

Create a real hospitality photograph, not a 3D render. Return one image only.
`;
  }

  if (model === "claude") {
    return `
INTERIOR PHOTOGRAPHY PROMPT PREPARATION — CLAUDE

Act as a senior hospitality photographer and visual production director.

Translate the supplied brief into one detailed image-generation prompt.

VISUAL IDENTITY:
Rich natural wood, warm earthy neutrals, exact Hosteller yellow ${HOSTELLER_YELLOW}, at least two visible yellow accents in new interiors, warm highlights, balanced shadows and realistic textures.

GUESTS:
Follow the selected guest count exactly. Do not add extra people. Make every visible guest realistic, expressive and naturally engaged.

INTERIOR SPACE:
Follow the selected space exactly. Only include dorm configurations and sleeping furniture when Room is selected. Do not insert beds into reception, cafe, lounge, washroom, common area or swimming pool.

LENS:
Follow the selected focal length and its natural optical characteristics. Avoid unwanted distortion unless fisheye is selected.

PHYSICAL ACCURACY:
Correct geometry, consistent perspective, physically possible furniture placement, realistic beds and natural human anatomy. No floating, intersecting, warped or duplicated elements.

REFERENCE:
When an actual Hosteller interior photograph is attached, preserve its layout, furniture, architecture, materials and distinctive features. Do not redesign it.

DESTINATION:
Use appropriate destination-specific materials and atmosphere. Do not invent views, windows, amenities or facilities.

The finished image must feel like an authentic photograph commissioned for a premium hostel and travel brand.

Return one complete, ready-to-use image-generation prompt only.
`;
  }

  return "";
}

/* -------------------------------------------------------
   DETAILED INTERIOR PROMPT
------------------------------------------------------- */

function buildInteriorPrompt(values, hasReferenceImage) {
  if (values.aiModel === "chatgpt") {
    return buildCompactChatGPTInteriorPrompt(
      values,
      hasReferenceImage
    );
  }

  const isHosteller =
    values.includesHostellerProperty === "Yes";

  const isBlackAndWhite =
    values.photographicFilter === "Black & White Grain";

  const add = (label, value) =>
    value ? `${label}: ${value}.` : "";

  const destinationContext = buildDestinationContext(
    values.location,
    {
      scene: "interior",
      peopleVisible:
        Boolean(values.guestPresence) &&
        values.guestPresence !== "No guests",
    }
  );

  const brandDirection = isBlackAndWhite
    ? ""
    : buildBrandColorDirection(
        {
          ...values,
          timeOfDay: values.lighting,
        },
        { category: "interior" }
      );

  const referenceInstructions = hasReferenceImage
    ? `
REFERENCE IMAGE ACCURACY

Treat the attached interior photograph as the primary source of truth.

Preserve the exact composition, crop, camera angle, perspective, space layout, architecture, furniture, beds where present, materials, walls, flooring, ceiling, windows, doors, fixtures, colours, lighting, objects and distinctive details.

Do not redesign the space, remove objects, replace furniture or invent extra beds, windows, doors, amenities or facilities.

Only add the requested number of guests. Keep all existing objects in their original positions.

Preserve existing signs and lettering exactly.
`
    : `
NO REFERENCE IMAGE

Create the interior using the written questionnaire.

Follow the selected space. Include dorm furniture and sleeping arrangements only when Room is selected and a room setup is provided. Do not invent facilities or architecture.
`;

  const propertyInstructions = isHosteller
    ? `
ACTUAL HOSTELLER PROPERTY

Represent the selected existing Hosteller property faithfully.

The reference image, when attached, takes priority over generic destination styling. Destination cues may guide subtle atmosphere but must never override the property's actual layout or identity.
`
    : `
GENERAL HOSTEL INTERIOR

Create an authentic hostel interior based on the written questionnaire. Do not claim to depict the exact interior of an existing Hosteller property.
`;

  const roomDirection =
    values.interiorSpace === "Room"
      ? add("Room setup", values.roomConfiguration)
      : "This is not a sleeping room. Do not add dorm beds or sleeping furniture unless specifically requested.";

  const sections = [
    buildModelInstructions(values.aiModel),

    "INTERIOR SCENE BRIEF",

    add("Property", values.propertyName),
    add("Location", values.location),
    destinationContext,
    add("Property setting", values.propertyArea),
    add("Interior space", values.interiorSpace),
    roomDirection,
    add("Guest count", values.guestPresence),
    add("Guest mix", values.guestGender),
    add("Lighting", values.lighting),
    add("Weather outside", values.weather),
    add("Lens", values.lensChoice),
    add("Specific details", values.specificDetails),
    add("Photographic finish", values.photographicFilter),

    referenceInstructions,
    propertyInstructions,

    `PHOTOGRAPHIC FINISH: ${getFilterDirection(values.photographicFilter)}`,
    brandDirection,

    `
LENS AND CAMERA

${getLensDirection(values.lensChoice)}

When editing a reference photo, preserve its original camera angle and crop. The lens choice should guide optical character without redesigning the space.

PEOPLE

${getGuestDirection(values)}

Show clear, detailed faces, realistic anatomy, natural expressions and believable interaction. Keep people properly integrated into the room.

IMAGE QUALITY

Professional hospitality editorial photography. Crisp textures, balanced exposure, realistic skin tones, natural highlights and believable shadows.

NO VISIBLE BRANDING

Do not invent logos, brand names, signage, lettering, readable text or watermarks.
`,

    buildVisualIdentity(),
    buildSpatialLogic(),

    `
FINAL ACCURACY

Maintain the selected interior space and room configuration when applicable.

Follow the requested guest count. Do not add extra or unrequested people.

Do not add dorm beds or sleeping furniture to reception, cafe, lounge, washroom, common area or swimming pool unless specifically requested.

Do not invent facilities, furniture, windows, views, signage, logos, branding or amenities that have not been specified.

Do not redesign the property.

Create one finished interior photograph. Do not create a collage, split screen or multiple variations.
`,
  ];

  return sections.filter(Boolean).join("\n\n");
}

/* -------------------------------------------------------
   WIZARD STEPS
------------------------------------------------------- */

function getInteriorSteps(values) {
  const steps = [
    {
      key: "includesHostellerProperty",
      number: "01",
      eyebrow: "THE PROPERTY",
      title: "Is this an existing Hosteller property?",
      description:
        "Choose Yes for a real Hosteller location. Choose No for a general hostel interior that does not represent a specific existing property.",
      type: "choice",
      options: ["No", "Yes"],
      required: true,
      labels: {
        No: "General hostel interior",
        Yes: "Existing Hosteller property",
      },
    },
  ];

  if (values.includesHostellerProperty) {
    steps.push({
      key: "referenceImage",
      number: "02",
      eyebrow: "REFERENCE IMAGE · OPTIONAL",
      title:
        values.includesHostellerProperty === "Yes"
          ? "Add the actual interior photo"
          : "Add an interior reference",
      description:
        values.includesHostellerProperty === "Yes"
          ? "Upload a photo of the exact space. This helps preserve its real layout, furniture, materials and architectural details."
          : "Upload an optional reference for the space's general atmosphere, furniture or composition.",
      type: "reference",
      optional: true,
    });
  }

  const number = (n) => String(n).padStart(2, "0");

  const add = (step) =>
    steps.push({
      number: number(steps.length + 1),
      ...step,
    });

  add({
    key: "propertyName",
    eyebrow: "PLACE",
    title: "What is the property called?",
    description:
      "Add the hostel or property name. You can skip this if it is not relevant.",
    type: "text",
    placeholder: "e.g. The Hosteller Udaipur",
    optional: true,
  });

  add({
    key: "location",
    eyebrow: "DESTINATION",
    title: "Where is the property located?",
    description:
      "Enter the city, region and country. Destination-specific details are generated from this answer.",
    type: "text",
    placeholder: "e.g. Udaipur, Rajasthan, India",
    required: true,
  });

  add({
    key: "propertyArea",
    eyebrow: "SETTING",
    title: "What kind of area is it in?",
    description:
      "Choose the main setting around the property.",
    type: "choice",
    options: options.propertyArea,
    optional: true,
  });

  add({
    key: "interiorSpace",
    eyebrow: "INTERIOR SPACE",
    title: "Which interior space are we showing?",
    description:
      "Choose the area inside the hostel. If you select Room, you can specify its sleeping arrangement on the same screen.",
    type: "space",
    options: options.interiorSpace,
    required: true,
  });

  add({
    key: "guestPresence",
    eyebrow: "GUEST EXPERIENCE",
    title: "How many guests should be visible?",
    description:
      "Choose the number of people who should appear in the image. This is about visible guests, not bed capacity or how full the space is.",
    type: "choice",
    options: options.guestPresence,
    optional: true,
  });

  if (
    values.guestPresence &&
    values.guestPresence !== "No guests"
  ) {
    add({
      key: "guestGender",
      eyebrow: "GUEST EXPERIENCE",
      title: "What is the guest mix?",
      description:
        "Choose the representation of the guests in the scene.",
      type: "choice",
      options: options.guestGender,
      optional: true,
    });
  }

  add({
    key: "lighting",
    eyebrow: "LIGHT",
    title: "What should the lighting feel like?",
    description:
      "Choose the time or lighting condition inside the space.",
    type: "choice",
    options: options.lighting,
    required: true,
  });

  add({
    key: "weather",
    eyebrow: "ENVIRONMENT",
    title: "What is the weather outside?",
    description:
      "This is relevant when windows or outdoor conditions are visible. You can skip it.",
    type: "choice",
    options: options.weather,
    optional: true,
  });

  add({
    key: "lensChoice",
    eyebrow: "LENS",
    title: "Which lens should we use?",
    description:
      "Choose the camera lens look. Each option changes the perspective and amount of the interior captured.",
    type: "choice",
    options: options.lensChoice,
    descriptions: options.lensDescriptions,
    optional: true,
  });

  add({
    key: "specificDetails",
    eyebrow: "SCENE DETAILS",
    title: "Anything specific we should highlight?",
    description:
      "Mention furniture, fixtures, materials or details that matter to this image.",
    type: "textarea",
    placeholder:
      "e.g. Wooden bunk beds, individual reading lamps, lockers, linen, large windows…",
    optional: true,
  });

  add({
    key: "photographicFilter",
    eyebrow: "PHOTOGRAPHIC FINISH",
    title: "Choose the photographic finish",
    description:
      "Select a colour or lighting treatment for the final photograph.",
    type: "choice",
    options: photographicFilters,
    optional: true,
  });

  add({
    key: "aiModel",
    eyebrow: "OUTPUT",
    title: "Which AI model is this prompt for?",
    description:
      "The prompt structure adapts to the selected model. The Hosteller visual identity remains fixed.",
    type: "choice",
    options: modelOptions.map((item) => item.value),
    labels: Object.fromEntries(
      modelOptions.map((item) => [item.value, item.label])
    ),
    optional: false,
  });

  return steps;
}

/* -------------------------------------------------------
   MAIN INTERIOR BUILDER
------------------------------------------------------- */

export default function InteriorBuilder({ onBack }) {
  const [values, setValues] = useState(initialValues);
  const [referenceImage, setReferenceImage] = useState(null);
  const [copied, setCopied] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [showPreview, setShowPreview] = useState(true);

  const steps = useMemo(
    () => getInteriorSteps(values),
    [values]
  );

  const safeStepIndex = Math.min(
    stepIndex,
    steps.length - 1
  );

  const currentStep = steps[safeStepIndex];

  const prompt = useMemo(
    () => buildInteriorPrompt(values, Boolean(referenceImage)),
    [values, referenceImage]
  );

  const isHosteller =
    values.includesHostellerProperty === "Yes";

  const selectedModel =
    modelOptions.find(
      (model) => model.value === values.aiModel
    )?.label || "ChatGPT";

  const requiredComplete = Boolean(
    values.includesHostellerProperty &&
      values.location.trim() &&
      values.interiorSpace &&
      (
        values.interiorSpace !== "Room" ||
        values.roomConfiguration
      ) &&
      values.lighting
  );

  const updateValue = (key, value) => {
    if (
      key === "includesHostellerProperty" &&
      value !== values.includesHostellerProperty
    ) {
      setReferenceImage(null);
    }

    setValues((current) => {
      const next = {
        ...current,
        [key]: value,
      };

      if (
        key === "includesHostellerProperty" &&
        value !== current.includesHostellerProperty
      ) {
        next.propertyName = "";
        next.propertyArea = "";
        next.interiorSpace = "";
        next.roomConfiguration = "";
        next.guestPresence = "";
        next.guestGender = "";
      }

      if (
        key === "interiorSpace" &&
        value !== "Room"
      ) {
        next.roomConfiguration = "";
      }

      if (
        key === "guestPresence" &&
        value === "No guests"
      ) {
        next.guestGender = "";
      }

      return next;
    });

    setCopied(false);
  };

  const resetForm = () => {
    setValues(initialValues);
    setReferenceImage(null);
    setCopied(false);
    setStepIndex(0);
    setShowPreview(true);
  };

  const stepIsAnswered = (step) => {
    if (step.key === "referenceImage") return true;

    if (step.type === "space") {
      return Boolean(
        values.interiorSpace &&
        (
          values.interiorSpace !== "Room" ||
          values.roomConfiguration
        )
      );
    }

    const value = values[step.key];

    return (
      !step.required ||
      Boolean(
        Array.isArray(value)
          ? value.length
          : String(value || "").trim()
      )
    );
  };

  const copyPrompt = async () => {
    if (!requiredComplete) return;

    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);

      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
      alert("Clipboard access failed. Please copy the prompt manually.");
    }
  };

  const goNext = () => {
    if (safeStepIndex < steps.length - 1) {
      setStepIndex(safeStepIndex + 1);
      return;
    }

    if (!requiredComplete) {
      const missingKey = [
        "includesHostellerProperty",
        "location",
        "interiorSpace",
        "lighting",
      ].find((key) => !String(values[key] || "").trim());

      const missingIndex = steps.findIndex(
        (step) => step.key === missingKey
      );

      if (missingIndex >= 0) setStepIndex(missingIndex);
      return;
    }

    copyPrompt();
  };

  const goBack = () => {
    if (safeStepIndex === 0) {
      onBack?.();
      return;
    }

    setStepIndex(safeStepIndex - 1);
  };

  const skipStep = () => {
    if (safeStepIndex < steps.length - 1) {
      setStepIndex(safeStepIndex + 1);
    }
  };

  const renderAnswer = () => {
    const step = currentStep;
    if (!step) return null;

    if (step.type === "reference") {
      return (
        <div className="exterior-wizard-reference">
          <ReferenceImageUpload
            file={referenceImage}
            onChange={setReferenceImage}
            description={step.description}
          />
        </div>
      );
    }

    if (step.type === "text" || step.type === "textarea") {
      const Component = step.type === "textarea" ? "textarea" : "input";

      return (
        <div className="exterior-wizard-input-wrap">
          <Component
            autoFocus
            className="exterior-wizard-input"
            value={values[step.key] || ""}
            placeholder={step.placeholder || "Type your answer…"}
            rows={step.type === "textarea" ? 4 : undefined}
            onChange={(event) => updateValue(step.key, event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                step.type === "text" &&
                !event.shiftKey
              ) {
                event.preventDefault();
                goNext();
              }
            }}
          />
        </div>
      );
    }

    /* COMBINED INTERIOR SPACE + ROOM SETUP */

    if (step.type === "space") {
      const isRoom = values.interiorSpace === "Room";

      return (
        <div className="interior-space-selector">
          <div className="exterior-wizard-choice-grid">
            {step.options.map((option) => {
              const active = values.interiorSpace === option;

              return (
                <button
                  type="button"
                  key={option}
                  className={`exterior-wizard-choice ${active ? "is-selected" : ""}`}
                  onClick={() => updateValue("interiorSpace", option)}
                  aria-pressed={active}
                >
                  <span>{option}</span>
                  {active && <Check size={17} weight="bold" />}
                </button>
              );
            })}
          </div>

          {isRoom && (
            <div className="interior-room-setup">
              <div className="interior-room-setup-heading">
                <strong>Choose the room setup</strong>
                <span>Select the sleeping arrangement for this room.</span>
              </div>

              <div className="exterior-wizard-choice-grid">
                {options.roomConfiguration.map((option) => {
                  const active = values.roomConfiguration === option;

                  return (
                    <button
                      type="button"
                      key={option}
                      className={`exterior-wizard-choice ${active ? "is-selected" : ""}`}
                      onClick={() => updateValue("roomConfiguration", option)}
                      aria-pressed={active}
                    >
                      <span>{option}</span>
                      {active && <Check size={17} weight="bold" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="exterior-wizard-choice-grid">
        {step.options.map((option) => {
          const active = values[step.key] === option;
          const label = step.labels?.[option] || option;
          const description = step.descriptions?.[option];

          return (
            <button
              type="button"
              key={option}
              className={`exterior-wizard-choice ${active ? "is-selected" : ""}`}
              onClick={() => updateValue(step.key, option)}
              aria-pressed={active}
            >
              <span className="exterior-wizard-choice-copy">
                <span>{label}</span>
                {description && <small>{description}</small>}
              </span>

              {active && <Check size={17} weight="bold" />}
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div className="exterior-wizard-page interior-wizard-page">
      <header className="exterior-wizard-topbar">
        <div className="exterior-wizard-nav">
          <button
            className="exterior-wizard-back"
            type="button"
            onClick={goBack}
          >
            <ArrowLeft size={16} />
            {safeStepIndex === 0 ? "Categories" : "Back"}
          </button>

          {safeStepIndex < steps.length - 1 && (
            <button
              className="exterior-wizard-skip"
              type="button"
              onClick={skipStep}
            >
              Skip question <span>→</span>
            </button>
          )}
        </div>

        <div className="exterior-wizard-progress-copy">
          <span>
            <Bed size={13} style={{ marginRight: 5 }} />
            INTERIOR SETUP
          </span>

          <strong>
            {safeStepIndex + 1}
            <i>/</i>
            {steps.length}
          </strong>

          <div className="exterior-wizard-progress-track">
            <span
              style={{
                width: `${((safeStepIndex + 1) / steps.length) * 100}%`,
              }}
            />
          </div>
        </div>

        <button
          className="exterior-wizard-reset"
          type="button"
          onClick={resetForm}
        >
          <ArrowCounterClockwise size={15} />
          Reset
        </button>
      </header>

      <main className="exterior-wizard-layout">
        <section className="exterior-wizard-question-panel">
          <div
            className="exterior-wizard-question-content"
            key={currentStep?.key}
          >
            <div className="exterior-wizard-eyebrow">
              <span>{currentStep?.number}</span>
              {currentStep?.eyebrow}
              {currentStep?.required && <b>REQUIRED</b>}
              {currentStep?.optional && <b>OPTIONAL</b>}
            </div>

            <h1>{currentStep?.title}</h1>

            <p className="exterior-wizard-description">
              {currentStep?.description}
            </p>

            <div className="exterior-wizard-answer-area">
              {renderAnswer()}
            </div>

            {currentStep?.required &&
              !stepIsAnswered(currentStep) && (
                <div className="exterior-wizard-required-note">
                  {currentStep?.type === "space" &&
                  values.interiorSpace === "Room"
                    ? "Select a room setup before continuing."
                    : "This answer is needed before continuing."}
                </div>
              )}

            <div className="exterior-wizard-question-footer">
              <span>YOUR ANSWERS UPDATE THE PROMPT IN REAL TIME</span>

              <button
                type="button"
                className="exterior-wizard-next"
                onClick={goNext}
                disabled={Boolean(
                  currentStep?.required &&
                  !stepIsAnswered(currentStep)
                )}
              >
                {safeStepIndex === steps.length - 1
                  ? requiredComplete
                    ? "Finish & copy prompt"
                    : "Review required answers"
                  : "Continue"}
                <span>→</span>
              </button>
            </div>
          </div>
        </section>

        <aside
          className={`exterior-wizard-live-panel ${
            showPreview ? "is-expanded" : "is-collapsed"
          }`}
        >
          <div className="exterior-wizard-live-header">
            <div className="exterior-wizard-live-title">
              <span className="exterior-wizard-live-icon">
                <Sparkle size={16} weight="fill" />
              </span>

              <div>
                <span>LIVE PROMPT · {selectedModel.toUpperCase()}</span>
                <h2>Prompt preview</h2>
              </div>
            </div>

            <span className="exterior-wizard-live-dot">LIVE</span>
          </div>

          <p className="exterior-wizard-live-intro">
            This updates as each answer is selected.
          </p>

          {showPreview && (
            <pre className="exterior-wizard-prompt-text">
              {prompt}
            </pre>
          )}

          <div className="exterior-wizard-prompt-meta">
            {values.aiModel === "chatgpt"
              ? `${prompt.length}/${CHATGPT_LIMIT} characters`
              : `${prompt.length.toLocaleString()} characters`}

            {!requiredComplete && (
              <span>Required fields incomplete</span>
            )}
          </div>

          <div className="exterior-wizard-prompt-actions">
            <button
              type="button"
              className="exterior-wizard-preview-toggle"
              onClick={() => setShowPreview((v) => !v)}
            >
              <Eye size={15} />
              {showPreview ? "Collapse" : "Expand"}
            </button>

            <button
              type="button"
              className="exterior-wizard-copy"
              onClick={copyPrompt}
              disabled={!requiredComplete}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied" : "Copy prompt"}
            </button>
          </div>

          <div
            className={`exterior-wizard-image-copy ${
              referenceImage ? "has-image" : ""
            }`}
          >
            <CopyImageButton file={referenceImage} />
          </div>

          <div className="exterior-wizard-live-note">
            {isHosteller
              ? "The actual Hosteller interior reference is the source of truth. Preserve its layout, furniture, architecture and materials."
              : "Create an authentic hostel interior using the selected space, room setup and destination."}
          </div>
        </aside>
      </main>
    </div>
  );
}
