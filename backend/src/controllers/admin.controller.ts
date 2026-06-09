import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/user.service';
import { ProviderService } from '../services/provider.service';
import { BookingService } from '../services/booking.service';
import { successResponse } from '../utils/apiResponse';

export const listUsers = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await UserService.listCustomers();
    return successResponse(res, users);
  } catch (error) {
    next(error);
  }
};

export const listProviders = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const providers = await ProviderService.listProviders();
    return successResponse(res, providers);
  } catch (error) {
    next(error);
  }
};

export const approveProvider = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const provider = await ProviderService.approveProvider(req.params.id, true);
    return successResponse(res, provider, 'Provider approved');
  } catch (error) {
    next(error);
  }
};

export const blockUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await UserService.updateProfile(req.params.id, { isBlocked: true });
    return successResponse(res, user, 'User blocked');
  } catch (error) {
    next(error);
  }
};

export const unblockUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await UserService.updateProfile(req.params.id, { isBlocked: false });
    return successResponse(res, user, 'User unblocked');
  } catch (error) {
    next(error);
  }
};

export const listBookingsForAdmin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const customerId = req.query.customerId as string | undefined;
    const bookings = customerId
      ? await BookingService.listByCustomer(customerId)
      : await BookingService.listAll();
    return successResponse(res, bookings);
  } catch (error) {
    next(error);
  }
};
