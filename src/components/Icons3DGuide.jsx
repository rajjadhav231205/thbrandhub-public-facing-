import React, { useState } from 'react';
import { Chapter, Sample } from './IdentityGuides.jsx';
import { custom3D, categoryData } from '../data/iconData.js';
import './Icons3DGuide.css';

const icons = new Map(custom3D.map(item => [item.name, item]));
const chapters = ['Choosing a subject','Form and detail','Grid and scale','Perspective','Colour and finish','Studio lighting','Placement','Delivery'];
const families = [
  ['dormitory-bed','bunk-bed','private-bed','Count the sleeping places. A ladder distinguishes stacked bunks from a single dorm bed. Two pillows suggest a private double.'],
  ['travel-backpack','duffel-bag','suitcase','Match the journey. Shoulder straps suggest a day out, paired handles a short stay and wheels a longer trip.'],
  ['binoculars','telescope','camera','Separate looking from recording. Paired barrels suggest exploring and a tripod signals a fixed viewpoint.'],
  ['date-picker','booking-calendar','booking-confirmation','Use the cursor while choosing dates, the calendar for a scheduled stay and the checked document once the booking succeeds.'],
  ['traveller-character','traveller-duo','group-of-friends','Keep the same head and pack proportions. Change the number of travellers and stagger the group so each head reads clearly.'],
  ['monitor','desktop-computer','video-call-screen','A screen alone signals a display. Add a tower for a workstation or portraits for a meeting.'],
  ['photo-frame','image-gallery','photo-album','Show one print, a stack or a bound collection. Repeat the landscape inside each frame.'],
  ['shield-check','checkmark-badge','lock','Use a shield for protection, a tick for completion and a lock for restricted access. Always state the outcome in text.']
];

function Art({name,size,decorative=false}) {
  const item = icons.get(name);
  return <img loading="lazy" src={item.file} width={size} height={size} alt={decorative ? '' : item.label}/>;
}
function Options({label,values,value,change}) {
  return <div className="id-toggle" role="group" aria-label={label}>{values.map(v =>
    <button key={v} aria-pressed={v===value} onClick={()=>change(v)}>{v}</button>)}</div>;
}
function Section({index,tag,children,action}) {
  return <Chapter id={'studio-'+index} number={'0'+index+' / '+tag} title={chapters[index-1]} action={action}>{children}</Chapter>;
}
function Examples({rows}) {
  return <div className="id-row">{rows.map(([name,label,description])=>
    <Sample key={name} label={label} description={description}><Art name={name}/></Sample>)}</div>;
}
export default function Icons3DGuide(){
  const [category,setCategory]=useState('Stays');
  const [grid,setGrid]=useState('Show grid');
  const [size,setSize]=useState('96 px');
  const family=families[categoryData.findIndex(c=>c.label===category)];
  return <article className="view brand-guide-page studio-guide">
    <div className="brand-guide-header">
      <div className="brand-guide-heading">
        <div className="eyebrow">ICONOGRAPHY / 3D ASSETS</div>
        <h1>3D icon guidelines</h1>
        <p>A backpack for a packing list. A bell for check-in. Use one familiar object to bring a traveller’s next step into focus.</p>
      </div>
      <a className="guide-source-link" href="#icon-library-3d">Explore all {custom3D.length} icons ↗</a>
    </div>
    <div className="studio-cover">{['travel-backpack','camera','coffee-mug','room-key'].map(name=><Art key={name} name={name}/>)}</div>
    <nav aria-label="3D guide chapters">{chapters.map((title,i)=>
      <button key={title} onClick={()=>document.getElementById('studio-'+(i+1)).scrollIntoView()}><small>0{i+1}</small>{title} ↓</button>)}</nav>
    <Section index={1} tag="LIBRARY">
      <Options label="Compare categories" values={categoryData.map(c=>c.label)} value={category} change={setCategory}/>
      <div aria-live="polite">
        <p>{family[3]}</p>
        <div className="id-row">{family.slice(0,3).map(name=>
          <Sample key={name} label={icons.get(name).label} description={<a href={icons.get(name).file} download>Download PNG ↓</a>}><Art name={name}/></Sample>)}</div>
      </div>
    </Section>
    <Section index={2} tag="MODELLING">
      <Examples rows={[
        ['chat-bubble','Start with the silhouette','Read the tail first. A second cream layer and three inset dots give depth without adding a thick outer border.'],
        ['cash-notes','Build real thickness','Use thin, parallel notes. Wrap one cream band around the whole stack and keep the yellow stripe narrow.'],
        ['guitar','Keep identifying details','Save fine lines for the strings. Keep the bridge and tuning pegs visible, then leave the body free of decoration.']
      ]}/>
      <p>Block out the largest shape first. Add the parts a traveller would touch, then soften the edges just enough to catch light. Keep gaps open around handles and between legs. Compare a simple and a complex object together at 64 px before adding another seam.</p>
    </Section>
    <Section index={3} tag="CONSTRUCTION" action={<Options label="Construction overlay" values={['Show grid','Artwork only']} value={grid} change={setGrid}/>}>
      <div className="id-row">{[['booking-calendar',68.4,'Broad face'],['camera',75.9,'Compact body'],['pen',86.9,'Slender profile']].map(([name,span,title])=>
        <Sample key={name} label={title+' · '+span+'%'} description={icons.get(name).label}>
          <div className={grid==='Show grid'?'studio-grid':'studio-square'} style={{'--inset':(100-span)/2+'%'}}><Art name={name}/></div>
        </Sample>)}</div>
      <p>Start with a 768 × 768 transparent canvas. Each grid division represents 64 px. Centre the projected bounds on both axes. The dashed square marks the longest visible dimension as a share of the canvas.</p>
      <p>A calendar carries more visual weight than a pen at equal width. Let slender objects extend farther towards the edge. Keep that optical correction in the master and give every file the same square slot in a row.</p>
    </Section>
    <Section index={4} tag="CAMERA">
      <Examples rows={[
        ['travel-backpack','Three-quarter view','Begin about 23° off centre and 19° above horizontal. Show enough side depth to separate the pockets from the body.'],
        ['binoculars','Symmetrical view','Centre the camera and raise it to 38°. Duplicate one barrel along a common axis. Both lens openings should appear equal.'],
        ['desk-lamp','Low view','Lower the camera to about 4° to reveal the diffuser. Keep the stem thin and leave open space under the shade.']
      ]}/>
      <p>Use orthographic projection. Parallel rails stay parallel and repeated parts keep their size. Rotate the model to expose its defining feature. Apply a small camera roll only when it improves the silhouette. Never skew the exported image.</p>
    </Section>
    <Section index={5} tag="MATERIALS">
      <div className="studio-palette"><b>Ink</b><b>Cream</b><b>Yellow</b></div>
      <Examples rows={[
        ['suitcase','Ink · structure','Use satin black for the shell and graphite for the ridges. Keep highlights soft enough to see the grooves.'],
        ['bunk-bed','Cream · separation','Separate bedding from its frame with warm cream. Keep the linen matte and let the yellow ladder guide the eye.'],
        ['coffee-mug','Yellow · emphasis','Pick out the straw and rim. Let the body fade gently towards graphite at the foot. Keep the fade within the material.']
      ]}/>
      <p>Allocate colour by function. Ink should carry the silhouette, cream should separate adjacent parts and yellow should highlight one detail or a related set. Compare the accents across a row. If yellow attracts attention before the object reads, reduce its area.</p>
      <details><summary>Blender material settings</summary>
        <p>Enter these values in linear RGB on a Principled BSDF. Use 0.41 for Specular IOR Level. Keep the noise texture fine at scale 155 with bump strength 0.064 and distance 0.008.</p>
        <div className="studio-table"><table><thead><tr>{['Surface','Base RGB','Roughness','Metallic'].map(x=><th key={x}>{x}</th>)}</tr></thead>
          <tbody>{[['Ink','0.043 / 0.043 / 0.044',0.334,0.13],['Cream','0.889 / 0.831 / 0.712',0.38,0],['Yellow','1 / 0.718 / 0.002',0.267,0.13],['Anodised edge','0.081 / 0.079 / 0.078',0.247,0.68],['Lens','0.029 / 0.030 / 0.033',0.168,0.27]].map(row=><tr key={row[0]}>{row.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table></div>
        <p>For the Ink base, blend from 0.021 / 0.021 / 0.022 at the bottom to the listed value at the top. These are shader inputs. A lit pixel will vary with the surface angle.</p>
      </details>
    </Section>
    <Section index={6} tag="LIGHT AND SHADOW">
      <div className="id-row"><Sample label="Studio plan · top view" description="Aim each rectangular light at the centre of the model.">
        <svg viewBox="0 0 360 235" width="100%" role="img" aria-label="Key light in front left, fill front right, rim behind and thin strips on either side">
          {[[100,189,60,'Key'],[276,170,-55,'Fill'],[241,46,44,'Rim'],[76,95,78,'Strip'],[301,134,-76,'Strip']].map(([x,y,a,name])=>
            <g key={x}><path d={`M${x} ${y}L180 114`} stroke="#918f80" strokeDasharray="3 3"/><rect x={x-18} y={y-4} width="36" height="8" transform={`rotate(${a} ${x} ${y})`} fill="#ffe700" stroke="#181818"/><text x={x<180?x-24:x+24} textAnchor={x<180?'end':'start'} y={y+4} fontSize="11">{name}</text></g>)}
          <circle cx="180" cy="114" r="30" fill="#181818"/><text x="180" y="118" fontSize="11" textAnchor="middle" fill="white">Object</text><text x="180" y="220" textAnchor="middle" fontSize="11">Front</text>
        </svg>
      </Sample><Sample label="Reading the reflections" description="Look for a broad highlight on the dome, a fine edge on the rim and small shadows between the stacked rings."><Art name="reception-bell"/></Sample></div>
      <p>Start with a broad warm key above the front left. Add a cooler fill from the right at one third of the key power. A warm rear light separates dark contours. Two narrow strips define edges. For optical glass, use a reflected strip with diffuse output disabled.</p>
      <p>Keep the studio fixed across the collection. Scale light dimensions with the camera frame and power with its area. Render in Cycles using Khronos PBR Neutral, transparent film and denoising. Preserve contact shading between parts and leave the surrounding canvas clear.</p>
    </Section>
    <Section index={7} tag="APPLICATION" action={<Options label="Display size" values={['48 px','64 px','96 px','192 px']} value={size} change={setSize}/>}>
      <div className="studio-size">{['booking-confirmation','support-headset','guitar'].map(name=><Art name={name} key={name} size={parseInt(size)}/>)}</div>
      <p>Compare the silhouettes at the intended display size. Try 64–96 px for a labelled benefit and 192 px for a welcome message. At 48 px check the strings and microphone arm. For compact controls or inline actions, use the simpler Phosphor glyph.</p>
      <div className="id-row">
        <Sample tone="studio-good" label="Do · give the subject room" description="Keep the original proportions and a quiet background. Use a visible label for the booking state."><Art name="booking-confirmation" decorative/><strong>Booking confirmed</strong></Sample>
        <Sample tone="studio-bad" label="Avoid · changing the silhouette" description="A tight badge, stretched artwork and heavy shadow compete with the confirmation tick."><Art name="booking-confirmation" decorative/></Sample>
      </div>
      <p>When the adjacent text already describes the result, set <code>alt=""</code>. For a standalone image use a short description such as “Bunk bed with privacy curtains”. Always communicate status in words. The QR Code artwork is symbolic. Use a tested, scannable code for payments.</p>
    </Section>
    <Section index={8} tag="HANDOFF">
      <ol>
        <li><strong>Compare the family.</strong> Check against the backpack, camera and pen on a light surface. Inspect repeated parts and look for floating edges at full size.</li>
        <li><strong>Inspect the export.</strong> Keep the square alpha channel intact. Check cream edges on both light and dark backgrounds. Remove any baked backdrop or halo.</li>
        <li><strong>Use the master.</strong> Download the transparent 768 px PNG from the library. For a 2× display, keep placement at or below 384 CSS pixels. Preserve the filename and category.</li>
      </ol>
      <a href="#icon-library-3d" className="studio-link">Open 3D Assets ↗</a>
    </Section>
  </article>;
}
