import { useState } from "react";
import {
  Modal,
  Pressable,
  Text,
  TextInput,
  View,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { modalStyles } from "./ModalFolder.style";

interface ModalFolderProps {
  modalVisible: boolean;
  setModalVisible: (visible: boolean) => void;
  folderName: string;
  setFolderName: (name: string) => void;
  handleCreateFolder: (name:string) => void;
}

function ModalFolder({ modalVisible, setModalVisible, folderName, setFolderName, handleCreateFolder }: ModalFolderProps ) {
  return ( <Modal
        transparent
        animationType="fade"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={modalStyles.overlay}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={modalStyles.modal}
          >
            <Text style={modalStyles.title}>Nueva carpeta</Text>

            <TextInput
              placeholder="Nombre de la carpeta"
              value={folderName}
              onChangeText={setFolderName}
              style={modalStyles.input}
              autoFocus
            />

            <View style={modalStyles.actions}>
              <Pressable
                style={[modalStyles.button, modalStyles.cancel]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={modalStyles.text}>Cancelar</Text>
              </Pressable>

              <Pressable
                style={[modalStyles.button, modalStyles.confirm]}
                onPress={()=>handleCreateFolder(folderName)}
              >
                <Text style={modalStyles.text}>Crear</Text>
              </Pressable>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal> );
}

export default ModalFolder;