import mongoose from 'mongoose';

const category_schema = new mongoose.Schema({
    title: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: null },
    deleted_at: { type: Date, default: null },
    created_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    updated_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    deleted_by: { type: mongoose.Schema.Types.ObjectId, default: null }
});

const Category = mongoose.model('Category', category_schema);

export default Category;