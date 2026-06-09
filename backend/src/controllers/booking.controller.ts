import { Request, Response, NextFunction } from 'express';
import { BookingService } from '../services/booking.service';
import { successResponse } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth.middleware';

export const createBooking = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const payload = { ...req.body, customer: req.user!._id };
    const booking = await BookingService.createBooking(payload);
    return successResponse(res, booking, 'Booking created', 201);
  } catch (error) {
    next(error);
  }
};

export const getBooking = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const booking = await BookingService.getBooking(req.params.id);
    return successResponse(res, booking);
  } catch (error) {
    next(error);
  }
};

export const listBookings = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (req.user!.role === 'provider') {
      const bookings = await BookingService.listByProvider(req.user!._id.toString());
      return successResponse(res, bookings);
    }
    const bookings = await BookingService.listByCustomer(req.user!._id.toString());
    return successResponse(res, bookings);
  } catch (error) {
    next(error);
  }
};

export const updateBookingStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const booking = await BookingService.updateBookingStatus(req.params.id, req.body.status);
    return successResponse(res, booking, 'Booking status updated');
  } catch (error) {
    next(error);
  }
};

export const cancelBooking = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const booking = await BookingService.cancelBooking(req.params.id);
    return successResponse(res, booking, 'Booking cancelled');
  } catch (error) {
    next(error);
  }
};

export const completeBooking = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const booking = await BookingService.completeBooking(req.params.id);
    return successResponse(res, booking, 'Booking completed');
  } catch (error) {
    next(error);
  }
};
