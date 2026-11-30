const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/acadex_db', {
      serverSelectionTimeoutMS: 3000,
    });
    isConnected = true;
    console.log(`[Acadex MongoDB Connected]: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[Acadex MongoDB Notice]: Could not connect to local MongoDB (${error.message}). Operating with in-memory fallback state.`);
    isConnected = false;
  }
};

const getIsConnected = () => isConnected;

module.exports = { connectDB, getIsConnected };
