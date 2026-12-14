import e from "express";
import { createNote, getNotes, getNotesById, editNotesById, deleteNoteById } from '../controller/note-controller.js';
import validate from "../../../middlewares/validate.js";
import { noteCreateSchema, noteQuerySchema, noteUpdateSchema } from "../validators/schema.js";
import validateQuery from "../../../middlewares/validateQuery.js";
import authenticateToken from "../../../middlewares/auth.js";

const router = e.Router();

router.post('/notes', authenticateToken, validate(noteCreateSchema), createNote);
router.get('/notes', authenticateToken, validateQuery(noteQuerySchema), getNotes);
router.get('/notes/:id', authenticateToken, getNotesById);
router.put('/notes/:id', authenticateToken, validate(noteUpdateSchema), editNotesById);
router.delete('/notes/:id', authenticateToken, deleteNoteById);

export default router;