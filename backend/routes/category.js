import express from 'express';
import multer from 'multer';
import { create_category, delete_category, get_all, get_by_id, update_category } from '../controllers/categoryController.js';

const category_router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

category_router.post('/create', upload.single('image'), create_category);
category_router.get('/getAll', get_all);
category_router.get('/:id', get_by_id);
category_router.delete('/:id', delete_category);
category_router.put('/:id', update_category);

export default category_router;
