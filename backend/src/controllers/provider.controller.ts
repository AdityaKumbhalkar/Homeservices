import { Request, Response, NextFunction } from 'express';
import { ProviderService } from '../services/provider.service';
import { CloudinaryService } from '../services/cloudinary.service';
import { successResponse } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth.middleware';

export const getProviderProfile = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const profile = await ProviderService.getByUser(_req.user!._id.toString());
    return successResponse(res, profile);
  } catch (error) {
    next(error);
  }
};

export const updateProviderProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const profile = await ProviderService.getByUser(req.user!._id.toString());
    if (!profile) throw new Error('Provider profile not found');
    const updated = await ProviderService.updateProfile(profile._id.toString(), req.body);
    return successResponse(res, updated, 'Provider profile updated');
  } catch (error) {
    next(error);
  }
};

export const uploadProviderImage = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const image = req.body.image as string;
    if (!image) throw new Error('Image data is required');
    const url = await CloudinaryService.uploadImage(image);
    const profile = await ProviderService.getByUser(req.user!._id.toString());
    if (!profile) throw new Error('Provider profile not found');
    const updated = await ProviderService.updateProfile(profile._id.toString(), { images: [...(profile.images || []), url] });
    return successResponse(res, updated, 'Image uploaded successfully');
  } catch (error) {
    next(error);
  }
};

export const listProviders = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const providers = await ProviderService.listProviders();
    return successResponse(res, providers);
  } catch (error) {
    next(error);
  }
};

export const setProviderAvailability = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const profile = await ProviderService.getByUser(req.user!._id.toString());
    if (!profile) throw new Error('Provider profile not found');
    const updated = await ProviderService.setAvailability(profile._id.toString(), req.body.availability);
    return successResponse(res, updated, 'Availability updated');
  } catch (error) {
    next(error);
  }
};
