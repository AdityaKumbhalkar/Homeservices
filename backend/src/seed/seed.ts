import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { MONGODB_URI } from '../config';
import { UserModel } from '../models/user.model';
import { ProviderProfileModel } from '../models/providerProfile.model';
import { ServiceModel } from '../models/service.model';
import { BookingModel } from '../models/booking.model';
import { PaymentModel } from '../models/payment.model';
import { ReviewModel } from '../models/review.model';

const seed = async () => {
  await mongoose.connect(MONGODB_URI);

  await Promise.all([
    UserModel.deleteMany({}),
    ProviderProfileModel.deleteMany({}),
    ServiceModel.deleteMany({}),
    BookingModel.deleteMany({}),
    PaymentModel.deleteMany({}),
    ReviewModel.deleteMany({}),
  ]);

  const password = await bcrypt.hash('Password123!', 12);

  const customer = await UserModel.create({
    name: 'Jane Customer',
    email: 'customer@household.com',
    password,
    role: 'customer',
    verified: true,
    phone: '9999999999',
  });

  await UserModel.create({
    name: 'Admin User',
    email: 'admin@household.com',
    password,
    role: 'admin',
    verified: true,
  });

  const providerUser = await UserModel.create({
    name: 'Ravi Electric',
    email: 'provider@household.com',
    password,
    role: 'provider',
    verified: true,
  });

  const providerProfile = await ProviderProfileModel.create({
    user: providerUser._id,
    companyName: 'Ravi Home Services',
    description: 'Experienced electrician offering fast repairs and installations.',
    categories: ['Electrician', 'AC Repair'],
    hourlyRate: 1200,
    images: [],
    location: 'Mumbai',
    availability: true,
    approved: true,
    earnings: 0,
  });

  const service = await ServiceModel.create({
    title: 'Home Electrical Repair',
    description: 'Safe and reliable wiring, switchboard, and lighting repairs.',
    category: 'Electrician',
    price: 1200,
    durationMinutes: 90,
    provider: providerProfile._id,
    images: [],
    tags: ['wiring', 'installation', 'safety'],
    active: true,
  });

  const booking = await BookingModel.create({
    customer: customer._id,
    provider: providerProfile._id,
    service: service._id,
    scheduledAt: new Date(Date.now() + 48 * 60 * 60 * 1000),
    price: service.price,
    status: 'pending',
    paymentStatus: 'pending',
  });

  await PaymentModel.create({
    booking: booking._id,
    user: customer._id,
    amount: booking.price,
    currency: 'INR',
    status: 'created',
  });

  await ReviewModel.create({
    booking: booking._id,
    customer: customer._id,
    provider: providerProfile._id,
    rating: 5,
    comment: 'Excellent service and punctual technician.',
  });

  console.log('Seed completed');
  mongoose.connection.close();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
