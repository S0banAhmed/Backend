import mongoose from "mongoose";

const image_schema = new mongoose.Schema({
    entity_id: { type: String, required: true },
    entity_type: { type: String, required: true },
    image_blob: { type: Buffer, required: true },
    image_blob_type: {type: String, required: true},
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: null },
    deleted_at: { type: Date, default: null },
    created_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    updated_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    deleted_by: { type: mongoose.Schema.Types.ObjectId, default: null }
});

const Image = mongoose.model('Image', image_schema);


export default Image;