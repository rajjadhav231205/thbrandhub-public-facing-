import React,{useState} from 'react';
import { designs,motifs,source } from '../data/patterns.js';
import './Patterns.css';

const uri=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
const notes=[
  'Follow the curve from one square into the next. Keep neighbouring arcs together when cropping a poster.',
  'Each doorway stands on the same baseline as its neighbours. Alternate Ink and Yellow, then reverse the order on the next row.',
  'Inverted arches and rounded capsules interrupt the doorway rhythm. Keep the Ink ground continuous across panels.',
  'Read the dots as short beats and the bars as long ones. Keep a complete bar in view, even on a narrow crop.',
  'Quarter turns join across cell boundaries. Match both sides of a seam before cutting fabric.',
  'The ribbon changes direction without changing thickness. Extend a banner by repeating across its width.',
  'The space between the upright shapes separates each pair. Centre a pair on the tote and keep the handles clear.',
  'The larger curves pull the eye inward. Position their meeting point away from a doorway or panel break.'
];
const meanings=['Two travellers meet','A doorway marks arrival','Paths turn together','A change of direction'];
function Options({values,value,choose}) {
  return <div className="pt-options">{values.map((label,i)=><button key={label} aria-pressed={i===value} onClick={()=>choose(i)}>{label}</button>)}</div>;
}
export default function Patterns(){
  const [tile,pick]=useState(0),[view,setView]=useState(1),[density,setDensity]=useState(0);
  const [shapes,setShapes]=useState(['hello','door','bend']);
  const [slug,title,,use]=designs[tile];
  const image=uri(source({tile}));
  const mixed=uri(source({shapes}));
  const repeat=2**density;
  return <article className="view brand-guide-page pt">
    <div className="brand-guide-heading"><div className="eyebrow">IDENTITY</div><h1>Patterns</h1>
      <p>Two people meet, a door opens, a path turns. The Hosteller’s patterns build these moments into a repeat, from a single key card to a common room wall.</p>
    </div>
    <nav className="logo-index">{['Pattern library','Grid and perspective','Motif library','Scale and placement'].map((label,i)=><button key={label} onClick={()=>document.getElementById('pt-'+i).scrollIntoView()}>{label}</button>)}</nav>
    <section id="pt-0" className="guide-section">
      <h2>Pattern library</h2><p>Select a pattern to inspect its construction or download its original SVG.</p>
      <div className="pt-library">{designs.map(([id,name,description,uses],i)=><div key={id}>
        <button aria-pressed={tile===i} onClick={()=>{pick(i);document.getElementById('pt-1').scrollIntoView()}}>
          <img src={uri(source({tile:i}))} alt=""/><strong>{name}</strong></button>
        <p>{description} {uses}.</p><a href={uri(source({tile:i}))} download={id+'.svg'} aria-label={'Download '+name+' SVG'}>↓ SVG</a>
      </div>)}</div>
    </section>
    <section id="pt-1" className="guide-section">
      <h2>Grid and perspective</h2>
      <div className="pt-split">
        <div className={'pt-stage pt-mode-'+view}>
          <div className="pt-art" role="img" aria-label={title+' repeated '+repeat+' by '+repeat} style={{backgroundImage:'url("'+image+'")',backgroundSize:100/repeat+'%', '--cell':25/repeat+'%'}}/>
        </div>
        <div><select aria-label="Pattern" value={tile} onChange={e=>pick(+e.target.value)}>{designs.map((d,i)=><option key={d[0]} value={i}>{d[1]}</option>)}</select>
          <p>{notes[tile]}</p><small>VIEW</small><Options values={['Artwork','Grid','Wall view']} value={view} choose={setView}/>
          <small>REPEAT</small><Options values={['1 × 1','2 × 2','4 × 4']} value={density} choose={setDensity}/>
          <p>One tile measures 256 × 256 units. Divide each side into four 64-unit cells. At this density, a 1,024 px square holds {repeat*4} cells across, each {256/repeat} px wide.</p>
          <p>{view===2?'The wall recedes to the right. Use this angle to judge the pattern from a corridor. Supply the installer with flat, square artwork.':'The fine lines mark cells. The heavier lines separate full tiles when repeated. Keep the tile square and extend it edge to edge.'}</p>
          <a download={slug+'.svg'} href={image}>↓ {title} · SVG</a>
        </div>
      </div>
    </section>
    <section id="pt-2" className="guide-section">
      <h2>Motif library</h2><p>Choose one or more motifs to see how Closer arranges them. The sequence advances one place each row while Ink and Yellow alternate on Cream.</p>
      <div className="pt-split">
        <div className="pt-motifs">{motifs.map((m,i)=><button key={m.id} aria-pressed={shapes.includes(m.id)} disabled={shapes.length===1&&shapes.includes(m.id)} onClick={()=>setShapes(shapes.includes(m.id)?shapes.filter(id=>id!==m.id):[...shapes,m.id])}>
          <img alt="" src={uri(m.svg)}/>{m.name}<span>{meanings[i]||m.geo}</span>
        </button>)}</div>
        <div><img src={mixed} alt="Combined pattern" className="pt-mixed"/><h3 aria-live="polite">{shapes.map(id=>motifs.find(m=>m.id===id).name).join(' · ')}</h3><a download="hosteller-motif-repeat.svg" href={mixed}>↓ Download this repeat</a></div>
      </div>
      <p>The first four motifs carry the story. The eight supporting shapes add pauses and connections. Each 128-unit drawing scales to half size inside a cell. Encounter uses two touching circles of radius 12, Waypoint has a 16-unit crown radius and Shared route turns through 90° with a 14-unit band.</p>
    </section>
    <section id="pt-3" className="guide-section"><h2>Scale and placement</h2>
      <p>Selected pattern · {title}. Suggested use · {use.toLowerCase()}.</p>
      <div className="pt-examples">{['Key card','Poster','Wall'].map((label,i)=><figure key={label}>
        <div style={{backgroundImage:'url("'+image+'")',backgroundSize:[50,33.333,25][i]+'%'}}/>
        <h3>{label}</h3><p>{['Keep a few large shapes visible. Reserve a solid reverse for room details.','Keep the headline on a solid panel. Crop at the outer edge and leave the wordmark clear.','Check the repeat from the entrance and up close. Align panel joins to tile edges and proof one seam before printing.'][i]}</p>
      </figure>)}</div>
    </section>
  </article>
}
