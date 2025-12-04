// components/DetalleScreen.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import BotonReutilizable from './BotonReutilizable'; // Importa el componente reutilizable

// Define los parámetros de tu Stack Navigator
type RootStackParamList = {
  Lista: undefined;
  Detalle: { item: { id: string, nombre: string, descripcion: string } };
  Camara: undefined;
};

type DetalleScreenProps = NativeStackScreenProps<RootStackParamList, 'Detalle'>;

const DetalleScreen: React.FC<DetalleScreenProps> = ({ route, navigation }) => {
  const { item } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.nombre}</Text>
      <Text style={styles.detailText}>ID: {item.id}</Text>
      <Text style={styles.description}>{item.descripcion}</Text>
      
      {/* Uso del componente reutilizable (Ejercicio 1) */}
      <BotonReutilizable 
        titulo="Volver a la Lista" 
        onPress={() => navigation.goBack()}
        estiloContenedor={styles.customButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1a1a1a',
    textAlign: 'center',
  },
  detailText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
  },
  description: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 10,
  },
  customButton: {
    marginTop: 30,
    width: '80%',
    backgroundColor: '#ff6347', // Un color diferente para distinguirlo
  }
});

export default DetalleScreen;