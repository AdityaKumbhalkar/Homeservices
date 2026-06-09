import mongoose from 'mongoose';
import { MONGODB_URI } from './index';
import { logger } from './logger';

export const connectDatabase = async (): Promise<void> => {
  mongoose.set('strictQuery', true);
  await mongoose.connect(MONGODB_URI, {
    connectTimeoutMS: 10000,
  });
  logger.info('Connected to MongoDB');
};
