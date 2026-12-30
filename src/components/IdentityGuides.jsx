import React, { useState } from 'react';
import './IdentityGuides.css';

export function Chapter({ id, number, title, children, action }) {
  return <section className="guide-section identity" id={id}>
    <div className="guide-section-heading">
      <div><span className="guide-kicker">{number}</span><h2>{title}</h2></div>
      {action}
    </div>
    {children}
  </section>;
}

export function Sample({ label, children, tone = '', description }) {
  return <figure>
    <div className={'id-stage ' + tone}>{children}</div>
    <figcaption><strong>{label}</strong>{description}</figcaption>
  </figure>;
}

const wordmark = '/hosteller-wordmark.svg';
const pair = '/hosteller-backpackers.svg';

function Mark({ symbol = false, cream = false, style }) {
  return <img className={symbol ? 'id-pair' : 'id-word'} style={style}
    src={(symbol ? pair : wordmark).replace('.svg', cream ? '-cream.svg' : '.svg')} alt={symbol ? 'Backpacker mark' : 'The Hosteller'} />;
}

export function LogoGuide() {
  const [width, setWidth] = useState(300);
  // H spans y=457.336 to 1168.51 in the 6490-unit master.
  const space = Math.ceil(width * (1168.51 - 457.336) / 6490);
  const [symbol, setSymbol] = useState(false);
  return <>
    <nav className="logo-index" aria-label="Logo topics">
      {['Artwork','Construction','Clear space','Layout','Scale','Colour','Photography','Misuse','Handoff'].map((topic,i)=>
        <a key={topic} href={'#logo-'+(i+1)}>{topic}</a>)}
    </nav>
    <Chapter id="logo-1" number="01 / ARTWORK" title="Choose a mark">
      <div className="id-row id-feature">
        <Sample tone="id-yellow" label="Primary wordmark" description="Lead with the full name on signs, booking pages and covers. The two travellers form the double L.">
          <Mark />
        </Sample>
        <Sample tone="id-dark" label="Backpacker mark" description="Use the pair alone for familiar spaces such as an avatar or luggage tag. Never place it beside the wordmark.">
          <Mark symbol cream />
        </Sample>
      </div>
      <div className="id-links">{[wordmark, pair, '/hosteller-wordmark-cream.svg', '/hosteller-backpackers-cream.svg'].map((url, i) =>
        <a key={url} download href={url}>↓ {i % 2 ? 'Backpackers' : 'Wordmark'} · {i < 2 ? 'Ink' : 'Cream'} SVG</a>)}</div>
    </Chapter>
    <Chapter id="logo-2" number="02 / CONSTRUCTION" title="How the wordmark fits together">
      <div className="logo-anatomy">
        <Mark/>
        <i/><i/><i/>
      </div>
      <div className="logo-notes">
        <p><b>Cap height</b>The top and bottom of the H define X. The main letters sit between these two lines.</p>
        <p><b>Raised lettering</b>“THE” sits above the first E. Keep the gap below it and the original letter spacing.</p>
        <p><b>Double L</b>The travellers reach from the top line to the baseline. Keep both figures and the open space between them.</p>
      </div>
    </Chapter>
    <Chapter id="logo-3" number="03 / CLEAR SPACE" title="Measure from the outer edges">
      <div className="id-grid">
        <div className="id-safe"><Mark />{['top','right','bottom','left'].map(side=><span key={side} className={side}>X</span>)}</div>
      </div>
      <p>Reserve at least one H height on every side. Start above the heads, below the feet and outside the H and R. Keep trim lines, partner logos, captions and buttons outside this area.</p>
      <label className="logo-slider">Wordmark width
        <input type="range" min="100" max="1000" step="10" value={width} onChange={e=>setWidth(Number(e.target.value))}/>
        <output>{width} px</output>
      </label>
      <p aria-live="polite">At {width} px wide, allow <b>{space} px</b> per side. Reserve at least <b>{width+2*space} × {Math.ceil(width*1169/6490)+2*space} px</b> overall. Measurements round up to whole pixels.</p>
    </Chapter>
    <Chapter id="logo-4" number="04 / LAYOUT" title="Align the logo with the content">
      <div className="id-row">
        <Sample label="Left alignment" description="Line up the H with the headline. Leave the clear space between the headline and the logo.">
          <div className="logo-layout"><Mark/><strong>Stay in Goa</strong></div>
        </Sample>
        <Sample label="Opposite corners" description="When the destination leads, sign off at the bottom right. Align the R with the right margin.">
          <div className="logo-layout opposite"><strong>Stay in Goa</strong><Mark/></div>
        </Sample>
      </div>
      <p>When a partner shares the layout, give each logo its own clear space. Compare their visible letter heights and visual weight. Equal file widths can make a compact logo overpower a wide wordmark.</p>
    </Chapter>
    <Chapter id="logo-5" number="05 / SCALE" title="Check the details at delivery size">
      <div className="id-row">
        {[120,200,280].map(n=><Sample key={n} label={n+' px wide'} tone="logo-proof"><Mark style={{width:n}}/></Sample>)}
      </div>
      <p>These are screen proofs, not minimum sizes. View at 100% and check “THE”, the straps and the space between the travellers. If they merge, increase the width. For a familiar avatar, use the pair alone and check the circular crop.</p>
      <p>For print, proof at actual size on the intended material. Check that ink spread or stitching leaves the openings in the backpacks visible. Test signs from the guest’s approach distance.</p>
    </Chapter>
    <Chapter id="logo-6" number="06 / COLOUR" title="Positive and reversed artwork" action={
      <div className="id-toggle">{['Wordmark','Backpackers'].map((name,i) =>
        <button key={name} aria-pressed={symbol === Boolean(i)} onClick={() => setSymbol(Boolean(i))}>{name}</button>)}</div>}>
      <div className="id-row logo-colours">
        {['Ink on Cream','Ink on Yellow','Cream on Ink'].map((label,i) =>
          <Sample key={label} tone={['','id-yellow','id-dark'][i]} label={label}
            description={['#181818 / #FAFAEF','#181818 / #FFE700','#FAFAEF / #181818'][i]}><Mark symbol={symbol} cream={i===2}/></Sample>)}
      </div>
      <p>Use Cream for editorial pages, Yellow for high-visibility applications such as luggage tags, and Ink for dark covers. On a secondary Soft Tint surface (#FBF4C0), use Ink. Keep the mark at full opacity in one colour.</p>
    </Chapter>
    <Chapter id="logo-7" number="07 / PHOTOGRAPHY" title="Find a quiet area in the crop">
      <div className="logo-examples photos">
        {[
          ['food','Do · Use the dark corner','Cream stays clear of the diagonal leaf edge.',true,'dark-corner'],
          ['exterior','Do · Use open space','Ink sits on the pale wall, away from the guests.',false,'wall'],
          ['exterior','Avoid · Low contrast','Cream fades into the wall. Switch to Ink.',true,'wall'],
          ['people','Avoid · Busy detail','Faces, helmets and water break up the letters. Move the logo outside the photograph.',true,'busy']
        ].map(([photo,label,description,cream,position],i)=>
          <Sample key={label} label={label} description={description} tone={(i<2?'good ':'bad ')+position}>
            <img className="logo-photo" loading="lazy" src={'/photo-studio/'+photo+'-reference.webp'} alt=""/><Mark cream={cream}/>
          </Sample>)}
      </div>
      <p>Check each crop separately, especially when adapting a wide banner to a vertical story. If neither version reads clearly, place the logo in a solid margin outside the photograph.</p>
    </Chapter>
    <Chapter id="logo-8" number="08 / MISUSE" title="Changes to avoid">
      <div className="logo-examples">
        {[
          ['Stretching','Scale both axes together.','stretch'],
          ['Rotation','Keep the baseline horizontal.','rotate'],
          ['Shadows','Change the background to improve contrast.','shadow'],
          ['A badge around the logo','Keep the surrounding space open.','badge'],
          ['Cream on Yellow','Use Ink on Yellow.','id-yellow'],
          ['Duplicating the travellers','Choose one mark per composition.','duplicate'],
          ['Cropping the heads','Include the full height above the letters.','crop'],
          ['Fading the artwork','Use full opacity, even in a footer.','fade'],
          ['Retyping the name','Use the supplied SVG to preserve the double L.','retype']
        ].map(([label,description,tone])=><Sample key={tone} label={label} description={description} tone={'bad '+tone}>
          {tone==='retype'?<b>THE HOSTELLER</b>:<Mark cream={tone==='id-yellow'}/>}
          {tone==='duplicate' && <Mark symbol/>}
        </Sample>)}
      </div>
    </Chapter>
    <Chapter id="logo-9" number="09 / HANDOFF" title="Before publishing">
      <p>Send the matching Ink or Cream SVG with a proof showing its background, scale and margins. For facade boards, illuminated signs and other permanent installations, send the artwork to Brand &amp; Creative for review before fabrication.</p>
    </Chapter>
  </>;
}

function Glyph({ name = 'map-pin', size = 24 }) {
  const weight = size < 16 ? 'bold' : 'regular';
  return <img alt="" width={size} height={size} src={`/icons/phosphor/${weight}/${name}.svg`} />;
}

function Plate({ dark, name, size = 32 }) {
  return <span className={'id-plate ' + (dark ? 'id-dark' : 'id-yellow')} style={{width:size*2}}>
    <Glyph name={name} size={size}/>
  </span>;
}

export function IconGuide({ onNavigate }) {
  const [size, setSize] = useState(24);
  return <>
    <Chapter number="01 / PHOSPHOR" title="System icons" action={
      <button className="outline-btn" onClick={() => onNavigate('icon-library')}>Open Icon Library →</button>}>
      <div className="id-row id-grounds">{[['bed','Dorms'],['wifi-high','Wi-Fi'],['coffee','Café'],['map-pin','Location']].map(([name,label],i) =>
        <Sample key={name} label={label} description={name}><Plate name={name} dark={i%2}/></Sample>)}</div>
      <p>Pick one symbol for each meaning and reuse it from search results to check-in. Search the library by name or category, then copy the SVG or download it. The library includes 1,512 icons in six weights.</p>
    </Chapter>
    <Chapter number="02 / CONSTRUCTION" title="Grid and proportions">
      <div className="id-row">
        <Sample label="Native grid" description="Keep the 256 × 256 SVG viewBox. Preserve the built-in padding and centre the square, including its empty edges.">
          <div className="id-grid id-native"><Glyph size={144}/></div>
        </Sample>
        <Sample label="Yellow plate" description="Centre a 48 px Regular glyph on a 96 px squircle. Round each corner by about 30% of the plate width."><Plate size={48}/></Sample>
        <Sample label="Ink plate" description="Reverse the glyph to white. Keep the same proportions, stroke and orientation across the set."><Plate dark size={48}/></Sample>
      </div>
      <p>Scale the whole SVG together. Preserve Phosphor’s curves, angles and stroke endings. For a heavier line at small sizes, choose the Bold file instead of adding a stroke.</p>
    </Chapter>
    <Chapter number="03 / SCALE" title="Test at actual size" action={
      <div className="id-toggle">{[12,16,20,24,32].map(n =>
        <button key={n} aria-pressed={size === n} onClick={() => setSize(n)}>{n} px</button>)}</div>}>
      <div className="id-row" aria-live="polite">
        <Sample label={size + ' px · ' + (size < 16 ? 'Bold' : 'Regular')} description="Use bare glyphs beside text and in signatures.">
          <Glyph size={size}/> View map
        </Sample>
        <Sample label={size*2 + ' px plate'} description="Use one plate treatment throughout an amenity group.">
          {['bed','coffee','wifi-high'].map(name => <Plate key={name} size={size} name={name}/>)}
        </Sample>
      </div>
      <p>Align the icon centre with the text line. Give icon-only buttons an accessible name such as “View map”. Hide decorative duplicates from screen readers and pair status changes with text.</p>
    </Chapter>
    <Chapter number="04 / APPLICATION" title="Controls and illustrations">
      <div className="id-row">
        <Sample label="Interface" description="Use a simple silhouette for a booking action. Keep the label visible."><Glyph name="backpack"/> My trips</Sample>
        <Sample label="3D icon" description="Use a 3D icon for a packing reminder or welcome message. Place it directly on the page."><img src="/icons/3d/travel-backpack.png" alt="Travel backpack" width="116"/></Sample>
      </div>
    </Chapter>
  </>;
}
