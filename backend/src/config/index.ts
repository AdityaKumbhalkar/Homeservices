import dotenv from 'dotenv';
import path from 'path';

const envFile = path.resolve(process.cwd(), '.env');
 dotenv.config({ path: envFile });

export const NODE_ENV = process.env.NODE_ENV || 'development';
export const PORT = Number(process.env.PORT || 5000);
export const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:19006';
export const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/household-services';
export const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
export const RESET_PASSWORD_EXPIRES_IN = process.env.RESET_PASSWORD_EXPIRES_IN || '1h';
export const EMAIL_VERIFICATION_EXPIRES_IN = process.env.EMAIL_VERIFICATION_EXPIRES_IN || '1d';
export const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME || '';
export const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY || '';
export const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET || '';
export const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || '';
export const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || '';
export const SMTP_HOST = process.env.SMTP_HOST || '';
export const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
export const SMTP_USER = process.env.SMTP_USER || '';
export const SMTP_PASS = process.env.SMTP_PASS || '';
export const EMAIL_FROM = process.env.EMAIL_FROM || 'noreply@example.com';
