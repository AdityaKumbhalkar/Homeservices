import { Request, Response, NextFunction } from 'express';
import { NotificationService } from '../services/notification.service';
import { successResponse } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth.middleware';

export const listNotifications = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const notifications = await NotificationService.listForUser(req.user!._id.toString());
    return successResponse(res, notifications);
  } catch (error) {
    next(error);
  }
};

export const markNotificationRead = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const notification = await NotificationService.markAsRead(req.params.id);
    return successResponse(res, notification, 'Notification marked read');
  } catch (error) {
    next(error);
  }
};
