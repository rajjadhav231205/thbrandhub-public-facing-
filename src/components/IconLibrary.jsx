import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search, SlidersHorizontal, X, Copy, Download, Check,
  ChevronDown, Cuboid, Grid3X3, ArrowUpDown,
} from 'lucide-react';
import {
  iconCatalog, categories, categoryData, custom3D, weights,
} from '../data/iconData.js';
import './IconLibrary.css';

const SIZES = [16, 20, 24, 32, 48, 64, 96];
const PAGE_SIZE = 180;
const WEIGHT_FOLDER = {
  Regular: 'regular',
  Light: 'light',
  Thin: 'thin',
  Bold: 'bold',
  Fill: 'fill',
  Duotone: 'duotone',
};
const svgCache = new Map();

const titleCase = (value = '') => value
  .split(/[-\s]+/)
  .filter(Boolean)
  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
  .join(' ');

async function loadLocalSvg(path) {
  if (!svgCache.has(path)) {
    svgCache.set(path, fetch(path).then((response) => {
      if (!response.ok) throw new Error(`Unable to load local icon: ${path}`);
      return response.text();
    }));
  }
  return svgCache.get(path);
}

function colourSvg(raw, size, primaryColor, secondaryColor, duotone = false) {
  let svg = raw.replace(/<svg\b([^>]*)>/i, (_match, attributes) => {
    const clean = attributes
      .replace(/\s(width|height|fill|color|style|aria-hidden|focusable)="[^"]*"/gi, '');
    return `<svg${clean} width="${size}" height="${size}" fill="${primaryColor}" color="${primaryColor}" aria-hidden="true" focusable="false" style="display:block;overflow:visible">`;
  });

  if (duotone) {
    svg = svg.replace(/<path\b([^>]*)>/gi, (_match, attributes) => {
      const opacityMatch = attributes.match(/\sopacity="([^"]+)"/i);
      const opacity = opacityMatch ? Number(opacityMatch[1]) : 1;
      const fill = opacity < 1 ? secondaryColor : primaryColor;
      const clean = attributes.replace(/\sfill="[^"]*"/gi, '');
      return `<path${clean} fill="${fill}">`;
    });
  } else {
    svg = svg.replace(/fill="currentColor"/gi, `fill="${primaryColor}"`);
    svg = svg.replace(/<path\b([^>]*)>/gi, (_match, attributes) => {
      const clean = attributes.replace(/\sfill="[^"]*"/gi, '');
      return `<path${clean} fill="${primaryColor}">`;
    });
  }

  return svg;
}

function IconPreview({ item, collection, size, weight, primaryColor, secondaryColor }) {
  const isPhosphor = collection === 'phosphor';
  const path = isPhosphor
    ? `/icons/phosphor/${WEIGHT_FOLDER[weight]}/${item.name}.svg`
    : item.file;
  const [markup, setMarkup] = useState('');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    setFailed(false);
    loadLocalSvg(path)
      .then((raw) => {
        if (!alive) return;
        const next = isPhosphor
          ? colourSvg(raw, size, primaryColor, secondaryColor, weight === 'Duotone')
          : colourSvg(raw, size, primaryColor, secondaryColor, false);
        setMarkup(next);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => { alive = false; };
  }, [path, size, primaryColor, secondaryColor, weight, isPhosphor]);

  if (failed) return <span className="il-icon-fallback">SVG unavailable</span>;
  if (!markup) return <span className="il-icon-loading" aria-hidden="true" />;

  return (
    <span
      className="il-inline-svg"
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}

export default function IconLibrary({ theme = 'light' }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [subcategory, setSubcategory] = useState('all');
  const [collection, setCollection] = useState(() => location.hash === '#icon-library-3d' ? '3d' : 'phosphor');
  const [weight, setWeight] = useState('Regular');
  const [size, setSize] = useState(32);
  const [selected, setSelected] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [primaryColor, setPrimaryColor] = useState(() => theme === 'dark' ? '#FAFAEF' : '#181818');
  const [primaryManual, setPrimaryManual] = useState(false);
  const [secondaryColor, setSecondaryColor] = useState('#646464');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [toast, setToast] = useState('');
  const [sortOrder, setSortOrder] = useState('az');
  const detailPreviewRef = useRef(null);
  const toastTimer = useRef(null);

  const categoryItems = useMemo(
    () => categories.filter(([id]) => id !== 'all').map(([id, label]) => ({ id, label })),
    []
  );

  const source = collection === 'phosphor' ? iconCatalog : custom3D;
  const activeSubcategories = useMemo(() => {
    if (category === 'all') return [];
    if (collection === '3d') {
      return [...new Set(custom3D.filter(item => item.category === category).map(item => item.subcategory))];
    }
    return categoryData.find((item) => item.id === category)?.subtopics || [];
  }, [category, collection]);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const result = source.filter((item) => {
      const searchable = [
        item.name, item.label || '', item.category || '',
        item.subcategory || '', ...(item.tags || []),
      ].join(' ').toLowerCase();

      return searchable.includes(normalizedQuery)
        && (category === 'all' || item.category === category)
        && (subcategory === 'all' || item.subcategory === subcategory);
    });

    return result.sort((a, b) => {
      const comparison = (a.label || a.name).localeCompare(b.label || b.name);
      return sortOrder === 'za' ? -comparison : comparison;
    });
  }, [source, query, category, subcategory, sortOrder, collection]);

  const visibleItems = filtered.slice(0, visibleCount);
  const currentIconCount = collection === 'phosphor' ? iconCatalog.length : custom3D.length;

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, category, subcategory, collection, sortOrder]);

  useEffect(() => {
    if (!primaryManual) setPrimaryColor(theme === 'dark' ? '#FAFAEF' : '#181818');
  }, [theme, primaryManual]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  useEffect(() => {
    if (!selected) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2200);
  };

  const resetCollection = (next) => {
    setQuery('');
    setCollection(next);
    setCategory('all');
    setSubcategory('all');
    setSelected(null);
  };

  useEffect(() => {
    const sync = () => resetCollection(location.hash === '#icon-library-3d' ? '3d' : 'phosphor');
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const changeCollection = (next) => {
    history.replaceState(null, '', next === '3d' ? '#icon-library-3d' : '#icon-library');
    resetCollection(next);
  };

  const chooseCategory = (next) => {
    setCategory(next);
    setSubcategory('all');
  };

  const chooseItem = (item) => setSelected({ ...item, collection });

  const getSelectedSvg = async () => {
    const raw = await loadLocalSvg(`/icons/phosphor/${WEIGHT_FOLDER[weight]}/${selected.name}.svg`);
    return colourSvg(raw, size, primaryColor, secondaryColor, weight === 'Duotone');
  };

  const copyAsset = async () => {
    try {
      if (selected.collection === '3d') {
        const png = fetch(selected.file).then(response => {
          if (!response.ok) throw new Error('Image unavailable');
          return response.blob();
        });
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
        return notify('PNG copied to clipboard');
      }
      const svg = await getSelectedSvg();
      if (!svg) return notify('Unable to generate SVG');
      await navigator.clipboard.writeText(svg);
      notify('SVG copied to clipboard');
    } catch {
      notify('Unable to copy. Try downloading the file.');
    }
  };

  const downloadAsset = async () => {
    if (selected.collection === '3d') {
      const link = document.createElement('a');
      link.href = selected.file;
      link.download = selected.name + '.png';
      link.click();
      return;
    }
    try {
      const svg = await getSelectedSvg();
      if (!svg) return notify('Unable to generate SVG');
      const blob = new Blob([svg], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${selected.name}-${weight.toLowerCase()}.svg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      notify('SVG downloaded');
    } catch {
      notify('Download failed');
    }
  };

  const copyUsage = async () => {
    if (!selected) return;
    const path = selected.collection === 'phosphor'
      ? `/icons/phosphor/${WEIGHT_FOLDER[weight]}/${selected.name}.svg`
      : selected.file;
    const displaySize = selected.collection === '3d' ? 192 : size;
    const snippet = `<img src="${path}" width="${displaySize}" height="${displaySize}" alt="${selected.label || titleCase(selected.name)}" />`;
    try {
      await navigator.clipboard.writeText(snippet);
      notify('Local usage snippet copied');
    } catch {
      notify('Unable to copy snippet');
    }
  };

  const categoryCount = (id) => source.filter((item) => item.category === id).length;

  return (
    <section className="view icon-library">
      <div className="il-heading">
        <div>
          <div className="eyebrow">BRAND FOUNDATION / ICONOGRAPHY</div>
          <h1>Icon library<span className="il-period">.</span></h1>
          <p className="section-description">
            1,512 Phosphor icons, six local weights and {custom3D.length} 3D assets. {' '}
            {collection === '3d' && <a href="#icons-3d" style={{color: 'inherit'}}>3D icon guidelines</a>}
          </p>
        </div>
        <div className="il-total">
          <strong>{currentIconCount.toLocaleString('en-IN')}</strong>
          <span>{collection === 'phosphor' ? 'PHOSPHOR ICONS' : '3D ASSETS'}</span>
        </div>
      </div>

      <div className="il-toolbar">
        <div className="il-search">
          <Search size={17} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={collection === 'phosphor' ? 'Search 1,512 local icons by name or keyword...' : 'Search 3D assets...'}
            aria-label="Search icons"
          />
          {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={14}/></button>}
        </div>
        <button
          type="button"
          className={`il-filter-toggle ${showFilters ? 'active' : ''}`}
          onClick={() => setShowFilters((value) => !value)}
        >
          <SlidersHorizontal size={15}/> Filters <ChevronDown size={13}/>
        </button>
      </div>

      {showFilters && (
        <div className="il-advanced-filters">
          <div className="il-field">
            <label>COLLECTION</label>
            <div className="il-segmented">
              <button type="button" className={collection === 'phosphor' ? 'selected' : ''} onClick={() => changeCollection('phosphor')}>2D Phosphor <span>1,512</span></button>
              <button type="button" className={collection === '3d' ? 'selected' : ''} onClick={() => changeCollection('3d')}>3D Assets <span>{custom3D.length}</span></button>
            </div>
          </div>
          <div className="il-field">
            <label>CATEGORY</label>
            <select value={category} onChange={(event) => chooseCategory(event.target.value)}>
              <option value="all">All categories</option>
              {categoryItems.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </div>
          <div className="il-field">
            <label>SUBCATEGORY</label>
            <select value={subcategory} onChange={(event) => setSubcategory(event.target.value)} disabled={category === 'all'}>
              <option value="all">All subcategories</option>
              {activeSubcategories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
          <div className="il-field">
            <label>SORT</label>
            <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
              <option value="az">A to Z</option>
              <option value="za">Z to A</option>
            </select>
          </div>
        </div>
      )}

      <div className="il-collection-row">
        <div className="il-collection-switch">
          <button type="button" className={collection === 'phosphor' ? 'active' : ''} onClick={() => changeCollection('phosphor')}>
            <Grid3X3 size={15}/> Phosphor Icons <span>{iconCatalog.length.toLocaleString('en-IN')}</span>
          </button>
          <button type="button" className={collection === '3d' ? 'active' : ''} onClick={() => changeCollection('3d')}>
            <Cuboid size={15}/> 3D Assets <span>{custom3D.length}</span>
          </button>
        </div>
        <span className="il-results-count">{filtered.length.toLocaleString('en-IN')} RESULTS</span>
      </div>

      {collection === 'phosphor' && (
        <div className="il-style-controls">
          <div className="il-control-label">
            <span>WEIGHT / THICKNESS</span>
            <strong>{weight}</strong>
          </div>
          <div className="il-weight-options">
            {weights.map((value) => (
              <button key={value} type="button" className={weight === value ? 'selected' : ''} onClick={() => setWeight(value)}>{value}</button>
            ))}
          </div>
          <div className="il-size-options">
            <label htmlFor="il-size">SIZE</label>
            <select id="il-size" value={size} onChange={(event) => setSize(Number(event.target.value))}>
              {SIZES.map((value) => <option key={value} value={value}>{value}px</option>)}
            </select>
          </div>
        </div>
      )}

      <div className="il-category-strip">
        <button type="button" className={category === 'all' ? 'selected' : ''} onClick={() => chooseCategory('all')}>
          All <span>{source.length.toLocaleString('en-IN')}</span>
        </button>
        {categoryItems.map((item) => (
          <button type="button" key={item.id} className={category === item.id ? 'selected' : ''} onClick={() => chooseCategory(item.id)}>
            {item.label}<span>{categoryCount(item.id).toLocaleString('en-IN')}</span>
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <>
          <div className="il-grid" data-collection={collection}>
            {visibleItems.map((item) => (
              <button type="button" key={`${collection}-${item.name}`} className="il-icon-card" onClick={() => chooseItem(item)}>
                <div className="il-icon-visual">
                  {collection === '3d'
                    ? <img className="il-asset-image" src={`/icons/3d/previews/${item.name}.webp`} alt={item.label} loading="lazy"/>
                    : <IconPreview item={item} collection={collection} size={size} weight={weight} primaryColor={primaryColor} secondaryColor={secondaryColor}/>
                  }
                </div>
                <div className="il-icon-card-meta">
                  <strong>{item.label || titleCase(item.name)}</strong>
                  <span>{item.subcategory || titleCase(item.category)}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="il-grid-footer">
            <span>SHOWING {visibleItems.length.toLocaleString('en-IN')} OF {filtered.length.toLocaleString('en-IN')}</span>
            {visibleCount < filtered.length && (
              <button type="button" onClick={() => setVisibleCount((value) => value + PAGE_SIZE)}>
                Load more icons <ChevronDown size={14}/>
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="il-empty">
          <Search size={25}/>
          <strong>No icons found</strong>
          <span>Try another search or category.</span>
          <button type="button" onClick={() => { setQuery(''); chooseCategory('all'); }}>Clear filters</button>
        </div>
      )}

      {selected && (
        <div className="il-backdrop" onMouseDown={() => setSelected(null)}>
          <aside className="il-detail-panel" onMouseDown={(event) => event.stopPropagation()}>
            <div className="il-detail-header">
              <div><span className="il-kicker">LOCAL ASSET DETAILS</span><strong>{selected.label || titleCase(selected.name)}</strong></div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close details"><X size={18}/></button>
            </div>

            <div className="il-detail-preview" ref={detailPreviewRef}>
              {selected.collection === '3d'
                ? <img className="il-asset-image" src={selected.file} alt={selected.label} />
                : <IconPreview item={selected} collection="phosphor" size={size * 2} weight={weight} primaryColor={primaryColor} secondaryColor={secondaryColor}/>
              }
            </div>

            <div className="il-detail-identity">
              <div><h2>{selected.label || titleCase(selected.name)}</h2><p>{selected.collection === 'phosphor' ? 'Local Phosphor SVG' : 'Hosteller 3D · Transparent PNG · 768 × 768'}</p></div>
              <span>{titleCase(selected.category)}</span>
            </div>

            {selected.collection === 'phosphor' && (
              <div className="il-detail-controls">
                <div className="il-detail-field">
                  <div className="il-control-label"><span>SIZE</span><strong>{size}px</strong></div>
                  <div className="il-size-pills">
                    {SIZES.map((value) => <button key={value} type="button" className={size === value ? 'selected' : ''} onClick={() => setSize(value)}>{value}</button>)}
                  </div>
                </div>
                <div className="il-detail-field">
                  <div className="il-control-label"><span>WEIGHT / THICKNESS</span><strong>{weight}</strong></div>
                  <div className="il-weight-options drawer">
                    {weights.map((value) => <button key={value} type="button" className={weight === value ? 'selected' : ''} onClick={() => setWeight(value)}>{value}</button>)}
                  </div>
                </div>
                <div className="il-detail-field">
                  <div className="il-control-label"><span>PRIMARY COLOUR</span><strong className="il-mono">{primaryColor}</strong></div>
                  <input type="color" value={primaryColor} onChange={(event) => { setPrimaryManual(true); setPrimaryColor(event.target.value); }}/>
                  {primaryManual && <button type="button" className="il-reset-colour" onClick={() => { setPrimaryManual(false); setPrimaryColor(theme === 'dark' ? '#FAFAEF' : '#181818'); }}>Reset to theme default</button>}
                </div>
                <div className="il-detail-field">
                  <div className="il-control-label"><span>DUOTONE COLOUR</span><strong className="il-mono">{secondaryColor}</strong></div>
                  <input type="color" value={secondaryColor} onChange={(event) => setSecondaryColor(event.target.value)}/>
                </div>
              </div>
            )}

            <div className="il-detail-specs">
              <div><span>COLLECTION</span><strong>{selected.collection === 'phosphor' ? 'Phosphor' : 'Custom 3D'}</strong></div>
              <div><span>{selected.collection === 'phosphor' ? 'WEIGHT' : 'SIZE'}</span><strong>{selected.collection === 'phosphor' ? weight : '768 × 768 px'}</strong></div>
              <div><span>CATEGORY</span><strong>{titleCase(selected.category)}</strong></div>
              <div><span>SUBCATEGORY</span><strong>{selected.subcategory || '—'}</strong></div>
              <div><span>FORMAT</span><strong>{selected.collection === 'phosphor' ? 'Local SVG' : 'Transparent PNG'}</strong></div>
            </div>

            <div className="il-detail-actions">
              <button type="button" className="primary" onClick={copyAsset}><Copy size={15}/> Copy {selected.collection === 'phosphor' ? 'SVG' : 'PNG'}</button>
              <div className="il-detail-action-row">
                <button type="button" onClick={downloadAsset}><Download size={15}/> Download</button>
                <button type="button" onClick={copyUsage}><Copy size={15}/> Copy local usage</button>
              </div>
            </div>
            <p className="il-detail-foot">This icon is served from the local project. It does not open an external icon website or call a remote icon service.</p>
          </aside>
        </div>
      )}

      {toast && <div className="il-toast"><Check size={15}/>{toast}</div>}
    </section>
  );
}
