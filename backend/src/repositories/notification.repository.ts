import { NotificationModel, INotification } from '../models/notification.model';
import { Types } from 'mongoose';

export const NotificationRepository = {
  create: (payload: Partial<INotification>) => NotificationModel.create(payload),
  listByUser: (userId: string | Types.ObjectId) => NotificationModel.find({ user: userId }).sort({ createdAt: -1 }),
  markRead: (notificationId: string) => NotificationModel.findByIdAndUpdate(notificationId, { read: true }, { new: true }),
};
