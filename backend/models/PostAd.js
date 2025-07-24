import mongoose from 'mongoose';

const post_ad_schema = new mongoose.Schema({
    image_id: { type: mongoose.Schema.Types.ObjectId, ref: 'image', required: false },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    features: { type: String, required: true },
    start_date: { type: Date, required: true },
    end_date: { type: Date, required: true },
    category: { type: String, required: true },
    city_area: { type: String, required: true },
    type: { type: String, required: true },
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: null },
    deleted_at: { type: Date, default: null },
    created_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    updated_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    deleted_by: { type: mongoose.Schema.Types.ObjectId, default: null }
});

const PostAd = mongoose.model('PostAd', post_ad_schema);

export default PostAd;
