import { MaterialIcons } from "@expo/vector-icons";
import { FlatList, Pressable, Text, View } from "react-native";
import { styleListFolder } from "./ListFolder.style";
import CardFolder from "../../../ui/card/cardFolder/CardFolder";
import { Folder } from "../../../../../core/types/TypeFolder";
import MessageFolder from "../../MessagesEmpty/MessageFolders/MessageFolder";

interface IListFolders {
  folders?: Folder[];
}
function ListFolders({ folders }: IListFolders) {
  return (
    <>
      {folders?.length == 0 ? (
        <MessageFolder />
      ) : (
        <FlatList
          data={folders}
          keyExtractor={(item) => item.id_folder!}
          numColumns={2}
          columnWrapperStyle={styleListFolder.columnWrapper}
          contentContainerStyle={styleListFolder.listContent}
          renderItem={({ item }) => (
            <CardFolder
              id_folder={item.id_folder}
              key={item.id_folder}
              countPhotos={item.total_photos!}
              icon="folder"
              name={item.name_folder!}
            />
          )}
        />
      )}
    </>
  );
}

export default ListFolders;

