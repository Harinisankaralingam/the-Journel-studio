import NoteCard from '../components/NoteCard.jsx';
import Pip from '../components/Pip.jsx';

export default function NotesPage({ view, notes, trash, searching, onNew, ...cardProps }) {
  const active = notes.filter((n) => !n.isArchived);
  const byEdit = (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt);
  const sections = {
    dashboard: [['Pinned notes', active.filter((n) => n.isPinned)], ['All notes', active.filter((n) => !n.isPinned)]],
    all: [['All notes', active]],
    pinned: [['Pinned notes', active.filter((n) => n.isPinned)]],
    recent: [['Recently edited', [...active].sort(byEdit)]],
    archived: [['Archived notes', notes.filter((n) => n.isArchived)]],
    trash: [['Trash', trash]],
  }[view].filter(([, list]) => list.length);

  if (!sections.length) {
    const first = view === 'dashboard' || view === 'all';
    return (
      <div className="empty">
        <Pip mood={searching ? 'search' : 'rest'} size={170} />
        <h2>{searching ? 'No notes match that search' : first ? 'Your notebook is waiting' : 'Nothing on this shelf yet'}</h2>
        <p>{searching ? 'Try a different word or clear the search.' : first ? 'The first line is the hardest. PIP will keep you company.' : 'Notes you put here will show up on this page.'}</p>
        {first && !searching && <button className="primary" onClick={onNew}>Create first note</button>}
      </div>
    );
  }
  return sections.map(([heading, list]) => (
    <section key={heading}>
      <h2>{heading}</h2>
      <div className="grid">{list.map((note) => <NoteCard key={note._id} note={note} {...cardProps} />)}</div>
    </section>
  ));
}
