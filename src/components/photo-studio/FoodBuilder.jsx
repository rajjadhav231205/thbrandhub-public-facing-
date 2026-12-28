
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowCounterClockwise,
  Check,
  Copy,
  Eye,
  ForkKnife,
  Info,
  Sparkle,
} from "@phosphor-icons/react";

import "./InteriorBuilder.css";

const initialValues = {
  foodCategory: "",
  specificDish: "",
  foodPresentation: "",
  cameraAngle: "",
  surface: "",
  props: [],
  background: "",
  lighting: "",
  timeOfDay: "",
  peoplePresent: "",
  composition: "",
  specificDetails: "",
};

const options = {
  foodCategory: ["Indian", "Continental", "Snacks"],
  foodPresentation: ["Plated", "Bowl", "Takeaway"],
  cameraAngle: ["45°", "Overhead", "Eye-level"],
  surface: ["Wood", "Stone", "Marble"],
  props: ["Cutlery", "Napkin", "Glass"],
  background: ["Café", "Kitchen", "Outdoor"],
  lighting: ["Natural", "Warm", "Diffused"],
  timeOfDay: ["Breakfast", "Lunch", "Dinner"],
  peoplePresent: ["None", "Hands only", "Dining group"],
  composition: ["Close-up", "Hero shot", "Flat lay"],
};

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

function MultiSelectField({
  label,
  options,
  selected,
  onChange,
}) {
  const toggleOption = (option) => {
    onChange(
      selected.includes(option)
        ? selected.filter((item) => item !== option)
        : [...selected, option]
    );
  };

  return (
    <div className="interior-field">
      <span className="field-label">{label}</span>

      <div className="choice-chips">
        {options.map((option) => (
          <button
            type="button"
            key={option}
            className={`choice-chip ${
              selected.includes(option) ? "selected" : ""
            }`}
            onClick={() => toggleOption(option)}
          >
            {selected.includes(option) && (
              <Check size={12} weight="bold" />
            )}
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function buildFoodPrompt(values) {
  const details = [
    `Food category: ${values.foodCategory}`,
    `Specific dish: ${values.specificDish}`,
    values.foodPresentation &&
      `Food presentation: ${values.foodPresentation}`,
    `Camera angle: ${values.cameraAngle}`,
    values.surface && `Surface: ${values.surface}`,
    values.props.length &&
      `Props: ${values.props.join(", ")}`,
    values.background && `Background: ${values.background}`,
    `Lighting: ${values.lighting}`,
    values.timeOfDay && `Meal context: ${values.timeOfDay}`,
    values.peoplePresent &&
      `People present: ${values.peoplePresent}`,
    `Composition: ${values.composition}`,
    values.specificDetails &&
      `Specific details: ${values.specificDetails}`,
  ].filter(Boolean);

  return `Create a high-quality, photorealistic food photograph for The Hosteller, an Indian backpacker hostel brand.

FOOD SCENE
${details.join("\n")}

FOOD AND PRESENTATION
The specified dish must be the clear visual subject. Represent its ingredients, preparation, texture, colour and serving style accurately and appetisingly. Food should look freshly prepared, edible and naturally presented, with realistic proportions and believable details.

Respect the selected food category and exact dish. Do not replace the specified dish with a different recipe or introduce unrelated ingredients. Preserve authentic food characteristics and avoid exaggerated styling.

STYLING AND ENVIRONMENT
Follow the selected presentation style, surface, props and background. Supporting objects should feel naturally placed and relevant to the food experience. Keep the scene considered and uncluttered. Surfaces and materials must have realistic texture and reflections.

If people are included, follow the selected people-presence setting. Hands and diners should appear natural, with realistic anatomy and believable interaction. People must remain secondary to the food unless the composition calls for a wider dining experience.

CAMERA AND COMPOSITION
Use the selected camera angle and composition precisely. Maintain a clear visual hierarchy with the dish as the focal point. Create natural depth, thoughtful spacing and realistic perspective. Avoid awkward cropping or distracting objects.

LIGHTING AND PHOTOGRAPHIC QUALITY
Follow the selected lighting character. Use realistic highlights and shadows to reveal the food's texture, freshness and natural colour. Maintain accurate colour reproduction, realistic exposure and authentic material properties.

HOSTELLER BRAND DNA
The image should feel welcoming, youthful, warm, spontaneous and experience-driven. Communicate the pleasure of shared meals, café culture and food experiences associated with travel. Maintain a natural editorial photography style rather than a conventional commercial food advertisement.

AVOID
CGI, 3D renders, illustrations, artificial food textures, plastic-looking ingredients, oversaturated colours, excessive HDR, unrealistic shine, fake steam, exaggerated garnishes, distorted cutlery, floating objects, cluttered styling, unnatural hands, generic stock-photo aesthetics, watermarks, fake logos and generated typography.

FINAL OUTPUT
A professional, photorealistic editorial food photograph with appetising detail, natural styling and a clear composition. The result should feel like a genuine food experience captured at a welcoming travel café or hostel.

Photo direction: Keep the treatment natural and editorial. Do not impose an unapproved colour grade or artificial commercial styling.`;
}

export default function FoodBuilder({ onBack }) {
  const [values, setValues] = useState(initialValues);
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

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

  const prompt = useMemo(
    () => buildFoodPrompt(values),
    [values]
  );

  const completedCount = [
    values.foodCategory,
    values.specificDish,
    values.foodPresentation,
    values.cameraAngle,
    values.surface,
    values.props.length > 0,
    values.background,
    values.lighting,
    values.timeOfDay,
    values.peoplePresent,
    values.composition,
    values.specificDetails,
  ].filter(Boolean).length;

  const requiredComplete = Boolean(
    values.foodCategory &&
    values.specificDish.trim() &&
    values.cameraAngle &&
    values.lighting &&
    values.composition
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
          <strong>Food</strong>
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
              <ForkKnife size={15} />
              PHOTOGRAPHY CATEGORY / 05
            </div>

            <h1>Food photography</h1>

            <p>
              Create appetising, authentic food visuals for hostel cafés,
              shared dining experiences and local cuisine.
            </p>
          </div>

          <div className="builder-heading-icon">
            <ForkKnife size={27} />
          </div>
        </div>

        {/* PROGRESS */}

        <div className="builder-progress">
          <div className="progress-copy">
            <span>FORM COMPLETION</span>
            <strong>{completedCount} / 12 fields</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${(completedCount / 12) * 100}%`,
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
                  <h2>Food & dish</h2>
                  <p>
                    Define the cuisine and the exact food being photographed.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Food category"
                  value={values.foodCategory}
                  options={options.foodCategory}
                  onChange={(v) => updateValue("foodCategory", v)}
                  required
                />

                <TextField
                  label="Specific dish"
                  value={values.specificDish}
                  onChange={(v) => updateValue("specificDish", v)}
                  placeholder="e.g. Poha, pancakes, pasta"
                  required
                />

                <SelectField
                  label="Food presentation"
                  value={values.foodPresentation}
                  options={options.foodPresentation}
                  onChange={(v) => updateValue("foodPresentation", v)}
                />
              </div>
            </section>

            {/* SECTION 02 */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">02</span>

                <div>
                  <h2>Camera & composition</h2>
                  <p>
                    Choose how the dish should be photographed.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Camera angle"
                  value={values.cameraAngle}
                  options={options.cameraAngle}
                  onChange={(v) => updateValue("cameraAngle", v)}
                  required
                />

                <SelectField
                  label="Composition"
                  value={values.composition}
                  options={options.composition}
                  onChange={(v) => updateValue("composition", v)}
                  required
                />
              </div>
            </section>

            {/* SECTION 03 */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">03</span>

                <div>
                  <h2>Styling & environment</h2>
                  <p>
                    Set the serving surface, supporting props and scene.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <SelectField
                  label="Surface"
                  value={values.surface}
                  options={options.surface}
                  onChange={(v) => updateValue("surface", v)}
                />

                <SelectField
                  label="Background"
                  value={values.background}
                  options={options.background}
                  onChange={(v) => updateValue("background", v)}
                />

                <SelectField
                  label="Lighting"
                  value={values.lighting}
                  options={options.lighting}
                  onChange={(v) => updateValue("lighting", v)}
                  required
                />

                <SelectField
                  label="Time of day"
                  value={values.timeOfDay}
                  options={options.timeOfDay}
                  onChange={(v) => updateValue("timeOfDay", v)}
                />

                <SelectField
                  label="People present"
                  value={values.peoplePresent}
                  options={options.peoplePresent}
                  onChange={(v) => updateValue("peoplePresent", v)}
                />
              </div>

              <div className="form-grid single-column">
                <MultiSelectField
                  label="Props"
                  options={options.props}
                  selected={values.props}
                  onChange={(v) => updateValue("props", v)}
                />
              </div>
            </section>

            {/* SECTION 04 */}

            <section className="form-section">
              <div className="form-section-heading">
                <span className="section-index">04</span>

                <div>
                  <h2>Specific details</h2>
                  <p>
                    Add the finishing details that make the food scene unique.
                  </p>
                </div>
              </div>

              <div className="form-grid single-column">
                <TextField
                  label="Specific details"
                  value={values.specificDetails}
                  onChange={(v) => updateValue("specificDetails", v)}
                  placeholder="e.g. Steam rising from coffee, freshly cut herbs, visible layers..."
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

              {!requiredComplete && (
                <div className="prompt-validation">
                  Complete the five required fields to copy your prompt.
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
                <li>Keep the specified dish as the visual hero.</li>
                <li>Use realistic food textures and natural colours.</li>
                <li>Keep props relevant and styling uncluttered.</li>
                <li>Maintain authentic editorial food photography.</li>
              </ul>
            </div>

            {/* NOTE */}

            <div className="prompt-note">
              <Info size={15} />

              <p>
                The prompt follows the shared Hosteller photography DNA.
                Results may vary across AI image platforms.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
