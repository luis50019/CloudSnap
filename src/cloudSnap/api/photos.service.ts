import supabase from "../../core/supabase/supabase.client.ts";
import { IPhotos } from "../hooks/usePhotos.ts";

export const getAllPhotos = async (
  id_folder: string,
): Promise<IPhotos[] | null> => {
  if (!supabase) throw new Error("Supabase no está inicializado");
  const { data, error } = await supabase.rpc("get_photos_by_folder", {
    p_folder_id: id_folder,
  });
  if (error) {
    console.log("Supabase error:", error);

    if (error.code === "23505") {
      throw new Error("Ya existe una carpeta con ese nombre");
    }

    throw new Error("No se pudo crear la carpeta");
  }

  return data;
};
