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

export default function Komunitas({ navigation }) {
  const [activeTab, setActiveTab] = useState('Feed');

  const feedData = [
    { id: 1, user: 'Alya', content: 'Hari ini anakku tumbuh 2 cm!' },
    { id: 2, user: 'Rian', content: 'Tips MPASI sehat untuk bayi 6 bulan' },
    { id: 3, user: 'Sari', content: 'Anakku berhasil tidur nyenyak malam ini' },
  ];

  const groupData = [
    { id: 1, title: 'Tips Parenting' },
    { id: 2, title: 'Resep MPASI' },
    { id: 3, title: 'Perkembangan Anak' },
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
        <Text style={styles.headerTitle}>Komunitas</Text>
      </View>

      {/* Tab Switch */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Feed' && styles.activeTab]}
          onPress={() => setActiveTab('Feed')}
        >
          <Text style={[styles.tabText, activeTab === 'Feed' && styles.activeTabText]}>
            Feed
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Grup' && styles.activeTab]}
          onPress={() => setActiveTab('Grup')}
        >
          <Text style={[styles.tabText, activeTab === 'Grup' && styles.activeTabText]}>
            Grup
          </Text>
        </TouchableOpacity>
      </View>

      {/* Konten */}
      {activeTab === 'Feed' ? (
        <ScrollView style={{ flex: 1 }}>
          {feedData.map(item => (
            <View key={item.id} style={styles.feedCard}>
              <Text style={styles.feedUser}>{item.user}</Text>
              <Text style={styles.feedContent}>{item.content}</Text>
            </View>
          ))}
        </ScrollView>
      ) : (
        <FlatList
          data={groupData}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
          renderItem={({ item }) => (
            <View style={styles.groupCard}>
              <Text style={styles.groupTitle}>{item.title}</Text>
            </View>
          )}
        />
      )}
       {/* Tombol tambah feed */}
      {activeTab === 'Feed' && (
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => alert('Buat feed baru')}
        >
          <MaterialCommunityIcons name="pencil" size={30} color="#fff" />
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
  },
  feedUser: { fontWeight: 'bold', color: '#E91E63', marginBottom: 5 },
  feedContent: { color: '#333' },

  groupCard: {
    backgroundColor: '#E91E63',
    borderRadius: 100,
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  groupTitle: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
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
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 25,
    elevation: 5,    
  },
  navItem: { alignItems: 'center' },
  navText: { fontSize: 12, color: '#C2185B', marginTop: 2 },
});
