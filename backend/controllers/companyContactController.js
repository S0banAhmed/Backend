import CompanyContact from '../models/CompanyContact.js';

export const create_company_contact = async (req, res) => {
    const { 
        company_moto,
        address,
        company_email, 
        company_contact, 
        created_by } = req.body;
    try {
        const contact = await CompanyContact.create({ company_moto, address, company_email, company_contact, created_by: created_by || null });
        if (contact) {
            res.status(201).json({ message: 'Company contact added successfully', contact });
        } else {
            res.status(400).json({ message: 'Failed to add company contact' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const get_all = async (req, res) => {
    try {
        const contacts = await CompanyContact.find();
        res.status(200).json(contacts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const get_by_id = async (req, res) => {
    const { id } = req.params;
    try {
        const contact = await CompanyContact.findById(id);
        if (!contact) {
            return res.status(404).json({ message: 'Company contact not found' });
        }
        res.status(200).json(contact);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const delete_company_contact = async (req, res) => {
    const { id } = req.params;
    const { deleted_by } = req.body;
    try {
        const deleted = await CompanyContact.findByIdAndUpdate(
            id,
            {
                deleted_at: new Date(),
                deleted_by: deleted_by || null
            },
            { new: true }
        );
        if (!deleted) {
            return res.status(404).json({ message: 'Company contact not found' });
        }
        res.json({ message: 'Company contact soft-deleted successfully', contact: deleted });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const update_company_contact = async (req, res) => {
    const { id } = req.params;
    const { updated_by } = req.body;
    try {
        const updated = await CompanyContact.findByIdAndUpdate(
            id,
            {
                ...req.body,
                updated_at: new Date(),
                updated_by: updated_by || null
            },
            { new: true, runValidators: true }
        );
        if (!updated) {
            return res.status(404).json({ message: 'Company contact not found' });
        }
        res.json({ message: 'Company contact updated successfully', contact: updated });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
