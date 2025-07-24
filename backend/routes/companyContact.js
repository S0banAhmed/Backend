import express from 'express';
import { create_company_contact, delete_company_contact, get_all, get_by_id, update_company_contact } from '../controllers/companyContactController.js';

const company_contact_router = express.Router();

company_contact_router.post('/create', create_company_contact);
company_contact_router.get('/getAll', get_all);
company_contact_router.get('/:id', get_by_id);
company_contact_router.delete('/:id', delete_company_contact);
company_contact_router.put('/:id', update_company_contact);

export default company_contact_router; 