import { configEnv } from './env.config';
import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        await mongoose.connect(configEnv.mongoUrl);
        
        console.log("MongoDB connected");
    } catch (error) {
        console.log('Database connection failed: -->  ', error);
    }
}

