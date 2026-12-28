import React, { useState } from 'react';
import {
  ChevronDown, ChevronUp, Sun, Moon,
} from 'lucide-react';

const NAV_GROUPS = [
  {
    id: 'philosophy', label: 'Philosophy', items: [
      { id: 'guide-introduction', label: 'Introduction' },
      { id: 'guide-strategy', label: 'Strategy' },
    ],
  },
  { id: 'gallery', label: 'Gallery', route: 'gallery' },
  { id: 'separator-a', separator: true },
  {
    id: 'typography', label: 'Typography', items: [
      { id: 'typeface', label: 'Typeface' },
      { id: 'type-basics', label: 'Type basics' },
      { id: 'type-scale', label: 'Type scale' },
    ],
  },
  { id: 'color', label: 'Color', route: 'palette' },
  {
    id: 'gradients', label: 'Gradients', items: [
      { id: 'generator', label: 'Generator' },
      { id: 'directory', label: 'Directory' },
      { id: 'references', label: 'References' },
    ],
  },
  {
    id: 'logo', label: 'Logo', items: [
      { id: 'guide-logo', label: 'Logo guidelines' },
    ],
  },
  {
    id: 'iconography', label: 'Iconography', items: [
      { id: 'guide-iconography', label: 'Iconography guidelines' },
      { id: 'icon-library', label: 'Icon Library' },
    ],
  },
  {
    id: 'illustration', label: 'Illustration', items: [
      { id: 'guide-illustration', label: 'Illustration & 3D' },
    ],
  },
  {
    id: 'photography', label: 'Photography', items: [
      { id: 'guide-photography', label: 'Photography guidelines' },
      { id: 'photo-studio', label: 'Photo Studio' },
    ],
  },
  {
    id: 'data-visualization', label: 'Data visualization', items: [
      { id: 'data-visualization', label: 'Data visualization' },
    ],
  },
  {
    id: 'layout', label: 'Layout', items: [
      { id: 'guide-layout', label: 'Layout guidelines' },
    ],
  },
  {
    id: 'animation', label: 'Animation', items: [
      { id: 'guide-motion', label: 'Motion principles' },
    ],
  },
  { id: 'separator-b', separator: true },
  { id: 'resources', label: 'Resources', route: 'guide-resources' },
  { id: 'whats-new', label: "What's new", route: 'whats-new' },
  {
    id: 'help', label: 'Help', items: [
      { id: 'help-shortcuts', label: 'Keyboard shortcuts' },
      { id: 'help-about', label: 'About this hub' },
    ],
  },
];

function isActiveRoute(activeView, route) {
  return activeView === route;
}

export default function Header({
  activeView,
  onViewChange,
  theme,
  onToggleTheme,
  onHome,
}) {
  const [expanded, setExpanded] = useState({
    philosophy: false,
    typography: true,
    gradients: false,
    logo: false,
    iconography: false,
    illustration: false,
    photography: false,
    'data-visualization': false,
    layout: false,
    animation: false,
    help: false,
  });

  const toggleGroup = (id) => {
    setExpanded((current) => ({ ...current, [id]: !current[id] }));
  };

  const renderItem = (item, nested = false) => {
    const active = isActiveRoute(activeView, item.id);
    return (
      <button
        key={item.id}
        type="button"
        className={`brand-nav-item ${nested ? 'is-nested' : ''} ${active ? 'is-active' : ''}`}
        onClick={() => onViewChange(item.id)}
        aria-current={active ? 'page' : undefined}
        data-short={item.label.slice(0, 1).toUpperCase()}
        title={item.label}
      >
        <span>{item.label}</span>
      </button>
    );
  };

  return (
    <aside className="sidebar" aria-label="Brand foundation navigation">
      <div className="sidebar-brand">
        <button type="button" className="sidebar-brand-home" onClick={onHome} aria-label="Go to home">
          <img
            src={theme === 'dark' ? '/hosteller-logo-cream.png' : '/hosteller-logo.png'}
            alt="The Hosteller"
            className="sidebar-logo"
          />
          <span className="sidebar-brand-label">BRAND HUB</span>
        </button>
      </div>

      <div className="sidebar-scroll">
        <nav className="brand-nav" aria-label="Brand sections">
          {NAV_GROUPS.map((group) => {
            if (group.separator) return <div className="brand-nav-separator" key={group.id} />;
            if (group.route) {
              return <React.Fragment key={group.id}>{renderItem({ id: group.route, label: group.label })}</React.Fragment>;
            }

            const activeChild = group.items.some((item) => item.id === activeView);
            const open = !!expanded[group.id] || activeChild;

            return (
              <section className={`brand-nav-group ${activeChild ? 'has-active-child' : ''}`} key={group.id}>
                <button
                  type="button"
                  className={`brand-nav-parent ${activeChild ? 'parent-active' : ''}`}
                  onClick={() => toggleGroup(group.id)}
                  aria-expanded={open}
                  title={group.label}
                  data-short={group.label.slice(0, 1).toUpperCase()}
                >
                  <span>{group.label}</span>
                  {open ? <ChevronUp size={19} strokeWidth={1.8} /> : <ChevronDown size={19} strokeWidth={1.8} />}
                </button>
                {open && <div className="brand-nav-children">
                  {group.items.map((item) => renderItem(item, true))}
                </div>}
              </section>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-footer">
        <button type="button" className="sidebar-footer-action" onClick={onToggleTheme}>
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
        </button>
      </div>
    </aside>
  );
}
