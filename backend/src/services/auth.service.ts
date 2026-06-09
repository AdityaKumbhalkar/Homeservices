import bcrypt from 'bcryptjs';
import { UserRepository } from '../repositories/user.repository';
import { ProviderRepository } from '../repositories/provider.repository';
import { signToken, createResetToken, createVerificationToken } from '../utils/jwt';
import { sendMail } from '../utils/email';
import { IUser } from '../models/user.model';

export const AuthService = {
  registerCustomer: async (payload: Partial<IUser>) => {
    const existing = await UserRepository.findByEmail(payload.email!);
    if (existing) {
      throw new Error('Email already exists');
    }
    const password = await bcrypt.hash(payload.password!, 12);
    const user = await UserRepository.create({ ...payload, password, role: 'customer', verified: false });
    return user;
  },

  registerProvider: async (payload: Partial<IUser> & { companyName: string; description: string; categories: string[]; hourlyRate: number; location: string; images?: string[] }) => {
    const existing = await UserRepository.findByEmail(payload.email!);
    if (existing) {
      throw new Error('Email already exists');
    }
    const password = await bcrypt.hash(payload.password!, 12);
    const user = await UserRepository.create({
      name: payload.name,
      email: payload.email,
      password,
      role: 'provider',
      phone: payload.phone,
      verified: false,
      isBlocked: false,
    });

    await ProviderRepository.create({
      user: user._id,
      companyName: payload.companyName,
      description: payload.description,
      categories: payload.categories,
      hourlyRate: payload.hourlyRate,
      location: payload.location,
      images: payload.images || [],
      availability: true,
      approved: false,
      earnings: 0,
    });

    return user;
  },

  authenticate: async (email: string, password: string) => {
    const user = await UserRepository.findByEmail(email).select('+password');
    if (!user) throw new Error('Invalid credentials');
    const matched = await bcrypt.compare(password, user.password!);
    if (!matched) throw new Error('Invalid credentials');
    const token = signToken({ id: user._id, role: user.role });
    return { user, token };
  },

  sendVerificationEmail: async (user: IUser) => {
    const token = createVerificationToken({ id: user._id });
    user.emailVerificationToken = token;
    user.emailVerificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await user.save();

    const verificationUrl = `${process.env.CLIENT_URL}/verify-email?token=${token}`;
    const html = `<p>Please verify your email by clicking the link below:</p><p><a href="${verificationUrl}">Verify Email</a></p>`;
    await sendMail(user.email, 'Verify your Household Services account', html);
  },

  verifyEmail: async (token: string) => {
    const jwt = await import('jsonwebtoken');
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'supersecret') as { id: string };
    const user = await UserRepository.findById(payload.id);
    if (!user) throw new Error('User not found');
    user.verified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();
    return user;
  },

  sendPasswordResetEmail: async (email: string) => {
    const user = await UserRepository.findByEmail(email);
    if (!user) {
      throw new Error('No account found for this email');
    }
    const token = createResetToken({ id: user._id });
    user.resetPasswordToken = token;
    user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
    await user.save();

    const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${token}`;
    const html = `<p>You requested a password reset. Click the link below to reset your password:</p><p><a href="${resetUrl}">Reset Password</a></p>`;
    await sendMail(user.email, 'Reset your Household Services password', html);
  },

  resetPassword: async (token: string, password: string) => {
    const jwt = await import('jsonwebtoken');
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'supersecret') as { id: string };

    const user = await UserRepository.findById(payload.id).select('+password resetPasswordToken resetPasswordExpires');
    if (!user) throw new Error('User not found');
    if (!user.resetPasswordToken || user.resetPasswordToken !== token || !user.resetPasswordExpires || user.resetPasswordExpires < new Date()) {
      throw new Error('Reset token is invalid or expired');
    }
    user.password = await bcrypt.hash(password, 12);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();
  },
};
