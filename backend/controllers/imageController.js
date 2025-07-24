import Image from '../models/Image.js';

export const create_image = async (req, res) => {
    const { 
        car_name, 
        entity_id, 
        entity_type, 
        image_blob, 
        image_blob_type, 
        created_by } = req.body;
    try {
        const image = await Image.create({ car_name, entity_id, entity_type, image_blob, image_blob_type, created_by: created_by || null });
        if (image) {
            res.status(201).json({ message: 'Image added successfully', image });
        } else {
            res.status(400).json({ message: 'Failed to add image' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const get_all = async (req, res) => {
    try {
        const images = await Image.find();
        res.status(200).json(images);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const get_by_id = async (req, res) => {
    const { id } = req.params;
    try {
        const image = await Image.findById(id);
        if (!image) {
            return res.status(404).json({ message: 'Image not found' });
        }
        res.status(200).json(image);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const delete_image = async (req, res) => {
    const { id } = req.params;
    const { deleted_by } = req.body;
    try {
        const deleted = await Image.findByIdAndUpdate(
            id,
            {
                deleted_at: new Date(),
                deleted_by: deleted_by || null
            },
            { new: true }
        );
        if (!deleted) {
            return res.status(404).json({ message: 'Image not found' });
        }
        res.json({ message: 'Image soft-deleted successfully', image: deleted });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const update_image = async (req, res) => {
    const { id } = req.params;
    const { updated_by } = req.body;
    try {
        const updated = await Image.findByIdAndUpdate(
            id,
            {
                ...req.body,
                updated_at: new Date(),
                updated_by: updated_by || null
            },
            { new: true, runValidators: true }
        );
        if (!updated) {
            return res.status(404).json({ message: 'Image not found' });
        }
        res.json({ message: 'Image updated successfully', image: updated });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
