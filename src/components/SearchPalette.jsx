import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Command, Search } from 'lucide-react';

export default function SearchPalette({ open, onClose, items, onNavigate }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    const filtered = value
      ? items.filter((item) => `${item.label} ${item.group} ${item.keywords || ''}`.toLowerCase().includes(value))
      : items.filter((item) => item.featured).slice(0, 7);
    return filtered.slice(0, 9);
  }, [items, query]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    setActiveIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => setActiveIndex(0), [query]);

  if (!open) return null;

  const choose = (item) => {
    if (!item) return;
    onNavigate(item.id);
    onClose();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) => Math.min(current + 1, results.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      choose(results[activeIndex]);
    }
  };

  return (
    <div className="command-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="command-palette" role="dialog" aria-modal="true" aria-label="Quick search">
        <div className="command-search-row">
          <Search size={19} strokeWidth={1.8} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search the Hosteller brand hub..."
            aria-label="Search the Hosteller brand hub"
          />
          <kbd>ESC</kbd>
        </div>
        <div className="command-results">
          <div className="search-results-label">{query ? 'RESULTS' : 'QUICK ACCESS'}</div>
          {results.length ? results.map((item, index) => (
            <button
              type="button"
              key={item.id}
              className={`search-result-row ${index === activeIndex ? 'is-selected' : ''}`}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => choose(item)}
            >
              <span className="search-result-copy"><strong>{item.label}</strong><small>{item.group}</small></span>
              <ArrowUpRight size={15} />
            </button>
          )) : <div className="search-no-results">No matches. Try another keyword.</div>}
        </div>
        <div className="command-palette-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
          <span><kbd>↵</kbd> Open</span>
          <span><kbd><Command size={10}/> SPACE</kbd> Quick search</span>
        </div>
      </section>
    </div>
  );
}
