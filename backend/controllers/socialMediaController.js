import SocialMedia from '../models/SocialMedia.js';

export const create_social_media = async (req, res) => {
    const { 
        icon, 
        link, 
        created_by } = req.body;
    try {
        const social = await SocialMedia.create({ icon, link, created_by: created_by || null });
        if (social) {
            res.status(201).json({ message: 'Social media added successfully', social });
        } else {
            res.status(400).json({ message: 'Failed to add social media' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const get_all = async (req, res) => {
    try {
        const socials = await SocialMedia.find();
        res.status(200).json(socials);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const get_by_id = async (req, res) => {
    const { id } = req.params;
    try {
        const social = await SocialMedia.findById(id);
        if (!social) {
            return res.status(404).json({ message: 'Social media not found' });
        }
        res.status(200).json(social);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const delete_social_media = async (req, res) => {
    const { id } = req.params;
    const { deleted_by } = req.body;
    try {
        const deleted = await SocialMedia.findByIdAndUpdate(
            id,
            {
                deleted_at: new Date(),
                deleted_by: deleted_by || null
            },
            { new: true }
        );
        if (!deleted) {
            return res.status(404).json({ message: 'Social media not found' });
        }
        res.json({ message: 'Social media soft-deleted successfully', social: deleted });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const update_social_media = async (req, res) => {
    const { id } = req.params;
    const { updated_by } = req.body;
    try {
        const updated = await SocialMedia.findByIdAndUpdate(
            id,
            {
                ...req.body,
                updated_at: new Date(),
                updated_by: updated_by || null
            },
            { new: true, runValidators: true }
        );
        if (!updated) {
            return res.status(404).json({ message: 'Social media not found' });
        }
        res.json({ message: 'Social media updated successfully', social: updated });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
