import supabase from "../../core/supabase/supabase.client";
import { Folder } from "../../core/types/TypeFolder";

export const InsertFolder = async (folderName: string): Promise<string> => {
  if (!folderName.trim()) {
    throw new Error("El nombre de la carpeta es obligatorio");
  }

  if (!supabase) {
    throw new Error("Supabase no está inicializado");
  }

  const { data, error } = await supabase.rpc("create_folder", {
    p_name: folderName.trim(),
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

export const getAllFolders = async (
  id_user: string,
): Promise<Folder[] | null> => {
  if (!supabase) throw new Error("Supabase no está inicializado");
  const { data, error } = await supabase.rpc("get_folders", {
    p_user_id: id_user,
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
