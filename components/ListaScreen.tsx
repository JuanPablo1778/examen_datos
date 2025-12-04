// components/ListaScreen.tsx
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  ActivityIndicator, 
  TouchableOpacity,
  TextInput, // <-- Componente de formulario
  Keyboard,
  Alert // Para mostrar mensajes de error/éxito
} from 'react-native';
import { 
  collection, 
  getDocs, 
  addDoc, // <-- Función para añadir documentos
  onSnapshot, // <-- Para escuchar cambios en tiempo real
  query 
} from 'firebase/firestore';
import { db } from '../firebaseConfig'; // Asegúrate de que esta ruta sea correcta
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import BotonReutilizable from './BotonReutilizable'; // Usaremos el botón aquí

// Define el tipo para la estructura de tus datos
interface ItemData {
  id: string;
  nombre: string;
  descripcion: string;
  timestamp: Date; // Agregamos un timestamp para ordenar
}

// Define los parámetros de tu Stack Navigator (copia del App.tsx)
type RootStackParamList = {
  Lista: undefined;
  Detalle: { item: ItemData };
  Camara: undefined;
};

type ListaScreenProps = NativeStackScreenProps<RootStackParamList, 'Lista'>;

const ListaScreen: React.FC<ListaScreenProps> = ({ navigation }) => {
  // Estados para la lista y el formulario
  const [data, setData] = useState<ItemData[]>([]);
  const [loading, setLoading] = useState(true);
  const [nombreInput, setNombreInput] = useState('');
  const [descInput, setDescInput] = useState('');
  const [saving, setSaving] = useState(false); // Estado para el guardado

  const ITEMS_COLLECTION = 'items'; // Nombre de la colección en Firestore

  // Función para GUARDAR un nuevo elemento en Firebase
  const saveItem = async () => {
    if (nombreInput.trim() === '' || descInput.trim() === '') {
      Alert.alert('Error', 'Ambos campos son obligatorios.');
      return;
    }

    setSaving(true);
    Keyboard.dismiss(); // Ocultar el teclado

    try {
      const docRef = await addDoc(collection(db, ITEMS_COLLECTION), {
        nombre: nombreInput.trim(),
        descripcion: descInput.trim(),
        timestamp: new Date(), // Usamos la fecha actual
      });
      
      console.log("Documento escrito con ID: ", docRef.id);
      
      // Limpiar el formulario
      setNombreInput('');
      setDescInput('');
      
      Alert.alert('Éxito', 'Elemento guardado correctamente.');

    } catch (error) {
      console.error("Error al guardar el documento: ", error);
      Alert.alert('Error', 'Fallo al guardar en Firebase.');
    } finally {
      setSaving(false);
    }
  };

  // 1. Integración de datos: Escuchar cambios en tiempo real (Petición)
  useEffect(() => {
    // Definimos la query para obtener la colección y ordenarla por timestamp
    const itemsQuery = query(collection(db, ITEMS_COLLECTION));

    // onSnapshot escucha los cambios en tiempo real
    const unsubscribe = onSnapshot(itemsQuery, (querySnapshot) => {
      const items: ItemData[] = [];
      querySnapshot.forEach((doc) => {
        const docData = doc.data();
        items.push({ 
          id: doc.id, 
          nombre: docData.nombre, 
          descripcion: docData.descripcion,
          timestamp: docData.timestamp?.toDate() ?? new Date(), // Convertir Firebase Timestamp a Date
        });
      });
      
      // Ordenar por el timestamp, del más nuevo al más viejo
      items.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
      
      setData(items);
      setLoading(false);
    }, (error) => {
      console.error("Error al escuchar cambios de Firebase: ", error);
      Alert.alert('Error', 'No se pudieron cargar los datos de la lista.');
      setLoading(false);
    });

    // Esta función de cleanup se ejecuta cuando el componente se desmonta
    return () => unsubscribe();
  }, []); // Se ejecuta solo al montar el componente

  // Renderiza cada elemento de la lista
  const renderItem = ({ item }: { item: ItemData }) => (
    <TouchableOpacity
      style={styles.item}
      // Navegación a la pantalla de detalle
      onPress={() => navigation.navigate('Detalle', { item })}
    >
      <Text style={styles.title}>{item.nombre}</Text>
      <Text style={styles.description}>{item.descripcion}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Ingreso y Listado de Elementos</Text>

      {/* --- Formulario de Ingreso (Pequeño Formulario) --- */}
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nombre del Elemento"
          value={nombreInput}
          onChangeText={setNombreInput}
          editable={!saving}
        />
        <TextInput
          style={styles.input}
          placeholder="Descripción"
          value={descInput}
          onChangeText={setDescInput}
          editable={!saving}
        />
        
        {/* Uso del componente reutilizable para el botón de guardar */}
        <BotonReutilizable 
          titulo={saving ? "Guardando..." : "Guardar en Firebase"} 
          onPress={saveItem}
          estiloContenedor={{ backgroundColor: saving ? '#ccc' : '#28a745' }}
          disabled={saving}
        />
        
        {/* Botón para la cámara */}
        <BotonReutilizable 
          titulo="Ir a la Cámara (Recurso Dispositivo)" 
          onPress={() => navigation.navigate('Camara')}
          estiloContenedor={{ backgroundColor: '#007AFF', marginTop: 15 }}
        />
      </View>
      
      {/* --- Lista de Elementos (FlatList) --- */}
      <Text style={styles.subHeader}>Lista de Elementos Guardados ({data.length})</Text>
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#0000ff" />
          <Text>Cargando lista...</Text>
        </View>
      ) : (
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={<Text style={styles.emptyText}>No hay elementos guardados. ¡Añade uno!</Text>}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingTop: 10,
  },
  subHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
    marginHorizontal: 16,
  },
  formContainer: {
    padding: 16,
    backgroundColor: 'white',
    margin: 10,
    borderRadius: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  item: {
    backgroundColor: 'white',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#888',
  }
});

export default ListaScreen;