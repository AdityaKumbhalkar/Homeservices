import { Request, Response, NextFunction } from 'express';
import { PaymentService } from '../services/payment.service';
import { successResponse } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth.middleware';

export const initPayment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { bookingId, amount } = req.body;
    const result = await PaymentService.createOrder(req.user!._id.toString(), bookingId, amount);
    return successResponse(res, result, 'Payment order created', 201);
  } catch (error) {
    next(error);
  }
};

export const verifyPayment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { razorpayPaymentId, razorpayOrderId, razorpaySignature } = req.body;
    const payment = await PaymentService.verifyPayment(razorpayPaymentId, razorpayOrderId, razorpaySignature);
    return successResponse(res, payment, 'Payment verified');
  } catch (error) {
    next(error);
  }
};
