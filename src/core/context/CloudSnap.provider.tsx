import { useState } from "react";
import { useAuthStore } from "../../auth/store/store";
import { CloudSnapContext } from "./ContextCloudSnap";
import { Folder } from "../types/TypeFolder";

interface CloudSnapProviderProps {
  children: React.ReactNode;
}
export const CloudSnapProvider = ({ children }: CloudSnapProviderProps) => {
  const [newFolder, setNewFolder] = useState<Folder>({});
  const [folders, setFolders] = useState<Folder[]>([]);
  const { user } = useAuthStore();

  const saveFolders = (allFolder: Folder[]) => setFolders(allFolder);
  const changeFolder = (
    id_folder: string,
    name_folder?: string,
    total_photos: number = 0,
  ) => setNewFolder({ id_folder, name_folder, total_photos });

  return (
    <CloudSnapContext.Provider
      value={{
        user,
        folders,
        changeFolder,
        saveFolders,
        folder: newFolder,
      }}
    >
      {children}
    </CloudSnapContext.Provider>
  );
};

