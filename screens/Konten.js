import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet, 
  ScrollView 
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Konten({ navigation }) {
  const [activeTab, setActiveTab] = useState('Artikel');

  const artikelData = [
    { id: 1, title: 'Manfaat Vaksinasi Anak Usia Dini', content: 'Vaksinasi penting untuk meningkatkan kekebalan tubuh anak sejak dini...' },
    { id: 2, title: 'Pola Tidur Sehat untuk Balita', content: 'Menjaga pola tidur teratur membantu pertumbuhan dan daya tahan tubuh...' },
    { id: 3, title: 'Mengenal Tahap Tumbuh Kembang Anak', content: 'Setiap anak memiliki tahapan perkembangan yang unik dan menarik...' },
  ];

  const videoData = [
    { id: 1, title: 'Cara Menyiapkan MPASI Pertama', duration: '5:30 menit' },
    { id: 2, title: 'Latihan Motorik Halus Anak', duration: '4:20 menit' },
    { id: 3, title: 'Tips Parenting Sehari-hari', duration: '6:15 menit' },
  ];

  const bukuData = [
    { id: 1, title: 'Panduan Gizi Anak', author: 'Dr. Maya', year: 2022 },
    { id: 2, title: 'Mengenal Emosi Anak', author: 'R. Putri', year: 2023 },
    { id: 3, title: 'Kesehatan Anak Modern', author: 'A. Ramadhani', year: 2021 },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={styles.backButton}
        >
          <MaterialCommunityIcons name="arrow-left" size={28} color="#E91E63" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Konten</Text>
      </View>

      {/* Tab Switch */}
      <View style={styles.tabContainer}>
        {['Artikel', 'Video', 'Buku'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabButton, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Konten Artikel */}
      {activeTab === 'Artikel' && (
        <ScrollView style={{ flex: 1 }}>
          {artikelData.map(item => (
            <View key={item.id} style={styles.feedCard}>
              <Text style={styles.feedUser}>{item.title}</Text>
              <Text style={styles.feedContent}>{item.content}</Text>
            </View>
          ))}
        </ScrollView>
      )}

      {/* Konten Video */}
      {activeTab === 'Video' && (
        <ScrollView style={{ flex: 1 }}>
          {videoData.map(item => (
            <View key={item.id} style={styles.feedCard}>
              <MaterialCommunityIcons name="play-circle" size={40} color="#E91E63" />
              <Text style={styles.feedUser}>{item.title}</Text>
              <Text style={styles.feedContent}>Durasi: {item.duration}</Text>
            </View>
          ))}
        </ScrollView>
      )}

      {/* Konten Buku */}
      {activeTab === 'Buku' && (
        <ScrollView style={{ flex: 1 }}>
          {bukuData.map(item => (
            <View key={item.id} style={styles.feedCard}>
              <MaterialCommunityIcons name="book-open-page-variant" size={40} color="#E91E63" />
              <Text style={styles.feedUser}>{item.title}</Text>
              <Text style={styles.feedContent}>Penulis: {item.author}</Text>
              <Text style={styles.feedContent}>Tahun: {item.year}</Text>
            </View>
          ))}
        </ScrollView>
      )}

      {/* Tombol tambah konten */}
      {activeTab === 'Artikel' && (
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => alert('Tambahkan Artikel Baru')}
        >
          <MaterialCommunityIcons name="plus" size={30} color="#fff" />
        </TouchableOpacity>
      )}

      {/* Navbar tetap */}
      <View style={styles.navbar}>
        <TouchableOpacity 
                style={styles.navItem}
                onPress={() => navigation.navigate('HomeHamil')}
              >
                <MaterialCommunityIcons name="home" size={30} color="#7B1FA2" />
                <Text style={styles.navText}>Home</Text>
              </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialCommunityIcons name="book" size={30} color="#E91E63" />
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E3F2FD' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 60,
    position: 'relative',
    justifyContent: 'center',
    backgroundColor: '#F8BBD0',
  },
  backButton: { position: 'absolute', left: 10, top: '50%', transform: [{ translateY: -14 }] },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#0b0b0b' },

  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: '#E3F2FD',
    margin: 0,
    padding: 0,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#E91E63',
  },
  tabText: {
    color: '#9C27B0',
    fontWeight: 'bold',
  },
  activeTabText: {
    color: '#fff',
  },

  feedCard: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: 25,
    padding: 20,
    elevation: 2,
    alignItems: 'center',
  },
  feedUser: { fontWeight: 'bold', color: '#E91E63', marginVertical: 5, textAlign: 'center' },
  feedContent: { color: '#333', textAlign: 'center' },

  addButton: {
    position: 'absolute',
    bottom: 90,
    right: 25,
    backgroundColor: '#E91E63',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },

  navbar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor:'#E3F2FD',
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 25,
    elevation: 5,
  },
  navItem: { alignItems: 'center' },
  navText: { fontSize: 12, color: '#C2185B', marginTop: 2 },
});
