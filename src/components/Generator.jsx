import React from 'react';
import { Copy, Download, Plus, RotateCcw, Upload, X } from 'lucide-react';
import { COLORS, QUICK_COMBINATIONS } from '../data/colors.js';
import MotionStudio from './MotionStudio.jsx';
import MotionLayer from './MotionLayer.jsx';
import ApplicationUseCases from './ApplicationUseCases.jsx';

const DIRECTIONS = [
  { label: 'Diagonal ↘', value: 135 },
  { label: 'Left to right →', value: 90 },
  { label: 'Top to bottom ↓', value: 180 },
  { label: 'Bottom-left to top-right ↗', value: 45 },
  { label: 'Bottom-right to top-left ↖', value: 315 },
  { label: 'Bottom to top ↑', value: 0 },
];

export default function Generator({
  colors, setColors, gradientType, setGradientType, angle, setAngle, origin, setOrigin,
  headline, setHeadline, description, setDescription, cta, setCta, textTone, setTextTone,
  gradientCSS, textColor, onReset, onCopy, onExport, motion, setMotion, photo, setPhoto,
}) {
  const handleStopChange = (index, hex) => setColors((current) => current.map((color, i) => i === index ? hex : color));

  const addStop = () => {
    if (colors.length >= 4) return;
    const available = COLORS.find((color) => !colors.includes(color.hex));
    setColors((current) => [...current, available?.hex || COLORS[0].hex]);
  };

  const removeStop = (index) => {
    if (colors.length <= 2) return;
    setColors((current) => current.filter((_, i) => i !== index));
  };

  const applyPreset = (preset) => {
    setColors([...preset.colors]);
    setGradientType('linear');
    setAngle(135);
  };

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      window.alert('Please choose an image file.');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      window.alert('Please choose an image under 8 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const useCaseProps = { gradientCSS, colors, textColor, headline, description, cta, photo, motion };

  return (
    <section className="view generator-view">
      <div className="section-heading">
        <div>
          <div className="eyebrow">01 / GRADIENT BUILDER</div>
          <h1>Gradient generator</h1>
          <p className="section-description">Choose your colours, customise the look and see your brand come to life.</p>
        </div>
      </div>

      <div className="generator-layout">
        <div className="preview-area">
          <div className="preview-heading">
            <h2>Live brand preview</h2>
            <span>UPDATES AUTOMATICALLY</span>
          </div>

          <div
            className={`brand-preview motion-host motion-${motion.style}`}
            style={{
              background: gradientCSS,
              color: textColor,
              '--motion-duration': `${Math.max(1.6, 8 / motion.speed)}s`,
              '--motion-opacity': motion.intensity / 100,
              '--motion-a': colors[0],
              '--motion-b': colors[colors.length - 1],
              '--motion-angle': motion.direction === 'vertical' ? '180deg' : motion.direction === 'horizontal' ? '90deg' : '135deg',
            }}
          >
            <MotionLayer settings={motion} colors={colors} gradientCSS={gradientCSS} />
            <div className="preview-logo-wrap">
              <img src={textColor === '#FAFAEF' ? '/hosteller-logo-cream.png' : '/hosteller-logo.png'} alt="The Hosteller" className="preview-logo" />
            </div>
            <div className="preview-copy">
              <span className="preview-eyebrow">STAYS / EXPERIENCES / PEOPLE</span>
              <h2>{headline || 'Your headline goes here.'}</h2>
              <p>{description || 'Your supporting text goes here.'}</p>
              <span className="preview-cta">{cta || 'EXPLORE STAYS'} <span>↗</span></span>
            </div>
            <div className="preview-footer">
              <span>FIND YOUR PEOPLE / THE HOSTELLER</span>
              <span>↗</span>
            </div>
          </div>

          <div className="preview-actions">
            <span>Your changes appear here instantly.</span>
            <div className="preview-buttons">
              <button className="outline-btn" onClick={onCopy}><Copy size={13} /> COPY CSS</button>
              <button className="outline-btn" onClick={onExport}><Download size={13} /> DOWNLOAD CSS</button>
            </div>
          </div>

          <details className="css-details">
            <summary>View CSS code</summary>
            <pre>{`background: ${gradientCSS};\ncolor: ${textColor};`}</pre>
          </details>
        </div>

        <aside className="builder-panel">
          <div className="panel-intro">
            <h2>Customise your gradient</h2>
            <p>Start with your colours. The preview updates as you make changes.</p>
          </div>

          <div className="step">
            <div className="step-heading"><span className="step-number">1</span><h3>Choose your colours</h3></div>
            <p className="step-note">Pick two colours to start. Add more if needed.</p>
            <div className="stops-list">
              {colors.map((hex, index) => (
                <div className="stop-row" key={`${index}-${hex}`}>
                  <span className="stop-color" style={{ background: hex }} />
                  <select value={hex} onChange={(event) => handleStopChange(index, event.target.value)} aria-label={`Colour stop ${index + 1}`}>
                    {COLORS.map((color) => <option key={color.hex} value={color.hex}>{color.name} · {color.hex}</option>)}
                  </select>
                  <button className="remove-stop" onClick={() => removeStop(index)} disabled={colors.length <= 2} aria-label="Remove colour">×</button>
                </div>
              ))}
            </div>
            <button className="add-stop" onClick={addStop} disabled={colors.length >= 4}><Plus size={13} /> Add another colour</button>
          </div>

          <div className="step">
            <div className="step-heading"><span className="step-number">2</span><h3>Choose your gradient style</h3></div>
            <div className="segmented">
              <button className={gradientType === 'linear' ? 'active' : ''} onClick={() => setGradientType('linear')}>Linear</button>
              <button className={gradientType === 'radial' ? 'active' : ''} onClick={() => setGradientType('radial')}>Radial</button>
            </div>
            {gradientType === 'linear' ? (
              <div className="direction-field">
                <label htmlFor="direction">DIRECTION</label>
                <select id="direction" className="simple-select" value={angle} onChange={(event) => setAngle(Number(event.target.value))}>
                  {DIRECTIONS.map((direction) => <option key={direction.value} value={direction.value}>{direction.label}</option>)}
                </select>
              </div>
            ) : (
              <div className="direction-field">
                <label htmlFor="origin">GRADIENT ORIGIN</label>
                <select id="origin" className="simple-select" value={origin} onChange={(event) => setOrigin(event.target.value)}>
                  {['center', 'top left', 'top right', 'bottom left', 'bottom right'].map((value) => <option key={value} value={value}>{value.replace(/\b\w/g, (c) => c.toUpperCase())}</option>)}
                </select>
              </div>
            )}
          </div>

          <div className="step">
            <div className="step-heading"><span className="step-number">3</span><h3>Edit preview content</h3></div>
            <div className="input-field">
              <label htmlFor="headline">Headline</label>
              <input id="headline" value={headline} maxLength={65} onChange={(event) => setHeadline(event.target.value)} placeholder="Write a headline..." />
            </div>
            <div className="input-field">
              <label htmlFor="description">Supporting text</label>
              <textarea id="description" value={description} maxLength={150} onChange={(event) => setDescription(event.target.value)} placeholder="Add supporting text..." />
            </div>
            <div className="input-field">
              <label htmlFor="cta">Button text</label>
              <input id="cta" value={cta} maxLength={30} onChange={(event) => setCta(event.target.value)} placeholder="Button label..." />
            </div>
            <div className="input-field">
              <label htmlFor="textTone">Text colour</label>
              <select id="textTone" className="simple-select" value={textTone} onChange={(event) => setTextTone(event.target.value)}>
                <option value="auto">Automatic</option>
                <option value="dark">Ink</option>
                <option value="light">Cream</option>
              </select>
            </div>
          </div>

          <div className="step">
            <div className="step-heading"><span className="step-number">4</span><h3>Optional destination photo</h3></div>
            <label className="photo-upload">
              <Upload size={15} />
              <span>{photo ? 'Replace destination photo' : 'Upload a property or destination photo'}</span>
              <input type="file" accept="image/*" onChange={handlePhoto} />
            </label>
            {photo && <button className="remove-photo" onClick={() => setPhoto(null)}><X size={12} /> Remove photo</button>}
            <p className="step-note photo-note">Used in photo-led use-case previews. Kept in this browser session only.</p>
          </div>

          <div className="step">
            <div className="step-heading"><span className="step-number star">★</span><h3>Starting combinations</h3></div>
            <div className="quick-list">
              {QUICK_COMBINATIONS.map((preset) => (
                <button className="quick-item" key={preset.name} onClick={() => applyPreset(preset)}>
                  <span className="quick-swatch" style={{ background: `linear-gradient(90deg, ${preset.colors.join(', ')})` }} />
                  {preset.name}<span className="quick-arrow">↗</span>
                </button>
              ))}
            </div>
          </div>

          <div className="step reset-row">
            <button className="outline-btn" onClick={onReset}><RotateCcw size={13} /> Reset to default</button>
          </div>
        </aside>
      </div>

      <MotionStudio settings={motion} onChange={setMotion} />
      <ApplicationUseCases {...useCaseProps} />
    </section>
  );
}
