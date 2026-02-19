import { createContext, useContext } from "react";
import { IContextCloudSnap } from "../interfaces/IContextCloudSnap";
import { useAuthStore } from "../../auth/store/store";
import { Folder } from "../types/TypeFolder";

export const CloudSnapContext = createContext<IContextCloudSnap>({
  user: null,
  folder: null,
  folders: null,
  changeFolder: () => {},
  saveFolders: (allFolders: Folder[]) => {},
});

export const useContextCloudSnap = () => useContext(CloudSnapContext);

