import mongoose from "mongoose";

const company_contact_schema = new mongoose.Schema({
    company_moto: { type: String, required: true },
    address: { type: String, required: true },
    company_email: { type: String, required: true },
    company_contact: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: null },
    deleted_at: { type: Date, default: null },
    created_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    updated_by: { type: mongoose.Schema.Types.ObjectId, default: null },
    deleted_by: { type: mongoose.Schema.Types.ObjectId, default: null }
});

const CompanyContact = mongoose.model('CompanyContact', company_contact_schema);

export default CompanyContact;