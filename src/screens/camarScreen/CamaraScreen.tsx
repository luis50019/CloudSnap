import { CameraView } from 'expo-camera';
import { View, StyleSheet, Text, Button, Pressable, Image } from 'react-native';
import { useEffect, useRef } from 'react';
import { useCamara } from '../../shared/hooks/useCamara';
import { MaterialIcons } from '@expo/vector-icons';

export default function CameraScreen() {
  const cameraRef = useRef<CameraView>(null);
  const {takePhoto,confirmPhoto,discardPhoto,photo } = useCamara({ camara: cameraRef });
  useEffect(()=>{
    console.log('photo',photo)
  },[photo])
  // Preview
  if (photo != '') {
    return (
      <View style={styles.previewContainer}>
        <Image source={{ uri: photo }} style={StyleSheet.absoluteFill}
  resizeMode="contain" />

        <View style={styles.previewActions}>
          <Pressable style={styles.actionButton} onPress={discardPhoto}>
            <MaterialIcons name="close" size={32} color="white" />
            <Text style={styles.actionText}>Descartar</Text>
          </Pressable>

          <Pressable style={styles.actionButton} onPress={confirmPhoto}>
            <MaterialIcons name="check" size={32} color="white" />
            <Text style={styles.actionText}>Usar foto</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // ===== CAMARA =====
  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing="back"
      />

      {/* Botón disparo */}
      <View style={styles.bottomBar}>
        <Pressable style={styles.captureButton} onPress={takePhoto} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },

  bottomBar: {
    position: 'absolute',
    bottom: 40,
    width: '100%',
    alignItems: 'center',
  },

  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#13daec',
    borderWidth: 6,
    borderColor: 'rgba(255,255,255,0.4)',
  },

  previewContainer: {
    flex: 1,
    backgroundColor: 'black',
  },

  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },

  previewActions: {
    position: 'absolute',
    bottom: 40,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  actionButton: {
    alignItems: 'center',
  },

  actionText: {
    color: 'white',
    marginTop: 6,
    fontWeight: '600',
  },

  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  permissionText: {
    fontSize: 18,
    marginBottom: 16,
    textAlign: 'center',
  },

  permissionButton: {
    backgroundColor: '#13daec',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },

  permissionButtonText: {
    fontWeight: '700',
  },
});
