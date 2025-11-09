import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';


export default function HomeHamil({ navigation }) {
  const [activeTab, setActiveTab] = useState('Kehamilan');

  const handleTabPress = (tabName) => {
    setActiveTab(tabName);
    if (tabName === 'Anak') {
      navigation.navigate('HomeAnak');
    }
  };
  return (
  <View style={styles.container}>
    {/* Konten scrollable */}
    <ScrollView contentContainerStyle={styles.scrollContent}>
      {/* Switch Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Anak' && styles.activeTab]}
          onPress={() => handleTabPress('Anak')}
        >
          <Text style={activeTab === 'Anak' ? styles.tabTextActive : styles.tabText}>
            Anak
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Kehamilan' && styles.activeTab]}
          onPress={() => handleTabPress('Kehamilan')}
        >
          <Text style={activeTab === 'Kehamilan' ? styles.tabTextActive : styles.tabText}>
            Kehamilan
          </Text>
        </TouchableOpacity>
      </View>

      {/* Banner Info */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          Pastikan pertumbuhan janin aman dan terbebas dari Stunting bersama StuntingCare!!
        </Text>
        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => navigation.navigate('TambahBayi')}
        >
          <MaterialCommunityIcons name="account-plus" size={18} color="#000" />
          <Text style={styles.profileText}>Tambah Profil Kehamilan</Text>
        </TouchableOpacity>
      </View>

      {/* Menu Icons */}
      <View style={styles.menuRow}>
        <View style={styles.menuItem}>
          <MaterialCommunityIcons name="apps" size={26} color="#9C27B0" />
          <Text style={styles.menuLabel}>Semua</Text>
        </View>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('TumbuhKembang')}
        >
          <MaterialCommunityIcons name="baby-face" size={26} color="#9C27B0" />
          <Text style={styles.menuLabel}>Perkembangan Janin</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Komunitas')}
        >
           <MaterialCommunityIcons name="account-group" size={26} color="#9C27B0" />
          <Text style={styles.menuLabel}>Komunitas</Text>
        </TouchableOpacity>

        <View style={styles.menuItem}>
          <MaterialCommunityIcons name="book-open-page-variant" size={26} color="#9C27B0" />
          <Text style={styles.menuLabel}>Edukasi</Text>
        </View>

      </View>

      {/* Artikel */}
      <View style={styles.articleContainer}>
        <View style={styles.articleHeader}>
          <Text style={styles.articleTitle}>Rekomendasi Artikel</Text>
        </View>

        <ScrollView 
          vertical
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 5 }}
        >
          <View style={styles.articleCard}>
            <Image
              source={{ uri: 'https://via.placeholder.com/400x200.png?text=Tanda+Kehamilan+Sehat' }}
              style={styles.articleImage}
            />
            <Text style={styles.articleCaption}>Tanda Kehamilan Sehat Seperti Apa Sih?</Text>
          </View>
           <View style={styles.articleCard}>
                <Image
                    source={{ uri: 'https://via.placeholder.com/400x200.png?text=Tanda+Kehamilan+Sehat' }}
                    style={styles.articleImage}
                />
                <Text style={styles.articleCaption}>Tanda Kehamilan Sehat Seperti Apa Sih?</Text>
            </View>

          <View style={styles.articleCard}>
            <Image
              source={{ uri: 'https://via.placeholder.com/400x200.png?text=10+Hal+Yang+Tidak+Boleh+Dilakukan' }}
              style={styles.articleImage}
            />
            <Text style={styles.articleCaption}>10 Hal yang Tidak Boleh Dilakukan Saat Hamil</Text>
          </View>
        </ScrollView>
      </View>
    </ScrollView>

    {/* Navbar tetap */}
    <View style={styles.navbar}>
      <TouchableOpacity style={styles.navItem}>
        <MaterialCommunityIcons name="home" size={30} color="#E91E63" />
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
        <MaterialCommunityIcons name="account-circle" size={30} color="#7B1FA2" />
        <Text style={styles.navText}>Profil</Text>
      </TouchableOpacity>
    </View>
  </View>
    );
}


const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#E3F2FD',
    padding: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#E1BEE7', 
    borderRadius: 30,
    padding: 5,
    marginVertical: 15,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 30,
  },
  activeTab: {
    backgroundColor: "#9C27B0",
  },
  tabText: {
    color: '#555',
  },
  tabTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  // Banner info
  banner: {
    backgroundColor: '#E1BEE7',
    borderRadius: 12,
    padding: 15,
    width: '100%',
    alignItems: 'center',
  },
  bannerText: {
    textAlign: 'center',
    color: '#4A148C',
    marginBottom: 10,
  },

  profileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 10,
  },
  profileText: {
    marginLeft: 8,
    fontWeight: '500',
    color: '#000',
  },

  // Menu row
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginVertical: 20,
  },
  menuItem: {
    flex: 1,
    alignItems: 'center',
  },
  menuLabel: {
    marginTop: 5,
    fontSize: 12,
    fontWeight: '500',
    color: '#4A148C',
    textAlign: 'center',
  },

  // Artikel
  articleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  articleTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#4A148C',
  },
  linkText: {
    fontSize: 12,
    color: '#9C27B0',
  },
  articleCard: {
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
    elevation: 2,
  },
  articleImage: {
    width: '100%',
    height: 150,
  },
  articleCaption: {
    padding: 10,
    fontSize: 14,
    color: '#4A148C',
  },

  // Bottom Navigation
    navbar: {
    position: 'absolute',
    bottom: 0,          // tetap di bawah layar
    left: 0,
    right: 0,
    height: 80,         // tinggi navbar
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    paddingVertical: 8,
    borderRadius: 25,
    elevation: 5,       
    },

  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 12,
    color: '#7B1FA2',
    marginTop: 2,
  },
  // Button umum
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
