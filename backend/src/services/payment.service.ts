import Razorpay from 'razorpay';
import { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } from '../config';
import { PaymentRepository } from '../repositories/payment.repository';

const razorpay = new Razorpay({
  key_id: RAZORPAY_KEY_ID,
  key_secret: RAZORPAY_KEY_SECRET,
});

export const PaymentService = {
  createOrder: async (userId: string, bookingId: string, amount: number) => {
    const options = {
      amount: Math.round(amount * 100),
      currency: 'INR',
      receipt: `booking_${bookingId}`,
      payment_capture: 1,
    };
    const order = await razorpay.orders.create(options);
    const payment = await PaymentRepository.create({
      booking: bookingId,
      user: userId,
      amount,
      currency: 'INR',
      razorpayOrderId: order.id,
      status: 'created',
    });
    return { order, payment };
  },

  verifyPayment: async (razorpayPaymentId: string, razorpayOrderId: string, razorpaySignature: string) => {
    const crypto = await import('crypto');
    const generatedSignature = crypto
      .createHmac('sha256', RAZORPAY_KEY_SECRET)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest('hex');

    if (generatedSignature !== razorpaySignature) {
      throw new Error('Payment verification failed');
    }

    const payment = await PaymentRepository.findByOrderId(razorpayOrderId);
    if (!payment) throw new Error('Payment record not found');

    return PaymentRepository.updateById(payment._id.toString(), {
      razorpayPaymentId,
      razorpaySignature,
      status: 'paid',
    });
  },
};
