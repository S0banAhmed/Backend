import express from 'express';
import { create_carousel, deletecarousel, get_all, get_by_id, update_carousel } from '../controllers/carouselController.js';
import upload from '../middlewares/upload.js';

const carousel = express.Router();

carousel.post('/create', upload.single('image'), create_carousel);
carousel.put('/update/:id', upload.single('image'), update_carousel);
carousel.get('/getAll',get_all);
carousel.get('/:id',get_by_id);
carousel.delete('/delete/:id',deletecarousel);

export default carousel;
