import { BookingRepository } from '../repositories/booking.repository';
import { IBooking } from '../models/booking.model';
import { PaymentRepository } from '../repositories/payment.repository';
import { NotificationRepository } from '../repositories/notification.repository';

export const BookingService = {
  createBooking: async (payload: Partial<IBooking>) => BookingRepository.create(payload),
  getBooking: async (id: string) => BookingRepository.findById(id),
  listByCustomer: async (customerId: string) => BookingRepository.listByCustomer(customerId),
  listByProvider: async (providerId: string) => BookingRepository.listByProvider(providerId),
  updateBookingStatus: async (id: string, status: IBooking['status']) => {
    const booking = await BookingRepository.updateById(id, { status });
    if (!booking) throw new Error('Booking not found');
    return booking;
  },
  cancelBooking: async (id: string) => BookingRepository.updateById(id, { status: 'cancelled' }),
  completeBooking: async (id: string) => {
    const booking = await BookingRepository.updateById(id, { status: 'completed', completedAt: new Date() });
    return booking;
  },
  listAll: async () => BookingRepository.list(),
  setPaymentStatus: async (bookingId: string, status: 'paid' | 'failed' | 'pending') => {
    const payment = await PaymentRepository.findByBooking(bookingId);
    if (!payment) throw new Error('Payment record not found');
    return PaymentRepository.updateById(payment._id.toString(), { status });
  },
  notifyBooking: async (userId: string, title: string, message: string, metadata?: Record<string, unknown>) =>
    NotificationRepository.create({ user: userId, title, message, type: 'booking', metadata }),
};
