
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowCounterClockwise,
  Buildings,
  Check,
  Copy,
  Eye,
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
  sceneType: "",
  surroundings: "",
  lensChoice: "",
  timeOfDay: "",
  weather: "",
  season: "",
  peoplePresent: "None",
  peopleGender: "",
  activity: "",
  landscapeElements: [],
  specificDetails: "",
  photoDirection: "",
  photographicFilter: "Natural / Original",
  aiModel: "chatgpt",
};

/* -------------------------------------------------------
   OPTIONS
------------------------------------------------------- */

const options = {
  hostellerSceneTypes: [
    "Hosteller building / facade",
    "Hosteller entrance",
    "Hosteller courtyard / outdoor area",
    "Hosteller rooftop / terrace",
    "Hosteller property with surrounding landscape",
  ],

  generalSceneTypes: [
    "Beach / shoreline",
    "Café / restaurant exterior",
    "Scenic viewpoint / landscape",
    "Street / neighbourhood",
    "Lakeside / waterfront",
    "Mountain / hill setting",
    "Outdoor social / activity space",
    "Heritage site / landmark",
    "Nature / greenery",
    "Other exterior scene",
  ],

  surroundings: [
    "Urban",
    "City centre",
    "Mountains",
    "Beach",
    "Forest",
    "Countryside",
    "Residential neighbourhood",
    "Heritage district",
    "Lakeside",
    "Coastal",
    "Waterfront",
    "Desert",
    "Garden",
    "Public square",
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
      "Captures a very wide scene, like a phone's 0.5x camera.",

    "18mm — Ultra-wide":
      "Shows a lot of the surroundings with a dramatic wide perspective.",

    "24mm — Wide-angle":
      "A wide view that works well for buildings and landscapes.",

    "30mm — Natural wide":
      "A balanced wide editorial look without excessive distortion.",

    "35mm — Documentary":
      "A natural travel-photography perspective, close to what the eye sees.",

    "50mm — Natural perspective":
      "A balanced perspective for subjects and everyday scenes.",

    "60mm — Detail":
      "A tighter view for selected details and subjects.",

    "85mm — Portrait / compressed":
      "Separates people or subjects from the background.",

    "Fisheye — Creative distortion":
      "A strongly curved, immersive wide-angle effect.",
  },

  timeOfDay: [
    "Sunrise",
    "Morning",
    "Midday",
    "Afternoon",
    "Golden hour",
    "Blue hour",
    "Evening",
    "Night",
  ],

  weather: [
    "Sunny",
    "Clear sky",
    "Cloudy",
    "Overcast",
    "Rainy",
    "Post-rain",
    "Foggy",
    "Misty",
  ],

  season: [
    "Summer",
    "Monsoon",
    "Winter",
    "Spring",
    "Autumn",
  ],

  peoplePresent: [
    "None",
    "Few people",
    "Guests arriving",
    "Passers-by",
    "Small group",
    "Lively group",
  ],

  peopleGender: [
    "Male",
    "Female",
    "Mixed",
    "Not specified",
  ],

  landscapeElements: [
    "Trees",
    "Hills",
    "Mountains",
    "Roads",
    "Lake",
    "Beach",
    "Garden",
    "Outdoor seating",
    "Neighbouring buildings",
    "Street elements",
    "Local vegetation",
    "Coconut palms",
    "Waterfront",
    "Heritage details",
    "Terracotta roofs",
  ],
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

function getSceneTypeOptions(values) {
  return values.includesHostellerProperty === "Yes"
    ? options.hostellerSceneTypes
    : options.generalSceneTypes;
}

function shortText(value, max = 100) {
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
    return "Warm honey highlights, gentle amber midtones, subtle glow and fine 35mm grain. Preserve brightness, natural colours and clear detail. No sepia or heavy orange tint.";
  }

  if (filter === "Black & White Grain") {
    return `Neutral monochrome, charcoal blacks, silver highlights and fine 35mm grain. Exactly two small physical accents in ${HOSTELLER_YELLOW}; all else strictly monochrome.`;
  }

  if (filter === "Flash Photography") {
    return "Direct on-camera flash photography: crisp foreground, bright subjects, punchy highlights, defined natural shadows and a candid editorial nightlife feel. Preserve realistic ambient background light and colours. No flashlight beam, torch effect, excessive glare or blown-out faces.";
  }

  return "Natural / Original: preserve natural colours, existing brightness, balanced contrast, realistic skin tones and crisp details.";
}

function getPeopleDirection(values) {
  if (values.peoplePresent === "None") {
    return "No people visible. Preserve the scene without adding people.";
  }

  return `People: ${values.peoplePresent}${
    values.peopleGender
      ? `, ${values.peopleGender}`
      : ""
  }. Faces must be sharp, detailed and recognisable, with natural expressions, realistic skin, correct anatomy and genuine interaction.`;
}

/* -------------------------------------------------------
   CHATGPT PROMPT — MAX 1800 CHARACTERS
------------------------------------------------------- */

function buildCompactChatGPTExteriorPrompt(
  values,
  hasReferenceImage
) {
  const isHosteller =
    values.includesHostellerProperty === "Yes";

  const isBlackAndWhite =
    values.photographicFilter === "Black & White Grain";

  const referenceInstructions = hasReferenceImage
    ? `EDIT THE ATTACHED REFERENCE PHOTO. Do not recreate it.

PRESERVE THE PROPERTY
Keep its complete original composition, crop, camera angle, perspective, architecture, layout, materials, colours, brightness, sky, lighting, shadows and atmosphere. Keep every visible object in its exact position. Preserve ALL signs, lettering and symbols exactly, especially "#GETUPGO" if visible. Never erase, replace, rewrite, cover or obscure them.

ONLY ADD REQUESTED PEOPLE
Do not move, remove, replace or redesign anything else.`
    : `CREATE ONE photorealistic exterior photograph from the scene brief. Follow the selected location and surroundings. Do not invent unrelated buildings, landmarks, signs or objects.`;

  const base = `$imagegen
${referenceInstructions}

PEOPLE QUALITY
Integrate people naturally with correct scale, perspective, lighting and shadows. Faces must be clear, detailed and recognisable. Natural expressions, realistic skin, hands, anatomy and clothing. Show genuine activity. No blurry, waxy, duplicated or distorted people.

IMAGE QUALITY
Professional travel editorial photography. Crisp details, realistic textures, balanced exposure and natural contrast. Preserve original brightness and atmosphere.

COLOUR
Preserve existing Hosteller yellow accents (#FFE700). For new images, include at least two visible physical accents in exact #FFE700. Never replace existing colours or apply a global yellow filter.`;

  let destination = "";

  try {
    destination = buildCompactChatGPTVisualContext({
      location: values.location,
      timeOfDay: values.timeOfDay,
      category: "exterior",
    });
  } catch {
    destination = "";
  }

  const filter = getFilterDirection(
    values.photographicFilter
  );

  const optionalLines = [
    values.propertyName &&
      `PLACE: ${shortText(values.propertyName, 65)}`,

    values.location &&
      `LOCATION: ${shortText(values.location, 65)}`,

    values.sceneType &&
      `MAIN SCENE: ${values.sceneType}`,

    values.surroundings &&
      `SURROUNDINGS: ${values.surroundings}`,

    values.lensChoice &&
      `LENS: ${getLensDirection(values.lensChoice)}`,

    values.timeOfDay &&
      `TIME: ${values.timeOfDay}`,

    values.weather &&
      `WEATHER: ${values.weather}`,

    values.season &&
      `SEASON: ${values.season}`,

    getPeopleDirection(values),

    values.activity &&
      `ACTIVITY: ${shortText(values.activity, 100)}`,

    `FILTER: ${shortText(filter, 170)}`,

    isBlackAndWhite
      ? "Keep exactly two small yellow accents; all else monochrome."
      : values.photographicFilter === "Flash Photography"
        ? "Apply flash lighting without changing property details or creating a torch beam."
        : "Preserve original colours and natural lighting unless the selected finish requires a subtle grade.",

    values.landscapeElements?.length &&
      `ENVIRONMENT: ${shortText(values.landscapeElements.join(", "), 85)}`,

    values.specificDetails &&
      `DETAILS: ${shortText(values.specificDetails, 100)}`,

    destination &&
      `DESTINATION: ${shortText(destination, 110)}`,

    isHosteller
      ? "The actual Hosteller property reference is the source of truth."
      : "Keep the selected outdoor place as the main subject.",

    values.photoDirection &&
      `PHOTO DIRECTION: ${shortText(values.photoDirection, 90)}`,

    hasReferenceImage
      ? "Only requested people and the selected photographic finish may change. Preserve everything else."
      : "Create one finished photograph.",
  ];

  return fitChatGPTPrompt(base, optionalLines);
}

/* -------------------------------------------------------
   DETAILED MODEL PROMPTS
------------------------------------------------------- */

function buildModelInstructions(model) {
  if (model === "gemini") {
    return `
IMAGE GENERATION — GEMINI NANO BANANA

Generate ONE photorealistic exterior photograph using the complete brief.

Follow the selected scene, destination, surroundings, lens, lighting, people and photographic finish.

The scene may be a building, cafe, beach, scenic viewpoint, landscape, lakeside, street or outdoor social setting. Do not force a building into a natural scene.

LENS:
Follow the selected focal length and optical characteristics. Preserve the original perspective when editing a reference image.

PEOPLE:
When requested, show realistic, sharp faces, natural expressions, correct anatomy, believable clothing and genuine interaction.

HOSTELLER YELLOW:
Use exact ${HOSTELLER_YELLOW} on at least two clearly visible physical exterior accents in new images. No mustard, gold, amber or ochre. For reference edits, preserve existing colours and details.

NO VISIBLE BRANDING:
No logos, brand names, signage, lettering, readable text, watermarks or invented symbols.

Maintain realistic architecture, scale, materials, natural lighting and perspective. Follow destination cues without inventing landmarks.

Create professional hospitality and travel editorial photography, not a 3D render. Return one image.
`;
  }

  if (model === "claude") {
    return `
EXTERIOR PHOTOGRAPHY PROMPT PREPARATION — CLAUDE

Act as a professional hospitality, travel and architectural photographer.

Translate the scene brief into one detailed image-generation prompt.

Follow the selected scene, place, location, surroundings, lens, lighting, people and photographic finish.

LENS:
Use the selected focal length and its natural optical properties. Avoid unwanted distortion unless fisheye is selected. When a reference photo is attached, preserve its original perspective and crop.

PEOPLE:
Faces must be sharp, detailed and recognisable. Ensure realistic skin, hands, anatomy, natural expressions and genuine interaction.

HOSTELLER YELLOW:
Use exact ${HOSTELLER_YELLOW} on at least two visible physical exterior accents in newly created images. Do not substitute mustard, gold, amber or ochre.

NO VISIBLE BRANDING:
No logos, brand names, signage, lettering, readable text, watermarks or invented symbols.

Maintain realistic architecture when present, natural lighting, materials, scale and perspective. Do not invent landmarks or unsupported features.

Return one complete image-generation prompt only.
`;
  }

  return "";
}

/* -------------------------------------------------------
   EXTERIOR PROMPT BUILDER
------------------------------------------------------- */

function buildExteriorPrompt(values, hasReferenceImage) {
  if (values.aiModel === "chatgpt") {
    return buildCompactChatGPTExteriorPrompt(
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
      scene: "exterior",
      peopleVisible: values.peoplePresent !== "None",
    }
  );

  const brandDirection = isBlackAndWhite
    ? ""
    : buildBrandColorDirection(values, {
        category: "exterior",
      });

  const people = getPeopleDirection(values);

  const referenceDirection = hasReferenceImage
    ? `
REFERENCE PHOTO ACCURACY

Treat the attached photo as the source of truth. Preserve its original composition, crop, angle, perspective, architecture, scenery, layout, colours, brightness, sky, lighting, shadows and all visible objects.

Preserve every sign and lettering exactly, including "#GETUPGO" if present. Do not erase or obscure existing text.

Only add requested people and apply the selected photographic finish. Do not redesign or replace anything else.
`
    : `
SCENE ACCURACY

Follow the written scene brief. Do not invent unrelated landmarks, buildings, amenities or unsupported features.
`;

  const propertyDirection = isHosteller
    ? `
HOSTELLER PROPERTY ACCURACY

Preserve the property's exact identity, facade, entrance, windows, balconies, terrace, proportions, materials and visible details when a reference photo is attached.

Do not redesign or invent property features. Destination context may guide surroundings but must never override the actual property.
`
    : `
EXTERIOR SCENE ACCURACY

Keep the selected place and its environment as the main subject. Do not insert an unrelated hostel or building.

The scene may be a beach, cafe, restaurant, lakeside location, viewpoint, street, heritage site, mountain landscape or outdoor social setting.
`;

  const propertyBrief = [
    add("Place", values.propertyName),
    add("Location", values.location),
    add("Main scene", values.sceneType),
    add("Surroundings", values.surroundings),
    add("Lens", values.lensChoice),
    add("Time", values.timeOfDay),
    add("Weather", values.weather),
    add("Season", values.season),
    people,
    add("Activity", values.activity),
    add("Environment details", values.landscapeElements.join(", ")),
    add("Specific details", values.specificDetails),
    add("Photo direction", values.photoDirection),
    add("Photographic finish", values.photographicFilter),
    destinationContext,
  ].filter(Boolean).join("\n");

  return [
    buildModelInstructions(values.aiModel),
    "EXTERIOR SCENE BRIEF",
    propertyBrief,
    referenceDirection,
    propertyDirection,
    `PHOTOGRAPHIC FINISH: ${getFilterDirection(values.photographicFilter)}`,
    brandDirection,
    `
IMAGE QUALITY

Professional hospitality and travel editorial photography. Natural textures, balanced contrast, realistic shadows and clear details.

LENS AND CAMERA

Follow the selected lens characteristics. Do not introduce unwanted distortion or alter the composition of an attached reference photograph.

PEOPLE

When requested, people must have clear faces, realistic anatomy, detailed clothing, natural expressions and believable interaction. Keep them sharp and properly integrated into the scene.

NO VISIBLE BRANDING

No logos, brand names, signage, readable text, watermarks or invented symbols.

Create one finished exterior photograph.
`,
  ].filter(Boolean).join("\n\n");
}

/* -------------------------------------------------------
   WIZARD STEPS
------------------------------------------------------- */

function getExteriorSteps(values) {
  const steps = [
    {
      key: "includesHostellerProperty",
      number: "01",
      eyebrow: "THE SUBJECT",
      title: "What are we photographing?",
      description:
        "Is this image of an existing Hosteller property, or another exterior place?",
      type: "choice",
      options: ["No", "Yes"],
      required: true,
      labels: {
        No: "Another exterior place",
        Yes: "A Hosteller property",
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
          ? "Add the actual property photo"
          : "Add a reference image",
      description:
        values.includesHostellerProperty === "Yes"
          ? "Upload the actual property photograph. The image will guide the preservation of its real architecture and details."
          : "Add an optional image for the location, landscape or composition.",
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
    title: "What is this place called?",
    description:
      "Add the property or location name. You can skip this if it is not relevant.",
    type: "text",
    placeholder:
      values.includesHostellerProperty === "Yes"
        ? "e.g. The Hosteller Manali"
        : "e.g. Varkala Beach, Kerala",
    optional: true,
  });

  add({
    key: "location",
    eyebrow: "DESTINATION",
    title: "Where is it located?",
    description:
      "Enter the city, region and country for destination-specific context.",
    type: "text",
    placeholder: "e.g. Varkala, Kerala, India",
    required: true,
  });

  add({
    key: "sceneType",
    eyebrow: "SCENE",
    title: "What is the main scene?",
    description:
      values.includesHostellerProperty === "Yes"
        ? "Choose the part of the Hosteller property or its surroundings that should be the focus."
        : "Choose the main exterior setting. It can be a building, landscape, beach or a place where people are spending time.",
    type: "choice",
    options: getSceneTypeOptions(values),
    required: true,
  });

  add({
    key: "surroundings",
    eyebrow: "ENVIRONMENT",
    title: "What surrounds the scene?",
    description:
      "Choose the environment that defines the setting.",
    type: "choice",
    options: options.surroundings,
    required: true,
  });

  add({
    key: "lensChoice",
    eyebrow: "LENS",
    title: "Which lens should we use?",
    description:
      "Choose the camera lens look. Each option changes the perspective and amount of the scene captured.",
    type: "choice",
    options: options.lensChoice,
    descriptions: options.lensDescriptions,
    optional: true,
  });

  add({
    key: "timeOfDay",
    eyebrow: "LIGHT",
    title: "What time should it be?",
    description:
      "This sets the lighting and sky direction.",
    type: "choice",
    options: options.timeOfDay,
    required: true,
  });

  add({
    key: "weather",
    eyebrow: "ATMOSPHERE",
    title: "What should the weather feel like?",
    description:
      "Choose the sky and weather conditions.",
    type: "choice",
    options: options.weather,
    optional: true,
  });

  add({
    key: "season",
    eyebrow: "ATMOSPHERE",
    title: "Which season should it be?",
    description:
      "Choose a season to add more environmental context.",
    type: "choice",
    options: options.season,
    optional: true,
  });

  add({
    key: "peoplePresent",
    eyebrow: "HUMAN MOMENT",
    title: "Will there be people in the scene?",
    description:
      "Choose how much human activity should appear in the photograph.",
    type: "choice",
    options: options.peoplePresent,
    optional: true,
  });

  if (values.peoplePresent !== "None") {
    add({
      key: "peopleGender",
      eyebrow: "HUMAN MOMENT",
      title: "What is the people mix?",
      description:
        "Choose the representation for people in the scene.",
      type: "choice",
      options: options.peopleGender,
      optional: true,
    });

    add({
      key: "activity",
      eyebrow: "HUMAN MOMENT",
      title: "What are people doing?",
      description:
        "Describe a natural activity or moment.",
      type: "textarea",
      placeholder:
        "e.g. Friends sitting on the sand, guests chatting at an outdoor cafe…",
      optional: true,
    });
  }

  add({
    key: "landscapeElements",
    eyebrow: "SCENE DETAILS",
    title: "Which environmental elements should appear?",
    description:
      "Select only elements that genuinely belong around this location.",
    type: "multi",
    options: options.landscapeElements,
    optional: true,
  });

  add({
    key: "specificDetails",
    eyebrow: "SCENE DETAILS",
    title: "Anything specific we should highlight?",
    description:
      "Mention exact architectural or environmental details.",
    type: "textarea",
    placeholder:
      "e.g. Red laterite stone, coconut palms, beach umbrellas, carved balconies…",
    optional: true,
  });

  add({
    key: "photoDirection",
    eyebrow: "PHOTOGRAPHY",
    title: "Any photography direction?",
    description:
      "Add an optional instruction about photographic mood or composition.",
    type: "textarea",
    placeholder:
      "e.g. Candid travel photography, clean editorial photograph…",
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
      "The prompt structure adapts to the selected model.",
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
   MAIN EXTERIOR BUILDER
------------------------------------------------------- */

export default function ExteriorBuilder({ onBack }) {
  const [values, setValues] = useState(initialValues);
  const [referenceImage, setReferenceImage] = useState(null);
  const [copied, setCopied] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [showPreview, setShowPreview] = useState(true);

  const steps = useMemo(
    () => getExteriorSteps(values),
    [values]
  );

  const safeStepIndex = Math.min(
    stepIndex,
    steps.length - 1
  );

  const currentStep = steps[safeStepIndex];

  const prompt = useMemo(
    () => buildExteriorPrompt(values, Boolean(referenceImage)),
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
      values.sceneType &&
      values.surroundings &&
      values.timeOfDay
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
        next.sceneType = "";
        next.propertyName = "";
        next.peoplePresent = "None";
        next.peopleGender = "";
        next.activity = "";
        next.landscapeElements = [];
      }

      if (key === "peoplePresent" && value === "None") {
        next.peopleGender = "";
        next.activity = "";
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
    if (step.type === "multi") return true;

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
        "sceneType",
        "surroundings",
        "timeOfDay",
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

    if (step.type === "multi") {
      const selected = values[step.key] || [];

      return (
        <div className="exterior-wizard-choice-grid exterior-wizard-multi-grid">
          {step.options.map((option) => {
            const active = selected.includes(option);

            return (
              <button
                type="button"
                key={option}
                className={`exterior-wizard-choice ${active ? "is-selected" : ""}`}
                onClick={() =>
                  updateValue(
                    step.key,
                    active
                      ? selected.filter((item) => item !== option)
                      : [...selected, option]
                  )
                }
                aria-pressed={active}
              >
                <span>{option}</span>
                {active && <Check size={17} weight="bold" />}
              </button>
            );
          })}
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
    <div className="exterior-wizard-page">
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
          <span>EXTERIOR SETUP</span>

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
                  This answer is needed before continuing.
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
              ? "The actual Hosteller property reference is the source of truth. Preserve its identity and visible details."
              : "The selected exterior scene and destination guide the image."}
          </div>
        </aside>
      </main>
    </div>
  );
}
