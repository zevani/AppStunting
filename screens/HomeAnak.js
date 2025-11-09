import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';



export default function HomeAnak({ navigation }) {
  const [activeTab, setActiveTab] = useState('Anak');

  const handleTabPress = (tabName) => {
    setActiveTab(tabName);
    if (tabName === 'Kehamilan') {
      navigation.navigate('HomeHamil');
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
        <View style={styles.profileSection}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/921/921087.png' }}
            style={styles.profileImage}
          />
          <View>
            <Text style={styles.profileName}>Halo, Bunda Ayu 👋</Text>
            <Text style={styles.profileSubtitle}>Profil Anak: Dinda (2 Tahun)</Text>
          </View>
        </View>

        {/* Info Row */}
        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <MaterialCommunityIcons name="food-apple" size={26} color="#7B1FA2" />
            <Text style={styles.infoTitle}>Status Gizi</Text>
            <Text style={styles.infoValue}>Normal</Text>
          </View>
          <View style={styles.infoBox}>
            <MaterialCommunityIcons name="weight-kilogram" size={26} color="#7B1FA2" />
            <Text style={styles.infoTitle}>Berat Badan</Text>
            <Text style={styles.infoValue}>12.3 kg</Text>
          </View>
          <View style={styles.infoBox}>
            <MaterialCommunityIcons name="human-male-height" size={26} color="#7B1FA2" />
            <Text style={styles.infoTitle}>Tinggi Badan</Text>
            <Text style={styles.infoValue}>86 cm</Text>
          </View>
        </View>
      </View>

      {/* Menu Icons */}
      <View style={{ marginVertical: 10 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        >
          {/* Menu Items */}
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => navigation.navigate('Jadwal')}
          >
            <MaterialCommunityIcons name="calendar-month" size={30} color="#9C27B0" />
            <Text style={styles.menuLabel}>Jadwal</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => navigation.navigate('TumbuhKembang')}
          >
            <MaterialCommunityIcons name="chart-bar" size={30} color="#9C27B0" />
            <Text style={styles.menuLabel}>Pertumbuhan Anak</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <MaterialCommunityIcons name="book-open-page-variant" size={30} color="#9C27B0" />
            <Text style={styles.menuLabel}>Edukasi</Text>
          </TouchableOpacity>

          <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => navigation.navigate('Resep')}
          >
            

            <MaterialCommunityIcons name="chef-hat" size={30} color="#9C27B0" />
            <Text style={styles.menuLabel}>Resep</Text>
          </TouchableOpacity>

        </ScrollView>
        {/* Tombol Lihat Semua Menu */}
          <TouchableOpacity
            style={[styles.menuItem, { marginLeft: 'auto' }]}
            onPress={() => navigation.navigate('Menu')} 
          >
            <Text style={[styles.menuLabel, { color: '#9C27B0', fontWeight: 'bold' }]}>
              Lihat Semua Menu
            </Text>
          </TouchableOpacity>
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
    backgroundColor: '#E3F2FD', 
    alignItems: 'center',
    padding: 15,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#F8BBD0', // pink pastel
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
    backgroundColor: '#E91E63', // pink tua
  },
  tabText: {
    color: '#555',
  },
  tabTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },

  banner: {
    backgroundColor: '#F8BBD0', // pink lembut
    borderRadius: 12,
    padding: 15,
    width: '100%',
    alignItems: 'center',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
    backgroundColor: '#fff',
  },
  profileName: {
    fontWeight: 'bold',
    color: '#C2185B', // pink agak gelap
    fontSize: 16,
  },
  profileSubtitle: {
    color: '#AD1457',
    fontSize: 13,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  infoBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 2,
    paddingHorizontal: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  infoTitle: {
    color: '#E91E63',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 5,
  },
  infoValue: {
    color: '#333',
    fontWeight: 'bold',
    marginTop: 2,
    fontSize: 13,
  },

 menuRow: {
  flexDirection: 'row',
  marginVertical: 10,
},
menuItem: {
  alignItems: 'center',
  marginRight: 20,
  width: 80, 
},
menuLabel: {
  fontSize: 12,
  textAlign: 'center',
  marginTop: 5,
  color: '#7B1FA2',
},


  articleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  articleTitle: {
    color: '#AD1457',
    fontWeight: 'bold',
  },
  linkText: {
    color: '#E91E63',
    textDecorationLine: 'underline',
  },
  articleCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    width: '100%',
    marginBottom: 15,
  },
  articleImage: {
    width: '100%',
    height: 150,
  },
  articleCaption: {
    padding: 10,
    color: '#333',
  },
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
