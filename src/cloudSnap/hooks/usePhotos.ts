import { useContextCloudSnap } from "../../core/context/ContextCloudSnap.tsx";
import { useState, useEffect } from "react";
import { getAllPhotos } from "../api/photos.service.ts";

export interface IPhotos {
  id: string;
  image_url: string;
  public_id: string;
  width: number;
  height: number;
  format: string;
  size_kb: number;
  created_at: string;
}

export const usePhotos = () => {
  const { folder } = useContextCloudSnap();
  const [images, setImages] = useState<IPhotos[]>([]);
  useEffect(() => {
    async function getPhotos() {
      try {
        console.log(folder);
        const response = await getAllPhotos(folder.id_folder);
        !response ? setImages([]) : setImages(response);
      } catch (error) {
        console.log(error);
      }
    }
    getPhotos();
  }, []);

  return { images };
};
