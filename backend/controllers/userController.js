import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import mongoose from 'mongoose';
import Image from '../models/Image.js';
import SendgridEmail from '../utils/sendgridEmail.js';


let pendingUsers = {};

export const registerUser = async (req, res) => {
  const {
    name, email, password, security_question,
    security_answer, contact_number, location,
    user_name, birth_date
  } = req.body;

  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'User already exists' });

    const otp = [...Array(6)].map(() => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.floor(Math.random() * 36)]).join('');
    const hashedPassword = await bcrypt.hash(password, 12);

    pendingUsers[email] = {
      name,
      email,
      password: hashedPassword,
      security_question,
      security_answer,
      contact_number,
      location,
      user_name,
      birth_date,
      otp,
      created_by: null,
      image: req.file || null,
    };

    await SendgridEmail.sendEmail({
      to: email,
      subject: 'Your OTP Code',
      html: `<strong>Your OTP code is: ${otp}</strong>`
    });

    return res.status(200).json({ message: 'OTP sent to your email. Please verify.', email });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


export const verifyOtpAndCreateUser = async (req, res) => {
  const { email, otp } = req.body;

  const pending = pendingUsers[email];
  if (!pending) return res.status(400).json({ message: 'No pending signup found for this email.' });

  if (pending.otp.toUpperCase() !== otp.toUpperCase()) return res.status(401).json({ message: 'Invalid OTP' });

  try {
    const user = await User.create({
      name: pending.name,
      email: pending.email,
      password: pending.password,
      security_question: pending.security_question,
      security_answer: pending.security_answer,
      contact_number: pending.contact_number,
      location: pending.location,
      user_name: pending.user_name,
      birth_date: pending.birth_date,
      created_by: pending.created_by || null,
      is_verified: true
    });

    if (pending.image && pending.image.buffer && pending.image.mimetype) {
      await Image.create({
        entity_id: user._id,
        entity_type: 'user',
        image_blob: pending.image.buffer,
        image_blob_type: pending.image.mimetype,
        created_by: pending.created_by || null
      });
    }

    delete pendingUsers[email];

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      is_verified: user.is_verified,
      token
    });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


export const updateUser = async (req, res) => {
  const { id } = req.params;
  try {
    
    const user = await User.findById(id);
    if (!user || user.deleted_at) {
      return res.status(404).json({ message: 'User not found' });
    }

    
    const allowedUpdates = ['name', 'contact_number', 'birth_date', 'location', 'user_name'];
    const updates = {};
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });
    updates.updated_at = new Date();

    const updatedUser = await User.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    
    if (req.file) {
      try {
        const imageFile = req.file;
        const createdImage = await Image.create({
          entity_id: id,
          entity_type: 'user',
          image_blob: imageFile.buffer,
          image_blob_type: imageFile.mimetype,
          created_by: updatedUser.updated_by || null
        });
        console.log('Image created:', createdImage);
      } catch (imgErr) {
        console.error('Image creation error:', imgErr);
      }
      
    }

    
    const userImage = await Image.findOne({ entity_id: id, entity_type: 'user' });
    console.log('Queried user image:', userImage);

    res.json({
      ...updatedUser.toObject(),
      image: userImage
        ? {
            _id: userImage._id,
            image_blob: userImage.image_blob,
            image_blob_type: userImage.image_blob_type,
          }
        : null,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  const { deleted_by } = req.body;

  try {
    const deletedUser = await User.findByIdAndUpdate(
      id,
      {
        deleted_at: new Date(),
        deleted_by: deleted_by || null
      },
      { new: true }
    );

    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User soft-deleted successfully', user: deletedUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findById(id).select('-password -security_answer');
    if (!user || user.deleted_at) {
      return res.status(404).json({ message: 'User not found' });
    }

    
    const userImage = await Image.findOne({ entity_id: user._id.toString(), entity_type: 'user' });

    res.json({
      ...user.toObject(),
      image: userImage
        ? {
            _id: userImage._id,
            image_blob: userImage.image_blob,
            image_blob_type: userImage.image_blob_type,
          }
        : null,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await User.find(
      { deleted_at: null },
      '-password -security_answer'
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'No users found' });
    }

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const loginUser = async (req, res) => {
  const { email, 
    password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ msg: 'Invalid credentials' });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.status(200).json({ 
    id: user._id,
    name: user.name,
    email: user.email,
    is_verified: user.is_verified,
    token:token
   });
};

export const resendOtp = async (req, res) => {
  const { email } = req.body;

  
  const pending = pendingUsers[email];
  if (!pending) {
    return res.status(400).json({ message: 'No pending signup found for this email.' });
  }

  
  const newOtp = [...Array(6)].map(() => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.floor(Math.random() * 36)]).join('');
  pending.otp = newOtp;

  
  try {
    await SendgridEmail.sendEmail({
      to: email,
      subject: 'Your New OTP Code',
      html: `<strong>Your new OTP code is: ${newOtp}</strong>`
    });
    return res.status(200).json({ message: 'A new OTP has been sent to your email.' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

