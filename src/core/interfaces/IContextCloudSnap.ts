import { User } from "@supabase/supabase-js";
import { Folder } from "../types/TypeFolder";

export interface IContextCloudSnap {
  user: User | null;
  changeFolder: (id_folder: string, name_folder?: string) => void;
  saveFolders: (allFolders: Folder[]) => void;
  folders: Folder[] | null;
  folder: Folder | null;
}

