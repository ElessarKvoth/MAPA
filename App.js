import React, { useState, useRef } from 'react';
import { StyleSheet, View, Text, SafeAreaView, StatusBar, TextInput } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

const CENTER = {
  latitude: 32.663637,
  longitude: -95.488032,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

export default function App() {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState(CENTER);
  const mapRef = useRef(null);

  const handleSearch = async (text) => {
    setSearch(text);
    if (text.length < 2) return;

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(text)}&format=json`,
        {
          headers: {
            'User-Agent': 'MyMapsApp/1.0'
          }
        }
      );
      const data = await response.json();
      
      console.log('Resposta:', data);
      
      if (data && data.length > 0) {
        const { lat, lon } = data[0];
        const newRegion = {
          latitude: parseFloat(lat),
          longitude: parseFloat(lon),
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        };
        setRegion(newRegion);
        mapRef.current?.animateToRegion(newRegion, 300);
      }
    } catch (error) {
      console.log('Erro ao buscar:', error);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" translucent={false} />
      <View style={styles.header}>
        <Text style={styles.title}>Mapa</Text>
        <Text style={styles.subtitle}>Mapa Interativo</Text>
      </View>

      <View style={styles.mapCard}>
        <MapView ref={mapRef} style={styles.map} initialRegion={region}>
          <Marker coordinate={{ latitude: region.latitude, longitude: region.longitude }} />
        </MapView>

        <TextInput
          style={styles.searchBar}
          placeholder="Buscar qualquer lugar..."
          placeholderTextColor="#9aa4b2"
          value={search}
          onChangeText={handleSearch}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Elessar Mapas Oficial</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0f1720',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    color: '#9aa4b2',
    fontSize: 12,
    marginTop: 4,
  },
  mapCard: {
    width: '92%',
    height: '68%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  map: {
    flex: 1,
  },
  searchBar: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    height: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 8,
    paddingHorizontal: 12,
    color: '#ffffff',
    fontSize: 14,
  },
  footer: {
    marginTop: 14,
  },
  footerText: {
    color: '#9aa4b2',
    fontSize: 12,
  },
});