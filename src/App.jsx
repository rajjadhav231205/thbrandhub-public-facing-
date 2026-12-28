import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Generator from './components/Generator.jsx';
import Directory from './components/Directory.jsx';
import Palette from './components/Palette.jsx';
import ReferenceLibrary from './components/ReferenceLibrary.jsx';
import BrandGuidelinePage from './components/BrandGuidelinePage.jsx';
import HomePage from './components/HomePage.jsx';
import SearchPalette from './components/SearchPalette.jsx';
import Gallery from './components/Gallery.jsx';
import LocalInfoPage from './components/LocalInfoPage.jsx';
import { BRAND_GUIDELINES, getGuideline } from './data/brandGuidelines.js';
import { COLORS, GRADIENTS } from './data/colors.js';
import { Shuffle, Search } from 'lucide-react';

const IconLibrary = lazy(() => import('./components/IconLibrary.jsx'));
const PhotoStudio = lazy(() => import('./components/photo-studio/PhotoStudio.jsx'));

const VIEW_TITLES = {
  home: 'Home', gallery: 'Gallery', 'photo-studio': 'Photo Studio',
  generator: 'Gradient generator', directory: 'Gradient directory', references: 'Gradient references', palette: 'Color',
  typeface: 'Typeface', 'type-basics': 'Type basics', 'type-scale': 'Type scale',
  'data-visualization': 'Data visualization', 'icon-library': 'Icon library', 'whats-new': "What's new", 'guide-motion': 'Animation',
  'help-shortcuts': 'Keyboard shortcuts', 'help-about': 'About this hub',
  ...Object.fromEntries(BRAND_GUIDELINES.map((page) => [`guide-${page.id}`, page.title])),
  'guide-motion': 'Animation',
};

const SEARCH_ITEMS = [
  { id: 'home', label: 'Home', group: 'Workspace', keywords: 'start homepage brand hub', featured: false },
  { id: 'generator', label: 'Gradient generator', group: 'Gradients', keywords: 'create blend stops linear radial motion use cases', featured: true },
  { id: 'directory', label: 'Gradient directory', group: 'Gradients', keywords: '30 combinations swatches saved permutations', featured: true },
  { id: 'references', label: 'Gradient references', group: 'Gradients', keywords: 'inspiration pinterest research visual styles exterior social effects', featured: true },
  { id: 'palette', label: 'Color', group: 'Brand system', keywords: 'solid palette cream ink yellow tint secondary hairline', featured: true },
  { id: 'gallery', label: 'Gallery', group: 'Brand applications', keywords: 'use cases social posters website campaigns applications', featured: true },
  { id: 'guide-introduction', label: 'Introduction', group: 'Philosophy', keywords: 'brand overview who we are', featured: false },
  { id: 'guide-strategy', label: 'Strategy', group: 'Philosophy', keywords: 'connection presence recognition belonging', featured: false },
  { id: 'typeface', label: 'Typeface', group: 'Typography', keywords: 'Roboto Slab DM Sans IBM Plex Mono fonts', featured: true },
  { id: 'type-basics', label: 'Type basics', group: 'Typography', keywords: 'craft rules hierarchy case tracking', featured: false },
  { id: 'type-scale', label: 'Type scale', group: 'Typography', keywords: 'display headline subhead body scale sizes', featured: false },
  { id: 'guide-logo', label: 'Logo', group: 'Identity', keywords: 'wordmark backpacker clearspace logo usage', featured: false },
  { id: 'guide-iconography', label: 'Iconography guidelines', group: 'Visual language', keywords: 'phosphor icons 3d rules', featured: false },
  { id: 'icon-library', label: 'Icon Library', group: 'Visual language', keywords: '1512 phosphor icons weights thin light regular bold fill duotone svg search categories 3d', featured: true },
  { id: 'guide-illustration', label: 'Illustration & 3D', group: 'Visual language', keywords: 'clay figures 3d illustration', featured: false },
  { id: 'guide-photography', label: 'Photography', group: 'Visual language', keywords: 'people travel hostel property photos', featured: false },
  { id: 'photo-studio', label: 'Photo Studio', group: 'Photography', keywords: 'photo studio prompt builder exterior interior food people travel events image generation', featured: true },
  { id: 'data-visualization', label: 'Data visualization', group: 'Design system', keywords: 'charts graphs labels information data', featured: false },
  { id: 'guide-layout', label: 'Layout', group: 'Design system', keywords: 'grid spacing responsive radius', featured: false },
  { id: 'guide-motion', label: 'Animation', group: 'Design system', keywords: 'motion easing interaction timing', featured: false },
  { id: 'guide-components', label: 'Components', group: 'Design system', keywords: 'buttons cards inputs UI', featured: false },
  { id: 'guide-language', label: 'Language', group: 'Expression', keywords: 'copywriting voice tone words', featured: false },
  { id: 'guide-applications', label: 'Applications', group: 'Expression', keywords: 'social crm signage product website', featured: false },
  { id: 'guide-resources', label: 'Resources', group: 'Brand Foundation', keywords: 'downloads official assets rule register brand md', featured: false },
  { id: 'whats-new', label: "What's new", group: 'Workspace', keywords: 'release notes updates', featured: false },
  { id: 'help-shortcuts', label: 'Keyboard shortcuts', group: 'Help', keywords: 'command space search keyboard', featured: false },
  { id: 'help-about', label: 'About this hub', group: 'Help', keywords: 'about local project help', featured: false },
];

function luminance(hex) {
  const rgb = hex.match(/[a-fA-F0-9]{2}/g).map((part) => parseInt(part, 16) / 255).map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function getAutomaticTextColor(colors) {
  const average = colors.reduce((sum, color) => sum + luminance(color), 0) / colors.length;
  return average > 0.42 ? '#181818' : '#FAFAEF';
}

function buildGradient(colors, type, angle, origin) {
  return type === 'radial' ? `radial-gradient(circle at ${origin}, ${colors.join(', ')})` : `linear-gradient(${angle}deg, ${colors.join(', ')})`;
}

function readStoredValue(key, fallback) {
  try { return localStorage.getItem(key) ?? fallback; }
  catch { return fallback; }
}

export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [theme, setTheme] = useState(() => readStoredValue('th-gradient-theme', 'light'));
  const [selectedColors, setSelectedColors] = useState(['#FAFAEF', '#FFE700']);
  const [gradientType, setGradientType] = useState('linear');
  const [angle, setAngle] = useState(135);
  const [origin, setOrigin] = useState('center');
  const [headline, setHeadline] = useState('Find your next stay.');
  const [description, setDescription] = useState('Discover new places. Meet new people. Feel at home, anywhere.');
  const [cta, setCta] = useState('EXPLORE STAYS');
  const [textTone, setTextTone] = useState('auto');
  const [photo, setPhoto] = useState(null);
  const [motion, setMotion] = useState({ style: 'linear-sweep', speed: 0.85, intensity: 75, direction: 'diagonal', playing: true });
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [saved, setSaved] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem('th-gradient-saved') || '[]')); }
    catch { return new Set(); }
  });

  const gradientCSS = useMemo(() => buildGradient(selectedColors, gradientType, angle, origin), [selectedColors, gradientType, angle, origin]);
  const textColor = textTone === 'dark' ? '#181818' : textTone === 'light' ? '#FAFAEF' : getAutomaticTextColor(selectedColors);
  const directoryGradients = useMemo(() => GRADIENTS.map((gradient) => {
    const values = gradient.colors.map(luminance);
    return { ...gradient, css: `linear-gradient(135deg,${gradient.colors.join(',')})`, highContrast: Math.max(...values) - Math.min(...values) > 0.35 };
  }), []);

  const navigate = (view) => {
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

  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
  };

  const handleCopyCurrent = () => copyText(`background: ${gradientCSS};\ncolor: ${textColor};`);

  const handleExport = () => {
    const css = `:root {\n  --th-gradient: ${gradientCSS};\n  --th-text: ${textColor};\n}\n.gradient-preview { background: var(--th-gradient); color: var(--th-text); }`;
    const blob = new Blob([css], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'th-gradient.css';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setSelectedColors(['#FAFAEF', '#FFE700']);
    setGradientType('linear');
    setAngle(135);
    setOrigin('center');
    setHeadline('Find your next stay.');
    setDescription('Discover new places. Meet new people. Feel at home, anywhere.');
    setCta('EXPLORE STAYS');
    setTextTone('auto');
    setPhoto(null);
    setMotion({ style: 'linear-sweep', speed: 0.85, intensity: 75, direction: 'diagonal', playing: true });
  };

  const handleOpenGradient = (gradient) => {
    setSelectedColors([...gradient.colors]);
    setGradientType('linear');
    setAngle(135);
    setOrigin('center');
    navigate('generator');
  };

  const handleToggleSave = (id) => setSaved((current) => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id); else next.add(id);
    try { localStorage.setItem('th-gradient-saved', JSON.stringify([...next])); } catch { /* storage may be unavailable */ }
    return next;
  });

  const handleChoosePaletteColor = (hex) => {
    const other = COLORS.find((color) => color.hex !== hex)?.hex || '#FFE700';
    setSelectedColors([hex, other]);
    navigate('generator');
  };

  const handleSurprise = () => {
    const shuffled = [...COLORS].sort(() => Math.random() - 0.5).slice(0, 3);
    setSelectedColors(shuffled.map((color) => color.hex));
    const angles = [45, 90, 135, 180, 225, 270, 315];
    setAngle(angles[Math.floor(Math.random() * angles.length)]);
    setGradientType('linear');
    navigate('generator');
  };

  const handleToggleTheme = () => setTheme((current) => {
    const next = current === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('th-gradient-theme', next); } catch { /* storage may be unavailable */ }
    return next;
  });

  const modeForTypography = ['typeface', 'type-basics', 'type-scale'].includes(activeView) ? activeView : 'full';
  const guideIdForView = activeView.startsWith('guide-') ? activeView.slice(6) : activeView === 'animation' ? 'motion' : null;
  const guidePage = guideIdForView ? getGuideline(guideIdForView) : activeView === 'typeface' || activeView === 'type-basics' || activeView === 'type-scale' ? getGuideline('typography') : null;

  return (
    <div className="app-shell" data-theme={theme}>
      <Header
        activeView={activeView}
        onViewChange={navigate}
        onHome={() => navigate('home')}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <div className="app-main">
        <div className="workspace-topbar">
          <div className="workspace-context">
            <span className="workspace-context-label">THE HOSTELLER</span>
            <span className="workspace-context-divider">/</span>
            <strong>{VIEW_TITLES[activeView] || 'Brand Foundation'}</strong>
          </div>
          <div className="workspace-actions">
            <button className="workspace-search-trigger" onClick={() => setSearchOpen(true)} aria-label="Open quick search"><Search size={14}/><span>Search</span><kbd>⌘ SPACE</kbd></button>
            {(activeView === 'generator' || activeView === 'directory') && <button className="surprise-button" onClick={handleSurprise}><Shuffle size={13} /> Surprise me</button>}
          </div>
        </div>

        <main className="app-content">
          {activeView === 'home' && <HomePage items={SEARCH_ITEMS} onNavigate={navigate} />}
          {activeView === 'gallery' && <Gallery onOpenGenerator={() => navigate('generator')} />}
          {activeView === 'generator' && <Generator
            colors={selectedColors} setColors={setSelectedColors}
            gradientType={gradientType} setGradientType={setGradientType}
            angle={angle} setAngle={setAngle} origin={origin} setOrigin={setOrigin}
            headline={headline} setHeadline={setHeadline}
            description={description} setDescription={setDescription}
            cta={cta} setCta={setCta} textTone={textTone} setTextTone={setTextTone}
            gradientCSS={gradientCSS} textColor={textColor}
            onReset={handleReset} onCopy={handleCopyCurrent} onExport={handleExport}
            motion={motion} setMotion={setMotion} photo={photo} setPhoto={setPhoto}
          />}
          {activeView === 'directory' && <Directory gradients={directoryGradients} saved={saved} filter={filter} setFilter={setFilter} query={query} setQuery={setQuery} onOpen={handleOpenGradient} onToggleSave={handleToggleSave} onCopy={(gradient) => copyText(`background: ${gradient.css};`)} />}
          {activeView === 'palette' && <Palette onChoose={handleChoosePaletteColor} />}
          {activeView === 'references' && <ReferenceLibrary />}
          {activeView === 'photo-studio' && (
            <Suspense fallback={<section className="view"><div className="eyebrow">PHOTOGRAPHY / WORKSPACE</div><h1>Loading Photo Studio…</h1></section>}>
              <PhotoStudio />
            </Suspense>
          )}
          {activeView === 'icon-library' && (
            <Suspense fallback={<section className="view"><div className="eyebrow">BRAND FOUNDATION / ICONOGRAPHY</div><h1>Loading local icon library…</h1></section>}>
              <IconLibrary theme={theme} />
            </Suspense>
          )}
          {guidePage && <BrandGuidelinePage page={guidePage} onNavigate={navigate} onChoosePaletteColor={handleChoosePaletteColor} viewMode={modeForTypography} />}
          {['data-visualization', 'whats-new', 'help-shortcuts', 'help-about'].includes(activeView) && <LocalInfoPage pageId={activeView} onOpenSearch={() => setSearchOpen(true)} />}
        </main>
      </div>
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} items={SEARCH_ITEMS} onNavigate={navigate} />
    </div>
  );
}
