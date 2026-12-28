
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowCounterClockwise,
  UsersThree,
  Check,
  Copy,
  Eye,
  Info,
  Sparkle,
} from "@phosphor-icons/react";

import "./InteriorBuilder.css";

/* -------------------------------------------------------
   INITIAL VALUES
------------------------------------------------------- */

const initialValues = {
  location: "",
  numberOfPeople: "",
  genderComposition: "",
  ageGroup: "",
  nationalityAppearance: "",
  clothingStyle: "",
  activity: "",
  mood: "",
  interaction: "",
  propertyLocation: "",
  timeOfDay: "",
  cameraFraming: "",
  specificDetails: "",
  aiModel: "chatgpt",
};

/* -------------------------------------------------------
   FORM OPTIONS
------------------------------------------------------- */

const options = {
  numberOfPeople: [
    "1 person",
    "2 people",
    "3–5 people",
    "6+ people",
  ],

  genderComposition: [
    "Male",
    "Female",
    "Mixed",
  ],

  ageGroup: [
    "18–22",
    "23–28",
    "29–35",
    "35+",
  ],

  nationalityAppearance: [
    "Indian",
    "International",
    "Diverse",
  ],

  clothingStyle: [
    "Casual",
    "Outdoor",
    "Ethnic",
    "Resort",
  ],

  activity: [
    "Chatting",
    "Reading",
    "Dancing",
    "Working",
    "Exploring",
    "Relaxing",
    "Checking in",
    "Playing",
    "Dining",
    "Socialising",
  ],

  mood: [
    "Joyful",
    "Relaxed",
    "Adventurous",
    "Calm",
    "Energetic",
    "Focused",
    "Celebratory",
  ],

  interaction: [
    "Solo",
    "Friends",
    "Strangers",
    "Staff",
  ],

  propertyLocation: [
    "Dorm",
    "Reception",
    "Café",
    "Rooftop",
    "Common room",
    "Lounge",
    "Terrace",
    "Outdoor area",
    "Destination street",
  ],

  timeOfDay: [
    "Morning",
    "Afternoon",
    "Evening",
    "Night",
  ],

  cameraFraming: [
    "Portrait",
    "Full body",
    "Wide",
    "Medium shot",
    "Close-up",
    "Candid",
    "Over-the-shoulder",
    "POV",
  ],
};

const modelOptions = [
  { value: "chatgpt", label: "ChatGPT" },
  { value: "gemini", label: "Gemini Nano Banana" },
  { value: "claude", label: "Claude" },
];

/* -------------------------------------------------------
   FORM FIELD COMPONENTS
------------------------------------------------------- */

function SelectField({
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
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">
          Select {label.toLowerCase()}
        </option>

        {options.map((option) => (
          <option value={option} key={option}>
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

function TextField({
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
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={4}
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}

      {hint && (
        <span className="field-hint">{hint}</span>
      )}
    </label>
  );
}

/* -------------------------------------------------------
   MODEL-SPECIFIC INSTRUCTIONS
------------------------------------------------------- */

function buildPeopleModelInstructions(model) {
  if (model === "gemini") {
    return `
IMAGE GENERATION — GEMINI NANO BANANA

Generate one new, photorealistic image directly from this brief. Do not ask for a reference image.

Create an authentic hospitality and travel editorial photograph, not a stock-photo pose or 3D render. Preserve the selected number of people, activity, interaction, mood, setting, clothing and camera framing.

Show natural expressions, believable anatomy, realistic hands, accurate body proportions and convincing interactions. Make the environment feel lived-in and appropriate to the destination.

Use warm natural light, realistic skin tones, rich photographic detail and subtle golden-yellow accents in the environment, props or clothing where natural.

NO VISIBLE BRANDING: Do not include any logo, brand name, emblem, signage, lettering, readable text, branded clothing, watermark or invented symbol. The property name is scene context only and must not appear in the image.

Avoid stereotypes, caricatures, duplicated people, artificial poses and unsupported cultural assumptions. Return the image itself.
`;
  }

  if (model === "claude") {
    return `
PEOPLE PHOTOGRAPHY PROMPT PREPARATION — CLAUDE

Act as a professional travel and hospitality photographer and image-prompt writer.

Turn the following brief into one precise, ready-to-use image-generation prompt.

Preserve the requested number of people, broad representation guidance, activity, mood, interaction, setting, clothing and camera framing.

Prioritise candid human moments, natural expressions, realistic anatomy, believable hands, correct body proportions, natural posture and convincing interactions. Avoid stereotypes, caricatures and generic stock-photo staging.

Use authentic hospitality editorial photography, natural light, realistic skin tones, rich detail and subtle golden-yellow accents where appropriate.

NO VISIBLE BRANDING: Do not include logos, brand names, emblems, signage, lettering, readable text, branded clothing, watermarks or invented symbols. The property name is location context only.

Return one complete image-generation prompt only. Do not claim to generate an image if image-generation capability is unavailable.
`;
  }

  return "";
}

/* -------------------------------------------------------
   PEOPLE PROMPT BUILDER
------------------------------------------------------- */

function buildPeoplePrompt(values) {
  const add = (label, value) =>
    value ? `${label}: ${value}.` : "";

  const peopleBrief = [
    add("Location", values.location),
    add("Setting within the property", values.propertyLocation),
    add("Number of people", values.numberOfPeople),
    add("Gender composition", values.genderComposition),
    add("Adult age range", values.ageGroup),
    add("Representation guidance", values.nationalityAppearance),
    add("Activity", values.activity),
    add("Mood", values.mood),
    add("Interaction", values.interaction),
    add("Clothing style", values.clothingStyle),
    add("Time of day", values.timeOfDay),
    add("Camera framing", values.cameraFraming),
    add("Specific details", values.specificDetails),
  ]
    .filter(Boolean)
    .join("\n");

  /* CHATGPT — COMPACT IMAGE GENERATION PROMPT */

  if (values.aiModel === "chatgpt") {
    return `$imagegen

Create ONE completely new, photorealistic hospitality and travel photograph using the brief below. Generate the image now. No reference image is needed.

PEOPLE AND SCENE
${peopleBrief}

PHOTOGRAPHIC STYLE
Capture a genuine, candid moment from a hostel or travel experience. Use professional travel-editorial photography, natural skin tones, warm natural light, realistic textures and crisp photographic detail. Use subtle, clearly visible golden-yellow accents in the surroundings, props or clothing details where they fit naturally. Keep the image vibrant but believable.

HUMAN REALISM
Show the requested number of people with natural expressions, believable anatomy, realistic hands, accurate body proportions and convincing body language. Make the activity and interaction feel spontaneous and physically possible. Keep clothing appropriate to the activity and setting. Treat age and representation choices as broad casting guidance, not stereotypes.

NO VISIBLE BRANDING
Do not show any logo, brand name, emblem, signage, lettering, readable text, branded clothing, watermark or invented symbol. The property name is location context only and must not appear in the image.

Create one finished image. Return the image itself, not a text description.`;
  }

  /* GEMINI AND CLAUDE — SHARED VISUAL DIRECTION */

  const modelInstructions = buildPeopleModelInstructions(values.aiModel);

  const sharedDirection = `
HOSTELLER PHOTOGRAPHIC DIRECTION

Create an authentic hospitality and travel editorial photograph, not a generic stock-photo setup. Capture the human experience of travelling, staying, connecting and experiencing a destination.

Use warm natural lighting, natural skin tones, realistic fabric and environmental textures, rich but believable colours and crisp photographic detail. Include subtle, clearly visible golden-yellow accents in the setting, props or clothing details wherever they fit naturally. Do not apply a yellow filter to the whole image.

HUMAN REALISM AND RESPECTFUL REPRESENTATION

Show people naturally and respectfully, with realistic facial features, believable anatomy, correctly formed hands, natural expressions, authentic body language and convincing relationships between subjects.

Keep the requested number of people, activity, setting, group composition and mood consistent. Treat age and representation selections as broad casting guidance, not assumptions about personality, clothing or behaviour. Avoid stereotypes, caricatures and unsupported cultural assumptions.

NO VISIBLE BRANDING

The Hosteller is a visual-style reference only. Do not generate any logo, brand name, emblem, signage, lettering, typography, readable text, branded clothing, watermark or invented symbol anywhere in the image.

The property name is contextual information only. Do not reproduce it as visible text or signage.
`;

  return [
    modelInstructions,
    "PEOPLE AND SCENE BRIEF",
    peopleBrief,
    sharedDirection,
    "Generate one finished image that follows the brief. Do not add unrequested people or unrelated objects.",
  ]
    .filter(Boolean)
    .join("\n\n");
}

/* -------------------------------------------------------
   MAIN PEOPLE BUILDER
------------------------------------------------------- */

export default function PeopleBuilder({ onBack }) {
  const [values, setValues] = useState(initialValues);
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  const prompt = useMemo(
    () => buildPeoplePrompt(values),
    [values]
  );

  const updateValue = (key, value) => {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));

    setCopied(false);
  };

  const resetForm = () => {
    setValues(initialValues);
    setCopied(false);
    setShowPreview(true);
  };

  const requiredComplete = Boolean(
    values.location.trim() &&
    values.numberOfPeople &&
    values.activity &&
    values.cameraFraming
  );

  const completedCount = [
    values.location,
    values.numberOfPeople,
    values.genderComposition,
    values.ageGroup,
    values.nationalityAppearance,
    values.clothingStyle,
    values.activity,
    values.mood,
    values.interaction,
    values.propertyLocation,
    values.timeOfDay,
    values.cameraFraming,
    values.specificDetails,
  ].filter(Boolean).length;

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      setCopied(false);

      alert(
        "Clipboard access failed. Please select and copy the prompt manually."
      );
    }
  };

  const selectedModel =
    modelOptions.find((model) => model.value === values.aiModel)?.label ||
    "ChatGPT";

  return (
    <div className="interior-builder">

      {/* TOP NAVIGATION */}

      <header className="builder-topbar">
        <button
          className="back-button"
          onClick={onBack}
        >
          <ArrowLeft size={17} />
          Back to categories
        </button>

        <div className="builder-breadcrumb">
          Workspace <span>/</span> Photography <span>/</span>{" "}
          <strong>People</strong>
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
              <UsersThree size={15} />
              PHOTOGRAPHY CATEGORY / 03
            </div>

            <h1>People photography</h1>

            <p>
              Capture authentic traveller moments, human
              connections and the social experience of staying
              at The Hosteller.
            </p>
          </div>

          <div className="builder-heading-icon">
            <UsersThree size={27} />
          </div>
        </div>

        {/* FORM PROGRESS */}

        <div className="builder-progress">
          <div className="progress-copy">
            <span>FORM COMPLETION</span>
            <strong>{completedCount} / 13 fields</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${(completedCount / 13) * 100}%`,
              }}
            />
          </div>
        </div>

        <div className="builder-layout">

          {/* LEFT: FORM */}

          <div className="form-column">

            {/* SECTION 01 — LOCATION */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">01</span>

                <div>
                  <h2>Location & setting</h2>
                  <p>
                    Define where the human moment takes place.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <TextField
                  label="Hostel location"
                  value={values.location}
                  onChange={(v) =>
                    updateValue("location", v)
                  }
                  placeholder="e.g. The Hosteller Goa, India"
                  required
                  hint="Include the property, city and country."
                />

                <SelectField
                  label="Location within property"
                  value={values.propertyLocation}
                  options={options.propertyLocation}
                  onChange={(v) =>
                    updateValue("propertyLocation", v)
                  }
                  hint="Choose the setting where the moment happens."
                />
              </div>
            </section>

            {/* SECTION 02 — PEOPLE & COMPOSITION */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">02</span>

                <div>
                  <h2>People & composition</h2>
                  <p>
                    Define the number and representation of subjects.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Number of people"
                  value={values.numberOfPeople}
                  options={options.numberOfPeople}
                  onChange={(v) =>
                    updateValue("numberOfPeople", v)
                  }
                  required
                />

                <SelectField
                  label="Gender composition"
                  value={values.genderComposition}
                  options={options.genderComposition}
                  onChange={(v) =>
                    updateValue("genderComposition", v)
                  }
                  hint="Optional. Specify only when relevant."
                />

                <SelectField
                  label="Age group"
                  value={values.ageGroup}
                  options={options.ageGroup}
                  onChange={(v) =>
                    updateValue("ageGroup", v)
                  }
                  hint="Broad adult age range."
                />

                <SelectField
                  label="Nationality / appearance"
                  value={values.nationalityAppearance}
                  options={options.nationalityAppearance}
                  onChange={(v) =>
                    updateValue("nationalityAppearance", v)
                  }
                  hint="Use only as representation guidance, not as a stereotype."
                />
              </div>
            </section>

            {/* SECTION 03 — ACTIVITY & INTERACTION */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">03</span>

                <div>
                  <h2>Activity & interaction</h2>
                  <p>
                    Describe what the subjects are doing and how
                    they relate to one another.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Activity"
                  value={values.activity}
                  options={options.activity}
                  onChange={(v) =>
                    updateValue("activity", v)
                  }
                  required
                />

                <SelectField
                  label="Interaction"
                  value={values.interaction}
                  options={options.interaction}
                  onChange={(v) =>
                    updateValue("interaction", v)
                  }
                />

                <SelectField
                  label="Mood"
                  value={values.mood}
                  options={options.mood}
                  onChange={(v) =>
                    updateValue("mood", v)
                  }
                />
              </div>
            </section>

            {/* SECTION 04 — CLOTHING & TIME */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">04</span>

                <div>
                  <h2>Clothing & atmosphere</h2>
                  <p>
                    Set the wardrobe and time context for the scene.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Clothing style"
                  value={values.clothingStyle}
                  options={options.clothingStyle}
                  onChange={(v) =>
                    updateValue("clothingStyle", v)
                  }
                  hint="Clothing should suit the activity and destination."
                />

                <SelectField
                  label="Time of day"
                  value={values.timeOfDay}
                  options={options.timeOfDay}
                  onChange={(v) =>
                    updateValue("timeOfDay", v)
                  }
                />
              </div>
            </section>

            {/* SECTION 05 — CAMERA & DETAILS */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">05</span>

                <div>
                  <h2>Camera & specific details</h2>
                  <p>
                    Guide the composition and highlight important
                    elements in the moment.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Camera framing"
                  value={values.cameraFraming}
                  options={options.cameraFraming}
                  onChange={(v) =>
                    updateValue("cameraFraming", v)
                  }
                  required
                />
              </div>

              <div className="form-grid single-column">
                <TextField
                  label="Specific details"
                  value={values.specificDetails}
                  onChange={(v) =>
                    updateValue("specificDetails", v)
                  }
                  placeholder="e.g. Two friends sharing travel stories, backpacks beside them, candid laughter..."
                  multiline
                  hint="Add any specific moment, prop, interaction or visual detail."
                />
              </div>
            </section>

            {/* SECTION 06 — AI MODEL */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">06</span>

                <div>
                  <h2>AI model</h2>
                  <p>
                    Choose which AI platform this prompt is intended for.
                  </p>
                </div>
              </div>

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
                  The prompt adapts to the selected model. Human realism,
                  yellow accents and the no-branding rule remain fixed.
                </span>
              </div>
            </section>

            {/* FORM FOOTER */}

            <div className="form-footer">
              <button
                className="reset-button"
                onClick={resetForm}
              >
                <ArrowCounterClockwise size={15} />
                Reset form
              </button>

              <span>
                <Info size={14} />
                Fields marked * are required.
              </span>
            </div>
          </div>

          {/* RIGHT: LIVE PROMPT */}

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
                Your prompt updates automatically as you fill in the form.
              </div>

              <div className="prompt-divider" />

              {showPreview && (
                <div className="prompt-preview">
                  {prompt.split("\n\n").map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              )}

              <div className="prompt-card-footer">
                <button
                  className="preview-toggle"
                  onClick={() =>
                    setShowPreview((current) => !current)
                  }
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

              {!requiredComplete && (
                <div className="prompt-validation">
                  Complete the required fields to copy your prompt.
                </div>
              )}
            </div>

            {/* BRAND GUARDRAILS */}

            <div className="brand-guardrail">
              <div className="guardrail-heading">
                <Sparkle size={16} />
                <strong>Brand guardrails</strong>
              </div>

              <ul>
                <li>
                  Capture candid moments and genuine human connections.
                </li>
                <li>
                  Maintain realistic anatomy, expressions and body language.
                </li>
                <li>
                  Use warm natural light and subtle yellow accents.
                </li>
                <li>
                  Avoid stereotypes and artificial posing.
                </li>
                <li>
                  Do not add unrequested people.
                </li>
                <li>
                  No logos, brand names, signage or readable text.
                </li>
              </ul>
            </div>

            {/* PROMPT NOTE */}

            <div className="prompt-note">
              <Info size={15} />

              <p>
                This prompt is adapted for {selectedModel}.
                Human realism, yellow accents and no visible branding
                remain fixed.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
