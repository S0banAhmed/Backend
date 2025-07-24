import mongoose from 'mongoose';

const connectDB = () => {
  const uri = process.env.MONGO_URI; // ✅ load from .env

  if (!uri) {
    console.error("❌ MONGO_URI not found in .env file");
    process.exit(1); // Stop the app
  }

  return mongoose.connect(uri);
};

export default connectDB;
