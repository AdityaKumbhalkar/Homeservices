import { NotificationRepository } from '../repositories/notification.repository';
import { INotification } from '../models/notification.model';

export const NotificationService = {
  createNotification: async (payload: Partial<INotification>) => NotificationRepository.create(payload),
  listForUser: async (userId: string) => NotificationRepository.listByUser(userId),
  markAsRead: async (notificationId: string) => NotificationRepository.markRead(notificationId),
};
