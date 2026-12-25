import { useState } from 'react';
import Modal from './Modal.jsx';
import Pip from './Pip.jsx';

export default function Editor({ note, onSave, onClose }) {
  const [title, setTitle] = useState(note.title || '');
  const [content, setContent] = useState(note.content || '');
  const [tried, setTried] = useState(false);
  const [saving, setSaving] = useState(false);
  const dirty = title !== (note.title || '') || content !== (note.content || '');
  const close = () => { if (!dirty || window.confirm('Discard your unsaved changes?')) onClose(); };

  const submit = async (e) => {
    e.preventDefault();
    setTried(true);
    if (!title.trim() || !content.trim()) return;
    setSaving(true);
    if (!(await onSave({ title, content }))) setSaving(false);
  };

  return (
    <Modal className="editor" onClose={close}>
      <form onSubmit={submit} noValidate>
        <header><h2>{note._id ? 'Edit note' : 'A fresh page'}</h2><Pip mood="pencil" size={84} /></header>
        <input aria-label="Title" placeholder="Give it a title" maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
        {tried && !title.trim() && <p className="error">Add a title to save this note.</p>}
        <textarea aria-label="Content" placeholder="Start writing…" maxLength={20000} value={content} onChange={(e) => setContent(e.target.value)} />
        {tried && !content.trim() && <p className="error">Write something to save this note.</p>}
        <footer>
          <span>{content.length} / 20000 characters</span>
          <button type="button" className="ghost" onClick={close}>Cancel</button>
          <button className="primary" disabled={saving}>{saving ? 'Saving…' : 'Save note'}</button>
        </footer>
      </form>
    </Modal>
  );
}
