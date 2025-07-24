import mongoose from "mongoose";

const social_media_schema = new mongoose.Schema({
    icon: { type: String, required: true },
    link: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: null },
    deleted_at: { type: Date, default: null },
    created_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    updated_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    deleted_by: { type: mongoose.Schema.Types.ObjectId, default: null }
});

const SocialMedia = mongoose.model('SocialMedia', social_media_schema);

export default SocialMedia;