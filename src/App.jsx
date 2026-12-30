import Illustration from './components/Illustration.jsx';
import Patterns from './components/Patterns.jsx';
import { Photography } from './components/Guidebook.jsx';
import React, { Suspense, lazy, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Directory from './components/Directory.jsx';
import Palette from './components/Palette.jsx';
import ReferenceLibrary from './components/ReferenceLibrary.jsx';
import BrandGuidelinePage from './components/BrandGuidelinePage.jsx';
import HomePage from './components/HomePage.jsx';
import SearchPalette from './components/SearchPalette.jsx';
import Gallery from './components/Gallery.jsx';
import LocalInfoPage from './components/LocalInfoPage.jsx';
import { BRAND_GUIDELINES, getGuideline } from './data/brandGuidelines.js';
import { Search, Menu, X } from 'lucide-react';

const Icons3DGuide = lazy(() => import('./components/Icons3DGuide.jsx'));
const IconLibrary = lazy(() => import('./components/IconLibrary.jsx'));

const illustrationRoutes = {
  illustration: 'guide-illustration', 'illustration-line': 'illustration-line',
  'illustration-people': 'illustration-people',
};
const VIEW_TITLES = {
  'illustration-line': 'Line and composition', 'illustration-people': 'People',
  'icons-3d': '3D icon guidelines', patterns: 'Patterns', home: 'Home', gallery: 'Gallery',
  directory: 'Gradient directory', references: 'Gradient references', palette: 'Colour',
  typeface: 'Typeface', 'type-basics': 'Type basics', 'type-scale': 'Type scale',
  'photo-tips': 'Tips and techniques', 'icon-library': 'Icon library', 'whats-new': "What's new",
  'help-shortcuts': 'Keyboard shortcuts', 'help-about': 'About this hub',
  ...Object.fromEntries(BRAND_GUIDELINES.map((page) => [`guide-${page.id}`, page.title])),
};

const SEARCH_ITEMS = [
  { id:'patterns',label:'Patterns',group:'Identity',keywords:'motifs tiles perspective grid gathering arrivals after hours social rhythm crosspaths detour side by side meeting point encounter waypoint shared route',featured:false },
  { id: 'home', label: 'Home', group: 'Workspace', keywords: 'start homepage brand hub', featured: false },
  { id: 'directory', label: 'Gradient directory', group: 'Gradients', keywords: 'presets hero backgrounds 30 combinations swatches saved download', featured: true },
  { id: 'references', label: 'Gradient references', group: 'Gradients', keywords: 'inspiration pinterest research visual styles exterior social effects', featured: true },
  { id: 'palette', label: 'Colour', group: 'Brand system', keywords: 'color solid palette cream ink yellow tint secondary hairline', featured: true },
  { id: 'gallery', label: 'Gallery', group: 'Brand applications', keywords: 'use cases social posters website campaigns applications', featured: true },
  { id: 'guide-introduction', label: 'Introduction', group: 'Philosophy', keywords: 'brand overview who we are', featured: false },
  { id: 'guide-strategy', label: 'Strategy', group: 'Philosophy', keywords: 'connection presence recognition belonging', featured: false },
  { id: 'typeface', label: 'Typeface', group: 'Typography', keywords: 'Roboto Slab DM Sans IBM Plex Mono fonts', featured: true },
  { id: 'type-basics', label: 'Type basics', group: 'Typography', keywords: 'craft rules hierarchy case tracking', featured: false },
  { id: 'type-scale', label: 'Type scale', group: 'Typography', keywords: 'display headline subhead body scale sizes', featured: false },
  { id: 'guide-logo', label: 'Logo', group: 'Identity', keywords: 'wordmark backpacker clearspace logo usage', featured: false },
  { id: 'guide-iconography', label: 'Iconography guidelines', group: 'Visual language', keywords: 'phosphor icons 3d rules', featured: false },
  { id: 'icons-3d', label: '3D icon guidelines', group: 'Iconography', keywords: '3d icons clay materials camera lighting render grid size perspective png assets', featured: false },
  { id: 'icon-library', label: 'Icon Library', group: 'Visual language', keywords: '1512 phosphor icons weights thin light regular bold fill duotone svg search categories 3d', featured: true },
  { id: 'guide-illustration', label: 'Illustration', group: 'Visual language', keywords: 'freehand yellow ink travellers patterns motifs', featured: false },
  { id: 'illustration-line', label: 'Line and composition', group: 'Illustration', keywords: 'inorganic stroke contour ink colour canvas framing', featured: false },
  { id: 'illustration-people', label: 'People', group: 'Illustration', keywords: 'proportions anatomy poses gestures motion movement expressions emotion faces', featured: false },
  { id: 'photo-tips', label: 'Tips and techniques', group: 'Photography', keywords: 'framing lighting crop composition perspective', featured: false },
  { id: 'guide-photography', label: 'Photography', group: 'Visual language', keywords: 'people travel hostel property photos', featured: false },
  { id: 'guide-components', label: 'Components', group: 'Design system', keywords: 'buttons cards inputs UI', featured: false },
  { id: 'guide-language', label: 'Language', group: 'Expression', keywords: 'copywriting voice tone words', featured: false },
  { id: 'guide-applications', label: 'Applications', group: 'Expression', keywords: 'social crm signage product website', featured: false },
  { id: 'guide-resources', label: 'Resources', group: 'Brand Foundation', keywords: 'downloads official assets rule register brand md', featured: false },
  { id: 'whats-new', label: "What's new", group: 'Workspace', keywords: 'release notes updates', featured: false },
  { id: 'help-shortcuts', label: 'Keyboard shortcuts', group: 'Help', keywords: 'command space search keyboard', featured: false },
  { id: 'help-about', label: 'About this hub', group: 'Help', keywords: 'about local project help', featured: false },
];

function readStoredValue(key, fallback) {
  try { return localStorage.getItem(key) ?? fallback; }
  catch { return fallback; }
}

export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [theme, setTheme] = useState(() => readStoredValue('th-gradient-theme', 'light'));
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [compact, setCompact] = useState(() => localStorage.getItem('hub-compact') === 'true');
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [saved, setSaved] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem('th-gradient-saved') || '[]')); }
    catch { return new Set(); }
  });

  useEffect(() => {
    const openTopic = () => {
      const hash = location.hash.slice(1);
      if (Object.hasOwn(illustrationRoutes, hash)) {
        setActiveView(illustrationRoutes[hash]);
        window.scrollTo(0, 0);
        return;
      }
      if (hash === 'icons-3d') {
        setActiveView('icons-3d');
        window.scrollTo(0, 0);
        return;
      }
      if (hash === 'icon-library-3d' || hash === 'icon-library') {
        setActiveView('icon-library');
        window.scrollTo(0, 0);
        return;
      }
      if (location.hash === '#patterns') { setActiveView('patterns'); return; }
      if (location.hash === '#directory') { setActiveView('directory'); return; }
      if (!/^#logo-[1-9]$/.test(location.hash)) return;
      setActiveView('guide-logo');
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    };
    openTopic();
    window.addEventListener('hashchange', openTopic);
    return () => window.removeEventListener('hashchange', openTopic);
  }, []);

  const navigate = (view) => {
    if (view !== 'directory') {
      setFilter('all');
      setQuery('');
    }
    const illustrationHash = Object.keys(illustrationRoutes).find(key=>illustrationRoutes[key]===view);
    if (illustrationHash) history.replaceState(null, '', '#'+illustrationHash);
    else if (view === 'icons-3d' || view === 'icon-library') history.replaceState(null, '', '#' + view);
    else if (location.hash === '#icons-3d' || location.hash.startsWith('#icon-library') || Object.hasOwn(illustrationRoutes, location.hash.slice(1)) || location.hash === '#patterns' || location.hash === '#directory' || /^#logo-[1-9]$/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    setMenuOpen(false);
    setActiveView(view);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleShortcut = (event) => {
      const isSpace = event.code === 'Space' || event.key === ' ';
      if ((event.metaKey || event.ctrlKey) && isSpace) {
        event.preventDefault();
        event.stopPropagation();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleShortcut, true);
    return () => window.removeEventListener('keydown', handleShortcut, true);
  }, []);

  const handleToggleSave = (id) => setSaved((current) => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id); else next.add(id);
    try { localStorage.setItem('th-gradient-saved', JSON.stringify([...next])); } catch { /* storage may be unavailable */ }
    return next;
  });

  const handleChoosePaletteColor = hex => {
    setFilter('all');
    setQuery(hex);
    navigate('directory');
  };

  const handleToggleTheme = () => setTheme((current) => {
    const next = current === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('th-gradient-theme', next); } catch { /* storage may be unavailable */ }
    return next;
  });

  const modeForTypography = ['typeface', 'type-basics', 'type-scale'].includes(activeView) ? activeView : 'full';
  const guideIdForView = activeView.startsWith('guide-') ? activeView.slice(6) : null;
  const guidePage = guideIdForView ? getGuideline(guideIdForView) : activeView === 'typeface' || activeView === 'type-basics' || activeView === 'type-scale' ? getGuideline('typography') : null;

  return (
    <div className="app-shell" data-menu={menuOpen} data-compact={compact} onKeyDown={e => { if (e.key === "Escape") setMenuOpen(false); }} data-theme={theme}>
      <Header
        compact={compact && !menuOpen}
        onCompact={() => { localStorage.setItem('hub-compact', String(!compact)); setCompact(!compact); }}
        activeView={activeView}
        onViewChange={navigate}
        onHome={() => navigate('home')}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <div className="app-main">
        <div className="workspace-topbar">
          <div className="workspace-context">
            <button className="hub-menu" aria-label="Navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button>
            <span className="workspace-context-label">Brand Hub</span>
            <span className="workspace-context-divider">/</span>
            <strong>{VIEW_TITLES[activeView] || 'Brand Foundation'}</strong>
          </div>
          <div className="workspace-actions">
            <button className="workspace-search-trigger" onClick={() => setSearchOpen(true)} aria-label="Open quick search"><Search size={14}/><span>Search</span><kbd>⌘ SPACE</kbd></button>
          </div>
        </div>

        {menuOpen && <button className="menu-shade" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}
        <main className="app-content">
          {activeView === 'icons-3d' && (
            <Suspense fallback={<section className="view">Loading 3D icon guidelines…</section>}>
              <Icons3DGuide />
            </Suspense>
          )}
          {activeView === 'patterns' && <Patterns/>}
          {activeView === 'home' && <HomePage items={SEARCH_ITEMS} onNavigate={navigate} />}
          {activeView === 'gallery' && <Gallery onOpenDirectory={() => navigate('directory')} />}
          {activeView === 'directory' && <Directory saved={saved} filter={filter} setFilter={setFilter} query={query} setQuery={setQuery} onToggleSave={handleToggleSave} onNavigate={navigate}/>}
          {activeView === 'palette' && <Palette onNavigate={navigate} onChoose={handleChoosePaletteColor} />}
          {activeView === 'references' && <ReferenceLibrary />}
          {activeView === 'icon-library' && (
            <Suspense fallback={<section className="view"><div className="eyebrow">BRAND FOUNDATION / ICONOGRAPHY</div><h1>Loading local icon library…</h1></section>}>
              <IconLibrary theme={theme} />
            </Suspense>
          )}
          {activeView === 'photo-tips' && <Photography tips onNavigate={navigate}/>}
          {['guide-illustration','illustration-line','illustration-people'].includes(activeView) && <Illustration view={activeView} onNavigate={navigate}/>}
          {guidePage && guidePage.id !== 'illustration' && <BrandGuidelinePage page={guidePage} onNavigate={navigate} onChoosePaletteColor={handleChoosePaletteColor} viewMode={modeForTypography} />}
          {['whats-new', 'help-shortcuts', 'help-about'].includes(activeView) && <LocalInfoPage pageId={activeView} onOpenSearch={() => setSearchOpen(true)} />}
        </main>
      </div>
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} items={SEARCH_ITEMS} onNavigate={navigate} />
    </div>
  );
}
