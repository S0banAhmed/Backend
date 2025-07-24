import mongoose from "mongoose";

const car_detail_schema = new mongoose.Schema({
    car_name: { type: String, required: true },
    car_description: { type: String, required: true },
    car_features: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: null },
    deleted_at: { type: Date, default: null },
    created_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    updated_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    deleted_by: { type: mongoose.Schema.Types.ObjectId, default: null }
});



const CarDetail = mongoose.model('CarDetail', car_detail_schema);

export default CarDetail;