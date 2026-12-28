import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Command, Search } from 'lucide-react';

export default function HomePage({ items, onNavigate }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return items.filter((item) => item.featured).slice(0, 5);
    return items.filter((item) => `${item.label} ${item.group} ${item.keywords || ''}`.toLowerCase().includes(value)).slice(0, 8);
  }, [items, query]);

  const openResult = (item) => {
    if (!item) return;
    onNavigate(item.id);
    setQuery('');
    setFocused(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      openResult(results[0]);
    }
    if (event.key === 'Escape') {
      setQuery('');
      setFocused(false);
      inputRef.current?.blur();
    }
  };

  return (
    <section className="home-page">
      <div className="home-search-composition">
        <div className="home-kicker">THE HOSTELLER / BRAND FOUNDATION</div>
        <h1>What are you looking for?</h1>
        <p className="home-description">Search the brand system, explore gradients or find a design reference.</p>

        <div className={`home-search-shell ${focused ? 'is-focused' : ''}`}>
          <div className="home-search-glow" aria-hidden="true" />
          <label className="home-search-field">
            <Search size={20} strokeWidth={1.8} />
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => window.setTimeout(() => setFocused(false), 140)}
              onKeyDown={handleKeyDown}
              placeholder="Search gradients, typography, motion..."
              aria-label="Search the Hosteller brand hub"
            />
            <kbd><Command size={12} /> SPACE</kbd>
          </label>
          {(focused || query) && <div className="home-search-results">
            <div className="search-results-label">{query ? 'SEARCH RESULTS' : 'QUICK ACCESS'}</div>
            {results.length ? results.map((item) => (
              <button type="button" key={item.id} className="search-result-row" onMouseDown={(event) => event.preventDefault()} onClick={() => openResult(item)}>
                <span className="search-result-copy"><strong>{item.label}</strong><small>{item.group}</small></span>
                <ArrowUpRight size={15} />
              </button>
            )) : <div className="search-no-results">No matches. Try another keyword.</div>}
          </div>}
        </div>

        <div className="home-shortcut-note">PRESS <kbd><Command size={11} /> SPACE</kbd> ANYWHERE TO OPEN QUICK SEARCH</div>

        <div className="home-quick-links">
          {items.filter((item) => ['generator', 'directory', 'references', 'palette'].includes(item.id)).map((item) => (
            <button type="button" key={item.id} onClick={() => onNavigate(item.id)}>{item.label}<ArrowUpRight size={13} /></button>
          ))}
        </div>
      </div>
    </section>
  );
}
