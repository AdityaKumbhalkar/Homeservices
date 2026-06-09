import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { successResponse } from '../utils/apiResponse';

export const registerCustomer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await AuthService.registerCustomer(req.body);
    await AuthService.sendVerificationEmail(user);
    return successResponse(res, { id: user._id, email: user.email }, 'Customer registered successfully', 201);
  } catch (error) {
    next(error);
  }
};

export const registerProvider = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await AuthService.registerProvider(req.body);
    await AuthService.sendVerificationEmail(user);
    return successResponse(res, { id: user._id, email: user.email }, 'Provider registered successfully', 201);
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const { token, user } = await AuthService.authenticate(email, password);
    return successResponse(res, { token, user }, 'Login successful');
  } catch (error) {
    next(error);
  }
};

export const logout = async (_req: Request, res: Response) => {
  return successResponse(res, null, 'Logged out successfully');
};

export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await AuthService.sendPasswordResetEmail(req.body.email);
    return successResponse(res, null, 'Password reset email sent');
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await AuthService.resetPassword(req.body.token, req.body.password);
    return successResponse(res, null, 'Password reset successfully');
  } catch (error) {
    next(error);
  }
};

export const verifyEmail = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await AuthService.verifyEmail(req.query.token as string);
    return successResponse(res, null, 'Email verified successfully');
  } catch (error) {
    next(error);
  }
};
