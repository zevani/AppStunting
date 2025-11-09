import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';



export default function TumbuhKembang({ navigation }) {
  const [minggu, setMinggu] = useState(41);

  const dataMingguan = {
    41: {
      buah: 'Semangka',
      gambar: require('../assets/semangka.png'), 
      berat: '3597',
      lingkarPerut: '36.2',
      lingkarKepala: '34.8',
      panjangPaha: '7.8',
      deskripsi: `Pada minggu ke-41 kehamilan, janin biasanya sudah berada dalam posisi optimal untuk persalinan.
Sebagian besar bayi akan menempati posisi cephalic, di mana kepala berada di bagian bawah rahim dan menghadap ke jalan lahir. Posisi ini menyebabkan bagian kepala bayi menekan serviks, yang bisa memicu kontraksi dan menjadi tanda persalinan akan segera dimulai.
Wajah janin umumnya menghadap ke punggung ibu (posisi anterior), dengan dagu menempel ke dada, membantu posisi paling ideal untuk melewati jalan lahir.`
    },
  };

  const info = dataMingguan[minggu];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>Via Angela</Text>
          <Text style={styles.headerSub}>Minggu {minggu} | Trimester 3</Text>
        </View>
        <MaterialCommunityIcons name="bell-outline" size={24} color="#fff" />
      </View>

      {/* Minggu Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weekScroll}>
        {[39, 40, 41, 42, 43].map((m) => (
          <TouchableOpacity
            key={m}
            style={[styles.weekButton, minggu === m && styles.activeWeek]}
            onPress={() => setMinggu(m)}
          >
            <Text style={[styles.weekText, minggu === m && styles.activeWeekText]}>
              {m} Minggu
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Konten */}
      <ScrollView style={styles.content}>
        {/* Ukuran Bayi */}
        <View style={styles.card}>
            <Text style={styles.cardTitle}>Ukuran Bayi</Text>
            <View style={styles.center}>
                <Image source={info.gambar} style={styles.babyImage} />
                <Text style={styles.greeting}>Halo, Bunda. Sekarang aku sebesar</Text>
                <Text style={styles.fruitName}>{info.buah}</Text>
            </View>
            <Text style={styles.description}>
                Bayimu sudah mencapai berat dan panjang lahirnya. Namun jangan khawatir jika dia belum lahir, karena hanya 5% bayi yang lahir sesuai HPL-nya.
            </Text>
        </View>

        {/* Perkembangan Janin */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Perkembangan janin di minggu ini</Text>

          <View style={styles.metricsRow}>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Berat (gram)</Text>
              <Text style={styles.metricValue}>{info.berat}</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Lingkar Perut (cm)</Text>
              <Text style={styles.metricValue}>{info.lingkarPerut}</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Lingkar Kepala (cm)</Text>
              <Text style={styles.metricValue}>{info.lingkarKepala}</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Panjang Paha (cm)</Text>
              <Text style={styles.metricValue}>{info.panjangPaha}</Text>
            </View>
          </View>

          <Text style={styles.description}>{info.deskripsi}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

// === STYLES ===
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E3F2FD'},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: "#9C27B0",
    paddingHorizontal: 15,
    paddingVertical: 12,
    justifyContent: 'space-between',
  },
  headerInfo: { alignItems: 'center' },
  headerName: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  headerSub: { color: '#F3E5F5', fontSize: 12 },
  weekScroll: { backgroundColor: '#EBDDF9', paddingVertical: 8 },
  weekButton: {
    backgroundColor: '#D1B3FF',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginHorizontal: 5,
  },
  activeWeek: { backgroundColor: "#9C27B0" },
  weekText: { color: '#4A148C', fontSize: 12 },
  activeWeekText: { color: '#fff', fontWeight: 'bold' },
  content: { padding: 15 },
  card: {
    backgroundColor: '#D1B3FF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  cardTitle: { fontWeight: 'bold', color: '#4A148C', marginBottom: 10 },
  center: { alignItems: 'center' },
  babyImage: { width: 100, height: 100, marginVertical: 10 },
  greeting: { color: '#4A148C', fontSize: 13 },
  fruitName: { color: '#4A148C', fontWeight: 'bold', fontSize: 16 },
  description: { marginTop: 10, color: '#333', fontSize: 13, textAlign: 'justify' },
  metricsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  metric: {
    backgroundColor: '#E3F2FD',
    borderRadius: 10,
    padding: 8,
    width: '48%',
    marginBottom: 8,
  },
  metricLabel: { color: '#4A148C', fontSize: 12 },
  metricValue: { fontWeight: 'bold', color: '#6A1B9A' },
});
