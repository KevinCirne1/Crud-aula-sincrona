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



type Fato = {
  id: string;
  titulo: string;
  conteudo: string;
  generoId: number;
};

const initialFatos: Fato[] = [
  {
    id: '1',
    titulo: 'O Riff É A Base',
    conteudo: 'O Heavy Metal é construído sobre o riff, geralmente tocado com distorção pesada.',
    generoId: 1
  },
  {
    id: '2',
    titulo: 'A Nona Sinfonia',
    conteudo: 'É considerada uma das maiores composições da Música Clássica, um marco na obra de Beethoven.',
    generoId: 2
  },
  {
    id: '3',
    titulo: 'A Improvisação',
    conteudo: 'O Jazz é definido pela improvisação de seus solistas, que criam melodias no momento.',
    generoId: 3
  }
];

export default function GerenciarFatosScreen() {
  const [fatosList, setFatosList] = useState<Fato[]>(initialFatos);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  const handleAddFato = () => {
    if (newTitle.trim() === '' || newContent.trim() === '') {
      Alert.alert('Erro', 'Preencha o Título e o Conteúdo do Fato.');
      return;
    }

    const lastId = fatosList.length > 0 ? parseInt(fatosList[0].id) : 0;
    const newId = (lastId + 1).toString();

    const newFato: Fato = {
      id: newId,
      titulo: newTitle,
      conteudo: newContent,
      generoId: 1 
    };

    setFatosList(prevList => [newFato, ...prevList]);
    setNewTitle('');
    setNewContent('');
    setIsModalVisible(false);
    Alert.alert('Sucesso', 'Novo fato criado e adicionado à lista.');
  };

  
  const renderItem = ({ item }: { item: Fato }) => (
    <ThemedView style={styles.factItem}>
      <ThemedText type="subtitle" style={styles.factTitle}>
        {item.titulo}
      </ThemedText>
      <ThemedText style={styles.factContent}>
        {item.conteudo}
      </ThemedText>
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.headerTitle}>
        Gerenciar Fatos
      </ThemedText>

      <FlatList<Fato>
        data={fatosList}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.flatListPadding}
        style={styles.flatListBase}
      />

      <View style={styles.footerButtonContainer}>
        <Pressable style={styles.addButton} onPress={() => setIsModalVisible(true)}>
          <IconSymbol name="plus.circle.fill" size={24} color="#FFF" />
          <ThemedText style={styles.addButtonText}>
            Criar Novo Fato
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
            Novo Fato
          </ThemedText>

          <TextInput
            placeholder="Título do Fato"
            value={newTitle}
            onChangeText={setNewTitle}
            style={styles.input}
            placeholderTextColor="#888"
          />

          <TextInput
            placeholder="Conteúdo Completo"
            value={newContent}
            onChangeText={setNewContent}
            multiline
            style={[styles.input, { height: 100 }]}
            placeholderTextColor="#888"
          />

          <Pressable style={styles.modalButton} onPress={handleAddFato}>
            <ThemedText style={styles.modalButtonText}>
              Salvar Fato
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
  factItem: {
    backgroundColor: CARD_BACKGROUND,
    padding: 18,
    marginBottom: 12,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: NEON_GREEN,
  },
  factTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  factContent: {
    color: '#E0E0E0',
    marginTop: 5,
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
