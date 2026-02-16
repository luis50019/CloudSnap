import { CameraView, useCameraPermissions } from "expo-camera"
import { useEffect, useState } from "react";
import { useNavigate } from "./useNavigate";
import { uploadToClaudinary } from "../../core/cloudinary/cloudinary.service";
import supabase from "../../core/supabase/supabase.client";

interface PropCamara {
  camara: React.RefObject<CameraView | null>
}

export const useCamara = ({ camara }: PropCamara) => {
  const [permission, requestPermission] = useCameraPermissions();
  const { resetTo } = useNavigate();
  const [photo, setPhoto] = useState<string>('')

  useEffect(() => {
    if (!permission) return;
    if (!permission.granted) {
      requestPermission();
    }
  }, [permission])

  const takePhoto = async () => {
    if (!camara.current) return;
    const photo = await camara.current.takePictureAsync({
      quality: 0.8,
    })

    setPhoto(photo.uri)
    console.log(photo.uri)
  }

  const discardPhoto = () => {
    setPhoto('')
  }

  const confirmPhoto = async () => {
    //TODO: logica para subir la imagen a cloudinary
    try {
      const cloudinaryResponse = await uploadToClaudinary(photo);
      await supabase!.from('photos').insert({
        folder_id: "dsdd",
        image_url: cloudinaryResponse.secure_url,
        public_id: cloudinaryResponse.public_id,
        width: cloudinaryResponse.width,
        height: cloudinaryResponse.height,
        format: cloudinaryResponse.format,
      });

    } catch (error) {
      console.log
    } finally {
      resetTo("Folder");
      setPhoto('')
    }
  }


  return { permission, requestPermission, takePhoto, confirmPhoto, discardPhoto, photo }
}