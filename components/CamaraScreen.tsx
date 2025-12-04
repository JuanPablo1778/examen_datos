// components/CamaraScreen.tsx
import React, { useState, useRef } from 'react';
import { Button, StyleSheet, Text, View, Image } from 'react-native';
// Reemplaza 'expo-camera' por 'expo-camera/next' en SDK 50+ si tienes problemas
import { CameraView, useCameraPermissions, CameraType } from 'expo-camera'; 
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Lista: undefined;
  Detalle: { item: { id: string, nombre: string, descripcion: string } };
  Camara: undefined;
};

type CamaraScreenProps = NativeStackScreenProps<RootStackParamList, 'Camara'>;

const CamaraScreen: React.FC<CamaraScreenProps> = ({ navigation }) => {
  const [facing, setFacing] = useState<CameraType>('back');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  // 1. Manejo de Permisos (Requisito: Manejar permisos de acceso correctamente)
  if (!permission) {
    return (
      <View style={styles.centered}>
        <Text>Cargando permisos...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <Text>Permiso de cámara requerido para la Opción B</Text>
        <Button onPress={requestPermission} title="Conceder permiso" />
      </View>
    );
  }

  // Tomar una foto
  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      setPhotoUri(photo?.uri ?? null);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Opción B: Uso de Cámara</Text>
      {photoUri ? (
        <View style={styles.preview}>
          <Image source={{ uri: photoUri }} style={styles.image} />
          <View style={styles.actionsContainer}>
            <Button title="Volver a la cámara" onPress={() => setPhotoUri(null)} />
            <Button title="Volver a la Lista" onPress={() => navigation.navigate('Lista')} />
          </View>
        </View>
      ) : (
        <CameraView
          style={styles.camera}
          facing={facing}
          ref={cameraRef}
        >
          <View style={styles.buttonContainer}>
            <Button
              title="Cambiar cámara"
              onPress={() => setFacing(facing === 'back' ? 'front' : 'back')}
            />
          </View>
        </CameraView>
      )}
      <View style={styles.buttonContainer2}>
        {!photoUri && <Button title="Tomar foto" onPress={takePicture} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 10,
  },
  buttonContainer: {
    alignSelf: 'center',
    marginBottom: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 5,
    padding: 5,
  },
  buttonContainer2: {
    alignSelf: 'center',
    marginVertical: 10,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  preview: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  image: {
    flex: 1,
    width: '100%',
    resizeMode: 'contain',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    padding: 10,
  }
});

export default CamaraScreen;