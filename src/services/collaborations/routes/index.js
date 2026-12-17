import { Router } from 'express';
import { addColab, deleteColab } from '../controller/collaboration-controller.js';
import validate from '../../../middlewares/validate.js';
import authenticateToken from '../../../middlewares/auth.js';
import { colabPayloadSchema, colabDeletePayloadSchema } from '../validator/schema.js';

const router = Router();

router.post("/collaborations", authenticateToken, validate(colabPayloadSchema), addColab);
router.delete("/collaborations", authenticateToken, validate(colabDeletePayloadSchema), deleteColab);

export default router;

// Kita hanya menambahkan dua endpoint saja yaitu menambah dan menghapus collaborator.
