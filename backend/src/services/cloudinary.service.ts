import cloudinary from '../config/cloudinary';

export const CloudinaryService = {
  uploadImage: async (file: string) => {
    const result = await cloudinary.uploader.upload(file, {
      folder: 'household-services',
      quality: 'auto:good',
    });
    return result.secure_url;
  },
};
