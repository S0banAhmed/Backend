import express from 'express';
import { create_image, delete_image, get_all, get_by_id, update_image } from '../controllers/imageController.js';

const image_router = express.Router();

image_router.post('/create', create_image);
image_router.get('/getAll', get_all);
image_router.get('/:id', get_by_id);
image_router.delete('/:id', delete_image);
image_router.put('/:id', update_image);

export default image_router; 