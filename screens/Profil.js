import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Profil({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={26} color="#E91E63" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profil</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Foto Profil */}
       <View style={styles.profileSection}>
        <View style={styles.iconCircle}>
            <MaterialCommunityIcons name="account-circle" size={100} color="#9C27B0" />
        </View>
        <Text style={styles.profileName}>Nama Pengguna</Text>
        <TouchableOpacity style={styles.editProfileButton}>
            <MaterialCommunityIcons name="pencil" size={18} color="#fff" />
            <Text style={styles.editProfileText}>Edit Profil</Text>
        </TouchableOpacity>
        </View>

        {/* Card 1: Profil Lainnya */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Profil Lainnya</Text>
          <TouchableOpacity style={styles.cardItem}>
            <MaterialCommunityIcons name="baby" size={22} color="#9C27B0" />
            <Text style={styles.cardText}>Profil Anak</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cardItem}>
            <MaterialCommunityIcons name="human-pregnant" size={22} color="#9C27B0" />
            <Text style={styles.cardText}>Profil Kehamilan</Text>
          </TouchableOpacity>
        </View>

        {/* Card 2: Pengaturan */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Pengaturan</Text>
          <TouchableOpacity style={styles.cardItem}>
            <MaterialCommunityIcons name="translate" size={22} color="#9C27B0" />
            <Text style={styles.cardText}>Ubah Bahasa</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cardItem}>
            <MaterialCommunityIcons name="heart" size={22} color="#9C27B0" />
            <Text style={styles.cardText}>Konten Favorit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cardItem}>
            <MaterialCommunityIcons name="delete" size={22} color="#9C27B0" />
            <Text style={styles.cardText}>Hapus Akun</Text>
          </TouchableOpacity>
        </View>

        {/* Card 3: Tentang Aplikasi */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Tentang Aplikasi</Text>
          <TouchableOpacity style={styles.cardItem}>
            <MaterialCommunityIcons name="shield-lock" size={22} color="#9C27B0" />
            <Text style={styles.cardText}>Kebijakan Privasi</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cardItem}>
            <MaterialCommunityIcons name="file-document" size={22} color="#9C27B0" />
            <Text style={styles.cardText}>Ketentuan Layanan</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cardItem}>
            <MaterialCommunityIcons name="information" size={22} color="#9C27B0" />
            <Text style={styles.cardText}>Tentang Stuntung Care</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Navbar */}
      <View style={styles.navbar}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('HomeAnak')}>
          <MaterialCommunityIcons name="home" size={28} color="#9C27B0" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity 
                style={styles.navItem}
                onPress={() => navigation.navigate('Konten')}
              >
                <MaterialCommunityIcons name="book" size={30} color="#7B1FA2" />
                <Text style={styles.navText}>Konten</Text>
              </TouchableOpacity>
         <TouchableOpacity 
                style={styles.navItem}
                onPress={() => navigation.navigate('Profil')}
              >
                <MaterialCommunityIcons name="account-circle" size={30} color="#E91E63" />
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
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: '#E3F2FD',
    elevation: 3,
  },
  backButton: { marginRight: 10 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#7B1FA2' },
  scrollContent: { padding: 15, paddingBottom: 100 },
  profileSection: { alignItems: 'center', marginBottom: 20 },
  profileImage: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  profileName: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  editProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#9C27B0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 8,
  },
  editProfileText: { color: '#fff', marginLeft: 5, fontSize: 14 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#7B1FA2', marginBottom: 10 },
  cardItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  cardText: { marginLeft: 10, fontSize: 15, color: '#333' },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#E3F2FD',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  navItem: { alignItems: 'center' },
  navText: { fontSize: 12, color: '#7B1FA2', marginTop: 3 },
});
