import express from 'express';
import { create_social_media, delete_social_media, get_all, get_by_id, update_social_media } from '../controllers/socialMediaController.js';

const social_media_router = express.Router();

social_media_router.post('/create', create_social_media);
social_media_router.get('/getAll', get_all);
social_media_router.get('/:id', get_by_id);
social_media_router.delete('/:id', delete_social_media);
social_media_router.put('/:id', update_social_media);

export default social_media_router; 