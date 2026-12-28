
import { useMemo, useState } from "react";

import {
  House,
  Images,
  Palette,
  BookOpen,
  GearSix,
  Sparkle,
  Bed,
  Buildings,
  UsersThree,
  Compass,
  ForkKnife,
  CalendarBlank,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  MagnifyingGlass,
  Bell,
  Plus,
  CaretRight,
  Check,
  PencilLine,
  Copy,
  Eye,
  Info,
} from "@phosphor-icons/react";

import "./App.css";

import {
  ReferenceImageUpload,
  CopyImageButton,
} from "./ReferenceImageTools";

/* -------------------------------------------------------
   ASSETS
------------------------------------------------------- */

const HOSTELLER_MARK = "/photo-studio/hosteller-mark.png";

const HOSTELLER_YELLOW = "#FFE700";

const modelOptions = [
  { value: "chatgpt", label: "ChatGPT" },
  { value: "gemini", label: "Gemini Nano Banana" },
  { value: "claude", label: "Claude" },
];

/* -------------------------------------------------------
   MAIN CATEGORY DATA

   Five main categories
------------------------------------------------------- */

const categories = [
  {
    id: "hostel",
    name: "Exterior / Interior (Hostel)",
    shortName: "HOSTEL",
    description: "Property exteriors, rooms and shared spaces.",
    detail: "Everything related to the hostel itself.",
    images: [
      {
        src: "/photo-studio/exterior-reference.webp",
        label: "EXTERIOR",
        alt: "Hostel exterior reference",
      },
      {
        src: "/photo-studio/interior-reference.webp",
        label: "INTERIOR",
        alt: "Hostel interior reference",
      },
    ],
    icon: Buildings,
    count: "01",
    className: "hostel",
  },
  {
    id: "food",
    name: "Food",
    shortName: "FOOD",
    description: "Meals, cafés and food experiences.",
    detail: "Make every food moment inviting.",
    image: "/photo-studio/food-reference.webp",
    imageAlt: "Food photography reference",
    icon: ForkKnife,
    count: "02",
    className: "food",
  },
  {
    id: "people",
    name: "People",
    shortName: "PEOPLE",
    description: "Travellers, guests and genuine connections.",
    detail: "Capture the human side of every stay.",
    image: "/photo-studio/people-reference.webp",
    imageAlt: "People photography reference",
    icon: UsersThree,
    count: "03",
    className: "people",
  },
  {
    id: "travel",
    name: "Travel",
    shortName: "TRAVEL",
    description: "Activities, discoveries and journeys.",
    detail: "Bring destinations and experiences to life.",
    image: "/photo-studio/travel-reference.webp",
    imageAlt: "Travel photography reference",
    icon: Compass,
    count: "04",
    className: "travel",
  },
  {
    id: "events",
    name: "Events",
    shortName: "EVENTS",
    description: "Hostel gatherings, celebrations and experiences.",
    detail: "Capture the energy of every event.",
    image: null,
    imageAlt: "Events photography",
    icon: CalendarBlank,
    count: "05",
    className: "events",
  },
];

/* -------------------------------------------------------
   EXISTING BUILDERS
------------------------------------------------------- */

import InteriorBuilder from "./InteriorBuilder";
import ExteriorBuilder from "./ExteriorBuilder";
import PeopleBuilder from "./PeopleBuilder";
import TravelBuilder from "./TravelBuilder";
import FoodBuilder from "./FoodBuilder";

const builders = {
  exterior: ExteriorBuilder,
  interior: InteriorBuilder,
  people: PeopleBuilder,
  travel: TravelBuilder,
  food: FoodBuilder,
};

/* -------------------------------------------------------
   NAVIGATION
------------------------------------------------------- */

const navigation = [
  {
    label: "Overview",
    icon: House,
    target: "overview",
  },
  {
    label: "Create a visual",
    icon: Images,
    target: "categories",
  },
  {
    label: "Brand DNA",
    icon: Palette,
    target: "brand-dna",
  },
  {
    label: "Prompt system",
    icon: BookOpen,
    target: "workflow",
  },
];

/* -------------------------------------------------------
   HOSTEL SUBCATEGORY DATA
------------------------------------------------------- */

const hostelModes = [
  {
    id: "exterior",
    name: "Exterior",
    description: "Building exteriors, entrances and outdoor scenes.",
    detail: "Exterior-specific photography.",
    number: "01",
    icon: Buildings,
    image: "/photo-studio/exterior-reference.webp",
  },
  {
    id: "interior",
    name: "Interior",
    description: "Dorms, bedrooms, cafés and common areas.",
    detail: "Interior-specific photography.",
    number: "02",
    icon: Bed,
    image: "/photo-studio/interior-reference.webp",
  },
  {
    id: "mix",
    name: "Mix",
    description: "Combine the hostel's interior and exterior.",
    detail: "One visual showing both spaces.",
    number: "03",
    icon: Images,
    images: [
      "/photo-studio/exterior-reference.webp",
      "/photo-studio/interior-reference.webp",
    ],
  },
  {
    id: "freehand",
    name: "Freehand",
    description: "Describe your own hostel photography idea.",
    detail: "A flexible, open-ended creative brief.",
    number: "04",
    icon: PencilLine,
    image: null,
  },
];

/* -------------------------------------------------------
   REUSABLE FORM FIELDS FOR MIX AND FREEHAND
------------------------------------------------------- */

function HostelSelect({
  label,
  value,
  options,
  onChange,
  required = false,
  hint,
}) {
  return (
    <label className="interior-field">
      <span className="field-label">
        {label}
        {required && <span className="required-mark">*</span>}
      </span>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Select {label.toLowerCase()}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      {hint && (
        <span className="field-hint">{hint}</span>
      )}
    </label>
  );
}

function HostelInput({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  multiline = false,
  hint,
}) {
  return (
    <label className="interior-field">
      <span className="field-label">
        {label}
        {required && <span className="required-mark">*</span>}
      </span>

      {multiline ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={5}
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
      )}

      {hint && (
        <span className="field-hint">{hint}</span>
      )}
    </label>
  );
}

function HostelSection({ number, title, description }) {
  return (
    <div className="form-section-heading">
      <span className="section-index">{number}</span>

      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   MIX AND FREEHAND INITIAL VALUES
------------------------------------------------------- */

const initialMixValues = {
  propertyName: "",
  location: "",
  propertySetting: "",
  composition: "",
  exteriorDetails: "",
  interiorDetails: "",
  peopleVisible: "No",
  peopleActivity: "",
  timeOfDay: "",
  lighting: "",
  weather: "",
  cameraPerspective: "",
  specificDetails: "",
  aiModel: "chatgpt",
};

const initialFreehandValues = {
  propertyName: "",
  location: "",
  sceneBrief: "",
  sceneFocus: "",
  peoplePresence: "",
  mood: "",
  timeOfDay: "",
  lighting: "",
  cameraPerspective: "",
  detailsToInclude: "",
  thingsToAvoid: "",
  aiModel: "chatgpt",
};

/* -------------------------------------------------------
   MIX PROMPT GENERATOR
------------------------------------------------------- */

function buildMixPrompt(values) {
  const propertyBrief = [
    `Property: ${values.propertyName || "The Hosteller property"}`,
    values.location && `Location: ${values.location}`,
    values.propertySetting && `Property setting: ${values.propertySetting}`,
    values.composition && `Composition: ${values.composition}`,
    values.exteriorDetails && `Exterior details: ${values.exteriorDetails}`,
    values.interiorDetails && `Interior details: ${values.interiorDetails}`,
    `People visible: ${values.peopleVisible}`,
    values.peopleVisible === "Yes" &&
      values.peopleActivity &&
      `Guest activity: ${values.peopleActivity}`,
    values.timeOfDay && `Time of day: ${values.timeOfDay}`,
    values.lighting && `Lighting: ${values.lighting}`,
    values.weather && `Weather: ${values.weather}`,
    values.cameraPerspective &&
      `Camera perspective: ${values.cameraPerspective}`,
    values.specificDetails &&
      `Additional details: ${values.specificDetails}`,
  ]
    .filter(Boolean)
    .join("\n");

  const visualRules = `
HOSTELLER VISUAL IDENTITY

Use rich natural wood, warm earthy neutrals, detailed materials and realistic hospitality photography.

COMPULSORY BRAND YELLOW:
Use exact yellow ${HOSTELLER_YELLOW} on at least two clearly visible physical elements in the scene. This is mandatory. Do not substitute mustard, gold, amber, ochre or any other yellow shade. Do not use a yellow filter.

NO VISIBLE BRANDING:
Do not generate any logo, brand name, emblem, signage, lettering, readable text, watermark or invented symbol.

PHYSICAL REALISM:
Maintain correct room architecture, furniture proportions, building structure, perspective, realistic contact shadows and believable connections between indoor and outdoor spaces.

PHOTOGRAPHIC STYLE:
Use rich natural colour, crisp photographic detail, believable lighting, realistic skin tones and a detailed environment. Avoid synthetic 3D rendering, distorted architecture, floating objects and duplicated furniture.
`;

  const sceneRule = `
COMBINED INTERIOR AND EXTERIOR SCENE

Create ONE photograph in which both the exterior and interior of the same property are clearly represented.

The two spaces must feel like parts of one real property, with matching architecture, materials, colours and design details.

Follow the selected composition. Do not create a collage, two separate photographs or a split-screen unless the brief explicitly requests it.

The exterior and interior must connect naturally through believable architecture such as windows, doors, balconies, terraces, courtyards or open common spaces.

Both the inside and outside must be readable and visually meaningful. Do not let one completely overpower or hide the other.
`;

  if (values.aiModel === "chatgpt") {
    return `$imagegen

Create ONE completely new, photorealistic hospitality photograph using the brief below. Generate the image now.

PROPERTY AND SCENE
${propertyBrief}

COMPOSITION
${sceneRule}

VISUAL STYLE
${visualRules}

Create one unified landscape photograph showing the same property's inside and outside together. Keep the architecture, perspective and spatial connections realistic.`;
  }

  if (values.aiModel === "gemini") {
    return `
IMAGE GENERATION — GEMINI NANO BANANA

Generate one completely new, photorealistic photograph using this brief.

PROPERTY AND SCENE
${propertyBrief}

COMPOSITION
${sceneRule}

VISUAL STYLE
${visualRules}

Use any attached reference image as visual guidance where relevant. Produce one coherent photographic scene, not a collage. Return the finished image itself.
`;
  }

  return `
IMAGE PROMPT PREPARATION — CLAUDE

Act as a senior hospitality photographer and image-prompt writer.

Create one detailed, ready-to-use image-generation prompt.

PROPERTY AND SCENE
${propertyBrief}

COMPOSITION
${sceneRule}

VISUAL STYLE
${visualRules}

Use any attached reference image as visual guidance where relevant. Return one complete image-generation prompt only.
`;
}

/* -------------------------------------------------------
   FREEHAND PROMPT GENERATOR
------------------------------------------------------- */

function buildFreehandPrompt(values) {
  const brief = [
    values.propertyName && `Property: ${values.propertyName}`,
    values.location && `Location: ${values.location}`,
    `Creative brief: ${values.sceneBrief}`,
    values.sceneFocus && `Main visual focus: ${values.sceneFocus}`,
    values.peoplePresence && `People: ${values.peoplePresence}`,
    values.mood && `Mood: ${values.mood}`,
    values.timeOfDay && `Time of day: ${values.timeOfDay}`,
    values.lighting && `Lighting: ${values.lighting}`,
    values.cameraPerspective &&
      `Camera perspective: ${values.cameraPerspective}`,
    values.detailsToInclude &&
      `Details to include: ${values.detailsToInclude}`,
    values.thingsToAvoid &&
      `Things to avoid: ${values.thingsToAvoid}`,
  ]
    .filter(Boolean)
    .join("\n");

  const visualRules = `
HOSTELLER VISUAL IDENTITY

Use professional hospitality and travel editorial photography. Keep materials, architecture, colour and lighting realistic.

COMPULSORY BRAND YELLOW:
Use the exact colour ${HOSTELLER_YELLOW} on at least two clearly visible physical elements wherever the scene allows. Do not substitute mustard, gold, amber, ochre or other yellow shades. Do not apply a yellow filter.

NO VISIBLE BRANDING:
Do not generate logos, brand names, signage, emblems, lettering, readable text, watermarks or invented symbols.

REALISM:
Maintain believable spatial relationships, natural lighting, correct object proportions, realistic materials and natural human anatomy.

Preserve the user's described concept. Do not replace it with an unrelated scene or introduce unnecessary objects.
`;

  if (values.aiModel === "chatgpt") {
    return `$imagegen

Create ONE completely new, photorealistic hospitality photograph from the written brief below. Generate the image now.

FREEHAND CREATIVE BRIEF
${brief}

VISUAL DIRECTION
${visualRules}

Follow the user's concept closely while keeping the photograph realistic and visually polished. Create one finished image, not a text description.`;
  }

  if (values.aiModel === "gemini") {
    return `
IMAGE GENERATION — GEMINI NANO BANANA

Generate one completely new photorealistic hospitality photograph from the following freehand brief.

FREEHAND CREATIVE BRIEF
${brief}

VISUAL DIRECTION
${visualRules}

Preserve the user's concept, scene details and requested visual focus. Return one finished image.
`;
  }

  return `
IMAGE PROMPT PREPARATION — CLAUDE

Act as a professional hospitality photographer and image-prompt writer.

Turn the following freehand brief into one detailed, ready-to-use image-generation prompt.

FREEHAND CREATIVE BRIEF
${brief}

VISUAL DIRECTION
${visualRules}

Preserve the user's concept and all specific details. Return one complete image-generation prompt only.
`;
}

/* -------------------------------------------------------
   MIX AND FREEHAND BUILDER
------------------------------------------------------- */

function HostelCustomBuilder({ mode, onBack }) {
  const isMix = mode === "mix";

  const [mixValues, setMixValues] = useState(initialMixValues);
  const [freehandValues, setFreehandValues] = useState(initialFreehandValues);

  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [referenceImage, setReferenceImage] = useState(null);

  const values = isMix ? mixValues : freehandValues;

  const setValues = isMix
    ? setMixValues
    : setFreehandValues;

  const updateValue = (key, value) => {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));

    setCopied(false);
  };

  const prompt = useMemo(
    () =>
      isMix
        ? buildMixPrompt(values)
        : buildFreehandPrompt(values),
    [isMix, values]
  );

  const selectedModel =
    modelOptions.find((model) => model.value === values.aiModel)?.label ||
    "ChatGPT";

  const requiredComplete = isMix
    ? Boolean(
        values.propertyName.trim() &&
        values.location.trim() &&
        values.composition &&
        values.exteriorDetails.trim() &&
        values.interiorDetails.trim()
      )
    : Boolean(values.sceneBrief.trim());

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2400);
    } catch {
      setCopied(false);
      alert("Clipboard access failed. Please copy the prompt manually.");
    }
  };

  const resetForm = () => {
    setValues(isMix ? initialMixValues : initialFreehandValues);
    setReferenceImage(null);
    setCopied(false);
    setShowPreview(true);
  };

  return (
    <div className="interior-builder">

      {/* TOP BAR */}

      <header className="builder-topbar">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={17} />
          Back to hostel options
        </button>

        <div className="builder-breadcrumb">
          Workspace <span>/</span> Photography <span>/</span>
          Hostel <span>/</span>
          <strong>{isMix ? "Mix" : "Freehand"}</strong>
        </div>

        <div className="builder-status">
          <span className="status-dot" />
          Prompt system active
        </div>
      </header>

      <div className="builder-container">

        {/* PAGE HEADING */}

        <div className="builder-heading">
          <div>
            <div className="builder-eyebrow">
              <Sparkle size={15} />
              HOSTEL PHOTOGRAPHY / {isMix ? "03" : "04"}
            </div>

            <h1>
              {isMix ? "Mix photography" : "Freehand photography"}
            </h1>

            <p>
              {isMix
                ? "Build one visual that connects the hostel's exterior and interior."
                : "Describe your own hostel photography idea and shape it with optional details."}
            </p>
          </div>

          <div className="builder-heading-icon">
            {isMix ? <Images size={27} /> : <PencilLine size={27} />}
          </div>
        </div>

        {/* FORM */}

        <div className="builder-layout">

          <div className="form-column">

            {isMix ? (
              <>
                {/* MIX — SECTION 01 */}

                <section className="form-section">
                  <HostelSection
                    number="01"
                    title="Property & location"
                    description="Identify the property that appears in both parts of the image."
                  />

                  <div className="form-grid">
                    <HostelInput
                      label="Hostel / property name"
                      value={values.propertyName}
                      onChange={(v) => updateValue("propertyName", v)}
                      placeholder="e.g. The Hosteller Udaipur"
                      required
                    />

                    <HostelInput
                      label="Property location"
                      value={values.location}
                      onChange={(v) => updateValue("location", v)}
                      placeholder="e.g. Udaipur, Rajasthan, India"
                      required
                    />

                    <HostelSelect
                      label="Property setting"
                      value={values.propertySetting}
                      options={[
                        "City centre",
                        "Mountains",
                        "Beach",
                        "Forest",
                        "Countryside",
                        "Heritage area",
                        "Other",
                      ]}
                      onChange={(v) => updateValue("propertySetting", v)}
                    />
                  </div>
                </section>

                {/* MIX — SECTION 02 */}

                <section className="form-section">
                  <HostelSection
                    number="02"
                    title="How should both spaces connect?"
                    description="Choose how the inside and outside should appear together."
                  />

                  <div className="form-grid single-column">
                    <HostelSelect
                      label="Composition"
                      value={values.composition}
                      options={[
                        "Connected indoor-outdoor space",
                        "Exterior view looking into an open interior",
                        "Interior view looking out to the exterior",
                        "Courtyard or terrace connecting both spaces",
                        "Wide view showing both exterior and interior",
                      ]}
                      onChange={(v) => updateValue("composition", v)}
                      required
                      hint="The output should be one coherent photograph, not a collage."
                    />
                  </div>
                </section>

                {/* MIX — SECTION 03 */}

                <section className="form-section">
                  <HostelSection
                    number="03"
                    title="Exterior details"
                    description="Describe what should be visible outside the property."
                  />

                  <div className="form-grid single-column">
                    <HostelInput
                      label="Exterior features"
                      value={values.exteriorDetails}
                      onChange={(v) => updateValue("exteriorDetails", v)}
                      placeholder="e.g. Building facade, balcony, entrance, outdoor seating, garden..."
                      multiline
                      required
                    />
                  </div>
                </section>

                {/* MIX — SECTION 04 */}

                <section className="form-section">
                  <HostelSection
                    number="04"
                    title="Interior details"
                    description="Describe what should be visible inside the property."
                  />

                  <div className="form-grid single-column">
                    <HostelInput
                      label="Interior features"
                      value={values.interiorDetails}
                      onChange={(v) => updateValue("interiorDetails", v)}
                      placeholder="e.g. Café seating, lounge, reception, dorm beds, furniture..."
                      multiline
                      required
                    />
                  </div>
                </section>

                {/* MIX — SECTION 05 */}

                <section className="form-section">
                  <HostelSection
                    number="05"
                    title="People & atmosphere"
                    description="Decide whether guests are part of the scene."
                  />

                  <div className="form-grid">
                    <HostelSelect
                      label="People visible"
                      value={values.peopleVisible}
                      options={["No", "Yes"]}
                      onChange={(v) => {
                        updateValue("peopleVisible", v);

                        if (v === "No") {
                          updateValue("peopleActivity", "");
                        }
                      }}
                    />

                    {values.peopleVisible === "Yes" && (
                      <HostelInput
                        label="Guest activity"
                        value={values.peopleActivity}
                        onChange={(v) => updateValue("peopleActivity", v)}
                        placeholder="e.g. Guests chatting in the café..."
                      />
                    )}

                    <HostelSelect
                      label="Time of day"
                      value={values.timeOfDay}
                      options={[
                        "Morning",
                        "Afternoon",
                        "Evening",
                        "Night",
                      ]}
                      onChange={(v) => updateValue("timeOfDay", v)}
                    />

                    <HostelSelect
                      label="Lighting"
                      value={values.lighting}
                      options={[
                        "Bright natural daylight",
                        "Soft natural daylight",
                        "Golden hour",
                        "Warm artificial lighting",
                        "Mixed natural and artificial",
                      ]}
                      onChange={(v) => updateValue("lighting", v)}
                    />

                    <HostelSelect
                      label="Weather"
                      value={values.weather}
                      options={[
                        "Sunny",
                        "Cloudy",
                        "Rainy",
                        "Foggy",
                        "Not visible",
                      ]}
                      onChange={(v) => updateValue("weather", v)}
                    />
                  </div>
                </section>

                {/* MIX — SECTION 06 */}

                <section className="form-section">
                  <HostelSection
                    number="06"
                    title="Camera & additional details"
                    description="Set the framing and include any final instructions."
                  />

                  <div className="form-grid">
                    <HostelSelect
                      label="Camera perspective"
                      value={values.cameraPerspective}
                      options={[
                        "Wide angle",
                        "Eye-level",
                        "Corner view",
                        "Elevated view",
                      ]}
                      onChange={(v) => updateValue("cameraPerspective", v)}
                    />
                  </div>

                  <div className="form-grid single-column">
                    <HostelInput
                      label="Additional details"
                      value={values.specificDetails}
                      onChange={(v) => updateValue("specificDetails", v)}
                      placeholder="Anything else that should appear in the photograph..."
                      multiline
                    />
                  </div>
                </section>
              </>
            ) : (
              <>
                {/* FREEHAND — SECTION 01 */}

                <section className="form-section">
                  <HostelSection
                    number="01"
                    title="Your creative brief"
                    description="Describe the image you want to create in your own words."
                  />

                  <div className="form-grid">
                    <HostelInput
                      label="Property name"
                      value={values.propertyName}
                      onChange={(v) => updateValue("propertyName", v)}
                      placeholder="e.g. The Hosteller Goa"
                    />

                    <HostelInput
                      label="Location"
                      value={values.location}
                      onChange={(v) => updateValue("location", v)}
                      placeholder="e.g. Goa, India"
                    />
                  </div>

                  <div className="form-grid single-column">
                    <HostelInput
                      label="Describe your idea"
                      value={values.sceneBrief}
                      onChange={(v) => updateValue("sceneBrief", v)}
                      placeholder="Describe the complete scene, what is happening, what should be visible and anything important about the setting..."
                      multiline
                      required
                      hint="Write naturally. You do not need to follow a fixed format."
                    />
                  </div>
                </section>

                {/* FREEHAND — SECTION 02 */}

                <section className="form-section">
                  <HostelSection
                    number="02"
                    title="Visual direction"
                    description="Optional guidance to help shape your idea."
                  />

                  <div className="form-grid">
                    <HostelInput
                      label="Main visual focus"
                      value={values.sceneFocus}
                      onChange={(v) => updateValue("sceneFocus", v)}
                      placeholder="e.g. The entrance, a guest moment, the lounge..."
                    />

                    <HostelSelect
                      label="People in the scene"
                      value={values.peoplePresence}
                      options={[
                        "No people",
                        "One or two people",
                        "Small group",
                        "Lively group",
                        "People as the main focus",
                        "Decide based on the brief",
                      ]}
                      onChange={(v) => updateValue("peoplePresence", v)}
                    />

                    <HostelSelect
                      label="Mood"
                      value={values.mood}
                      options={[
                        "Warm and welcoming",
                        "Lively and social",
                        "Calm and relaxed",
                        "Adventurous",
                        "Premium and editorial",
                        "Natural and candid",
                      ]}
                      onChange={(v) => updateValue("mood", v)}
                    />
                  </div>
                </section>

                {/* FREEHAND — SECTION 03 */}

                <section className="form-section">
                  <HostelSection
                    number="03"
                    title="Lighting & camera"
                    description="Optional photographic direction."
                  />

                  <div className="form-grid">
                    <HostelSelect
                      label="Time of day"
                      value={values.timeOfDay}
                      options={[
                        "Morning",
                        "Afternoon",
                        "Evening",
                        "Night",
                        "Not specified",
                      ]}
                      onChange={(v) => updateValue("timeOfDay", v)}
                    />

                    <HostelSelect
                      label="Lighting"
                      value={values.lighting}
                      options={[
                        "Bright natural daylight",
                        "Soft natural daylight",
                        "Golden hour",
                        "Warm artificial lighting",
                        "Dramatic natural light",
                        "Decide based on the brief",
                      ]}
                      onChange={(v) => updateValue("lighting", v)}
                    />

                    <HostelSelect
                      label="Camera perspective"
                      value={values.cameraPerspective}
                      options={[
                        "Wide angle",
                        "Eye-level",
                        "Close-up",
                        "Corner view",
                        "Elevated view",
                        "Candid",
                        "Decide based on the brief",
                      ]}
                      onChange={(v) => updateValue("cameraPerspective", v)}
                    />
                  </div>
                </section>

                {/* FREEHAND — SECTION 04 */}

                <section className="form-section">
                  <HostelSection
                    number="04"
                    title="Additional instructions"
                    description="Add anything to include or avoid."
                  />

                  <div className="form-grid single-column">
                    <HostelInput
                      label="Details to include"
                      value={values.detailsToInclude}
                      onChange={(v) => updateValue("detailsToInclude", v)}
                      placeholder="Objects, materials, people, colours or specific details..."
                      multiline
                    />

                    <HostelInput
                      label="Things to avoid"
                      value={values.thingsToAvoid}
                      onChange={(v) => updateValue("thingsToAvoid", v)}
                      placeholder="Anything you do not want in the image..."
                      multiline
                    />
                  </div>
                </section>
              </>
            )}

            <ReferenceImageUpload
              file={referenceImage}
              onChange={setReferenceImage}
              description={
                isMix
                  ? "Optional. Upload a reference image of the property to guide the combined scene."
                  : "Optional. Upload an image to guide your freehand photography concept."
              }
            />

            {/* AI MODEL — BOTH FORMS */}

            <section className="form-section">
              <HostelSection
                number={isMix ? "07" : "06"}
                title="AI model"
                description="Choose the model this prompt is intended for."
              />

              <div className="interior-field">
                <span className="field-label">Generate prompt for</span>

                <div className="choice-chips">
                  {modelOptions.map((model) => (
                    <button
                      type="button"
                      key={model.value}
                      className={`choice-chip ${
                        values.aiModel === model.value ? "selected" : ""
                      }`}
                      onClick={() => updateValue("aiModel", model.value)}
                    >
                      {values.aiModel === model.value && (
                        <Check size={13} weight="bold" />
                      )}
                      {model.label}
                    </button>
                  ))}
                </div>

                <span className="field-hint">
                  The prompt structure changes with the selected model.
                  Hosteller visual rules remain fixed.
                </span>
              </div>
            </section>

            {/* FIXED BRAND GUIDELINES */}

            <section className="form-section">
              <div className="brand-guardrail">
                <div className="guardrail-heading">
                  <Sparkle size={16} />
                  <strong>Fixed Hosteller visual rules</strong>
                </div>

                <ul>
                  <li>Compulsory exact yellow: #FFE700.</li>
                  <li>At least two visible elements in this exact yellow.</li>
                  <li>No mustard, gold, amber or alternative yellow shades.</li>
                  <li>No logos, brand names, signage or readable text.</li>
                  <li>Realistic architecture, objects and human anatomy.</li>
                </ul>
              </div>
            </section>

            {/* FORM FOOTER */}

            <div className="form-footer">
              <button
                className="reset-button"
                onClick={resetForm}
              >
                <ArrowRight
                  size={15}
                  style={{ transform: "rotate(180deg)" }}
                />
                Reset form
              </button>

              <span>
                <Info size={14} />
                Fields marked * are required.
              </span>
            </div>
          </div>

          {/* RIGHT: PROMPT PREVIEW */}

          <aside className="prompt-column">

            <div className="prompt-card">
              <div className="prompt-card-heading">
                <div className="prompt-card-title">
                  <div className="prompt-sparkle">
                    <Sparkle size={17} weight="fill" />
                  </div>

                  <div>
                    <span>
                      LIVE OUTPUT · {selectedModel.toUpperCase()}
                    </span>

                    <h3>Your master prompt</h3>
                  </div>
                </div>

                <span className="live-indicator">LIVE</span>
              </div>

              <div className="prompt-intro">
                {isMix
                  ? "Your prompt combines the exterior and interior into one connected scene."
                  : "Your freehand brief is converted into a model-ready image-generation prompt."}
              </div>

              <div className="prompt-divider" />

              {showPreview && (
                <div className="prompt-preview">
                  {prompt.split("\n\n").map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              )}

              <div className="prompt-note">
                <Info size={15} />

                <p>
                  Reference images are optional. Use Copy image to copy your
                  upload, paste it into your AI chat, then paste the prompt.
                </p>
              </div>

              <div className="prompt-card-footer">
                <button
                  className="preview-toggle"
                  onClick={() => setShowPreview((current) => !current)}
                >
                  <Eye size={15} />
                  {showPreview ? "Hide preview" : "Show preview"}
                </button>

                <button
                  className="copy-prompt-button"
                  onClick={copyPrompt}
                  disabled={!requiredComplete}
                >
                  {copied ? (
                    <Check size={16} />
                  ) : (
                    <Copy size={16} />
                  )}

                  {copied ? "Copied" : "Copy prompt"}
                </button>
              </div>

              <CopyImageButton file={referenceImage} />

              {!requiredComplete && (
                <div className="prompt-validation">
                  {isMix
                    ? "Add the property, location, composition and both space descriptions to copy."
                    : "Describe your idea to copy the prompt."}
                </div>
              )}
            </div>

            {/* QUICK REMINDERS */}

            <div className="brand-guardrail">
              <div className="guardrail-heading">
                <Sparkle size={16} />
                <strong>
                  {isMix ? "Mix guidelines" : "Freehand guidelines"}
                </strong>
              </div>

              {isMix ? (
                <ul>
                  <li>Both spaces must belong to the same property.</li>
                  <li>Show one coherent, connected photographic scene.</li>
                  <li>Do not generate a collage or split-screen by default.</li>
                  <li>Use the uploaded reference image when one is provided.</li>
                  <li>Keep the exact #FFE700 brand yellow.</li>
                  <li>Do not add visible branding.</li>
                </ul>
              ) : (
                <ul>
                  <li>Follow the user's written concept.</li>
                  <li>Optional fields guide the visual treatment.</li>
                  <li>Keep the scene physically believable.</li>
                  <li>Maintain Hosteller's fixed yellow identity.</li>
                  <li>Do not add visible branding.</li>
                </ul>
              )}
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   HOSTEL CATEGORY SELECTOR
------------------------------------------------------- */

function HostelCategorySelector({ onBack, onSelect }) {
  return (
    <div className="interior-builder">
      <header className="builder-topbar">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={17} />
          Back to categories
        </button>

        <div className="builder-breadcrumb">
          Workspace <span>/</span> Photography <span>/</span>
          <strong>Hostel</strong>
        </div>

        <div className="builder-status">
          <span className="status-dot" />
          Prompt system active
        </div>
      </header>

      <div className="builder-container">
        <div className="builder-heading">
          <div>
            <div className="builder-eyebrow">
              <Buildings size={15} />
              PHOTOGRAPHY CATEGORY / 01
            </div>

            <h1>Hostel photography</h1>

            <p>
              Select how you want to photograph the property.
              Each option has its own questionnaire.
            </p>
          </div>

          <div className="builder-heading-icon">
            <Buildings size={27} />
          </div>
        </div>

        <div
          className="category-grid hostel-mode-grid"
          style={{
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            marginTop: "30px",
          }}
        >
          {hostelModes.map((mode) => {
            const Icon = mode.icon;

            return (
              <button
                className={`category-card hostel-mode-card ${mode.id}`}
                key={mode.id}
                onClick={() => onSelect(mode.id)}
              >
                <div className="category-image-wrap">

                  {mode.images ? (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "3px",
                      }}
                    >
                      {mode.images.map((image, index) => (
                        <div
                          key={image}
                          style={{
                            position: "relative",
                            overflow: "hidden",
                          }}
                        >
                          <img
                            src={image}
                            alt={
                              index === 0
                                ? "Exterior reference"
                                : "Interior reference"
                            }
                            loading="lazy"
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />

                          <span
                            style={{
                              position: "absolute",
                              left: "8px",
                              bottom: "9px",
                              color: "#fff",
                              fontSize: "8px",
                              fontWeight: 800,
                              letterSpacing: ".12em",
                              textShadow: "0 1px 5px rgba(0,0,0,.7)",
                            }}
                          >
                            {index === 0 ? "EXTERIOR" : "INTERIOR"}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : mode.image ? (
                    <img
                      src={mode.image}
                      alt={`${mode.name} reference`}
                      className="category-reference-image"
                      loading="lazy"
                    />
                  ) : (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "grid",
                        placeItems: "center",
                        color: HOSTELLER_YELLOW,
                        background:
                          "radial-gradient(circle at 70% 30%, #45483b 0%, #252720 50%, #171814 100%)",
                      }}
                    >
                      <PencilLine size={66} weight="thin" />
                    </div>
                  )}

                  <span className="category-image-shade" />

                  <span className="category-image-label">
                    <span>{mode.number}</span>
                    {mode.name.toUpperCase()}
                  </span>

                  <span className="category-image-icon">
                    <Icon size={18} />
                  </span>
                </div>

                <div className="category-card-copy">
                  <div className="category-title-row">
                    <h3>{mode.name}</h3>

                    <span className="category-open">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>

                  <p>{mode.description}</p>

                  <span className="category-detail">
                    {mode.detail}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div
          className="brand-guardrail"
          style={{ marginTop: "25px" }}
        >
          <div className="guardrail-heading">
            <Sparkle size={16} />
            <strong>Shared Hosteller visual identity</strong>
          </div>

          <ul>
            <li>Compulsory brand yellow: #FFE700.</li>
            <li>No alternative yellow or gold shades.</li>
            <li>No visible logos, brand names or signage.</li>
            <li>Maintain consistent photographic quality.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   EVENTS PLACEHOLDER
------------------------------------------------------- */

function EventsPlaceholder({ onBack }) {
  return (
    <div className="interior-builder">
      <header className="builder-topbar">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={17} />
          Back to categories
        </button>

        <div className="builder-breadcrumb">
          Workspace <span>/</span> Photography <span>/</span>
          <strong>Events</strong>
        </div>
      </header>

      <div className="builder-container">
        <div className="builder-heading">
          <div>
            <div className="builder-eyebrow">
              <CalendarBlank size={15} />
              PHOTOGRAPHY CATEGORY / 05
            </div>

            <h1>Events photography</h1>

            <p>
              Capture hostel gatherings, celebrations,
              community moments and shared experiences.
            </p>
          </div>

          <div className="builder-heading-icon">
            <CalendarBlank size={27} />
          </div>
        </div>

        <div
          className="brand-guardrail"
          style={{
            marginTop: "30px",
            padding: "30px",
          }}
        >
          <div className="guardrail-heading">
            <Sparkle size={17} />
            <strong>Events prompt builder</strong>
          </div>

          <p style={{ color: "#777970", fontSize: "13px" }}>
            The Events questionnaire will be developed separately.
          </p>

          <button
            className="copy-prompt-button"
            style={{ marginTop: "16px" }}
            onClick={onBack}
          >
            Back to workspace
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   MAIN APP
------------------------------------------------------- */

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [activeNav, setActiveNav] = useState("Overview");
  const [toast, setToast] = useState("");

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return categories;

    return categories.filter((category) =>
      `${category.name} ${category.description} ${category.detail}`
        .toLowerCase()
        .includes(query)
    );
  }, [search]);

  const scrollToSection = (label, target) => {
    setActiveNav(label);

    document.getElementById(target)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const openCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    window.scrollTo(0, 0);
  };

  const showComingSoon = (label) => {
    setToast(`${label} is being prepared.`);

    window.setTimeout(() => setToast(""), 2400);
  };

  /* HOSTEL SUBCATEGORY SELECTOR */

  if (selectedCategory === "hostel") {
    return (
      <HostelCategorySelector
        onBack={() => setSelectedCategory(null)}
        onSelect={setSelectedCategory}
      />
    );
  }

  /* MIX AND FREEHAND BUILDERS */

  if (
    selectedCategory === "mix" ||
    selectedCategory === "freehand"
  ) {
    return (
      <HostelCustomBuilder
        mode={selectedCategory}
        onBack={() => setSelectedCategory("hostel")}
      />
    );
  }

  /* EVENTS */

  if (selectedCategory === "events") {
    return (
      <EventsPlaceholder
        onBack={() => setSelectedCategory(null)}
      />
    );
  }

  /* EXISTING BUILDERS */

  const ActiveBuilder = selectedCategory
    ? builders[selectedCategory]
    : null;

  if (ActiveBuilder) {
    const isHostelBuilder =
      selectedCategory === "exterior" ||
      selectedCategory === "interior";

    return (
      <ActiveBuilder
        onBack={() =>
          setSelectedCategory(
            isHostelBuilder ? "hostel" : null
          )
        }
      />
    );
  }

  /* -----------------------------------------------------
     HOME DASHBOARD
  ----------------------------------------------------- */

  return (
    <div className="app-shell">

      {/* SIDEBAR */}

      <aside className="sidebar">
        <button
          className="brand-lockup"
          onClick={() => {
            setSelectedCategory(null);
            scrollToSection("Overview", "overview");
          }}
          aria-label="The Hosteller Photostudio home"
        >
          <img
            src={HOSTELLER_MARK}
            alt="The Hosteller traveller mark"
            className="brand-mark-image"
          />

          <span className="brand-copy">
            <strong>THE HOSTELLER</strong>
            <span>PHOTO STUDIO</span>
          </span>
        </button>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.label;

            return (
              <button
                key={item.label}
                className={`nav-item ${active ? "active" : ""}`}
                onClick={() =>
                  scrollToSection(item.label, item.target)
                }
              >
                <Icon
                  size={19}
                  weight={active ? "fill" : "regular"}
                />

                <span>{item.label}</span>

                {active && <span className="nav-active-dot" />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-rule" />

          <div className="sidebar-system-card">
            <span className="system-pulse" />

            <div>
              <strong>Brand system active</strong>
              <span>Prompt workspace ready</span>
            </div>
          </div>

          <button
            className="sidebar-settings"
            onClick={() => showComingSoon("Settings")}
          >
            <GearSix size={18} />
            <span>Settings</span>
            <CaretRight size={15} />
          </button>

          <div className="sidebar-profile">
            <div className="profile-avatar">TH</div>

            <div className="profile-copy">
              <strong>Creative workspace</strong>
              <span>Internal access</span>
            </div>

            <span className="profile-status" />
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content">

        <header className="topbar">
          <div className="topbar-breadcrumb">
            <span>Workspace</span>
            <CaretRight size={13} />
            <strong>{activeNav}</strong>
          </div>

          <div className="topbar-right">
            <div className="topbar-date">
              <span className="topbar-date-dot" />
              PHOTO WORKSPACE
            </div>

            <button
              className="topbar-icon-button"
              aria-label="Notifications"
              onClick={() => showComingSoon("Notifications")}
            >
              <Bell size={19} />
            </button>

            <div className="topbar-avatar">TH</div>
          </div>
        </header>

        <div className="page-container">

          {/* HERO */}

          <section className="hero-panel" id="overview">
            <div className="hero-copy">
              <div className="hero-kicker">
                <Sparkle size={14} weight="fill" />
                THE HOSTELLER CREATIVE WORKSPACE
              </div>

              <h1>
                Every stay has
                <br />
                a story. <span>Show it.</span>
              </h1>

              <p className="hero-description">
                Create consistent, destination-led photography
                for every Hosteller property. Choose a category,
                shape your scene and build a ready-to-use AI prompt.
              </p>

              <div className="hero-actions">
                <button
                  className="hero-primary-button"
                  onClick={() =>
                    scrollToSection("Create a visual", "categories")
                  }
                >
                  <Plus size={18} weight="bold" />
                  Create a visual
                  <ArrowRight size={16} />
                </button>

                <span className="hero-supporting-copy">
                  5 photography categories
                </span>
              </div>

              <div className="hero-meta">
                <span>
                  <Check size={13} weight="bold" />
                  Brand-led prompts
                </span>

                <span>
                  <Check size={13} weight="bold" />
                  Model-ready output
                </span>
              </div>
            </div>

            <div className="hero-art">
              <div className="hero-art-topline">
                <span>THE VISUAL SYSTEM</span>
                <span>01 / 05</span>
              </div>

              <div className="hero-logo-frame">
                <img
                  src={HOSTELLER_MARK}
                  alt="The Hosteller traveller symbol"
                  className="hero-logo-image"
                />
              </div>

              <div className="hero-art-caption">
                <div>
                  <span className="hero-caption-label">ONE BRAND</span>
                  <strong>Every destination.</strong>
                </div>

                <ArrowUpRight size={20} />
              </div>

              <span className="hero-art-orbit orbit-a" />
              <span className="hero-art-orbit orbit-b" />
            </div>

            <div className="hero-index">
              PHOTOSTUDIO / 2026
            </div>
          </section>

          {/* STATISTICS */}

          <section className="overview-stats">
            <div className="overview-stat">
              <span className="overview-stat-icon">
                <Images size={18} />
              </span>

              <div>
                <strong>05</strong>
                <span>Photo categories</span>
              </div>
            </div>

            <div className="overview-stat">
              <span className="overview-stat-icon">
                <Palette size={18} />
              </span>

              <div>
                <strong>01</strong>
                <span>Shared brand system</span>
              </div>
            </div>

            <div className="overview-stat">
              <span className="overview-stat-icon">
                <Sparkle size={18} />
              </span>

              <div>
                <strong>03</strong>
                <span>Supported AI models</span>
              </div>
            </div>

            <div className="overview-stat status-stat">
              <span className="overview-stat-icon status-icon">
                <Check size={18} weight="bold" />
              </span>

              <div>
                <strong>Ready</strong>
                <span>Workspace status</span>
              </div>
            </div>
          </section>

          {/* CATEGORIES */}

          <section className="category-section" id="categories">
            <div className="section-heading">
              <div className="section-heading-copy">
                <span className="section-eyebrow">
                  START CREATING
                </span>

                <h2>What are we creating today?</h2>

                <p>
                  Choose a photography category to explore its visual direction.
                </p>
              </div>

              <label className="category-search">
                <MagnifyingGlass size={18} />

                <input
                  type="search"
                  placeholder="Search categories"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />

                <kbd>/</kbd>
              </label>
            </div>

            <div className="category-grid">
              {filteredCategories.map((category) => {
                const Icon = category.icon;

                return (
                  <button
                    className={`category-card ${category.className}`}
                    key={category.id}
                    onClick={() => openCategory(category.id)}
                    aria-label={`Open ${category.name}`}
                  >
                    <div className="category-image-wrap">

                      {category.images ? (
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "3px",
                          }}
                        >
                          {category.images.map((image) => (
                            <div
                              key={image.label}
                              style={{
                                position: "relative",
                                overflow: "hidden",
                              }}
                            >
                              <img
                                src={image.src}
                                alt={image.alt}
                                loading="lazy"
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                }}
                              />

                              <span
                                style={{
                                  position: "absolute",
                                  left: "8px",
                                  bottom: "9px",
                                  color: "#fff",
                                  fontSize: "8px",
                                  fontWeight: 800,
                                  letterSpacing: ".12em",
                                  textShadow: "0 1px 5px rgba(0,0,0,.7)",
                                }}
                              >
                                {image.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : category.image ? (
                        <img
                          src={category.image}
                          alt={category.imageAlt}
                          className="category-reference-image"
                          loading="lazy"
                        />
                      ) : (
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            display: "grid",
                            placeItems: "center",
                            color: HOSTELLER_YELLOW,
                            background:
                              "radial-gradient(circle at 70% 30%, #45483b 0%, #252720 50%, #171814 100%)",
                          }}
                        >
                          <CalendarBlank size={64} weight="thin" />
                        </div>
                      )}

                      <span className="category-image-shade" />

                      <span className="category-image-label">
                        <span>{category.count}</span>
                        {category.shortName}
                      </span>

                      <span className="category-image-icon">
                        <Icon size={17} />
                      </span>
                    </div>

                    <div className="category-card-copy">
                      <div className="category-title-row">
                        <h3>{category.name}</h3>

                        <span className="category-open">
                          <ArrowUpRight size={17} />
                        </span>
                      </div>

                      <p>{category.description}</p>

                      <span className="category-detail">
                        {category.detail}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {filteredCategories.length === 0 && (
              <div className="empty-state">
                No categories found. Try a different search.
              </div>
            )}
          </section>

          {/* BRAND DNA */}

          <section className="brand-dna-section" id="brand-dna">
            <div className="brand-dna-main">
              <div className="brand-dna-icon">
                <Palette size={21} />
              </div>

              <div className="brand-dna-copy">
                <span className="section-eyebrow">
                  THE BRAND FOUNDATION
                </span>

                <h3>
                  One visual language. Across every stay.
                </h3>

                <p>
                  A consistent photographic style keeps every
                  destination recognisable while allowing each
                  property to tell its own story.
                </p>
              </div>
            </div>

            <div className="brand-colour-block">
              <div className="brand-yellow-swatch">
                <span />
              </div>

              <div>
                <span className="brand-colour-label">
                  SIGNATURE YELLOW
                </span>

                <strong>#FFE700</strong>
              </div>
            </div>

            <div className="brand-dna-arrow">
              <ArrowUpRight size={20} />
            </div>
          </section>

          {/* WORKFLOW */}

          <section className="workflow-section" id="workflow">
            <div className="workflow-heading">
              <div>
                <span className="section-eyebrow">
                  A SIMPLE WORKFLOW
                </span>

                <h2>From brief to visual.</h2>
              </div>

              <span className="workflow-note">
                THREE STEPS
              </span>
            </div>

            <div className="workflow-grid">
              <div className="workflow-step">
                <span className="workflow-step-number">01</span>
                <strong>Choose a category</strong>
                <p>Start with the type of photograph you need.</p>
              </div>

              <div className="workflow-step">
                <span className="workflow-step-number">02</span>
                <strong>Build your scene</strong>
                <p>Set the location, people, atmosphere and details.</p>
              </div>

              <div className="workflow-step">
                <span className="workflow-step-number">03</span>
                <strong>Generate your prompt</strong>
                <p>Copy a model-ready prompt and create your visual.</p>
              </div>
            </div>
          </section>

          {/* FOOTER */}

          <footer className="app-footer">
            <div className="footer-brand">
              <img src={HOSTELLER_MARK} alt="" />

              <span>
                THE HOSTELLER · PHOTOSTUDIO
              </span>
            </div>

            <span>
              Built for consistent visual storytelling.
            </span>
          </footer>
        </div>
      </main>

      {/* TOAST */}

      {toast && (
        <div className="app-toast">
          <Check size={15} />
          {toast}
        </div>
      )}
    </div>
  );
}
