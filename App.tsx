// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importa tus pantallas
import ListaScreen from './components/ListaScreen';
import DetalleScreen from './components/DetalleScreen';
import CamaraScreen from './components/CamaraScreen'; // Nueva pantalla para la cámara

// Define los parámetros de tu Stack Navigator (¡IMPORTANTE!)
export type RootStackParamList = {
  Lista: undefined;
  // Detalle recibirá un objeto item con al menos id, nombre y descripcion
  Detalle: { item: { id: string, nombre: string, descripcion: string } };
  Camara: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    // Implementa la navegación utilizando React Navigation (Ejercicio 1)
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Lista">
        {/* Pantalla de inicio con FlatList */}
        <Stack.Screen 
          name="Lista" 
          component={ListaScreen} 
          options={{ title: 'Inicio / Productos' }}
        />
        {/* Pantalla de detalle de un elemento */}
        <Stack.Screen 
          name="Detalle" 
          component={DetalleScreen} 
          options={{ title: 'Detalle del Elemento' }}
        />
        {/* Pantalla del recurso del dispositivo (Cámara) */}
        <Stack.Screen 
          name="Camara" 
          component={CamaraScreen} 
          options={{ title: 'Cámara y Permisos' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Los estilos no son necesarios aquí ya que están en los componentes de pantalla
// El código de la cámara ha sido movido a CamaraScreen.tsx