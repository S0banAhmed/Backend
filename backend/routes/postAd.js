import express from 'express';
import multer from 'multer';
import { create, deletepost, get_all, get_by_id, update_post, get_by_user_id, get_by_category, get_latest_four } from '../controllers/postAdController.js';
import postAdValidation from '../requests/postAd/postAdValidation.js';
import { validateRequest } from '../middlewares/validationHandler.js';
// import upload from '../middlewares/upload.js';  

const post_ad_router = express.Router();
const upload = multer(); // Use memory storage for file buffer

post_ad_router.post('/create', upload.single('image'), postAdValidation, validateRequest, create);
post_ad_router.post('/update/:id',upload.single('image'), postAdValidation, validateRequest, update_post);
post_ad_router.get('/getAll', get_all);
post_ad_router.get('/latest',get_latest_four)
post_ad_router.get('/:id', get_by_id);
post_ad_router.get('/user/:id', get_by_user_id);
post_ad_router.get('/category/:category', get_by_category);
post_ad_router.post('/delete/:id', deletepost);

export default post_ad_router;