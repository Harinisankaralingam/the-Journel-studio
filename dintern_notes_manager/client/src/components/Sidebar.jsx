import { LayoutDashboard, NotebookText, Pin, Clock, Archive, Trash2, Plus, Settings } from 'lucide-react';

export const VIEWS = [
  ['dashboard', 'Dashboard', LayoutDashboard], ['all', 'All Notes', NotebookText], ['pinned', 'Pinned Notes', Pin],
  ['recent', 'Recently Edited', Clock], ['archived', 'Archived Notes', Archive], ['trash', 'Trash', Trash2],
];

export default function Sidebar({ view, onView, onNew, name, onRename, open }) {
  return (
    <aside className={open ? 'open' : ''}>
      <div className="logo">The Journal<br />Studio</div>
      <button className="primary" onClick={onNew}><Plus size={17} /> New Note</button>
      <nav>
        {VIEWS.map(([id, label, Icon]) => (
          <button key={id} className={view === id ? 'active' : ''} onClick={() => onView(id)}><Icon size={17} /> {label}</button>
        ))}
      </nav>
      <label className="profile"><Settings size={17} />
        <input aria-label="Your pen name" value={name} maxLength={30} onChange={(e) => onRename(e.target.value)} />
      </label>
    </aside>
  );
}
