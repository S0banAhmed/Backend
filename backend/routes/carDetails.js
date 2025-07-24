import express from 'express';
import { create_car_details, delete_car_detail, get_all, get_by_id, update_car_details } from '../controllers/carController.js';



const car_detail_router = express.Router();

car_detail_router.post('/create', create_car_details);
car_detail_router.get('/getAll', get_all);
car_detail_router.get('/:id',get_by_id);
car_detail_router.delete('/delete/:id',delete_car_detail);
car_detail_router.put('/update/:id', update_car_details);


export default car_detail_router;
