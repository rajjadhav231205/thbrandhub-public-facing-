import React from 'react';
import { COLORS } from '../data/colors.js';
export default function Palette({ onChoose }) {
  return <section className="view palette-view">
    <div className="section-heading"><div><div className="eyebrow">03 / COLOUR SYSTEM</div><h1>Source palette</h1><p className="section-description">The six approved solid colours. Select any colour to start a gradient with it.</p></div></div>
    <div className="palette-grid">{COLORS.map((color)=><button className="palette-item" key={color.hex} onClick={()=>onChoose(color.hex)}><span className="palette-color" style={{background:color.hex}}/><span className="palette-meta"><strong>{color.name}</strong><small>{color.hex}</small><small>{color.role}</small></span></button>)}</div>
  </section>;
}
