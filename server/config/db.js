import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/norea_cosmetics';

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500, // Quick timeout to prevent hang if local MongoDB is not running
    });
    isConnected = true;
    console.log(`🌿 [MongoDB Connected] Host: ${conn.connection.host}`);
    return true;
  } catch (error) {
    isConnected = false;
    console.warn(`⚠️  [MongoDB Offline] Running in high-availability In-Memory / Mock Dataset mode.`);
    console.warn(`ℹ️  Note: ${error.message}`);
    return false;
  }
};

export const getDBStatus = () => isConnected;
