import { Alert } from "react-native";
import { useContextCloudSnap } from "../../core/context/ContextCloudSnap"
import { useNavigate } from "../../shared/hooks/useNavigate";
import { getAllFolders, InsertFolder } from "../api/folder.services";
import { useEffect } from "react";

export const useFolder = () => {
  const { user, changeFolder,saveFolders } = useContextCloudSnap();
  const { navigateTo } = useNavigate();

  useEffect(()=>{
    async function getFolders(){
      try {
        if(!user?.id) return;
        const response = await getAllFolders(user?.id);
        console.log(response);
       !response?.length? saveFolders([]): saveFolders(response);
      } catch (error) {
        console.log(error);
      }
    }
    getFolders()
  },[])

  const createFolder = async (name: string) => {
    try {
      const folderId = await InsertFolder(name);

      changeFolder(folderId, name);
      navigateTo("Folder");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Ocurrió un error inesperado";

      Alert.alert("Error", message);
    }
  };


  return { createFolder }
}