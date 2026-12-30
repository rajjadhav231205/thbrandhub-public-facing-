import React, { useState } from 'react';
import '@fontsource/roboto-slab/latin-400.css';
import '@fontsource/roboto-slab/latin-500.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/caveat/latin-400.css';
import './Guidebook.css';

export function Guide({category,title,intro,children,next,onNavigate}) {
  const chapters=React.Children.toArray(children);
  return <article className={category ? "view guidebook brand-guide-page" : "view guidebook"}>
    {category ? <div className="brand-guide-header">
      <div className="brand-guide-heading">
        <div className="eyebrow">{category}</div>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
    </div> : <header><h1>{title}</h1></header>}
    <div className="book-body">
      {!category && <p className="book-intro">{intro}</p>}
      <nav aria-label={title+' topics'}>{chapters.map(({props},i)=>
        <button key={props.title} onClick={()=>document.getElementById('chapter-'+i).focus()}>↳ {props.title}</button>)}</nav>
      {chapters.map((child,i)=><section key={child.props.title} id={'chapter-'+i} tabIndex={-1}>{child}</section>)}
      <footer><button onClick={()=>window.scrollTo(0,0)}>↑ Back to top</button><button onClick={()=>onNavigate(next[0])}>{next[1]} →</button></footer>
    </div>
  </article>;
}
export function Topic({title,children}) {
  return <><h2>{title}</h2>{children}</>;
}
export function Pair({good,bad,yellow}) {
  return <div className="book-grid">{[good,bad].map((content,i)=>
    <figure key={i} className={'compare '+(i?'avoid':'prefer')}><figcaption>{i?'× Avoid':'✓ Use'}</figcaption>
      <div style={yellow?{background:'#ffe700'}:undefined}>{content}</div></figure>)}</div>;
}

const weights=[[400,500],[400,500,700],[400]];
function Tester({faces}) {
  const [index,choose]=useState(0),[size,resize]=useState(48),[weight,setWeight]=useState(400);
  return <><div className="book-tools">
    <label>Family<select value={index} onChange={e=>{choose(+e.target.value);setWeight(400)}}>{faces.map((f,i)=><option key={f.name} value={i}>{f.name}</option>)}</select></label>
    <label>Weight<select value={weight} onChange={e=>setWeight(+e.target.value)}>{weights[index].map(n=><option key={n}>{n}</option>)}</select></label>
    <label>{size} px<input type="range" min="10" max="88" value={size} onChange={e=>resize(+e.target.value)}/></label>
  </div>
  <textarea aria-label="Edit specimen" style={{fontFamily:faces[index].name,fontWeight:weight,fontSize:size}} defaultValue="One more night in the hills."/>
  <p>Try a long place name and a price. Check that the final word stays with its phrase and that the currency sign sits naturally beside the digits.</p></>;
}

const scale=[
  ['Display',0,400,44,88,1.02,0,'Go slow.'],
  ['Headline',0,400,30,52,1.06,0,'Stay in Bir'],
  ['Subhead',0,500,22,28,1.2,0,'Around the hostel'],
  ['Card title',0,500,18,20,1.25,0,'Shared dorm'],
  ['Body',1,400,16,18,1.45,0,'Breakfast is served downstairs.'],
  ['Kicker',1,700,11,12,1.4,.14,'FIELD NOTES'],
  ['Data',2,400,10,11,1.4,.12,'TH · 014']
];
function Scale({faces}) {
  const [wide,setWide]=useState(false),[factor,setFactor]=useState(1);
  return <>
    <div className="book-tools">{['Compact','Wide'].map((name,i)=><button key={name} aria-pressed={wide===!!i} onClick={()=>setWide(!!i)}>{name}</button>)}</div>
    {scale.map(([role,f,w,min,max,lh,tracking,sample])=>{
      const size=wide?max:min;
      return <div className="scale-row" key={role}><div><b>{role} · {min}–{max} px</b><br/>{faces[f].name} {w}<br/>{size}px / {size/16}rem · {+(size*lh).toFixed(2)}px leading</div>
        <div style={{fontFamily:faces[f].name,fontSize:size,fontWeight:w,lineHeight:lh,letterSpacing:tracking+'em'}}>{sample}</div></div>
    })}
    <h3>Large formats</h3>
    <p>Multiply type size and line height by the same factor when scaling a digital artwork. These output pixels illustrate proportional enlargement. For signage, check a full-size proof at the intended distance.</p>
    <div className="book-tools">{[1,2,4].map(n=><button key={n} onClick={()=>setFactor(n)} aria-pressed={n===factor}>{n}×</button>)}</div>
    <table><thead><tr><th>Role</th><th>Size</th><th>Line height</th></tr></thead><tbody>
      {scale.map(([role,,,min,max,lh])=>{const size=(wide?max:min)*factor;return <tr key={role}><td>{role}</td><td>{size} px</td><td>{+(size*lh).toFixed(2)} px</td></tr>})}
    </tbody></table>
  </>;
}

const basics=[
  ['Tracking','Keep body copy at its natural spacing. Reserve +0.14em for DM Sans kickers and +0.12em for short Mono codes.', 'A bed by the window',<span style={{letterSpacing:'.16em'}}>A bed by the window</span>],
  ['Alignment','Give paragraphs a steady left edge. Align the title, copy and action with the same margin. Let the right edge follow the words.', 'Meet at reception. We’ll walk to the lake together.',<div style={{textAlign:'right'}}>Meet at reception. We’ll walk to the lake together.</div>],
  ['Leading','At 16 px, the body line height is 23.2 px. Keep room for descenders and accents when text wraps.',<div style={{lineHeight:1.45}}>Bring a jacket.<br/>It gets chilly uphill.</div>,<div style={{lineHeight:.83}}>Bring a jacket.<br/>It gets chilly uphill.</div>],
  ['Punctuation','Use an en dash for a range and a hyphen for a compound. Keep the price and rupee sign together in DM Sans.', 'Check-in · 2–5 pm · ₹850','Check–in · 2-5 pm · ₹ 850'],
  ['Case and emphasis','Use sentence case for titles. Give one phrase emphasis with Medium. Keep all caps for short labels.',<span>Find your <b>next stay</b></span>,<b><u>FIND YOUR NEXT STAY</u></b>],
  ['Line breaks','Keep a destination together and break at a phrase boundary. Check the final line on mobile and keep a paragraph’s opening and closing lines with the rest of its text.',<>A weekend in<br/>Old Manali</>,<>A weekend in Old<br/>Manali</>],
  ['Titles and subtitles','Use Roboto Slab for the title and DM Sans for the useful detail. Leave space between the two levels.',<><div className="slab">Dorm rooms</div><small>Six beds · Mixed</small></>,<>Dorm rooms<br/>Six beds · Mixed</>],
  ['The closing line','Set the brand close on two complete lines. Keep both phrases together as the frame changes.',<>You arrive a stranger.<br/>You leave with your people.</>,<>You arrive a stranger. You<br/>leave with your people.</>]
];
export function Typography({mode,faces,onNavigate}) {
  const [measure,setMeasure]=useState(48);
  if(mode==='type-basics') return <Guide category="TYPOGRAPHY" title="Type basics" intro="A guest should be able to pick out the destination, the price and the next step at a glance." next={['type-scale','Type scale']} onNavigate={onNavigate}>
    {basics.map(([title,text,good,bad])=><Topic key={title} title={title}><p>{text}</p><Pair good={good} bad={bad}/></Topic>)}
    <Topic title="Reading width">
      <p>Try a measure of 45–70 characters for longer stories. Leave padding inside cards and check how many words fit before committing to a narrower column.</p>
      <label>Column width · {measure} ch <input type="range" min="18" max="75" value={measure} onChange={e=>setMeasure(e.target.value)}/></label>
      <div className="reading" style={{maxWidth:measure+'ch'}}>The trail starts just behind the hostel. Follow the stone steps past the tea shop and turn left at the bridge. If you leave after breakfast, you’ll reach the clearing in time for a picnic.</div>
    </Topic>
  </Guide>;
  if(mode==='type-scale') return <Guide category="TYPOGRAPHY" title="Type scale" intro="Choose a role first. Use the smaller end of its range for compact screens and move up when a larger surface gives the words more room." next={['palette','Colour']} onNavigate={onNavigate}>
    <Topic title="Size and line height"><p>Divide pixels by 16 for rem at a 16 px root. Multiply size by the line-height ratio to get the distance between baselines.</p>
      <div className="formula">16 px × 1.45 = 23.2 px</div>
      <p>The brand ratios are 1.02 for display, 1.06 for headlines and 1.45 for body. The specimens use suggested starting ratios of 1.2 for subheads, 1.25 for cards and 1.4 for labels and data.</p>
    </Topic>
    <Topic title="Screen and large formats"><Scale faces={faces}/></Topic>
    <Topic title="Mixed scripts"><p>Check the tallest vowel signs and lowest marks against neighbouring lines. Use a supporting font with the required glyphs, then increase line height if they touch. Review the result with a fluent reader.</p><div className="proof">Jaipur · <span lang="hi">जयपुर</span></div></Topic>
    <Topic title="Type tester"><Tester faces={faces}/></Topic>
  </Guide>;
  return <Guide category="TYPOGRAPHY" title="Typeface" intro="Roboto Slab leads the story. DM Sans handles the details of a stay. IBM Plex Mono keeps codes and references easy to scan." next={['type-basics','Type basics']} onNavigate={onNavigate}>
    <Topic title="The three families"><div className="type-banner"><span className="slab">Aa</span><span>Gg</span><span className="mono">01</span></div>
      {faces.map((face,i)=><div className="specimen" key={face.name}><h3>{face.name}</h3><p>{face.role}. {face.note}</p>
        {weights[i].map(w=><div key={w}><small>{w}</small><span style={{fontFamily:face.name,fontWeight:w}}>{face.sample}</span></div>)}</div>)}
    </Topic>
    <Topic title="Type tester"><Tester faces={faces}/></Topic>
    <Topic title="Mono and proportional spacing"><p>Compare the width of each letter. Equal spaces keep booking references aligned. Proportional widths make sentences easier to read.</p>
      {['mono','sans'].map(c=><div className={'letters '+c} key={c}>{[...'WILL 01'].map((x,i)=><span key={i}>{x}</span>)}</div>)}
    </Topic>
    <Topic title="Prices and captions"><div className="book-grid"><div className="proof">₹1,250</div><div className="proof handwritten">Chai in Bir</div></div><p>Use DM Sans for prices, including the rupee sign. Caveat is reserved for handwritten captions on instant photos. Keep it out of booking controls.</p></Topic>
    <Topic title="Font resources"><p>Use the listed weights when preparing files. Check regional characters, currency signs and numerals in the exported proof.</p><div className="book-tools">{faces.map(f=><a key={f.name} href={'https://fonts.google.com/specimen/'+f.name.replaceAll(' ','+')}>{f.name} ↗</a>)}</div></Topic>
  </Guide>;
}

const alt={
  travel:'Two travellers riding a yellow scooter along a street',
  people:'A group rafting through white water between wooded hills',
  food:'Food served on a green leaf',
  sceneries:'Two travellers carrying a yellow board along the beach',
  exterior:'Guests walking outside a hostel in daylight',
  interior:'A common room with seating and a group at the table'
};
function Photo({name,caption,style,className=''}) {
  return <figure className={'book-photo '+className}><img src={'/photo-studio/'+name+'-reference.webp'} alt={alt[name]} style={style}/>{caption && <figcaption>{caption}</figcaption>}</figure>;
}
export function Photography({tips,onNavigate}) {
  const [ratio,setRatio]=useState('16:9'),[focus,setFocus]=useState(50);
  if(!tips) return <Guide title="Photography" intro="Show a stay through the eyes of a traveller. Start with the place, move in close to the people and leave one detail that could only belong to that day." next={['photo-tips','Tips and techniques']} onNavigate={onNavigate}>
    <Topic title="People in the middle of a moment">
      <Photo name="people" caption="The shared effort, the spray and the bend in the river tell the story together."/>
      <p>Watch what happens after the introductions. Catch someone making space at the table or passing a paddle. Let guests dress as themselves. Vary faces and groups across the campaign and get permission before featuring anyone.</p>
    </Topic>
    <Topic title="Place and arrival"><div className="book-grid">
      <Photo name="exterior" caption="Arrival · Keep the entrance and approach visible."/>
      <Photo name="interior" caption="Inside · Show where people sit and how the room connects."/>
    </div><p>For property listings, keep room proportions honest. Show what a guest can actually use. Include a clear frame of the space before moving in for a detail.</p></Topic>
    <Topic title="Yellow in the scene"><Photo name="sceneries"/><p>Look for one Yellow object already in use. The board carries the eye through this frame. A backpack, chair or cup can do the same job indoors. Keep the colour of the sea, skin and walls true.</p></Topic>
    <Topic title="A sequence for a stay"><div className="book-grid"><Photo name="travel" caption="Journey · Give the action a direction."/><Photo name="food" caption="Detail · Move close enough to see the texture."/></div><p>Sequence the edit from a wide arrival to a shared activity and a quiet detail. Remove near-duplicates. A second wide view should tell us something new about the place.</p></Topic>
    <Topic title="Publication checks"><p>These examples are visual references. For a named property, destination, room or price, use recent verified photographs of that place. Record the source and permissions alongside each file.</p><p>Label generated imagery as conceptual and retain its metadata. Never present it as a guest, a review, a real property or a before-and-after. Replace concepts with current photos before a property campaign goes live.</p>
      <p>Use clean rectangles for booking information. For a personal travel story, an instant-photo frame with a handwritten Caveat caption can work. Use one framing style per page.</p></Topic>
  </Guide>;
  return <Guide title="Tips and techniques" intro="Decide what the guest should notice first. Choose the camera position, light and crop around that moment." next={['guide-photography','Photography overview']} onNavigate={onNavigate}>
    <Topic title="Perspective"><div className="book-grid"><Photo name="interior" caption="Wide · Include the room around the group."/><Photo name="exterior" caption="Low · Follow the movement of an arrival."/></div>
      <h3>Five useful viewpoints</h3><p>Stay at eye level for a conversation. Move close for hands, chai or a laugh. Drop lower for an arrival and go overhead for a shared table. Reserve a 0.5× wide view for scale, keeping faces away from stretched edges.</p>
    </Topic>
    <Topic title="Composition"><Photo className="thirds" name="sceneries"/><p>Find the faces first, then follow the diagonal of the board. Leave the open part of the beach free for a headline. Check the edges for cropped hands and background objects growing out of heads.</p></Topic>
    <Topic title="Aspect ratio"><p>Try a wide banner, square tile or vertical story. Move the crop until both faces and the action are clear. If the format loses the story, select another frame.</p>
      <div className="book-tools">{['16:9','4:3','1:1','4:5','9:16'].map(r=><button key={r} aria-pressed={ratio===r} onClick={()=>setRatio(r)}>{r}</button>)}
        <label>Horizontal focus · {focus}%<input type="range" min="0" max="100" value={focus} onChange={e=>setFocus(+e.target.value)}/></label>
      </div>
      <div className="crop-board"><Photo name="travel" style={{aspectRatio:ratio.replace(':','/'),objectPosition:focus+'% center',width:'min(100%, '+(480*Number(ratio.split(':')[0])/Number(ratio.split(':')[1]))+'px)'}}/></div>
    </Topic>
    <Topic title="Lighting and colour"><p>Start with daylight from a window or open shade. Expose for faces and check that pale walls still have texture. Correct exposure and white balance together across the set.</p>
      <Pair good={<Photo name="exterior" caption="Natural colour and detail in the wall."/>} bad={<Photo name="exterior" style={{filter:'sepia(.8) saturate(2)'}} caption="A warm wash changes skin and building colours."/>}/>
    </Topic>
    <Topic title="Depth of field"><div className="book-grid"><Photo name="food" caption="A detail can fall away softly behind the subject."/><Photo name="people" caption="For group activity, keep the whole group readable."/></div>
      <p>Focus on the nearest face, then check the guest furthest away. In a dorm or common room, keep the far side clear enough to understand the space.</p></Topic>
    <Topic title="Effects and clichés"><Pair good={<Photo name="travel" caption="The scooter and street establish the moment."/>} bad={<Photo name="travel" style={{filter:'saturate(3) contrast(1.45)'}} caption="Exaggerated colours hide detail in the shadows."/>}/>
      <p>Avoid staged cheers, matching outfits, added flares and dark vignettes. If the image could advertise any holiday, look for something specific to the route, food or people.</p></Topic>
  </Guide>;
}
