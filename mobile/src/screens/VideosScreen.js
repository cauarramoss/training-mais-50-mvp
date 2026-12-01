import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Image,
  Pressable,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { Play, CheckCircle2, X } from 'lucide-react-native';
import BackButton from '../components/BackButton';
import { api } from '../services/api';

export default function VideosScreen({ navigation }) {
  const [userData, setUserData] = useState({});
  const [exercises, setExercises] = useState([]);
  const [treinoHoje, setTreinoHoje] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState(null);

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        const json = await AsyncStorage.getItem('@training50_user');
        if (json) {
          const u = JSON.parse(json);
          setUserData(u);
          try {
            const treino = await api.buscarTreinoHoje(u.id);
            if (treino && treino.id && treino.exercicios?.length > 0) {
              setTreinoHoje(treino);
              setExercises(treino.exercicios);
              return;
            }
          } catch (e) {}
        }
        const catalogo = await api.listarExercicios();
        setExercises(catalogo);
      };
      load();
    }, [])
  );

  const handleFinish = async () => {
    setCompleted(true);
    if (treinoHoje?.id) {
      await api.concluirTreino(treinoHoje.id);
    }
    setTimeout(() => {
      setCompleted(false);
      navigation.navigate('Início');
    }, 1200);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <BackButton onClick={() => navigation.navigate('Início')} />

      <View style={styles.header}>
        <Text style={styles.title}>Vídeos de Exercícios</Text>
        <Text style={styles.subtitle}>
          {userData.limitacao ? `Adaptado: ${userData.limitacao}` : 'Siga os movimentos com calma'}
        </Text>
      </View>

      <View style={styles.list}>
        {exercises.map((ex, idx) => (
          <TouchableOpacity
            key={ex.id || idx}
            style={styles.card}
            onPress={() => setSelectedExercise(ex)}
            activeOpacity={0.8}
          >
            <View style={styles.thumb}>
              <Play size={28} color="#3ee084" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.exName}>{ex.nome}</Text>
              <Text style={styles.exMeta}>
                {ex.series} • {ex.categoria}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.finishBtn} onPress={handleFinish} activeOpacity={0.85}>
        {completed ? (
          <>
            <CheckCircle2 size={24} color="#4ADE80" />
            <Text style={styles.finishBtnText}>Treino Concluído!</Text>
          </>
        ) : (
          <Text style={styles.finishBtnText}>Finalizar Treino</Text>
        )}
      </TouchableOpacity>

      {/* POPUP COM O GIF ANIMADO NA MESMA TELA */}
      <Modal
        visible={selectedExercise !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedExercise(null)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setSelectedExercise(null)}
        >
          <Pressable style={styles.modalCard} onPress={() => {}}>
            {selectedExercise && (
              <>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalBadge}>
                    {selectedExercise.categoria} • {selectedExercise.series}
                  </Text>
                  <TouchableOpacity
                    onPress={() => setSelectedExercise(null)}
                    style={styles.closeIconBtn}
                  >
                    <X size={24} color="#D1D5DB" />
                  </TouchableOpacity>
                </View>

                <Text style={styles.modalTitle}>{selectedExercise.nome}</Text>

                <View style={styles.gifBox}>
                  {selectedExercise.videoUrl ? (
                    <Image
                      source={{ uri: selectedExercise.videoUrl }}
                      style={styles.gifImage}
                      resizeMode="contain"
                    />
                  ) : (
                    <Text style={styles.noGifText}>Demonstração indisponível</Text>
                  )}
                </View>

                {selectedExercise.instrucoes && (
                  <View style={styles.instructionsBox}>
                    <Text style={styles.instructionsLabel}>Como executar:</Text>
                    <Text style={styles.instructionsText}>
                      {selectedExercise.instrucoes}
                    </Text>
                  </View>
                )}

                <TouchableOpacity
                  style={styles.modalCloseBtn}
                  onPress={() => setSelectedExercise(null)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.modalCloseBtnText}>Fechar Demonstração</Text>
                </TouchableOpacity>
              </>
            )}
          </Pressable>
        </Pressable>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#000000', padding: 24, paddingTop: 44, paddingBottom: 40 },
  header: { marginBottom: 22 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 6 },
  subtitle: { fontSize: 18, color: '#3ee084', fontWeight: '500' },
  list: { gap: 14 },
  card: {
    backgroundColor: '#111827',
    borderWidth: 2,
    borderColor: '#374151',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: '#1F2937',
    borderWidth: 1,
    borderColor: '#3ee084',
    alignItems: 'center',
    justifyContent: 'center',
  },
  exName: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
  exMeta: { fontSize: 15, color: '#D1D5DB', marginTop: 4 },
  finishBtn: {
    marginTop: 28,
    backgroundColor: 'rgba(22, 163, 74, 0.2)',
    borderWidth: 2,
    borderColor: '#22C55E',
    paddingVertical: 18,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  finishBtnText: { color: '#4ADE80', fontSize: 20, fontWeight: 'bold' },

  // Estilos do Popup (Modal)
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#111827',
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: '#3ee084',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  modalBadge: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#3ee084',
  },
  closeIconBtn: {
    padding: 4,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 14,
  },
  gifBox: {
    width: '100%',
    height: 250,
    backgroundColor: '#030712',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#374151',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 14,
  },
  gifImage: {
    width: 230,
    height: 230,
  },
  noGifText: {
    color: '#9CA3AF',
    fontSize: 16,
  },
  instructionsBox: {
    backgroundColor: '#030712',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
    marginBottom: 16,
  },
  instructionsLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#3ee084',
    marginBottom: 4,
  },
  instructionsText: {
    fontSize: 16,
    color: '#E5E7EB',
    lineHeight: 22,
  },
  modalCloseBtn: {
    backgroundColor: '#3ee084',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalCloseBtnText: {
    color: '#030712',
    fontSize: 18,
    fontWeight: 'bold',
  },
});