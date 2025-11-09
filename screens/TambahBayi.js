import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { MaterialCommunityIcons } from '@expo/vector-icons';


export default function TambahBayi({ navigation }) {   // ← ambil navigation dari props
  const [namaBayi, setNamaBayi] = useState('');
  const [hpht, setHpht] = useState(null);
  const [showPicker, setShowPicker] = useState(false);
  const [hpl, setHpl] = useState('');
  const [usia, setUsia] = useState('');

  const hitungPerkiraan = (tanggal) => {
    if (!tanggal) return;
    const hplDate = new Date(tanggal);
    hplDate.setDate(hplDate.getDate() + 280);
    setHpl(hplDate.toLocaleDateString('id-ID'));

    const now = new Date();
    const diff = Math.max(
      0,
      Math.floor((now - tanggal) / (7 * 24 * 60 * 60 * 1000))
    );
    setUsia(`${diff} Minggu`);
  };

  const onChange = (event, selectedDate) => {
    setShowPicker(false);
    if (selectedDate) {
      setHpht(selectedDate);
      hitungPerkiraan(selectedDate);
    }
  };

  const handleSimpan = () => {
    if (!namaBayi || !hpht) {
      Alert.alert('Peringatan', 'Mohon lengkapi nama dan tanggal HPHT.');
      return;
    }
    Alert.alert('Data Tersimpan', `Nama: ${namaBayi}\nHPL: ${hpl}\nUsia: ${usia}`);
  };

  return (
    <View style={styles.container}>
      {/* Header dengan tombol kembali */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack('HomeHamil')}>
          <MaterialCommunityIcons name="arrow-left" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Tambah Data Calon Bayi</Text>
      </View>

      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/921/921073.png' }}
        style={styles.image}
      />

      <Text style={styles.label}>Nama Calon Bayi</Text>
      <TextInput
        placeholder="Masukkan nama calon bayi"
        value={namaBayi}
        onChangeText={setNamaBayi}
        style={styles.input}
      />

      <Text style={styles.label}>Perhitungan HPHT</Text>
      <Text style={styles.subLabel}>Hari Pertama Haid Terakhir (HPHT)*</Text>

      <TouchableOpacity style={styles.dateInput} onPress={() => setShowPicker(true)}>
        <Text style={styles.dateText}>
          {hpht ? hpht.toLocaleDateString('id-ID') : 'Pilih Tanggal'}
        </Text>
        <MaterialCommunityIcons name="calendar-month" size={22} color="#9C27B0" />
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={hpht || new Date()}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}

      <Text style={styles.label}>Hari Perkiraan Lahir (HPL)</Text>
      <TextInput value={hpl} editable={false} style={styles.inputDisabled} />

      <Text style={styles.label}>Usia Kehamilan (Minggu)</Text>
      <TextInput value={usia} editable={false} style={styles.inputDisabled} />

      <TouchableOpacity style={styles.button} onPress={handleSimpan}>
        <Text style={styles.buttonText}>Simpan</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#CDEBFF',
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#9C27B0',
    paddingVertical: 14,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginBottom: 20,
    
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  image: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 20,
  },
  label: {
    color: '#4A148C',
    fontWeight: 'bold',
    marginTop: 10,
  },
  subLabel: {
    color: '#4A148C',
    marginBottom: 5,
    fontSize: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  inputDisabled: {
    backgroundColor: '#EDE7F6',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  dateInput: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateText: {
    color: '#555',
  },
  button: {
    backgroundColor: '#9C27B0',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
