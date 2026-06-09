import { ServiceRepository } from '../repositories/service.repository';
import { IService } from '../models/service.model';

export const ServiceService = {
  createService: async (payload: Partial<IService>) => ServiceRepository.create(payload),
  updateService: async (id: string, update: Partial<IService>) => ServiceRepository.updateById(id, update),
  deleteService: async (id: string) => ServiceRepository.deleteById(id),
  getService: async (id: string) => ServiceRepository.findById(id),
  listServices: async (filter = {}) => ServiceRepository.list({ ...filter, active: true }),
  searchServices: async (term: string) => (term ? ServiceRepository.search(term) : ServiceRepository.list({ active: true })),
};
