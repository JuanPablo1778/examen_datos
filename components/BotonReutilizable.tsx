// components/BotonReutilizable.tsx
import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  ViewStyle, 
  TextStyle, 
  ActivityIndicator // Importar para mostrar el indicador
} from 'react-native';

interface BotonProps {
  titulo: string;
  onPress: () => void;
  estiloContenedor?: ViewStyle;
  estiloTexto?: TextStyle;
  // Añadimos la propiedad 'disabled' aquí:
  disabled?: boolean; // Hacemos que sea opcional
}

const BotonReutilizable: React.FC<BotonProps> = ({ 
  titulo, 
  onPress, 
  estiloContenedor, 
  estiloTexto,
  disabled = false // Establecemos false como valor por defecto si no se pasa
}) => {
  return (
    <TouchableOpacity
      // 👈 Aquí pasamos la propiedad 'disabled' a TouchableOpacity
      style={[styles.boton, estiloContenedor, disabled && styles.disabledButton]} 
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled} // <--- ¡SOLUCIÓN!
    >
      {/* Opcionalmente, puedes mostrar un indicador de carga si el botón está deshabilitado */}
      {disabled && titulo.includes("Guardando") ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text style={[styles.texto, estiloTexto]}>{titulo}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  boton: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 5,
  },
  texto: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Añadimos un estilo para cuando está deshabilitado
  disabledButton: {
    opacity: 0.6, 
  },
});

export default BotonReutilizable;