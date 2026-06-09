import { Request, Response, NextFunction } from 'express';
import { ServiceService } from '../services/service.service';
import { successResponse } from '../utils/apiResponse';

export const createService = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const service = await ServiceService.createService(req.body);
    return successResponse(res, service, 'Service created', 201);
  } catch (error) {
    next(error);
  }
};

export const updateService = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const service = await ServiceService.updateService(req.params.id, req.body);
    return successResponse(res, service, 'Service updated');
  } catch (error) {
    next(error);
  }
};

export const deleteService = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await ServiceService.deleteService(req.params.id);
    return successResponse(res, null, 'Service deleted');
  } catch (error) {
    next(error);
  }
};

export const getService = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const service = await ServiceService.getService(req.params.id);
    return successResponse(res, service);
  } catch (error) {
    next(error);
  }
};

export const listServices = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const services = await ServiceService.searchServices(req.query.search as string);
    return successResponse(res, services);
  } catch (error) {
    next(error);
  }
};
