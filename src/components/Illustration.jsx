import React, { useState } from 'react';
import { Guide, Topic } from './Guidebook.jsx';
import { motifs } from '../data/patterns.js';
import './Illustration.css';

const scenes='/illustration/travellers.svg';
const studies='/illustration/gestures.svg';

// Windows into the two 1536 × 1024 plates. All overlays use the original drawing coordinates.
const frames={
  climb:[30,7,460,498,'A backpacker steps onto a yellow bend'],
  chai:[490,10,516,496,'Two travellers raise cups of chai on a yellow capsule'],
  ride:[1010,6,516,500,'A cyclist follows a winding yellow ribbon'],
  wave:[20,510,430,500,'A traveller holds a backpack strap and waves'],
  dance:[460,505,520,508,'Two friends dancing on a shared baseline'],
  roll:[1010,505,500,506,'A wheelchair user moves through a yellow arch'],
  curious:[40,0,465,480,'Raised brows and a small round mouth',studies],
  laugh:[533,0,465,480,'The head tilts back in laughter',studies],
  rest:[1040,0,465,480,'Closed eyes and a soft smile',studies],
  load:[0,494,480,524,'A backpacker bends both knees to spring up',studies],
  leap:[488,494,510,524,'The traveller jumps with arms spread',studies],
  land:[1040,494,480,524,'The traveller lands and reaches forward',studies],
  pack:[110,139,165,137,'The uneven outside contour of a backpack'],
  hands:[662,170,182,151,'Two cups, fingertips and loose curls of steam'],
  hair:[1107,47,196,163,'A ponytail flows behind a moving cyclist'],
};

function Drawing({name,children,fade=false}) {
  const [x,y,w,h,alt,file=scenes]=frames[name];
  return <svg className="th-drawing" role="img" aria-label={alt} viewBox={[x,y,w,h].join(' ')}>
    <use href={file+"#art"} opacity={fade ? .18 : 1}/>
    {children}
  </svg>;
}

function FramedDrawing(props) {
  return <div className="th-frame"><Drawing {...props}/></div>;
}

function Strip({items}) {
  return <div className="th-strip">{items.map(([name,label,body])=>
    <figure key={name}><FramedDrawing name={name}/><figcaption><strong>{label}</strong>{body}</figcaption></figure>)}</div>;
}

function Switch({options,index,set}) {
  return <div className="book-tools">{options.map((title,i)=><button key={title} aria-pressed={index===i} onClick={()=>set(i)}>{title}</button>)}</div>;
}

const examples=[
  ['climb','Shared route','A change in height','Rotate the turn to make a step. Let the heel overlap the top edge so the traveller has somewhere to land.'],
  ['chai','Horizontal capsule','A shared seat','Extend the capsule beneath both people. Keep the hands and steam in the open space between their faces.'],
  ['ride','Detour','A winding road','Carry the bend from the back wheel towards the space ahead. Keep the path behind the spokes.'],
  ['dance','Encounter','Two people meeting','Echo the two dancers with a pair of circles. Leave space between the accents and their raised hands.'],
  ['roll','Open arch','A threshold','Frame the arrival with the arch. Let the wheel cross the base so the doorway feels deep.']
];
function MotifStudy({onNavigate}) {
  const [index,set]=useState(0);
  const [name,motif,title,body]=examples[index];
  const shape=motifs.find(m=>m.name===motif);
  return <>
    <p>Pick a shape for the job it does in the scene. These studies adapt the scale and orientation of the pattern motifs to the gesture.</p>
    <Switch options={examples.map(row=>row[1])} index={index} set={set}/>
    <div className="th-motif">
      <div><img alt={motif} src={'data:image/svg+xml,'+encodeURIComponent(shape.svg.replaceAll('#181818','#FFE700'))}/><small>0{index+1} / {motif}</small></div>
      <Drawing name={name}/>
      <div aria-live="polite"><strong>{title}</strong><p>{body}</p><button onClick={()=>onNavigate('patterns')}>Explore Patterns →</button></div>
    </div>
  </>;
}

function Overview({onNavigate}) {
  return <Guide category="VISUAL LANGUAGE" title="Illustration" intro="A quick, uneven Ink line gives the traveller character. A precise Yellow shape gives them a step, a seat or a road. Keep the contrast between the two visible." onNavigate={onNavigate} next={['illustration-line','Line and composition']}>
    <Topic title="Freehand in motion">
      <Strip items={[
        ['climb','Chase the view','The raised knee sets the direction.'],
        ['chai','Chai for two','The story happens in the gap between the cups.'],
        ['ride','On the road','A trailing ponytail and two strokes suggest speed.']
      ]}/>
      <p>Use freehand scenes on trip announcements, community posters and travel stories. For a named room or property, show recent photography. For an action inside the booking flow, use a Phosphor icon.</p>
    </Topic>
    <Topic title="From pattern to scene"><MotifStudy onNavigate={onNavigate}/></Topic>
    <Topic title="One scene, two uses">
      <div className="th-uses">
        <div className="th-poster"><small>COMMON ROOM · FRIDAY</small><strong>Dance it out</strong><Drawing name="dance"/></div>
        <div className="th-invite"><Drawing name="chai"/><div><small>MEET YOUR HOSTS</small><strong>Chai at five</strong><span>Join us by the window in the common room.</span></div></div>
      </div>
      <p>On a poster, let the bodies fill the page and save the top edge for the headline. In an invitation, give time and place priority. Keep the type outside the drawing in both formats.</p>
    </Topic>
    <Topic title="Reference sheets">
      <p>Use these original studies to brief an illustrator. The plates show the line, gesture and colour relationships at working size.</p>
      <div className="book-tools"><a href={scenes} download>↓ Travel scenes · SVG</a><a href={studies} download>↓ Expressions and poses · SVG</a></div>
    </Topic>
  </Guide>;
}

function LineStudy() {
  const [index,set]=useState(0);
  return <>
    <p>Draw the shoulder, bag or wheel in one pass. Let the pen turn a little late at a corner and press more firmly where two forms meet. Keep the long stretches calm so a small change of pressure stands out.</p>
    <div className="th-strokes">
      <figure><svg viewBox="0 0 360 140" aria-label="Asymmetric arch with changing line weight" role="img">
        <path fill="#181818" d="M47 112 Q44 110 47 104 L56 85 Q68 55 97 42 L117 34 Q152 26 178 41 C210 59 204 88 249 96 Q269 99 276 96 L312 91 Q319 92 313 96 L278 104 Q257 109 238 103 C206 96 201 66 175 48 Q151 32 122 40 L102 48 Q75 62 62 89 L51 111Z"/>
      </svg><figcaption>Use · Pressure builds through the turn and lifts at the end.</figcaption></figure>
      <figure><svg viewBox="0 0 360 140" aria-label="Uniform smooth curve" role="img"><path d="M48 110 C76 28 159 12 197 66 S277 100 313 94" fill="none" stroke="#181818" strokeWidth="6" strokeLinecap="round"/></svg><figcaption>Avoid · A uniform curve gives every part equal weight.</figcaption></figure>
    </div>
    <Switch options={['Outer contour','Small details','Solid Ink']} index={index} set={set}/>
    <div className="th-study"><Drawing name={['pack','hands','hair'][index]}/><div aria-live="polite">
      <strong>{['Follow the bag','Leave room for air','Join the dark shapes'][index]}</strong>
      <p>{['Notice the changes in width along the lower edge. Keep the two strap openings distinct, even when the outer contour doubles back.','Give each cup a rim and a base. A few short marks describe fingers. Thin, separate curls above the rim carry the heat.','Treat hair as one solid mass. Leave a notch of Cream beside the ear and taper the ponytail into the direction of travel.'][index]}</p>
    </div></div>
  </>;
}

function Composition() {
  const [ratio,setRatio]=useState(0),[grid,setGrid]=useState(1);
  return <>
    <Switch options={['Square · 1:1','Banner · 16:9','Story · 4:5']} index={ratio} set={setRatio}/>
    <Switch options={['Artwork','Show grid']} index={grid} set={setGrid}/>
    <div className={'th-canvas format-'+ratio+(grid?' guides':'')}>
      <strong>On the road</strong><Drawing name="ride"/>
    </div>
    <p>{['Keep the wheels together in the lower part of the square. Leave the top strip for a short title.','Give the headline the left half and the rider the right half. Keep breathing room ahead of the front wheel.','Stack the title and the rider. Add more space above the figure instead of stretching the wheels.'][ratio]} The four-column grid is a placement aid. Keep the line free inside it.</p>
  </>;
}

function Technique({onNavigate}) {
  return <Guide category="ILLUSTRATION" title="Line and composition" intro="Start with the action. Sketch its direction, draw the figure in Ink, then place a single Yellow motif where it helps explain the movement." next={['illustration-people','People']} onNavigate={onNavigate}>
    <Topic title="The freehand line"><LineStudy/></Topic>
    <Topic title="Colour and overlap">
      <div className="th-inks">{[['Ink','#181818','Contours, hair and clothing'],['Yellow','#FFE700','Flat pattern shapes'],['Cream','#FAFAEF','Paper and open detail']].map(([name,hex,role])=><div key={name} style={{background:hex,color:name==='Ink'?'#FAFAEF':'#181818'}}><b>{name}</b><code>{hex}</code><span>{role}</span></div>)}</div>
      <p>Draw the Yellow layer behind the figure. Use Cream to knock out the inside of a sleeve or face. Leave open spaces, such as the gaps between spokes, transparent to the Yellow underneath. Keep gradients and shadows off the illustration.</p>
      <Strip items={[
        ['pack','Contour','Leave a visible gap between parallel lines.'],
        ['hands','Negative space','Keep fingers separate from the cup rims.'],
        ['hair','Silhouette','A solid ponytail gives the head a direction.']
      ]}/>
      <button className="th-link" onClick={()=>onNavigate('palette')}>Open colour specifications →</button>
    </Topic>
    <Topic title="Canvases and framing"><Composition/></Topic>
    <Topic title="Perspective and scale">
      <div className="th-study"><Drawing name="chai"/><div><strong>Share a ground line</strong><p>Seat both figures on the same capsule. Draw the cup rims as shallow ellipses seen from the same height. Overlap the nearer shin across the other leg to show depth.</p></div></div>
      <p>At thumbnail size, check the outer silhouette first. If the hands merge, increase the gap or simplify the grip. Drop a crease before dropping the gesture. Keep an event’s date, time and location in live text and describe meaningful actions in alt text.</p>
    </Topic>
  </Guide>;
}

function Anatomy() {
  const [mode,set]=useState(1);
  const joints=[[202,635],[272,635],[170,712],[314,677],[219,664],[322,598],[214,753],[260,753],[194,840],[275,840],[185,930],[267,930]];
  const pose=<g fill="none" stroke="#2872ae" strokeWidth="2.5">
    <ellipse cx="237" cy="575" rx="30" ry="37"/>
    <path d="M237 612 L236 635 237 753 M219 664 L170 712 202 635 272 635 314 677 322 598 M185 930 L194 840 214 753 260 753 275 840 267 930"/>
    {joints.map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="#FAFAEF"/>)}
  </g>;
  return <>
    <p>Use the distance from crown to chin as one unit, H. This traveller stands about six heads tall. It’s a starting point for this drawing. Vary height, build and limb length across the cast.</p>
    <Switch options={['Gesture','Proportions','Finished figure']} index={mode} set={set}/>
    <div className="th-study">
      <Drawing name="wave" fade={mode===0}>
        {mode===0&&pose}
        {mode===1&&Array.from({length:7},(_,i)=><g key={i} transform={'translate(0 '+(537+i*73)+')'}>
          <path stroke="#2872ae" strokeOpacity=".68" strokeDasharray="5 4" d="M82 0H398"/>
          <text x="70" y="5" textAnchor="end" fontSize="15" fill="#174d83">{i}H</text>
        </g>)}
      </Drawing>
      <div aria-live="polite">
        <strong>{['Place the joints','Read the landmarks','Keep the pose legible'][mode]}</strong>
        <p>{['Start with the tilt of the head. Connect shoulders to wrists through the elbows. Place the feet under the weight of the bag before adding clothes.','The chin sits near 1H. The shoulders sit just below it, the shirt hem near 3H and the soles at 6H. Let the knees fall between 4H and 5H.','Leave Cream between the raised hand and the head. The grounded feet balance the wave. A darker trouser shape separates the legs from the shirt.'][mode]}</p>
        <small>H = ONE HEAD · GUIDES ONLY</small>
      </div>
    </div>
  </>;
}

const poses=[
  ['load','Gather','Bend the knees and send the hands behind the hips. The weight sits over the planted shoes.','M197 946 Q192 799 323 682'],
  ['leap','Lift','Open the arms and separate the feet. The torso rises first and the backpack follows.','M544 850 Q726 794 753 602'],
  ['land','Land','Bring the feet back beneath the body. Bend at the hips and reach ahead for balance.','M1225 955 Q1193 794 1292 675']
];
function Motion() {
  const [lines,show]=useState(0);
  return <>
    <p>Read the jump from left to right. Keep the same bag, clothes and hair across all three poses. Change the weight and direction of the body before adding speed marks.</p>
    <Switch options={['Poses','Lines of action']} index={lines} set={show}/>
    <div className="th-strip">{poses.map(([name,label,note,path],i)=><figure key={name}>
      <FramedDrawing name={name} fade={!!lines}>
        {!!lines&&<g fill="none" stroke="#206099" strokeWidth="6" strokeLinecap="round"><path d={path}/><path d="M0 0l-15 18M0 0l8 21" transform={['translate(323 682) rotate(30)','translate(753 602)','translate(1292 675) rotate(30)'][i]}/></g>}
      </FramedDrawing><figcaption><strong>0{i+1} / {label}</strong>{note}</figcaption>
    </figure>)}</div>
    <p>Use two loose trailing arcs for momentum. A few short marks above a face signal a reaction. Keep them outside the silhouette, away from the eyes and fingertips.</p>
  </>;
}

function People({onNavigate}) {
  return <Guide category="ILLUSTRATION" title="People" intro="Draw the traveller in the middle of doing something. A planted foot, a glance across a cup or a hand on a wheel tells us where their attention is." next={['guide-illustration','Illustration overview']} onNavigate={onNavigate}>
    <Topic title="Character proportions"><Anatomy/></Topic>
    <Topic title="Movement"><Motion/></Topic>
    <Topic title="Expressions">
      <Strip items={[
        ['curious','Curiosity','Lift the brows, turn the gaze up and leave a small open mouth.'],
        ['laugh','Laughter','Tip the chin back. Close the eyes into arcs and open the mouth into a solid Ink shape.'],
        ['rest','Contentment','Lower the chin and release the shoulders. A small curved mouth carries the smile.']
      ]}/>
      <p>Keep the same ear, hairline and ponytail across the portraits. Let the eyes, mouth and head angle do the acting. Cover the mouth and check whether the pose still suggests the feeling.</p>
    </Topic>
    <Topic title="People together">
      <Strip items={[
        ['chai','Connection','Turn the shoulders inward. Align the cups and keep both faces visible.'],
        ['dance','Energy','Offset the hands and knees so the pair share a beat without mirroring each other.'],
        ['roll','Independence','Place the hand on the push rim and the feet on the footplate. Leave space ahead of the chair.']
      ]}/>
      <p>Build a group from different heights, body shapes, hair textures, clothes and ways of moving. Give each person a reason to be there. Draw mobility aids with the same attention to contact points as a bicycle or backpack.</p>
      <p>Keep faces and arms in the paper colour across the set. Use Ink for contours and selected clothing. Keep Yellow for the scene around the person.</p>
    </Topic>
  </Guide>;
}

export default function Illustration({view,onNavigate}) {
  const Page=view==='illustration-people'?People:view==='illustration-line'?Technique:Overview;
  return <div className="th-illustration"><Page onNavigate={onNavigate}/></div>;
}
