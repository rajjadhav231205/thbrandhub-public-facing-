import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Bookmark, Copy, Download, Search, X } from 'lucide-react';
import { collections, svgURL } from '../data/gradientLibrary.js';
import { COLORS } from '../data/colors.js';
import './Directory.css';

const nameOf = hex=>COLORS.find(c=>c.hex===hex).name;
const filename = item=>'hosteller-'+item.id.toLowerCase().replaceAll(' ','-');
const cssOf = item=>'background: '+item.css+';';

function download(url,name) {
  const link=document.createElement('a');
  link.href=url;
  link.download=name;
  link.click();
}

async function exportPNG(item) {
  const canvas=document.createElement('canvas');
  const w=canvas.width=1920, h=canvas.height=1080;
  const ctx=canvas.getContext('2d');
  if(item.svg) {
    const image=new Image();
    image.src=svgURL(item.svg);
    await image.decode();
    ctx.drawImage(image,0,0);
  } else {
    const radial=item.css.match(/at (\d+)% (\d+)%/);
    let gradient;
    if(radial) {
      const x=w*radial[1]/100,y=h*radial[2]/100;
      ctx.translate(x,y);
      ctx.scale(Math.max(x,w-x)*Math.SQRT2,Math.max(y,h-y)*Math.SQRT2);
      gradient=ctx.createRadialGradient(0,0,0,0,0,1);
    } else {
      const angle=parseFloat(item.css.split('(')[1])*Math.PI/180;
      const dx=Math.sin(angle),dy=-Math.cos(angle);
      const radius=(Math.abs(w*dx)+Math.abs(h*dy))/2;
      gradient=ctx.createLinearGradient(w/2-dx*radius,h/2-dy*radius,w/2+dx*radius,h/2+dy*radius);
    }
    item.colors.forEach((color,i)=>gradient.addColorStop(i/(item.colors.length-1),color));
    ctx.fillStyle=gradient;
    if(radial) ctx.fillRect(-2,-2,4,4);
    else ctx.fillRect(0,0,w,h);
  }
  const blob=await new Promise(resolve=>canvas.toBlob(resolve));
  const url=URL.createObjectURL(blob);
  download(url,filename(item)+'.png');
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}

function Detail({item,close,copy,save,marked,exportFile,message}) {
  const ref=useRef(null);
  useEffect(()=>{const dialog=ref.current;dialog.showModal();return ()=>dialog.close()},[]);
  return <dialog className="gd-detail" ref={ref} aria-labelledby="gd-title" onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}>
    <div>
      <div className="gd-line"><h2 id="gd-title">{item.label}</h2><button onClick={close} aria-label="Close preview"><X/></button></div>
      <div className="gd-large" style={{background:item.css}}/>
      <p>{item.note}</p>
      <div className="gd-stops">{[...new Set(item.colors)].map(hex=><span key={hex}><i style={{background:hex}}/>{nameOf(hex)} <code>{hex}</code></span>)}</div>
      {!item.svg && <code className="gd-code">{cssOf(item)}</code>}
      <div className="gd-actions">
        <button onClick={()=>exportFile(item)}><Download/> PNG · 1920 × 1080</button>
        {item.svg && <button onClick={()=>download(svgURL(item.svg),filename(item)+'.svg')}>SVG</button>}
        <button onClick={()=>copy(item)}><Copy/> Copy CSS</button>
        <button aria-pressed={marked} onClick={()=>save(item.id)}>{marked?'Saved':'Save'}</button>
      </div>
      <output>{message}</output>
    </div>
  </dialog>;
}

export default function Directory({saved,filter,setFilter,query,setQuery,onToggleSave,onNavigate}) {
  const [item,select]=useState(null);
  const [message,notify]=useState('');
  useEffect(()=>{const timer=setTimeout(()=>notify(''),2600);return ()=>clearTimeout(timer)},[message]);
  async function copy(g) {
    try {await navigator.clipboard.writeText(cssOf(g));notify('CSS copied · '+g.label)}
    catch {window.prompt('Copy this background declaration',cssOf(g))}
  }
  async function exportFile(g) {
    try {await exportPNG(g);notify('PNG prepared · '+g.label)}
    catch {notify('PNG export failed. Try copying the CSS.')}
  }
  function preview(g) {
    notify('');
    select(g);
  }
  const groups=collections.map(([title,description,items])=>[title,description,items.filter(g=>{
    const dark=g.colors.filter(c=>['Ink','Secondary'].includes(nameOf(c))).length;
    const matches=(filter==='contrast'&&dark>0&&dark<g.colors.length)||filter==='all'||filter===title||(filter==='saved'&&saved.has(g.id));
    const text=[title,g.label,g.description,...g.colors,...g.colors.map(nameOf)].join(' ').toLowerCase();
    return matches&&query.trim().toLowerCase().split(/\s+/).every(word=>text.includes(word));
  })]).filter(([, ,items])=>items.length);
  const total=groups.reduce((sum,[,,items])=>sum+items.length,0);
  return <section className="view gd">
    <div className="brand-guide-heading"><div className="eyebrow">GRADIENTS</div><h1>Gradient directory</h1>
      <p>Choose a background for a banner, story or campaign. Open any swatch for colour values, placement tips and downloads.</p>
    </div>
    <div className="gd-tools">
      <div className="gd-tabs">{[['all','All'],...collections.map(([title])=>[title,title]),['contrast','High contrast'],['saved','Saved']].map(([value,label])=>
        <button key={value} aria-pressed={value===filter} onClick={()=>setFilter(value)}>{label}</button>)}</div>
      <label><Search/><input aria-label="Search gradients" placeholder="Name, colour or HEX" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button aria-label="Clear search" onClick={()=>setQuery('')}><X/></button>}</label>
    </div>
    {!total&&<div className="gd-empty"><h2>{filter==='saved'&&!saved.size?'No saved gradients yet':'No matching gradients'}</h2>
      <p>Use the bookmark on a swatch to save it on this device.</p><button onClick={()=>{setFilter('all');setQuery('')}}>Show all gradients →</button></div>}
    {groups.map(([title,description,items])=><section key={title} className="gd-group">
      <h2>{title} <small>{String(items.length).padStart(2,'0')}</small></h2><p>{description}</p>
      <div className="gd-grid">{items.map(g=><article key={g.id}>
        <button className="gd-art" style={{background:g.css}} aria-label={'Preview '+g.label} onClick={()=>preview(g)}><ArrowUpRight/></button>
        <div className="gd-line"><button className="gd-name" onClick={()=>preview(g)}>{g.label}</button>
          <button aria-label={'Save '+g.label} title="Save" aria-pressed={saved.has(g.id)} onClick={()=>onToggleSave(g.id)}><Bookmark fill={saved.has(g.id)?'currentColor':'none'}/></button>
          <button aria-label={'Copy CSS for '+g.label} title="Copy CSS" onClick={()=>copy(g)}><Copy/></button>
          <button aria-label={'Download PNG for '+g.label} title="Download PNG" onClick={()=>exportFile(g)}><Download/></button>
        </div>
      </article>)}</div>
    </section>)}
    {filter==='all'&&!query&&<section className="gd-group"><h2>Gradients in use</h2>
      <p>Keep photographs true to life. Give text its own area and check contrast at both ends of the blend.</p>
      <div className="gd-examples">
        <figure><div style={{background:collections[0][2][1].css}}><img src="/photo-studio/sceneries-reference.webp" alt="Travellers carrying a board on the beach"/><strong>Meet me<br/>by the sea.</strong></div><figcaption>Daylight · Keep the headline beside the photograph.</figcaption></figure>
        <figure><div style={{background:collections[1][2][4].css}}><strong>After hours</strong><span>LIVE MUSIC · 8 PM</span></div><figcaption>Night train · Set Cream type above the bright edge.</figcaption></figure>
      </div>
      <div className="gd-actions"><button onClick={()=>onNavigate('references')}>Browse references <ArrowUpRight/></button><button onClick={()=>onNavigate('palette')}>Colour guidelines <ArrowUpRight/></button></div>
    </section>}
    {item?<Detail item={item} close={()=>select(null)} copy={copy} marked={saved.has(item.id)} save={onToggleSave} exportFile={exportFile} message={message}/>:message&&<output className="gd-toast">{message}</output>}
  </section>;
}
