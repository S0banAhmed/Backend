// const mongoose = require('mongoose');
import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;


const user_schema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    security_question: { type: String, required: true },
    security_answer: { type: String, required: true },
    contact_number: { type: Number,unique: true, required: true },
    location: { type: String, required: true },
    user_name: { type: String, required: true },
    birth_date: { type: Date },
    otp: { type: String,
                  default: () => {
                    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
                    return [...Array(6)].map(() => chars[Math.floor(Math.random() * chars.length)]).join('');
                  }},
    is_verified: {type:Boolean, default:false},
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: null},
    deleted_at: { type: Date, default: null},
    created_by: { type: ObjectId, default: null },
    updated_by: { type: ObjectId, default: null },
    deleted_by: { type: ObjectId, default: null }

  });
  
const User = mongoose.model('User', user_schema);

export default User;