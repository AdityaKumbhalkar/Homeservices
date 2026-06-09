import { Response, NextFunction } from 'express';
import { UserService } from '../services/user.service';
import { successResponse } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth.middleware';

export const getMyProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const user = await UserService.getProfile(req.user!._id.toString());
    return successResponse(res, user);
  } catch (error) {
    next(error);
  }
};

export const updateMyProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const user = await UserService.updateProfile(req.user!._id.toString(), req.body);
    return successResponse(res, user, 'Profile updated');
  } catch (error) {
    next(error);
  }
};
