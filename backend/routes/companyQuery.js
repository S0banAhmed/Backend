import express from 'express';
import { create_company_query, delete_company_query, get_all, get_by_id, update_company_query } from '../controllers/companyQueryController.js';

const company_query_router = express.Router();

company_query_router.post('/create', create_company_query);
company_query_router.get('/getAll', get_all);
company_query_router.get('/:id', get_by_id);
company_query_router.delete('/:id', delete_company_query);
company_query_router.put('/:id', update_company_query);

export default company_query_router; 