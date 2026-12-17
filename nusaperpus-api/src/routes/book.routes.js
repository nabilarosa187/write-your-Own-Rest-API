import { Router } from 'express';
import * as books from '../controllers/book.controller.js';
import { validate } from '../middlewares/validate.js';
import { createBookSchema, updateBookSchema } from '../validators/book.schema.js';

const router = Router();

router.get('/', books.index);
router.get('/:id', books.show);
router.post('/', validate(createBookSchema), books.store);
router.put('/:id', validate(updateBookSchema), books.update);

export default router;