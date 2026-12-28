import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { REFERENCES } from '../data/references.js';
const FILTERS = ['All', 'Exterior', 'Effects', 'Social'];

export default function ReferenceLibrary() {
  const [filter,setFilter] = useState('All');
  const [query,setQuery] = useState('');
  const [active,setActive] = useState(null);

  const filtered = useMemo(() => REFERENCES.filter((item) => {
    const matchesCategory = filter === 'All' || item.category === filter;
    const haystack = `${item.title} ${item.technique} ${item.analysis} ${item.hostellerDirection}`.toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase());
  }),[filter,query]);

  return <section className="view references-view">
    <div className="section-heading"><div><div className="eyebrow">04 / LOCAL RESEARCH</div><h1>Reference library</h1><p className="section-description">Your supplied Pinterest screenshots, stored locally and organised by visual technique.</p></div><div className="counter"><strong>{REFERENCES.length}</strong><small>LOCAL REFERENCES</small></div></div>
    <div className="reference-toolbar">
      <label className="search-box"><Search size={15}/><input value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Search techniques, styles or notes..."/></label>
      <div className="filters">{FILTERS.map((item)=><button key={item} className={`filter-btn ${filter===item?'active':''}`} onClick={()=>setFilter(item)}>{item}</button>)}</div>
    </div>
    <div className="reference-grid">
      {filtered.map((item)=><button className="reference-card" key={item.id} onClick={()=>setActive(item)}>
        <span className="reference-image-wrap"><img src={item.image} alt={item.title} loading="lazy"/><span className="reference-open"><ArrowUpRight size={15}/></span></span>
        <span className="reference-card-meta"><span className="reference-category">{item.category} / {item.id.toUpperCase()}</span><strong>{item.title}</strong><small>{item.technique}</small></span>
      </button>)}
      {!filtered.length && <div className="empty-state">No references match that search.</div>}
    </div>
    {active && <div className="reference-modal-backdrop" role="presentation" onClick={()=>setActive(null)}>
      <section className="reference-modal" role="dialog" aria-modal="true" aria-label={active.title} onClick={(event)=>event.stopPropagation()}>
        <button className="reference-modal-close" onClick={()=>setActive(null)} aria-label="Close reference"><X size={18}/></button>
        <div className="reference-modal-image"><img src={active.image} alt={active.title}/></div>
        <div className="reference-modal-copy"><div className="eyebrow">{active.category} / {active.id.toUpperCase()}</div><h2>{active.title}</h2><p className="reference-technique">{active.technique}</p><h3>What we're taking from it</h3><p>{active.analysis}</p><h3>Hosteller interpretation</h3><p>{active.hostellerDirection}</p><small>Source: {active.source}</small></div>
      </section>
    </div>}
  </section>;
}
