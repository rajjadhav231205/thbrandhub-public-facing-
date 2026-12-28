
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowCounterClockwise,
  Check,
  Compass,
  Copy,
  Eye,
  Info,
  Sparkle,
} from "@phosphor-icons/react";

import "./InteriorBuilder.css";

const initialValues = {
  destination: "",
  destinationType: "",
  travelActivity: "",
  numberOfTravellers: "",
  genderComposition: "",
  ageGroup: "",
  clothing: "",
  weather: "",
  season: "",
  timeOfDay: "",
  transport: "",
  culturalContext: "",
  cameraFraming: "",
  specificDetails: "",
};

const options = {
  destinationType: ["City", "Mountains", "Beach", "Village"],
  travelActivity: [
    "Trekking",
    "Sightseeing",
    "Road trip",
  ],
  numberOfTravellers: [
    "Solo",
    "Couple",
    "Group",
  ],
  genderComposition: [
    "Male",
    "Female",
    "Mixed",
  ],
  ageGroup: [
    "18–25",
    "25–35",
    "35+",
  ],
  clothing: [
    "Casual",
    "Trekking",
    "Winterwear",
  ],
  weather: [
    "Sunny",
    "Cloudy",
    "Rainy",
    "Snowy",
  ],
  season: [
    "Summer",
    "Winter",
    "Monsoon",
  ],
  timeOfDay: [
    "Sunrise",
    "Daytime",
    "Sunset",
    "Night",
  ],
  transport: [
    "Walking",
    "Bike",
    "Car",
    "Bus",
  ],
  cameraFraming: [
    "Wide",
    "Medium",
    "Close-up",
    "POV",
  ],
};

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

function buildTravelPrompt(values) {
  const add = (label, value) =>
    value ? `${label}: ${value}.` : "";

  const sections = [
    `Create a realistic, high-quality travel photograph for The Hosteller, featuring ${values.destination || "the specified destination"}.`,

    add("Destination type", values.destinationType),
    add("Travel activity", values.travelActivity),
    add("Number of travellers", values.numberOfTravellers),
    add("Gender composition", values.genderComposition),
    add("Age group", values.ageGroup),
    add("Clothing style", values.clothing),
    add("Weather conditions", values.weather),
    add("Season", values.season),
    add("Time of day", values.timeOfDay),
    add("Mode of transport", values.transport),
    add("Local and cultural context", values.culturalContext),
    add("Camera framing", values.cameraFraming),
    add("Specific details to prioritise", values.specificDetails),

    "Capture an authentic travel experience that communicates exploration, discovery, local culture and human connection. The photograph should feel like a genuine moment from a traveller's journey rather than a staged tourism advertisement.",

    "Represent the destination accurately. Architecture, landscapes, vegetation, streets, local details, clothing and environmental elements must be believable and appropriate to the specified location. Avoid generic or geographically inaccurate surroundings.",

    "When people are visible, depict natural and believable travellers with realistic anatomy, proportions, skin texture and comfortable body language. Their clothing should suit the destination, activity and weather. Expressions and interactions should feel candid, spontaneous and unforced.",

    "Follow the selected camera framing. Create a thoughtful composition with a clear visual subject, natural depth, realistic perspective and a believable sense of scale. The environment should contribute to the travel story without distracting from its subject.",

    "Use natural, atmospheric lighting with realistic shadows, highlights and colour reproduction. Preserve authentic environmental textures, natural skin tones and realistic exposure. Avoid excessive processing or artificial colour grading.",

    "HOSTELLER BRAND DNA: The image should feel welcoming, youthful, spontaneous, adventurous and editorial. Prioritise genuine experiences, cultural discovery and human connection. Maintain a natural, approachable visual language.",

    "AVOID: CGI, 3D renders, illustrations, artificial-looking environments, generic stock photography, excessive HDR, oversaturation, aggressive colour grading, plastic-looking skin, unnatural faces, exaggerated poses, distorted anatomy, inaccurate architecture, geographically incorrect details, fake signage, watermarks, invented logos and generated typography.",

    "FINAL OUTPUT: A professional, photorealistic editorial travel photograph that feels like a genuine moment captured during an experience. Preserve the authenticity of the destination and the spontaneity of travel photography.",

    "Photo direction / image type: undecided. Keep the treatment neutral and documentary rather than imposing a fixed visual style.",
  ];

  return sections.filter(Boolean).join("\n\n");
}

export default function TravelBuilder({ onBack }) {
  const [values, setValues] = useState(initialValues);
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  const prompt = useMemo(
    () => buildTravelPrompt(values),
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

  const requiredComplete =
    values.destination.trim() &&
    values.destinationType &&
    values.travelActivity &&
    values.numberOfTravellers &&
    values.cameraFraming;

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

  const completedCount = [
    values.destination,
    values.destinationType,
    values.travelActivity,
    values.numberOfTravellers,
    values.genderComposition,
    values.ageGroup,
    values.clothing,
    values.weather,
    values.season,
    values.timeOfDay,
    values.transport,
    values.culturalContext,
    values.cameraFraming,
    values.specificDetails,
  ].filter(Boolean).length;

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
          <strong>Travel</strong>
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
              <Compass size={15} />
              PHOTOGRAPHY CATEGORY / 04
            </div>

            <h1>Travel photography</h1>

            <p>
              Capture the destination, the experience and the people
              who make every journey memorable. Your inputs will shape
              a consistent Hosteller-ready prompt.
            </p>
          </div>

          <div className="builder-heading-icon">
            <Compass size={27} />
          </div>
        </div>

        {/* FORM PROGRESS */}

        <div className="builder-progress">
          <div className="progress-copy">
            <span>FORM COMPLETION</span>
            <strong>{completedCount} / 14 fields</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${(completedCount / 14) * 100}%`,
              }}
            />
          </div>
        </div>

        <div className="builder-layout">

          {/* LEFT: FORM */}

          <div className="form-column">

            {/* SECTION 01 */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">01</span>

                <div>
                  <h2>Destination & experience</h2>
                  <p>
                    Define where the travel story takes place.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <TextField
                  label="Destination"
                  value={values.destination}
                  onChange={(v) =>
                    updateValue("destination", v)
                  }
                  placeholder="e.g. Udaipur, Spiti Valley"
                  required
                />

                <SelectField
                  label="Destination type"
                  value={values.destinationType}
                  options={options.destinationType}
                  onChange={(v) =>
                    updateValue("destinationType", v)
                  }
                  required
                />

                <SelectField
                  label="Travel activity"
                  value={values.travelActivity}
                  options={options.travelActivity}
                  onChange={(v) =>
                    updateValue("travelActivity", v)
                  }
                  required
                />

                <SelectField
                  label="Number of travellers"
                  value={values.numberOfTravellers}
                  options={options.numberOfTravellers}
                  onChange={(v) =>
                    updateValue("numberOfTravellers", v)
                  }
                  required
                />
              </div>
            </section>

            {/* SECTION 02 */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">02</span>

                <div>
                  <h2>People & appearance</h2>
                  <p>
                    Define the people and their appearance in the scene.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Gender composition"
                  value={values.genderComposition}
                  options={options.genderComposition}
                  onChange={(v) =>
                    updateValue("genderComposition", v)
                  }
                />

                <SelectField
                  label="Age group"
                  value={values.ageGroup}
                  options={options.ageGroup}
                  onChange={(v) =>
                    updateValue("ageGroup", v)
                  }
                />

                <SelectField
                  label="Clothing style"
                  value={values.clothing}
                  options={options.clothing}
                  onChange={(v) =>
                    updateValue("clothing", v)
                  }
                />
              </div>
            </section>

            {/* SECTION 03 */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">03</span>

                <div>
                  <h2>Weather & environment</h2>
                  <p>
                    Set the environmental conditions of the destination.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Weather"
                  value={values.weather}
                  options={options.weather}
                  onChange={(v) =>
                    updateValue("weather", v)
                  }
                />

                <SelectField
                  label="Season"
                  value={values.season}
                  options={options.season}
                  onChange={(v) =>
                    updateValue("season", v)
                  }
                />

                <SelectField
                  label="Time of day"
                  value={values.timeOfDay}
                  options={options.timeOfDay}
                  onChange={(v) =>
                    updateValue("timeOfDay", v)
                  }
                />

                <SelectField
                  label="Mode of transport"
                  value={values.transport}
                  options={options.transport}
                  onChange={(v) =>
                    updateValue("transport", v)
                  }
                />
              </div>
            </section>

            {/* SECTION 04 */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">04</span>

                <div>
                  <h2>Local context & camera</h2>
                  <p>
                    Add destination-specific details and guide the framing.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <TextField
                  label="Cultural context"
                  value={values.culturalContext}
                  onChange={(v) =>
                    updateValue("culturalContext", v)
                  }
                  placeholder="e.g. Local market, heritage street"
                  hint="Mention local elements that should be represented accurately."
                />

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
                  placeholder="e.g. Backpack, local food stalls, mountain trails, bicycles, road signs..."
                  multiline
                  hint="Mention exact objects, landmarks, activities or environmental details you want to show."
                />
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
                    <span>LIVE OUTPUT</span>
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
                  Preserve authentic destination-specific details.
                </li>
                <li>
                  Keep people, clothing and activities believable.
                </li>
                <li>
                  Avoid inaccurate architecture and landscapes.
                </li>
                <li>
                  Maintain natural, editorial travel photography.
                </li>
              </ul>
            </div>

            {/* PROMPT NOTE */}

            <div className="prompt-note">
              <Info size={15} />

              <p>
                This prompt is designed to be portable across AI image
                platforms. Results may vary between tools.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
