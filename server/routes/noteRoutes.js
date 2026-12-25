import { Router } from 'express';
import * as notes from '../controllers/noteController.js';

const router = Router();
router.route('/').get(notes.listNotes).post(notes.createNote);
router.route('/:id').get(notes.getNote).put(notes.updateNote).delete(notes.deleteNote);
export default router;
