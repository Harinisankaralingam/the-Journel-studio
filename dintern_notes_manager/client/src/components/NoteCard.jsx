import { Pin, PinOff, Archive, ArchiveRestore, Trash2, Pencil, Undo2 } from 'lucide-react';
import { formatDate, formatStamp } from '../utils/format.js';

export default function NoteCard({ note, onEdit, onPatch, onDelete }) {
  const Action = ({ label, icon: Icon, onClick }) => (
    <button className="icon" title={label} aria-label={label} onClick={onClick}><Icon size={17} /></button>
  );
  return (
    <article className={`card ${note.isPinned ? 'pinned' : ''}`}>
      <h3>{note.title}</h3>
      <p className="preview">{note.content}</p>
      <p className="dates">Created {formatDate(note.createdAt)}<br />Updated {formatStamp(note.updatedAt)}</p>
      <div className="actions">
        {note.isTrashed ? (
          <Action label="Restore" icon={Undo2} onClick={() => onPatch(note, { isTrashed: false }, 'Note restored')} />
        ) : (
          <>
            <Action label="Edit" icon={Pencil} onClick={() => onEdit(note)} />
            <Action label={note.isPinned ? 'Unpin' : 'Pin'} icon={note.isPinned ? PinOff : Pin}
              onClick={() => onPatch(note, { isPinned: !note.isPinned }, note.isPinned ? 'Note unpinned' : 'Note pinned')} />
            <Action label={note.isArchived ? 'Unarchive' : 'Archive'} icon={note.isArchived ? ArchiveRestore : Archive}
              onClick={() => onPatch(note, { isArchived: !note.isArchived }, note.isArchived ? 'Note unarchived' : 'Note archived')} />
          </>
        )}
        <Action label="Delete" icon={Trash2} onClick={() => onDelete(note)} />
      </div>
    </article>
  );
}
