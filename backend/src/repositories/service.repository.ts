import { ServiceModel, IService } from '../models/service.model';
import { Types } from 'mongoose';

export const ServiceRepository = {
  create: (payload: Partial<IService>) => ServiceModel.create(payload),
  findById: (id: string | Types.ObjectId) => ServiceModel.findById(id),
  list: (filter = {}) => ServiceModel.find(filter),
  updateById: (id: string, update: Partial<IService>) => ServiceModel.findByIdAndUpdate(id, update, { new: true }),
  deleteById: (id: string) => ServiceModel.findByIdAndDelete(id),
  search: (term: string) =>
    ServiceModel.find({
      $or: [
        { title: new RegExp(term, 'i') },
        { description: new RegExp(term, 'i') },
        { category: new RegExp(term, 'i') },
      ],
      active: true,
    }),
};
