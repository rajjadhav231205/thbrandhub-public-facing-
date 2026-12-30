import React, { useState } from 'react';
import {
  Grid2X2, House, BookOpen, Images, Type, Palette, Blend, Flag, Shapes, PenTool, Camera, Folder, Bell, CircleHelp, PanelLeftClose, PanelLeftOpen,
  ChevronDown, ChevronUp, Sun, Moon,
} from 'lucide-react';

const icons = {patterns:Grid2X2,home:House, philosophy:BookOpen, gallery:Images, typography:Type, palette:Palette, gradients:Blend, 'guide-logo':Flag, iconography:Shapes, illustration:PenTool, photography:Camera, 'guide-resources':Folder, 'whats-new':Bell, help:CircleHelp};
const NAV_GROUPS = [
  { id:'home', label:'Home', route:'home' },
  {
    id: 'philosophy', label: 'Philosophy', items: [
      { id: 'guide-introduction', label: 'Introduction' },
      { id: 'guide-strategy', label: 'Strategy' },
    ],
  },
  { id: 'gallery', label: 'Gallery', route: 'gallery' },
  { id:'patterns', label:'Patterns', route:'patterns' },
  { id: 'separator-a', separator: true },
  {
    id: 'typography', label: 'Typography', items: [
      { id: 'typeface', label: 'Typeface' },
      { id: 'type-basics', label: 'Type basics' },
      { id: 'type-scale', label: 'Type scale' },
    ],
  },
  { id: 'color', label: 'Colour', route: 'palette' },
  {
    id: 'gradients', label: 'Gradients', items: [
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
      { id: 'icons-3d', label: '3D icon guidelines' },
      { id: 'icon-library', label: 'Icon Library' },
    ],
  },
  {
    id: 'illustration', label: 'Illustration', items: [
      { id: 'guide-illustration', label: 'Overview' },
      { id: 'illustration-line', label: 'Line and composition' },
      { id: 'illustration-people', label: 'People' },
    ],
  },
  {
    id: 'photography', label: 'Photography', items: [
      { id: 'guide-photography', label: 'Overview' },
      { id: 'photo-tips', label: 'Tips and techniques' },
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
  compact, onCompact, activeView,
  onViewChange,
  theme,
  onToggleTheme,
  onHome,
}) {
  const [expanded, setExpanded] = useState(null);

  const renderItem = (item, nested = false) => {
    const Icon = icons[item.id];
    const active = isActiveRoute(activeView, item.id);
    return (
      <button
        key={item.id}
        type="button"
        className={`brand-nav-item ${nested ? 'is-nested' : ''} ${active ? 'is-active' : ''}`}
        onClick={() => { setExpanded(null); onViewChange(item.id); }}
        aria-current={active ? 'page' : undefined}
        data-short={item.label.slice(0, 1).toUpperCase()}
        title={item.label}
      >
        {Icon && <Icon size={17}/>}<span>{item.label}</span>
      </button>
    );
  };

  return (
    <aside className="sidebar" aria-label="Brand foundation navigation">
      <div className="sidebar-brand">
        <button type="button" className="sidebar-brand-home" onClick={onHome} aria-label="Go to home">
          <img
            src={'/hosteller-' + (compact ? 'backpackers' : 'wordmark') + (theme === 'dark' ? '-cream' : '') + '.svg'}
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

            if (group.items.length === 1) return renderItem({ ...group.items[0], label: group.label });
            const Icon = icons[group.id];
            const activeChild = group.items.some((item) => item.id === activeView);
            const open = expanded === null ? activeChild : expanded === group.id;

            return (
              <section className={`brand-nav-group ${activeChild ? 'has-active-child' : ''}`} key={group.id}>
                <button
                  type="button"
                  className={`brand-nav-parent ${activeChild ? 'parent-active' : ''}`}
                  onClick={() => { if (compact) onCompact(); setExpanded(open && !compact ? '' : group.id); }}
                  aria-expanded={open && !compact}
                  title={group.label}
                  data-short={group.label.slice(0, 1).toUpperCase()}
                >
                  <Icon size={17}/><span>{group.label}</span>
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
        <button type="button" className="sidebar-footer-action" title={theme === 'dark' ? 'Light mode' : 'Dark mode'} onClick={onToggleTheme}>
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
        </button>
        <button type="button" className="sidebar-footer-action rail-toggle" title={compact ? 'Expand sidebar' : 'Collapse sidebar'} onClick={onCompact}>
          {compact ? <PanelLeftOpen size={17}/> : <PanelLeftClose size={17}/>}<span>Collapse sidebar</span>
        </button>
      </div>
    </aside>
  );
}
