import { ProviderProfileModel, IProviderProfile } from '../models/providerProfile.model';
import { Types } from 'mongoose';

export const ProviderRepository = {
  create: (payload: Partial<IProviderProfile>) => ProviderProfileModel.create(payload),
  findById: (id: string | Types.ObjectId) => ProviderProfileModel.findById(id),
  findByUserId: (userId: string | Types.ObjectId) => ProviderProfileModel.findOne({ user: userId }),
  list: (filter = {}) => ProviderProfileModel.find(filter),
  updateById: (id: string, update: Partial<IProviderProfile>) => ProviderProfileModel.findByIdAndUpdate(id, update, { new: true }),
};
