import React from 'react';
import { ArrowUpRight, Command, Search, SunMoon, BookOpen } from 'lucide-react';

const PAGE_CONTENT = {
  'data-visualization': {
    kicker: 'BRAND FOUNDATION / WORKING NOTES',
    title: 'Data visualization',
    description: 'There is no dedicated data-visualization chapter in the local Brand Foundation snapshot. These are practical workspace notes, not newly approved brand rules.',
    cards: [
      ['Clarity first', 'Use direct labels, clear units and a visible source. Avoid decoration that makes values harder to compare.'],
      ['Use the type system', 'Use DM Sans for labels and IBM Plex Mono for compact data values where appropriate. Keep hierarchy consistent.'],
      ['Stay within the palette', 'Use the six approved solid colours for chart series and states. Check contrast before publishing.'],
    ],
  },
  'whats-new': {
    kicker: 'LOCAL HUB / RELEASE NOTES',
    title: "What's new",
    description: 'Recent additions to this local Hosteller brand workspace.',
    cards: [
      ['Brand Foundation navigation', 'A left-panel hierarchy inspired by the IBM Design Language navigation, with searchable local pages.'],
      ['Home search', 'A central gradient-glow search field and a keyboard shortcut for quick navigation.'],
      ['Gradient workspace', 'Generator, 30 directional gradients, local references, motion experiments and curated application previews.'],
    ],
  },
  'help-shortcuts': {
    kicker: 'HELP / KEYBOARD',
    title: 'Keyboard shortcuts',
    description: 'Move around the local Brand Hub without reaching for the sidebar.',
    cards: [
      ['Open quick search', 'Press Command + Space on macOS, or Control + Space on Windows/Linux.'],
      ['Search from Home', 'Type a keyword in the central search field. Results update as you type. Press Enter to open the first result.'],
      ['Navigate results', 'In quick search, use the Up and Down arrows to select a result, Enter to open it and Escape to close.'],
    ],
  },
  'help-about': {
    kicker: 'HELP / ABOUT',
    title: 'About this hub',
    description: 'A local companion for The Hosteller brand foundation and gradient experimentation.',
    cards: [
      ['Local-first', 'Guidelines, inspiration images and application previews are bundled with the project and load locally.'],
      ['Source of truth', 'Use the official Hosteller Brand Foundation for the latest approved rules and asset masters.'],
      ['Experimental work', 'Gradient and continuous-motion experiments are exploratory. They are not automatically approved brand assets.'],
    ],
  },
};

export default function LocalInfoPage({ pageId, onOpenSearch }) {
  const page = PAGE_CONTENT[pageId];
  if (!page) return null;
  return (
    <section className="view local-info-page">
      <div className="eyebrow">{page.kicker}</div>
      <h1>{page.title}</h1>
      <p className="section-description">{page.description}</p>
      <div className="local-info-grid">
        {page.cards.map(([title, body], index) => (
          <article className="local-info-card" key={title}>
            <span className="local-info-index">{String(index + 1).padStart(2, '0')}</span>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
      {pageId.startsWith('help') && <button className="outline-btn" onClick={onOpenSearch}><Search size={14}/> Open quick search <kbd><Command size={11}/> Space</kbd></button>}
      <div className="local-info-foot"><BookOpen size={14}/> The local hub is a working companion. Confirm approved rules in the official Brand Foundation.</div>
    </section>
  );
}
