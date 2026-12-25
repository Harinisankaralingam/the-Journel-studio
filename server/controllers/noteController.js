import Note from '../models/Note.js';

const SORTS = { newest: { createdAt: -1 }, oldest: { createdAt: 1 }, updated: { updatedAt: -1 } };
const FIELDS = ['title', 'content', 'isPinned', 'isArchived', 'isTrashed'];

// Accept only known fields with the right types
function pick(body = {}) {
  const data = {};
  for (const key of FIELDS) {
    if (body[key] === undefined) continue;
    const type = key.startsWith('is') ? 'boolean' : 'string';
    if (typeof body[key] !== type) throw Object.assign(new Error(`${key} must be a ${type}`), { status: 400 });
    data[key] = body[key];
  }
  return data;
}

const notFound = (res) => res.status(404).json({ message: 'Note not found' });

export async function listNotes(req, res) {
  const { search, sort, pinned, archived, trashed } = req.query;
  const filter = { isTrashed: trashed === 'true' ? true : { $ne: true } };
  if (pinned !== undefined) filter.isPinned = pinned === 'true';
  if (archived !== undefined) filter.isArchived = archived === 'true';
  if (typeof search === 'string' && search.trim()) {
    const safe = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ title: safe }, { content: safe }];
  }
  res.json(await Note.find(filter).sort(SORTS[sort] || SORTS.newest));
}

export async function getNote(req, res) {
  const note = await Note.findById(req.params.id);
  return note ? res.json(note) : notFound(res);
}

export async function createNote(req, res) {
  res.status(201).json(await Note.create(pick(req.body)));
}

export async function updateNote(req, res) {
  const data = pick(req.body);
  if (!Object.keys(data).length) return res.status(400).json({ message: 'Nothing to update' });
  // Pinning or archiving is not an "edit", so updatedAt stays as it was
  const edited = 'title' in data || 'content' in data;
  const note = await Note.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true, timestamps: edited });
  return note ? res.json(note) : notFound(res);
}

export async function deleteNote(req, res) {
  const note = await Note.findByIdAndDelete(req.params.id);
  return note ? res.json({ message: 'Note deleted' }) : notFound(res);
}
