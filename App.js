import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


// Import layar
import HomeHamil from './screens/HomeHamil';
import TambahBayi from './screens/TambahBayi';
import TumbuhKembang from './screens/TumbuhKembang'; 
import HomeAnak from './screens/HomeAnak'; 
import Jadwal from './screens/Jadwal';
import Menu from './screens/Menu';
import Komunitas from './screens/Komunitas';
import Konten from './screens/Konten';
import Profil from './screens/Profil';
import Resep from './screens/Resep';
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="HomeHamil">
        <Stack.Screen
          name="HomeHamil"
          component={HomeHamil} 
          options={{
            animation: 'none',
          }}
        />
        <Stack.Screen
          name="HomeAnak"
          component={HomeAnak}
          options={{
            animation: 'none',
          }}
        />
        <Stack.Screen
          name="TambahBayi"
          component={TambahBayi}
          options={{
            animation: 'none',
          }}
        />
        <Stack.Screen
          name="TumbuhKembang"
          component={TumbuhKembang}
          options={{
            animation: 'none',
          }}
        />
        <Stack.Screen
          name="Jadwal"
          component={Jadwal}
          options={{
            animation: 'none',
          }}
        />
        <Stack.Screen
          name="Menu"
          component={Menu}
          options={{
            animation: 'none',
          }}
        />
        <Stack.Screen
          name="Komunitas"
          component={Komunitas}
          options={{
            animation: 'none',
          }}
        />
        <Stack.Screen
          name="Konten"
          component={Konten}
          options={{
            animation: 'none',
          }}
        />
        <Stack.Screen
          name="Profil"
          component={Profil}
          options={{
            animation: 'none',
          }}
        />
        <Stack.Screen
          name="Resep"
          component={Resep}
          options={{
            animation: 'none',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
