import { logger } from '../utils';
import { configEnv } from './env.config';
import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        await mongoose.connect(configEnv.mongoUrl);
        
        logger.info("MongoDB connected");
    } catch (error: any) {
        logger.error('Database connection failed: -->  ', error);
    }
}

