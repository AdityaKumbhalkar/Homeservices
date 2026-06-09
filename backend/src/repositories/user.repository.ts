import { UserModel, IUser } from '../models/user.model';
import { Types } from 'mongoose';

export const UserRepository = {
  create: (user: Partial<IUser>) => UserModel.create(user),
  findByEmail: (email: string) => UserModel.findOne({ email }),
  findById: (id: string | Types.ObjectId) => UserModel.findById(id),
  findByIdWithPassword: (id: string | Types.ObjectId) => UserModel.findById(id).select('+password'),
  updateById: (id: string, update: Partial<IUser>) => UserModel.findByIdAndUpdate(id, update, { new: true }),
  list: (filter = {}) => UserModel.find(filter),
};
