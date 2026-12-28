import React from 'react';
import { Pause, Play, RotateCcw, Wind, CircleDot, Sun, Waves, Sparkles, MoveRight } from 'lucide-react';
const MOTIONS = [
  { id:'still', name:'Still', detail:'No movement', icon:CircleDot },
  { id:'linear-sweep', name:'Linear sweep', detail:'Colour field sweeps across', icon:MoveRight },
  { id:'dispersed', name:'Dispersed', detail:'Diffused colour blooms and particles', icon:Sparkles },
  { id:'halftone', name:'Halftone drift', detail:'A moving halftone texture', icon:CircleDot },
  { id:'radial-pulse', name:'Radial pulse', detail:'An expanding light field', icon:Sun },
  { id:'liquid-flow', name:'Liquid flow', detail:'Overlapping colour fields flow', icon:Waves },
  { id:'grain-texture', name:'Grain & texture', detail:'Gradient drift with fine grain', icon:Wind },
];
export default function MotionStudio({ settings, onChange }) {
  const update = (patch) => onChange((current) => ({ ...current, ...patch }));
  return <section className="motion-studio">
    <div className="motion-studio-heading">
      <div><div className="eyebrow">03 / MOTION LANGUAGE</div><h2>Motion studio</h2><p>The gradient is animated by default. Choose a treatment and the Generator and Use Case previews update together; the Directory stays static.</p></div>
      <button className="motion-play-button" onClick={() => update({ playing: !settings.playing })} disabled={settings.style === 'still'}>
        {settings.playing ? <Pause size={14} /> : <Play size={14} />}{settings.playing ? 'Pause' : 'Play'}
      </button>
    </div>
    <div className="motion-options">
      {MOTIONS.map(({ id, name, detail, icon: Icon }) => <button key={id} className={`motion-option ${settings.style === id ? 'selected' : ''}`} onClick={() => update({ style:id, playing:id !== 'still' })}>
        <span className={`motion-option-icon motion-icon-${id}`}><Icon size={18} /></span>
        <span className="motion-option-copy"><strong>{name}</strong><small>{detail}</small></span>
      </button>)}
    </div>
    <div className="motion-controls">
      <label className="motion-control"><span><strong>Speed</strong><output>{settings.speed.toFixed(1)}×</output></span><input type="range" min="0.5" max="2" step="0.1" value={settings.speed} onChange={(event) => update({ speed:Number(event.target.value) })} /></label>
      <label className="motion-control"><span><strong>Intensity</strong><output>{settings.intensity}%</output></span><input type="range" min="10" max="100" step="5" value={settings.intensity} onChange={(event) => update({ intensity:Number(event.target.value) })} /></label>
      <label className="motion-control direction-control"><span><strong>Direction</strong></span><select value={settings.direction} onChange={(event) => update({ direction:event.target.value })}><option value="diagonal">Diagonal</option><option value="horizontal">Horizontal</option><option value="vertical">Vertical</option></select></label>
      <button className="motion-reset" onClick={() => onChange({ style:'linear-sweep', speed:0.85, intensity:75, direction:'diagonal', playing:true })}><RotateCcw size={13} /> Restart motion</button>
    </div>
    <p className="motion-footnote">Motion uses local CSS effects. Use-case previews inherit the selected treatment; Directory swatches remain still.</p>
  </section>;
}
