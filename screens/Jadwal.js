import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Checkbox from 'expo-checkbox'; // pastikan install expo-checkbox
import { ScrollView } from 'react-native';

export default function Jadwal({ navigation }) {
  const [jadwals, setJadwals] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [startTime, setStartTime] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);

  const addJadwal = () => {
    if (!newTitle || !newLocation) {
      Alert.alert('Error', 'Judul dan Lokasi wajib diisi');
      return;
    }
    const newJ = {
      id: Date.now(),
      title: newTitle,
      location: newLocation,
      date: date.toLocaleDateString(),
      time: `${startTime.getHours()}:${startTime.getMinutes().toString().padStart(2, '0')}`,
      checked: false,
    };
    setJadwals([...jadwals, newJ]);
    setModalVisible(false);
    setNewTitle('');
    setNewLocation('');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#E91E63" />
        </TouchableOpacity>
        <Text style={styles.headerName}>Jadwal</Text>
      </View>

      {/* Kalender */}
      <View style={styles.kalender}>
        <Text style={styles.headerName}>Kalender</Text>
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => {
            // Pastikan screen 'Kalender' sudah terdaftar
            if (navigation && navigation.navigate) {
              navigation.navigate('Kalender');
            } else {
              Alert.alert('Navigasi', 'Screen Kalender tidak ditemukan!');
            }
          }}
        >
          <MaterialCommunityIcons name="plus-circle-outline" size={30} color="#E91E63" />
        </TouchableOpacity>
      </View>

      {/* Card Jadwal */}
    <View style={styles.card}>
            {jadwals.length === 0 ? (
              <Text style={styles.emptyText}>Belum ada jadwal</Text>
            ) : (
              <FlatList
                data={jadwals}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={{ paddingVertical: 10 }}
                renderItem={({ item, index }) => (
                  <View style={styles.jadwalCard}>
                    <View style={styles.cardContent}>
                      <Checkbox
                        style={styles.checkbox}
                        value={item.checked}
                        onValueChange={(newVal) => {
                          const newJadwals = [...jadwals];
                          newJadwals[index].checked = newVal;
                          setJadwals(newJadwals);
                        }}
                      />
                      <View style={styles.textContent}>
                        <Text style={styles.jadwalTitle}>{item.title}</Text>
                        <Text style={styles.jadwalDate}>
                          {item.date} | {item.time}
                        </Text>
                      </View>
                    </View>
                    <MaterialCommunityIcons
                      name="calendar-clock"
                      size={50}
                      color="#fff"
                      style={styles.jadwalIcon}
                    />
                  </View>
                )}
              />
            )}
          </View>

      {/* Modal Tambah Jadwal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Tambah Jadwal</Text>
            <TextInput
              placeholder="Judul Kegiatan"
              value={newTitle}
              onChangeText={setNewTitle}
              style={styles.input}
            />
            <TextInput
              placeholder="Kota / Lokasi"
              value={newLocation}
              onChangeText={setNewLocation}
              style={styles.input}
            />
            <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.input}>
              <Text>Pilih Tanggal: {date.toLocaleDateString()}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowTimePicker(true)} style={styles.input}>
              <Text>
                Pilih Jam: {startTime.getHours()}:{startTime.getMinutes().toString().padStart(2, '0')}
              </Text>
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={date}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowDatePicker(false);
                  if (selectedDate) setDate(selectedDate);
                }}
              />
            )}

            {showTimePicker && (
              <DateTimePicker
                value={startTime}
                mode="time"
                display="default"
                onChange={(event, selectedTime) => {
                  setShowTimePicker(false);
                  if (selectedTime) setStartTime(selectedTime);
                }}
              />
            )}

            <View style={styles.buttonRow}>
              <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.buttonCancel}>
                <Text style={styles.buttonText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={addJadwal} style={styles.buttonSave}>
                <Text style={styles.buttonText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      {/* Navbar tetap */}
        <View style={styles.navbar}>
          <TouchableOpacity 
                  style={styles.navItem}
                  onPress={() => navigation.navigate('HomeAnak')}
                >
                  <MaterialCommunityIcons name="home" size={30} color="#7B1FA2" />
                  <Text style={styles.navText}>Home</Text>
                </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <MaterialCommunityIcons name="book" size={30} color="#7B1FA2" />
            <Text style={styles.navText}>Konten</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <MaterialCommunityIcons name="account-circle" size={30} color="#7B1FA2" />
            <Text style={styles.navText}>Profil</Text>
          </TouchableOpacity>
        </View>
       </View>
  );
}

// Stylesheet gabungan
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E3F2FD' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8BBD0',
    paddingHorizontal: 25,
    paddingVertical: 12,
    justifyContent: 'center',
  },
  backButton: { position: 'absolute', left: 10 },
  headerName: { color: '#0b0b0b', fontWeight: 'bold', fontSize: 20 },

  kalender: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    paddingHorizontal: 10,
    backgroundColor: '#E3F2FD',
  },
  menuItem: { position: 'absolute', right: 20 },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    margin: 15,
    flex: 1,
  },
  emptyText: { textAlign: 'center', marginTop: 20, fontSize: 16, color: '#999' },

  jadwalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E91E63',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    justifyContent: 'space-between',
  },
  cardContent: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  checkbox: { marginRight: 10 },
  textContent: { flexShrink: 1 },
  jadwalTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  jadwalDate: { fontSize: 14, color: '#FFE4EC', marginTop: 4 },
  jadwalIcon: { marginLeft: 10 },

  // Modal
  modalContainer: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.4)' },
  modalContent: {
    backgroundColor: '#FFF0F5',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 20,
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#E91E63', textAlign: 'center' },
  input: { backgroundColor: '#F8BBD0', padding: 10, borderRadius: 8, marginTop: 10, color: '#000' },

  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },
  buttonCancel: { backgroundColor: '#9C27B0', padding: 10, borderRadius: 8, flex: 1, marginRight: 5, alignItems: 'center' },
  buttonSave: { backgroundColor: '#4CAF50', padding: 10, borderRadius: 8, flex: 1, marginLeft: 5, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },

  navbar: {
    position: 'absolute',
    bottom: 0,          // tetap di bawah layar
    left: 0,
    right: 0,
    height: 80,         // tinggi navbar
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 25,
    elevation: 5,    
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 12,
    color: '#C2185B',
    marginTop: 2,
  },
});
