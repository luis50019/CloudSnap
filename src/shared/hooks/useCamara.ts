import { CameraView, useCameraPermissions } from "expo-camera";
import { useEffect, useState } from "react";
import { useNavigate } from "./useNavigate";
import { uploadToClaudinary } from "../../core/cloudinary/cloudinary.service";
import supabase from "../../core/supabase/supabase.client";
import * as ImageManipulator from "expo-image-manipulator";
import { useContextCloudSnap } from "../../core/context/ContextCloudSnap.tsx";

interface PropCamara {
  camara: React.RefObject<CameraView | null>;
}

export const useCamara = ({ camara }: PropCamara) => {
  const [permission, requestPermission] = useCameraPermissions();
  const { resetTo } = useNavigate();
  const [photo, setPhoto] = useState<string>("");
  const { folder } = useContextCloudSnap();

  useEffect(() => {
    if (!permission) return;
    if (!permission.granted) {
      requestPermission();
    }
  }, [permission]);

  const takePhoto = async () => {
    if (!camara.current) return;
    const photo = await camara.current.takePictureAsync({
      quality: 0.8,
      skipProcessing: true,
    });
    console.log("Optimzando ...");
    const optimized = await ImageManipulator.manipulateAsync(
      photo.uri,
      [{ resize: { width: 1600 } }],
      {
        compress: 0.75,
        format: ImageManipulator.SaveFormat.JPEG,
      },
    );
    setPhoto(optimized.uri);
  };

  const discardPhoto = () => {
    setPhoto("");
  };

  const confirmPhoto = async () => {
    try {
      console.log("Guardando los datos");
      console.log("id_folder: " + folder.id_folder);
      const cloudinaryResponse = await uploadToClaudinary(photo);
      await supabase!.rpc("insert_photo", {
        p_folder_id: folder.id_folder,
        p_image_url: cloudinaryResponse.secure_url,
        p_public_id: cloudinaryResponse.public_id,
        p_width: cloudinaryResponse.width,
        p_height: cloudinaryResponse.height,
        p_format: cloudinaryResponse.format,
        p_size_kb: cloudinaryResponse.bytes,
      });
      resetTo("Folder");
      console.log(cloudinaryResponse);
    } catch (error) {
      console.log(error);
    }
  };

  return {
    permission,
    requestPermission,
    takePhoto,
    confirmPhoto,
    discardPhoto,
    photo,
  };
};
