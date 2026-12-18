const mongoose = require('mongoose');

const connectDB = async () => {
  if (!process.env.MONGO_URI || !process.env.MONGO_URI.trim()) {
    throw new Error('MONGO_URI is not configured');
  }

  await mongoose.connect(process.env.MONGO_URI.trim(), {
    serverSelectionTimeoutMS: 10000,
  });
  console.log('MongoDB connected');
};

module.exports = connectDB;
