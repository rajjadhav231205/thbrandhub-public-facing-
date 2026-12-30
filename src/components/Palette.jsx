import React, { useState } from 'react';
import { COLORS } from '../data/colors.js';
import { Guide, Topic, Pair } from './Guidebook.jsx';

const channels = hex => hex.slice(1).match(/../g).map(v=>parseInt(v,16));
function luminance(hex) {
  return channels(hex).reduce((sum,n,i)=>{
    const v=n/255;
    return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  },0);
}
function contrast(a,b) {
  const x=luminance(a), y=luminance(b);
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
const css = ':root {\n'+COLORS.map(c=>'  --'+c.name.toLowerCase().replace(' ','-')+': '+c.hex+';').join('\n')+'\n}';
function Contrast() {
  const [fg,setFg]=useState(1), [bg,setBg]=useState(2);
  const color=COLORS[fg].hex, background=COLORS[bg].hex;
  const ratio=contrast(color,background);
  return <>
    <div className="book-tools">{[['Text',fg,setFg],['Background',bg,setBg]].map(([name,value,set])=>
      <label key={name}>{name}<select value={value} onChange={e=>set(+e.target.value)}>{COLORS.map((c,i)=><option key={c.hex} value={i}>{c.name}</option>)}</select></label>)}</div>
    <div className="proof" style={{background,color}}>Find your next stay</div>
    <p aria-live="polite"><b>{ratio.toFixed(2)}:1</b> · {ratio>=4.5?'Passes for normal and large text':ratio>=3?'Large text only':'Insufficient contrast for text'}</p>
    <p>For <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">WCAG AA</a>, aim for at least 4.5:1 for normal text and 3:1 for large text (24 px regular or about 19 px bold). Test the lightest and darkest areas under each line on a gradient. Give booking states a label as well as a colour.</p>
  </>;
}
export default function Palette({ onChoose,onNavigate }) {
  const [format,setFormat]=useState('HEX');
  const [status,setStatus]=useState('');
  return <Guide category="IDENTITY" title="Colour" intro="Yellow draws attention to one thing at a time. Cream gives the page room to breathe. Ink carries the words, from a hostel name to the price of a bed." next={['typeface','Typeface']} onNavigate={onNavigate}>
    <Topic title="Core colours">
      <div className="core-art"><img src="/hosteller-wordmark.svg" alt="The Hosteller"/><img src="/hosteller-backpackers-cream.svg" alt="Backpackers"/></div>
      <div className="colour-strip">{[1,4,5,0,3,2].map(i=><div key={i} title={COLORS[i].name} style={{background:COLORS[i].hex}}/>)}</div>
      <p>Start with Ink on Cream for reading. Reverse to Cream on Ink for a cover or a dark scene. Use Ink on Yellow to mark a decision such as choosing a room.</p>
    </Topic>
    <Topic title="Specifications">
      <p>Copy a value for handoff or find gradients that use it. These are screen values. For print, check a proof on the final stock.</p>
      <div className="book-tools">{['HEX','RGB'].map(f=><button key={f} aria-pressed={format===f} onClick={()=>setFormat(f)}>{f}</button>)}
        {[['CSS',css],['JSON',JSON.stringify(COLORS,null,2)]].map(([ext,data])=><a key={ext} download={'hosteller.'+ext.toLowerCase()} href={'data:text/plain;charset=utf-8,'+encodeURIComponent(data)}>↓ {ext}</a>)}
      </div>
      <div className="swatches">{COLORS.map(({hex,name,role})=>{
        const value=format==='HEX'?hex:'rgb('+channels(hex).join(', ')+')';
        return <div key={hex} style={{background:hex,color:contrast(hex,'#181818')>=4.5?'#181818':'#FAFAEF'}}>
          <b>{name}</b><span>{role}</span>
          <button onClick={async()=>{try{await navigator.clipboard.writeText(value);setStatus('Copied '+value)}catch{setStatus('Select and copy '+value)}}}>{value} · Copy</button>
          <button onClick={()=>onChoose(hex)}>View gradients ↗</button>
        </div>
      })}</div><output role="status">{status}</output>
    </Topic>
    <Topic title="Colour families">
      <p>Build outward from a readable pair. Soft tint groups supporting details, Secondary carries captions on Cream and Hairline separates rows. Keep Hairline out of small text and essential control outlines.</p>
      <div className="book-grid">{[['Editorial',0,1,4,5],['Booking',0,3,1,2],['Campaign',1,0,2]].map(([label,...ids])=><figure key={label}><div className="family">{ids.map(i=><span key={i} style={{background:COLORS[i].hex}}/>)}</div><figcaption>{label} · {ids.map(i=>COLORS[i].name).join(' / ')}</figcaption></figure>)}</div>
    </Topic>
    <Topic title="Gradients">
      <p>Use adjacent warm colours behind editorial copy. For a darker scene, keep Cream text on the Ink end. A transition from Ink to Yellow crosses both light and dark values, so keep text clear of the transition.</p>
      <div className="book-grid">{[[0,3],[3,2],[1,4]].map(([a,b])=><figure key={a}><div className="blend" style={{background:'linear-gradient(100deg,'+COLORS[a].hex+','+COLORS[b].hex+')'}}/><figcaption>{COLORS[a].name} → {COLORS[b].name}</figcaption></figure>)}</div>
      <button onClick={()=>onNavigate('directory')}>Explore all 30 gradients →</button>
    </Topic>
    <Topic title="Colour in the interface">
      <div className="booking"><small>THE HOSTELLER</small><strong>Choose your stay</strong><div>Shared dorm <span>6 beds</span></div><div>Private room <span>2 guests</span></div><b>Check availability →</b></div>
      <p>Use one Yellow action. Keep the choices neutral so their labels are easy to compare. In dark mode, retain Ink lettering on the Yellow action.</p>
    </Topic>
    <Topic title="Accessibility">
      <Contrast/>
      <Pair good={<span style={{color:'#181818'}}>Rooms available</span>} bad={<span style={{color:'#fafaef'}}>Rooms available</span>} yellow/>
    </Topic>
  </Guide>;
}
