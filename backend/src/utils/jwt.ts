import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { JWT_EXPIRES_IN, JWT_SECRET, EMAIL_VERIFICATION_EXPIRES_IN, RESET_PASSWORD_EXPIRES_IN } from '../config';

const secretKey = JWT_SECRET as Secret;

export const signToken = (payload: object) => {
  const options: SignOptions = { expiresIn: JWT_EXPIRES_IN as any };
  return jwt.sign(payload, secretKey, options);
};

export const createVerificationToken = (payload: object) => {
  const options: SignOptions = { expiresIn: EMAIL_VERIFICATION_EXPIRES_IN as any };
  return jwt.sign(payload, secretKey, options);
};

export const createResetToken = (payload: object) => {
  const options: SignOptions = { expiresIn: RESET_PASSWORD_EXPIRES_IN as any };
  return jwt.sign(payload, secretKey, options);
};
