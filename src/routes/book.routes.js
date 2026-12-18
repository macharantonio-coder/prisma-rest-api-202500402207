import { Router } from 'express';
import * as bookController from '../controllers/book.controller.js';
import { validateBody, validateIdParam } from '../middlewares/validate.middleware.js';
import { createBookSchema, updateBookSchema } from '../validators/book.validator.js';

const router = Router();

router.get('/', bookController.getBooks);
router.get('/:id', validateIdParam, bookController.getBook);
router.post('/', validateBody(createBookSchema), bookController.createBook);
router.put('/:id', validateIdParam, validateBody(updateBookSchema), bookController.updateBook);
router.delete('/:id', validateIdParam, bookController.deleteBook);

export default router;