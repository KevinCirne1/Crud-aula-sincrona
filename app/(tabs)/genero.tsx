import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  TextInput,
  View
} from 'react-native';


type Genero = {
  id: string;
  nome: string;
};

const initialGeneros: Genero[] = [
  { id: '1', nome: 'Heavy Metal' },
  { id: '2', nome: 'Música Clássica' },
  { id: '3', nome: 'Jazz' },
];

export default function GerenciarGenerosScreen() {
  const [generosList, setGenerosList] = useState<Genero[]>(initialGeneros);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newGeneroName, setNewGeneroName] = useState('');

  const handleAddGenero = () => {
    if (newGeneroName.trim() === '') {
      Alert.alert('Erro', 'O nome do gênero não pode estar vazio.');
      return;
    }

    const lastId = generosList.length > 0 ? parseInt(generosList[0].id) : 0;
    const newId = (lastId + 1).toString();

    const newGenero: Genero = {
      id: newId,
      nome: newGeneroName,
    };

    setGenerosList(prevList => [newGenero, ...prevList]);
    setNewGeneroName('');
    setIsModalVisible(false);
    Alert.alert('Sucesso', 'Novo gênero adicionado à lista.');
  };

  
  const renderItem = ({ item }: { item: Genero }) => (
    <ThemedView style={styles.generoItem}>
      <ThemedText type="subtitle" style={styles.generoNome}>
        {item.nome}
      </ThemedText>
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.headerTitle}>
        Gerenciar Gêneros
      </ThemedText>

      
      <FlatList<Genero>
        data={generosList}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.flatListPadding}
        style={styles.flatListBase}
      />

      <View style={styles.footerButtonContainer}>
        <Pressable style={styles.addButton} onPress={() => setIsModalVisible(true)}>
          <IconSymbol name="plus.circle.fill" size={24} color="#FFF" />
          <ThemedText style={styles.addButtonText}>
            Criar Novo Gênero
          </ThemedText>
        </Pressable>
      </View>

      <Modal
        animationType="slide"
        transparent={false}
        visible={isModalVisible}
        onRequestClose={() => setIsModalVisible(false)}
      >
        <ThemedView style={styles.modalContent}>
          <ThemedText type="title" style={styles.modalHeaderTitle}>
            Novo Gênero
          </ThemedText>

          <TextInput
            placeholder="Nome do Gênero"
            value={newGeneroName}
            onChangeText={setNewGeneroName}
            style={styles.input}
            placeholderTextColor="#888"
          />

          <Pressable style={styles.modalButton} onPress={handleAddGenero}>
            <ThemedText style={styles.modalButtonText}>
              Salvar Gênero
            </ThemedText>
          </Pressable>

          <Pressable style={styles.cancelButton} onPress={() => setIsModalVisible(false)}>
            <ThemedText style={styles.cancelButtonText}>
              Cancelar
            </ThemedText>
          </Pressable>
        </ThemedView>
      </Modal>
    </ThemedView>
  );
}

const NEON_GREEN = '#00FF7F'; 
const CARD_BACKGROUND = '#333333';
const MAIN_BACKGROUND = '#1C1C1E';
const ACCENT_RED = '#CC0000'; 

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MAIN_BACKGROUND, 
  },
  flatListBase: {
    paddingHorizontal: 20,
  },
  flatListPadding: {
    paddingTop: 10,
    paddingBottom: 80, 
  },
  headerTitle: {
    textAlign: 'center',
    marginBottom: 5,
    color: NEON_GREEN, 
    paddingTop: 20, 
  },
  footerButtonContainer: {
    position: 'absolute', 
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'rgba(28, 28, 30, 0.95)',
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: NEON_GREEN, 
    padding: 15,
    borderRadius: 8,
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 8,
  },
  addButtonText: {
    color: '#000', 
    fontWeight: 'bold',
    marginLeft: 10,
    fontSize: 18,
  },
  generoItem: {
    backgroundColor: CARD_BACKGROUND, 
    padding: 18, 
    marginBottom: 12,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: NEON_GREEN, 
  },
  generoNome: {
    color: '#FFFFFF', 
    fontWeight: 'bold',
    fontSize: 18,
  },
  modalContent: {
    flex: 1,
    padding: 30,
    paddingTop: 80,
    alignItems: 'center',
    backgroundColor: '#2C2C2E', 
  },
  modalHeaderTitle: {
    color: NEON_GREEN, 
  },
  input: {
    width: '100%',
    padding: 15,
    borderWidth: 1,
    borderColor: NEON_GREEN,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#444444',
    color: '#EFEFEF', 
  },
  modalButton: {
    backgroundColor: NEON_GREEN, 
    padding: 15,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },
  modalButtonText: {
    color: '#000', 
    fontWeight: 'bold',
    fontSize: 16,
  },
  cancelButton: {
    marginTop: 15,
  },
  cancelButtonText: {
    color: '#EFEFEF',
  }
});
