import { UserRepository } from '../repositories/user.repository';
import { IUser } from '../models/user.model';
import bcrypt from 'bcryptjs';

export const UserService = {
  getProfile: async (id: string) => UserRepository.findById(id),
  updateProfile: async (id: string, update: Partial<IUser>) => {
    if (update.password) {
      update.password = await bcrypt.hash(update.password, 12);
    }
    return UserRepository.updateById(id, update);
  },
  listCustomers: async () => UserRepository.list({ role: 'customer' }),
  listProviders: async () => UserRepository.list({ role: 'provider' }),
};
