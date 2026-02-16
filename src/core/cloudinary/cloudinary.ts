export const CLOUD_NAME = process.env.EXPO_PUBLIC_REACT_APP_CLOUD_NAME;
export const UPLOAD_PRESET = process.env.EXPO_PUBLIC_REACT_APP_UPLOAD_PRESET;

export const URL_CLOUDINARY = 'https://api.cloudinary.com/v1_1/'+CLOUD_NAME+'image//upload';

interface AppendImage {
  url: string;
  type:string;
  name:string;
}

