import mongoose from "mongoose";

const company_query_schema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: null },
    deleted_at: { type: Date, default: null },
    created_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    updated_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    deleted_by: { type: mongoose.Schema.Types.ObjectId, default: null }
});

const CompanyQuery = mongoose.model('CompanyQuery', company_query_schema);

export default CompanyQuery;