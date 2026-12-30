import { Typography, Photography } from './Guidebook.jsx';
import { LogoGuide, IconGuide } from './IdentityGuides.jsx';
import React from 'react';
import { ArrowUpRight, Copy, ExternalLink, Info } from 'lucide-react';
import { BRAND_RELEASE } from '../data/brandGuidelines.js';

const LOCAL_GUIDELINE_IDS = [
  'introduction', 'strategy', 'logo', 'typography',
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
        <div className="guide-token-copy"><strong>{token.name}</strong><small>{token.role}</small><div className="guide-token-bottom"><code>{token.hex}</code><div className="guide-token-actions"><button className="guide-use-token" onClick={() => onChoose?.(token.hex)}>View gradients</button><CopyButton value={token.hex} /></div></div></div>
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
  if (page.id === 'typography') return <Typography mode={viewMode} faces={page.typefaces} onNavigate={onNavigate}/>;
  if (page.id === 'photography') return <Photography onNavigate={onNavigate}/>;
  const currentIndex = LOCAL_GUIDELINE_IDS.indexOf(page.id);
  return <section className="view brand-guide-page">
    <div className="brand-guide-header">
      <div className="brand-guide-heading">
        <div className="eyebrow">{page.category.toUpperCase()}</div>
        <h1>{page.title}</h1>
        <p>{page.summary}</p>
      </div>
      <a className="guide-source-link" href={page.sourceUrl} target="_blank" rel="noreferrer">Open official guideline <ExternalLink size={13}/></a>
    </div>

    {page.id === 'logo' && <LogoGuide />}
    {page.id === 'iconography' && <IconGuide onNavigate={onNavigate} />}
    {page.metrics && <Metrics metrics={page.metrics}/>}
    {page.tokens && <ColourTokens tokens={page.tokens} onChoose={onChoosePaletteColor}/>}

    {page.highlights?.length > 0 && <section className="guide-section">
      <div className="guide-section-heading"><div><span className="guide-kicker">CORE PRINCIPLES</span><h2>{page.id === 'strategy' ? 'The three moments' : 'The essentials'}</h2></div><span className="guide-section-count">{String(page.highlights.length).padStart(2, '0')} ITEMS</span></div>
      <div className="guide-highlight-grid">
        {page.highlights.map((item, index) => <article className="guide-highlight-card" key={item.title}>
          <div className="guide-highlight-top"><span className="guide-index">{String(index + 1).padStart(2, '0')}</span>{item.eyebrow && <span className="guide-highlight-eyebrow">{item.eyebrow}</span>}</div>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </article>)}
      </div>
    </section>}

    {page.sections?.length > 0 && <section className="guide-section">
      <div className="guide-section-heading"><div><span className="guide-kicker">GUIDELINES</span><h2>Rules and application</h2></div></div>
      <div className="guide-rule-list">
        {page.sections.map((section, index) => <article className="guide-rule-card" key={section.title}>
          <div className="guide-rule-index">{String(index + 1).padStart(2, '0')}</div>
          <div className="guide-rule-content"><h3>{section.title}</h3>{section.body && <p>{section.body}</p>}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</div>
        </article>)}
      </div>
    </section>}

    {page.id === 'resources' && <section className="guide-section">
      <div className="guide-section-heading"><div><span className="guide-kicker">OFFICIAL SOURCE</span><h2>Brand Foundation links</h2></div></div>
      <div className="guide-resource-grid">
        <a href={BRAND_RELEASE.url} target="_blank" rel="noreferrer" className="guide-resource-card"><span>01 / BRAND HUB</span><strong>Open the full foundation</strong><small>Guidelines and the live rule register.</small><ArrowUpRight size={16}/></a>
        <a href={BRAND_RELEASE.brandFile} target="_blank" rel="noreferrer" className="guide-resource-card"><span>02 / AI BRAND FILE</span><strong>Open brand.md</strong><small>Rules, values and file links in one text file.</small><ArrowUpRight size={16}/></a>
      </div>
    </section>}

    <div className="guide-page-footer">
      <div><Info size={15}/><span>Brand Foundation v{BRAND_RELEASE.version} · {BRAND_RELEASE.date}. Confirm current status and downloads in the official Brand Foundation before public or permanent use.</span></div>
      <div className="guide-page-nav">
        {currentIndex > 0 && <button className="outline-btn" onClick={() => onNavigate(`guide-${LOCAL_GUIDELINE_IDS[currentIndex - 1]}`)}>Previous section</button>}
        {currentIndex >= 0 && currentIndex < LOCAL_GUIDELINE_IDS.length - 1 && <button className="outline-btn" onClick={() => onNavigate(`guide-${LOCAL_GUIDELINE_IDS[currentIndex + 1]}`)}>Next section <ArrowUpRight size={13}/></button>}
      </div>
    </div>
  </section>;
}
