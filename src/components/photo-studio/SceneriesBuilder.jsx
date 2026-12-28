
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowCounterClockwise,
  Check,
  Copy,
  Eye,
  Info,
  Mountains,
  Sparkle,
} from "@phosphor-icons/react";

import "./InteriorBuilder.css";

const initialValues = {
  destination: "",
  landscapeType: "",
  exactLocation: "",
  season: "",
  weather: "",
  skyCondition: "",
  timeOfDay: "",
  waterCondition: "",
  vegetation: "",
  humanPresence: "",
  activity: "",
  cameraPerspective: "",
  atmosphere: "",
  specificDetails: "",
};

const options = {
  landscapeType: [
    "Lake",
    "Mountain",
    "Beach",
    "Forest",
    "Cityscape",
  ],
  season: [
    "Summer",
    "Winter",
    "Monsoon",
  ],
  weather: [
    "Sunny",
    "Cloudy",
    "Foggy",
    "Rainy",
  ],
  skyCondition: [
    "Clear",
    "Overcast",
    "Dramatic clouds",
  ],
  timeOfDay: [
    "Sunrise",
    "Noon",
    "Golden hour",
    "Sunset",
  ],
  waterCondition: [
    "Still",
    "Flowing",
    "Waves",
    "Not applicable",
  ],
  vegetation: [
    "Dense",
    "Sparse",
    "Tropical",
    "Dry",
  ],
  humanPresence: [
    "None",
    "Solo",
    "Couple",
    "Group",
  ],
  activity: [
    "Walking",
    "Boating",
    "Sightseeing",
  ],
  cameraPerspective: [
    "Wide landscape",
    "Elevated",
    "Ground-level",
  ],
  atmosphere: [
    "Serene",
    "Dramatic",
    "Lively",
    "Peaceful",
  ],
};

const waterLandscapeTypes = [
  "Lake",
  "Beach",
];

function SelectField({
  label,
  value,
  options,
  onChange,
  required = false,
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
          rows={4}
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
      )}
    </label>
  );
}

function buildSceneryPrompt(values) {
  const details = [
    `Hosteller / destination connection: ${values.destination}`,
    `Landscape type: ${values.landscapeType}`,
    values.exactLocation &&
      `Exact location: ${values.exactLocation}`,
    values.season && `Season: ${values.season}`,
    `Weather: ${values.weather}`,
    values.skyCondition &&
      `Sky condition: ${values.skyCondition}`,
    `Time of day: ${values.timeOfDay}`,
    values.waterCondition &&
      `Water condition: ${values.waterCondition}`,
    values.vegetation &&
      `Vegetation: ${values.vegetation}`,
    `Human presence: ${values.humanPresence}`,
    values.humanPresence !== "None" &&
      values.activity &&
      `Activity: ${values.activity}`,
    `Camera perspective: ${values.cameraPerspective}`,
    values.atmosphere &&
      `Atmosphere: ${values.atmosphere}`,
    values.specificDetails &&
      `Specific details: ${values.specificDetails}`,
  ].filter(Boolean);

  return `Create a high-quality, photorealistic scenery photograph for The Hosteller, an Indian backpacker hostel brand.

SCENE DETAILS
${details.join("\n")}

LOCATION AND GEOGRAPHICAL ACCURACY
Create a scenery photograph connected to the specified Hosteller property or destination. Preserve the real character, scale and geography of the location. The landscape, terrain, vegetation, architecture and environmental elements must be geographically plausible.

If an exact location or landmark is specified, represent it accurately. Do not invent landmarks, alter recognisable natural features or introduce buildings and geographical elements that do not belong to the location.

LANDSCAPE AND ENVIRONMENT
Follow the selected landscape type, season, weather and vegetation. Show realistic terrain, natural formations, environmental textures and depth. Weather conditions should feel physically believable and consistent with the selected season and location.

Represent the selected sky condition accurately. Clouds, fog, sunlight, rain and atmospheric effects should interact naturally with the landscape.

For water-based scenes, follow the selected water condition. Water should have realistic reflections, transparency, movement and surface texture. Ensure the water behaviour is appropriate to the selected landscape and weather.

COMPOSITION AND PERSPECTIVE
Follow the selected camera perspective. Create a thoughtful landscape composition with natural depth, believable scale and a clear visual hierarchy.

Use foreground, middle ground and background elements where appropriate. Maintain realistic horizons, perspective and proportions. The scenery should remain the primary subject.

HUMAN PRESENCE
Follow the selected human-presence setting precisely. If no people are selected, do not add people. If people are included, represent them naturally and at a believable scale relative to the landscape.

Include the selected activity only when people are present. Human figures should complement the landscape without becoming an unintended focal point. Avoid exaggerated poses and artificial-looking silhouettes.

ATMOSPHERE AND LIGHTING
Communicate the selected atmosphere through realistic environmental conditions, natural lighting and composition. Use believable shadows, highlights, atmospheric depth and colour reproduction.

The final image should feel immersive and location-led, capturing the sense of being present in the landscape rather than creating a fantasy environment.

HOSTELLER BRAND DNA
The visual language should feel authentic, youthful, welcoming, spontaneous and experience-driven. Communicate exploration, discovery and the atmosphere of places that travellers visit while staying with The Hosteller.

Maintain natural-looking photographic realism, authentic textures, balanced exposure, realistic colour reproduction and professional editorial travel photography quality.

AVOID
CGI, 3D renders, illustrations, artificial-looking environments, generic stock-photo aesthetics, fantasy landscapes, exaggerated mountains, fabricated landmarks, geographically inaccurate terrain, unrealistic vegetation, impossible water reflections, artificial skies, excessive HDR, oversaturation, aggressive colour grading, distorted architecture, unnecessary props, watermarks, fake signage, logos and generated typography.

FINAL OUTPUT
A professional, photorealistic editorial landscape photograph that preserves the real identity and geographical character of the specified destination. The result should feel like an authentic travel photograph captured in the actual location.

Photo direction / image type: Keep the treatment neutral and location-led until an approved Hosteller photography direction is defined.`;
}

export default function SceneriesBuilder({ onBack }) {
  const [values, setValues] = useState(initialValues);
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  const updateValue = (key, value) => {
    setValues((current) => {
      const updated = {
        ...current,
        [key]: value,
      };

      // Clear water condition when the scene is not water-based.
      if (
        key === "landscapeType" &&
        !waterLandscapeTypes.includes(value)
      ) {
        updated.waterCondition = "";
      }

      // Clear activity when no people are present.
      if (key === "humanPresence" && value === "None") {
        updated.activity = "";
      }

      return updated;
    });

    setCopied(false);
  };

  const resetForm = () => {
    setValues(initialValues);
    setCopied(false);
    setShowPreview(true);
  };

  const prompt = useMemo(
    () => buildSceneryPrompt(values),
    [values]
  );

  const completedCount = [
    values.destination,
    values.landscapeType,
    values.exactLocation,
    values.season,
    values.weather,
    values.skyCondition,
    values.timeOfDay,
    values.waterCondition,
    values.vegetation,
    values.humanPresence,
    values.activity,
    values.cameraPerspective,
    values.atmosphere,
    values.specificDetails,
  ].filter(Boolean).length;

  const requiredComplete = Boolean(
    values.destination.trim() &&
    values.landscapeType &&
    values.weather &&
    values.timeOfDay &&
    values.humanPresence &&
    values.cameraPerspective
  );

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      alert("Clipboard access failed. Please copy the prompt manually.");
    }
  };

  const showWaterCondition = waterLandscapeTypes.includes(
    values.landscapeType
  );

  const showActivity =
    values.humanPresence !== "" &&
    values.humanPresence !== "None";

  return (
    <div className="interior-builder">

      {/* TOP NAVIGATION */}

      <header className="builder-topbar">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={17} />
          Back to categories
        </button>

        <div className="builder-breadcrumb">
          Workspace <span>/</span> Photography <span>/</span>{" "}
          <strong>Sceneries</strong>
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
              <Mountains size={15} />
              PHOTOGRAPHY CATEGORY / 06
            </div>

            <h1>Sceneries & landscapes</h1>

            <p>
              Capture the atmosphere, geography and natural beauty of
              destinations connected to The Hosteller.
            </p>
          </div>

          <div className="builder-heading-icon">
            <Mountains size={27} />
          </div>
        </div>

        {/* PROGRESS */}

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
                  <h2>Destination & landscape</h2>
                  <p>
                    Define the geographical location and landscape.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <TextField
                  label="Destination"
                  value={values.destination}
                  onChange={(v) => updateValue("destination", v)}
                  placeholder="e.g. Udaipur, Rajasthan"
                  required
                />

                <SelectField
                  label="Landscape type"
                  value={values.landscapeType}
                  options={options.landscapeType}
                  onChange={(v) => updateValue("landscapeType", v)}
                  required
                />

                <TextField
                  label="Exact location"
                  value={values.exactLocation}
                  onChange={(v) => updateValue("exactLocation", v)}
                  placeholder="e.g. Lake Pichola"
                />
              </div>
            </section>

            {/* SECTION 02 */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">02</span>

                <div>
                  <h2>Weather & atmosphere</h2>
                  <p>
                    Define the environmental and seasonal conditions.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Season"
                  value={values.season}
                  options={options.season}
                  onChange={(v) => updateValue("season", v)}
                />

                <SelectField
                  label="Weather"
                  value={values.weather}
                  options={options.weather}
                  onChange={(v) => updateValue("weather", v)}
                  required
                />

                <SelectField
                  label="Sky condition"
                  value={values.skyCondition}
                  options={options.skyCondition}
                  onChange={(v) => updateValue("skyCondition", v)}
                />

                <SelectField
                  label="Time of day"
                  value={values.timeOfDay}
                  options={options.timeOfDay}
                  onChange={(v) => updateValue("timeOfDay", v)}
                  required
                />

                <SelectField
                  label="Vegetation"
                  value={values.vegetation}
                  options={options.vegetation}
                  onChange={(v) => updateValue("vegetation", v)}
                />

                <SelectField
                  label="Atmosphere"
                  value={values.atmosphere}
                  options={options.atmosphere}
                  onChange={(v) => updateValue("atmosphere", v)}
                />
              </div>

              {showWaterCondition && (
                <div className="conditional-panel">
                  <div className="conditional-copy">
                    <strong>Water conditions</strong>
                    <span>
                      Select the appearance and movement of the water.
                    </span>
                  </div>

                  <SelectField
                    label="Water condition"
                    value={values.waterCondition}
                    options={options.waterCondition}
                    onChange={(v) =>
                      updateValue("waterCondition", v)
                    }
                  />
                </div>
              )}
            </section>

            {/* SECTION 03 */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">03</span>

                <div>
                  <h2>People & activity</h2>
                  <p>
                    Decide whether travellers or people should appear.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Human presence"
                  value={values.humanPresence}
                  options={options.humanPresence}
                  onChange={(v) =>
                    updateValue("humanPresence", v)
                  }
                  required
                />
              </div>

              {showActivity && (
                <div className="conditional-panel">
                  <div className="conditional-copy">
                    <strong>Human activity</strong>
                    <span>
                      What should people be doing in the scene?
                    </span>
                  </div>

                  <SelectField
                    label="Activity"
                    value={values.activity}
                    options={options.activity}
                    onChange={(v) => updateValue("activity", v)}
                  />
                </div>
              )}
            </section>

            {/* SECTION 04 */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">04</span>

                <div>
                  <h2>Camera & composition</h2>
                  <p>
                    Set the viewpoint and key elements of the landscape.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Camera perspective"
                  value={values.cameraPerspective}
                  options={options.cameraPerspective}
                  onChange={(v) =>
                    updateValue("cameraPerspective", v)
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
                  placeholder="e.g. Reflections of palaces on the lake, mountain trail in foreground..."
                  multiline
                />
              </div>
            </section>

            {/* FORM FOOTER */}

            <div className="form-footer">
              <button className="reset-button" onClick={resetForm}>
                <ArrowCounterClockwise size={15} />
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
                  Complete the six required fields to copy your prompt.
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
                <li>Preserve real geographical identity and scale.</li>
                <li>Keep weather and terrain physically believable.</li>
                <li>Avoid fabricated landmarks and natural features.</li>
                <li>Maintain authentic editorial landscape photography.</li>
              </ul>
            </div>

            {/* PROMPT NOTE */}

            <div className="prompt-note">
              <Info size={15} />

              <p>
                The prompt uses the shared Hosteller photography DNA.
                Actual colour grading and photography direction should
                be validated against approved reference images.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
