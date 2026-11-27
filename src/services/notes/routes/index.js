import e from "express";
import { createNote, getNotes, getNotesById, editNotesById, deleteNoteById } from '../controller/note-controller.js';
import validate from "../../../middlewares/validate.js";
import { noteCreateSchema, noteQuerySchema, noteUpdateSchema } from "../validators/schema.js";
import validateQuery from "../../../middlewares/validateQuery.js";

const router = e.Router();

router.post('/notes', validate(noteCreateSchema), createNote);
router.get('/notes', validateQuery(noteQuerySchema), getNotes);
router.get('/notes/:id', getNotesById);
router.put('/notes/:id', validate(noteUpdateSchema), editNotesById);
router.delete('/notes/:id', deleteNoteById);

export default router;