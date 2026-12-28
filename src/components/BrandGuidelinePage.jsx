import React from 'react';
import { ArrowUpRight, Copy, ExternalLink, Info } from 'lucide-react';
import { BRAND_RELEASE } from '../data/brandGuidelines.js';

const LOCAL_GUIDELINE_IDS = [
  'introduction', 'strategy', 'logo', 'typography', 'motion', 'layout',
  'components', 'photography', 'illustration', 'iconography', 'language',
  'applications', 'resources',
];

function CopyButton({ value, label = 'Copy' }) {
  const copy = async (event) => {
    event.stopPropagation();
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(value);
      button.dataset.copied = 'true';
      button.setAttribute('aria-label', 'Copied');
      window.setTimeout(() => {
        button.dataset.copied = 'false';
        button.setAttribute('aria-label', label);
      }, 1200);
    } catch {
      // Clipboard access can be restricted on non-secure local contexts.
    }
  };
  return <button className="guide-copy" onClick={copy} aria-label={label} title={label}><Copy size={13}/><span>{label}</span></button>;
}

function ColourTokens({ tokens, onChoose }) {
  return <section className="guide-section">
    <div className="guide-section-heading"><div><span className="guide-kicker">MASTER TOKENS</span><h2>Source palette</h2></div><span className="guide-section-count">{tokens.length} COLOURS</span></div>
    <div className="guide-token-grid">
      {tokens.map((token) => <article className="guide-token" key={token.hex}>
        <div className="guide-token-swatch" style={{ background: token.hex }}><span>{token.hex}</span></div>
        <div className="guide-token-copy"><strong>{token.name}</strong><small>{token.role}</small><div className="guide-token-bottom"><code>{token.hex}</code><div className="guide-token-actions"><button className="guide-use-token" onClick={() => onChoose?.(token.hex)}>Use in generator</button><CopyButton value={token.hex} /></div></div></div>
      </article>)}
    </div>
  </section>;
}

function Typefaces({ typefaces }) {
  return <section className="guide-section">
    <div className="guide-section-heading"><div><span className="guide-kicker">TYPE SYSTEM</span><h2>Three faces, three jobs</h2></div></div>
    <div className="guide-type-grid">
      {typefaces.map((face) => <article className="guide-type-card" key={face.name}>
        <div className="guide-type-sample" style={{ fontFamily: face.name === 'Roboto Slab' ? 'Roboto Slab, serif' : face.name === 'IBM Plex Mono' ? 'IBM Plex Mono, monospace' : 'DM Sans, sans-serif' }}>{face.sample}</div>
        <div className="guide-type-info"><strong>{face.name}</strong><span>{face.role}</span><small>{face.weights}</small><p>{face.note}</p></div>
      </article>)}
    </div>
  </section>;
}

function Metrics({ metrics }) {
  return <div className="guide-metrics">
    {metrics.map((metric) => <div className="guide-metric" key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
  </div>;
}

export default function BrandGuidelinePage({ page, onNavigate, onChoosePaletteColor, viewMode = 'full' }) {
  if (!page) return null;
  const currentIndex = LOCAL_GUIDELINE_IDS.indexOf(page.id);
  const typeMode = ['typeface', 'type-basics', 'type-scale'].includes(viewMode);
  const visibleTypefaces = page.id === 'typography' && (viewMode === 'full' || viewMode === 'typeface');
  const visibleSections = page.id === 'typography' && viewMode === 'typeface'
    ? []
    : page.id === 'typography' && viewMode === 'type-basics'
      ? page.sections?.filter((section) => section.title === 'Craft rules')
      : page.id === 'typography' && viewMode === 'type-scale'
        ? page.sections?.filter((section) => section.title === 'Hierarchy')
        : page.sections;
  const pageTitle = viewMode === 'typeface' ? 'Typeface' : viewMode === 'type-basics' ? 'Type basics' : viewMode === 'type-scale' ? 'Type scale' : page.title;
  const pageSummary = viewMode === 'typeface'
    ? 'The three type families used across The Hosteller, with their roles, weights and specimen settings.'
    : viewMode === 'type-basics'
      ? 'Practical craft rules for setting and using type consistently.'
      : viewMode === 'type-scale'
        ? 'The approved hierarchy for display, headlines, subheads, cards, body copy and data.'
        : page.summary;
  return <section className="view brand-guide-page">
    <div className="brand-guide-header">
      <div className="brand-guide-heading">
        <div className="eyebrow">BRAND FOUNDATION / {page.number} OF 14 / {page.category.toUpperCase()}</div>
        <h1>{pageTitle}</h1>
        <p>{pageSummary}</p>
      </div>
      <a className="guide-source-link" href={page.sourceUrl} target="_blank" rel="noreferrer">Open official guideline <ExternalLink size={13}/></a>
    </div>

    <div className="guide-release-line">
      <span><span className="guide-release-dot"/> SOURCE OF TRUTH</span>
      <span>THE HOSTELLER BRAND FOUNDATION · V{BRAND_RELEASE.version} · {BRAND_RELEASE.date.toUpperCase()}</span>
    </div>

    {page.id === 'photography' && <section className="guide-section">
      <div className="guide-section-heading">
        <div><span className="guide-kicker">LOCAL WORKSPACE</span><h2>Hosteller Photo Studio</h2></div>
      </div>
      <article className="guide-highlight-card">
        <h3>Build consistent photography prompts</h3>
        <p>Open the integrated Photo Studio to create destination-aware prompts for hostel exteriors, interiors, food, people and travel. The workspace runs inside this local Brand Hub.</p>
        <button type="button" className="outline-btn" onClick={() => onNavigate('photo-studio')}>Open local Photo Studio <ArrowUpRight size={13}/></button>
      </article>
    </section>}
    {page.id === 'iconography' && <section className="guide-section">
      <div className="guide-section-heading">
        <div><span className="guide-kicker">LOCAL ASSET LIBRARY</span><h2>Browse the complete icon set</h2></div>
      </div>
      <article className="guide-highlight-card">
        <h3>1,512 Phosphor icons · 6 weights · 8 custom 3D assets</h3>
        <p>Search, preview, recolour, copy and download icons directly from this project. The full SVG collection is bundled locally; opening it does not redirect to an external icon website.</p>
        <button type="button" className="outline-btn" onClick={() => onNavigate('icon-library')}>Open local Icon Library <ArrowUpRight size={13}/></button>
      </article>
    </section>}
    {page.metrics && <Metrics metrics={page.metrics}/>}
    {page.tokens && <ColourTokens tokens={page.tokens} onChoose={onChoosePaletteColor}/>}
    {visibleTypefaces && page.typefaces && <Typefaces typefaces={page.typefaces}/>}

    {(!typeMode || viewMode === 'full') && page.highlights?.length > 0 && <section className="guide-section">
      <div className="guide-section-heading"><div><span className="guide-kicker">CORE PRINCIPLES</span><h2>{page.id === 'strategy' ? 'The three moments' : 'The essentials'}</h2></div><span className="guide-section-count">{String(page.highlights.length).padStart(2, '0')} ITEMS</span></div>
      <div className="guide-highlight-grid">
        {page.highlights.map((item, index) => <article className="guide-highlight-card" key={item.title}>
          <div className="guide-highlight-top"><span className="guide-index">{String(index + 1).padStart(2, '0')}</span>{item.eyebrow && <span className="guide-highlight-eyebrow">{item.eyebrow}</span>}</div>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </article>)}
      </div>
    </section>}

    {visibleSections?.length > 0 && <section className="guide-section">
      <div className="guide-section-heading"><div><span className="guide-kicker">GUIDELINES</span><h2>Rules and application</h2></div></div>
      <div className="guide-rule-list">
        {visibleSections.map((section, index) => <article className="guide-rule-card" key={section.title}>
          <div className="guide-rule-index">{String(index + 1).padStart(2, '0')}</div>
          <div className="guide-rule-content"><h3>{section.title}</h3>{section.body && <p>{section.body}</p>}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</div>
          {section.title === 'Approved easing' && <CopyButton value="cubic-bezier(0.22, 1, 0.36, 1)" label="Copy curve"/>}
        </article>)}
      </div>
    </section>}

    {page.id === 'resources' && <section className="guide-section">
      <div className="guide-section-heading"><div><span className="guide-kicker">OFFICIAL SOURCE</span><h2>Brand Foundation links</h2></div></div>
      <div className="guide-resource-grid">
        <a href={BRAND_RELEASE.url} target="_blank" rel="noreferrer" className="guide-resource-card"><span>01 / BRAND HUB</span><strong>Open the full foundation</strong><small>All 14 sections and the live rule register.</small><ArrowUpRight size={16}/></a>
        <a href={BRAND_RELEASE.brandFile} target="_blank" rel="noreferrer" className="guide-resource-card"><span>02 / AI BRAND FILE</span><strong>Open brand.md</strong><small>Rules, values and file links in one text file.</small><ArrowUpRight size={16}/></a>
      </div>
    </section>}

    <div className="guide-page-footer">
      <div><Info size={15}/><span>This local page is a working summary. Confirm current status and downloads in the official Brand Foundation before public or permanent use.</span></div>
      <div className="guide-page-nav">
        {currentIndex > 0 && <button className="outline-btn" onClick={() => onNavigate(`guide-${LOCAL_GUIDELINE_IDS[currentIndex - 1]}`)}>Previous section</button>}
        {currentIndex >= 0 && currentIndex < LOCAL_GUIDELINE_IDS.length - 1 && <button className="outline-btn" onClick={() => onNavigate(`guide-${LOCAL_GUIDELINE_IDS[currentIndex + 1]}`)}>Next section <ArrowUpRight size={13}/></button>}
      </div>
    </div>
  </section>;
}
