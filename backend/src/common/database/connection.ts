import mongoose from 'mongoose';

const MONGODB_URL = process.env.MONGODB_URL || 'mongodb://localhost:27017/todolist';

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(MONGODB_URL, {
      authSource: 'admin',
    });
    console.log('MongoDB connected successfully!');

    mongoose.connection.on('error', (error) => {
      console.error('Error connecting to MongoDB:', error);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('MongoDB reconnected');
    });
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

export default mongoose;
