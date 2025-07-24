import Category from '../models/Category.js';
import Image from '../models/Image.js';

export const create_category = async (req, res) => {
    const { 
        title, 
        created_by } = req.body;

    try {
        const category = await Category.create({ title, created_by: created_by || null });
        if (category) {
            // Handle image upload if file is present
            if (req.file) {
                await Image.create({
                    entity_id: category._id.toString(),
                    entity_type: 'category',
                    image_blob: req.file.buffer,
                    image_blob_type: req.file.mimetype,
                    created_by: created_by || null
                });
            }
            res.status(201).json({ message: 'Category added successfully', category });
        } else {
            res.status(400).json({ message: 'Failed to add category' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const get_all = async (req, res) => {
    try {
        const categories = await Category.find();
        // For each category, fetch its image
        const categoriesWithImages = await Promise.all(categories.map(async (category) => {
            const image = await Image.findOne({ entity_id: category._id.toString(), entity_type: 'category' });
            return { ...category.toObject(), image };
        }));
        res.status(200).json(categoriesWithImages);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const get_by_id = async (req, res) => {
    const { id } = req.params;
    try {
        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }
        // Fetch the image for this category
        const image = await Image.findOne({ entity_id: category._id.toString(), entity_type: 'category' });
        res.status(200).json({ ...category.toObject(), image });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const delete_category = async (req, res) => {
    const { id } = req.params;
    const { deleted_by } = req.body;
    try {
        const deleted = await Category.findByIdAndUpdate(
            id,
            {
                deleted_at: new Date(),
                deleted_by: deleted_by || null
            },
            { new: true }
        );
        if (!deleted) {
            return res.status(404).json({ message: 'Category not found' });
        }
        res.json({ message: 'Category soft-deleted successfully', category: deleted });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const update_category = async (req, res) => {
    const { id } = req.params;
    const { updated_by } = req.body;
    try {
        const updated = await Category.findByIdAndUpdate(
            id,
            {
                ...req.body,
                updated_at: new Date(),
                updated_by: updated_by || null
            },
            { new: true, runValidators: true }
        );
        if (!updated) {
            return res.status(404).json({ message: 'Category not found' });
        }
        res.json({ message: 'Category updated successfully', category: updated });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
