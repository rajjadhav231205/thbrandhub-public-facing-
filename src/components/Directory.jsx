import React from 'react';
import { Copy, Heart, Search } from 'lucide-react';
export default function Directory({ gradients, saved, filter, setFilter, query, setQuery, onOpen, onToggleSave, onCopy }) {
  const filtered = gradients.filter((gradient) => {
    const matchesQuery = `${gradient.label} ${gradient.description}`.toLowerCase().includes(query.trim().toLowerCase());
    if (!matchesQuery) return false;
    if (filter === 'saved') return saved.has(gradient.id);
    if (filter === 'contrast') return gradient.highContrast;
    return true;
  });
  return <section className="view directory-view">
    <div className="section-heading"><div><div className="eyebrow">02 / EXPLORE</div><h1>Gradient directory</h1><p className="section-description">Browse the 30 directional combinations. Select a swatch to edit it.</p></div><div className="counter"><strong>{filtered.length}</strong><small>GRADIENTS SHOWN</small></div></div>
    <div className="directory-toolbar">
      <label className="search-box"><Search size={15}/><input value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Search colours or mood..." aria-label="Search gradients"/></label>
      <div className="filters">{[['all','All'],['contrast','High contrast'],['saved','Saved']].map(([value,label])=><button key={value} className={`filter-btn ${filter===value?'active':''}`} onClick={()=>setFilter(value)}>{label}{value==='saved'?' ♥':''}</button>)}</div>
    </div>
    <div className="gradient-grid">
      {filtered.length ? filtered.map((gradient,index)=><article className="gradient-card" key={gradient.id}>
        <button className="gradient-swatch" onClick={()=>onOpen(gradient)} style={{background:gradient.css}} aria-label={`Edit ${gradient.label}`}><span className="gradient-number">{String(index+1).padStart(2,'0')}</span><span className="gradient-open">EDIT GRADIENT ↗</span></button>
        <div className="card-info"><div><h2>{gradient.label}</h2><p>{gradient.description}</p></div><button className={`save-btn ${saved.has(gradient.id)?'saved':''}`} onClick={()=>onToggleSave(gradient.id)} aria-label={saved.has(gradient.id)?'Unsave gradient':'Save gradient'}><Heart size={17} fill={saved.has(gradient.id)?'currentColor':'none'}/></button></div>
        <div className="card-bottom"><span>{gradient.colors[0]}</span><span className="card-gradient-line" style={{background:`linear-gradient(90deg,${gradient.colors.join(',')})`}}/><span>{gradient.colors[1]}</span><button className="copy-card" onClick={()=>onCopy(gradient)} aria-label={`Copy ${gradient.label} CSS`}><Copy size={14}/></button></div>
      </article>) : <div className="empty-state">No gradients found. Try another search or filter.</div>}
    </div>
  </section>;
}
