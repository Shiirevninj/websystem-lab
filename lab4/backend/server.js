const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/place_sharing', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log(`MongoDB холбогдлоо: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB холболтын алдаа:', error);
    process.exit(1);
  }
};

module.exports = connectDB;