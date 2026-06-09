import { ProviderRepository } from '../repositories/provider.repository';
import { UserRepository } from '../repositories/user.repository';
import { IProviderProfile } from '../models/providerProfile.model';

export const ProviderService = {
  getProfile: async (profileId: string) => ProviderRepository.findById(profileId),
  getByUser: async (userId: string) => ProviderRepository.findByUserId(userId),
  updateProfile: async (profileId: string, update: Partial<IProviderProfile>) => ProviderRepository.updateById(profileId, update),
  listProviders: async () => ProviderRepository.list({ approved: true }),
  approveProvider: async (providerId: string, approved: boolean) => ProviderRepository.updateById(providerId, { approved }),
  setAvailability: async (providerId: string, availability: boolean) => ProviderRepository.updateById(providerId, { availability }),
  getProviderUser: async (userId: string) => UserRepository.findById(userId),
};
