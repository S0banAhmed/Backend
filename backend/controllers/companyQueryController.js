import CompanyQuery from '../models/CompanyQuery.js';

export const create_company_query = async (req, res) => {
    const { 
        name, 
        email, 
        subject, 
        message, 
        created_by } = req.body;
    try {
        const query = await CompanyQuery.create({ name, email, subject, message, created_by: created_by || null });
        if (query) {
            res.status(201).json({ message: 'Query added successfully', query });
        } else {
            res.status(400).json({ message: 'Failed to add query' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const get_all = async (req, res) => {
    try {
        const queries = await CompanyQuery.find();
        res.status(200).json(queries);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const get_by_id = async (req, res) => {
    const { id } = req.params;
    try {
        const query = await CompanyQuery.findById(id);
        if (!query) {
            return res.status(404).json({ message: 'Query not found' });
        }
        res.status(200).json(query);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const delete_company_query = async (req, res) => {
    const { id } = req.params;
    const { deleted_by } = req.body;
    try {
        const deleted = await CompanyQuery.findByIdAndUpdate(
            id,
            {
                deleted_at: new Date(),
                deleted_by: deleted_by || null
            },
            { new: true }
        );
        if (!deleted) {
            return res.status(404).json({ message: 'Query not found' });
        }
        res.json({ message: 'Query soft-deleted successfully', query: deleted });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const update_company_query = async (req, res) => {
    const { id } = req.params;
    const { updated_by } = req.body;
    try {
        const updated = await CompanyQuery.findByIdAndUpdate(
            id,
            {
                ...req.body,
                updated_at: new Date(),
                updated_by: updated_by || null
            },
            { new: true, runValidators: true }
        );
        if (!updated) {
            return res.status(404).json({ message: 'Query not found' });
        }
        res.json({ message: 'Query updated successfully', query: updated });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
