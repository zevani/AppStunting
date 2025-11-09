import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Resep({ navigation }) {   // ← tambahkan navigation di sini
  const data = [
    {
      kategori: 'Resep MPASI untuk Bayi 6-9 Bulan',
      jenis: 'MPASI',
      items: [
        { nama: 'Bubur Labu Kuning' },
        { nama: 'Bubur Ikan Salmon' },
      ],
    },
    {
      kategori: 'Resep Sarapan Bergizi',
      jenis: 'Sarapan',
      items: [
        { nama: 'Oatmeal Pisang' },
        { nama: 'Smoothies Buah' },
      ],
    },
    {
      kategori: 'Resep Cemilan Sehat',
      jenis: 'Camilan',
      items: [
        { nama: 'Kue Energi dari Kacang' },
        { nama: 'Buah Segar dengan Yogurt' },
      ],
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header Bar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('HomeAnak')}>
          <MaterialCommunityIcons name="arrow-left" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Resep</Text>
        <MaterialCommunityIcons name="heart-outline" size={24} color="#fff" />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <MaterialCommunityIcons name="magnify" size={22} color="#555" />
        <TextInput placeholder="Cari Resep" style={styles.searchInput} />
        <MaterialCommunityIcons name="tune-variant" size={22} color="#555" />
      </View>

      {/* List Kategori */}
      {data.map((kategori, index) => (
        <View key={index} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{kategori.kategori}</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Lihat Semua</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {kategori.items.map((item, idx) => (
              <View key={idx} style={styles.card}>
                <View style={styles.imagePlaceholder} />
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{item.nama}</Text>
                  <View style={styles.label}>
                    <Text style={styles.labelText}>{kategori.jenis}</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF8FF',
  },
  header: {
    backgroundColor: '#CBA0FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#C3F1FF',
    margin: 14,
    paddingHorizontal: 10,
    borderRadius: 10,
    height: 45,
  },
  searchInput: {
    flex: 1,
    marginHorizontal: 8,
  },
  section: {
    marginBottom: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  seeAll: {
    fontSize: 13,
    color: '#FF66B2',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    width: 160,
  },
  imagePlaceholder: {
    width: '100%',
    height: 90,
    backgroundColor: '#fff',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderBottomWidth: 1,
    borderColor: '#EEE',
  },
  cardContent: {
    padding: 8,
  },
  cardTitle: {
    fontWeight: '600',
    fontSize: 13,
    marginBottom: 6,
  },
  label: {
    alignSelf: 'flex-start',
    backgroundColor: '#FF9DD3',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  labelText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 10,
  },
});
