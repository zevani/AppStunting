import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, TextInput, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Menu({ navigation }) {

  const menuData = [
    { id: 1, title: 'Jadwal', image: null },
    { id: 2, title: 'Pertumbuhan Anak', image: null },
    { id: 3, title: 'Edukasi', image: null },
    { id: 4, title: 'Resep', image: null },
    { id: 5, title: 'Konsultasi', image: null },
    { id: 6, title: 'Notifikasi', image: null },
    { id: 7, title: 'Profil', image: null },
    { id: 8, title: 'Laporan', image: null },
    { id: 9, title: 'Tips', image: null },
    { id: 10, title: 'Forum', image: null },
    { id: 11, title: 'Artikel', image: null },
    { id: 12, title: 'Pengaturan', image: null },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate(item.title)}>
      {item.image ? (
        <Image source={item.image} style={styles.menuImage} />
      ) : (
        <MaterialCommunityIcons name="apps" size={40} color="#7B1FA2" style={{ marginBottom: 5 }} />
      )}
      <Text style={styles.menuLabel}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TextInput
          placeholder="Cari menu..."
          style={styles.searchInput}
        />
        <TouchableOpacity 
            onPress={() => navigation.goBack()} 
            style={{
                position: 'absolute',
                left: 0,       // menempel kiri layar
                top: '50%',
                transform: [{ translateY: -5}],
                zIndex: 10,
            }}
            >
            <MaterialCommunityIcons name="arrow-left" size={28} color="#E91E63" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterButton}>
          <MaterialCommunityIcons name="filter-variant" size={28} color="#7B1FA2" />
        </TouchableOpacity>
      </View>



      {/* Menu Grid */}
      <FlatList
        data={menuData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        contentContainerStyle={styles.menuGrid}
        showsVerticalScrollIndicator={false}
      />

      {/* Navbar */}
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E3F2FD', paddingTop: 10 },

  // Header search + filter
header: { 
  flexDirection: 'row', 
  alignItems: 'center', 
  marginHorizontal: 20, 
  marginBottom: 5,  
  paddingVertical: 10, 
},

  searchInput: { 
  flex: 1, 
  backgroundColor: '#fff', 
  borderRadius: 20, 
  paddingHorizontal: 50, 
  height: 40,  
  elevation: 2
},
  filterButton: { 
    marginLeft: 10, 
    backgroundColor: '#fff', 
    padding: 6, 
    borderRadius: 25, 
    elevation: 2 
  },

  // Menu grid
  menuGrid: { paddingHorizontal: 10 },
  menuItem: { 
    flex: 1, 
    margin: 10, 
    alignItems: 'center', 
  },
  menuImage: { 
    width: 60, 
    height: 60, 
    borderRadius: 30, 
    marginBottom: 5 
  },
  menuLabel: { 
    textAlign: 'center', 
    fontSize: 12, 
    color: '#7B1FA2' 
  },

  // Navbar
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
