import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons, Feather } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');
const ASPECT_RATIO = width / height;
const LATITUDE_DELTA = 3.0; 
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

// Centered roughly in Tamil Nadu
const INITIAL_REGION = {
  latitude: 11.1271,
  longitude: 78.6569,
  latitudeDelta: LATITUDE_DELTA,
  longitudeDelta: LONGITUDE_DELTA,
};

// Tamil Nadu markers
const ISSUE_MARKERS = [
  {
    id: 1,
    title: 'Chennai',
    status: 'Main City',
    coordinate: { latitude: 13.0827, longitude: 80.2707 },
    color: '#10B981',
  },
  {
    id: 2,
    title: 'Coimbatore',
    status: 'Industrial Hub',
    coordinate: { latitude: 11.0168, longitude: 76.9558 },
    color: '#3B82F6',
  },
  {
    id: 3,
    title: 'Pollachi',
    status: 'Town',
    coordinate: { latitude: 10.6643, longitude: 77.0023 },
    color: '#F59E0B',
  },
  {
    id: 4,
    title: 'Tirupur',
    status: 'Textile City',
    coordinate: { latitude: 11.1085, longitude: 77.3411 },
    color: '#EF4444',
  },
];

const Map = () => {
  const [region, setRegion] = useState(INITIAL_REGION);
  const mapRef = useRef(null);

  const goToUserLocation = () => {
    if (mapRef.current) {
      mapRef.current.animateToRegion(region, 1000);
    }
  };

  const handleReportIssue = () => {
    console.log('Navigating to Report Issue');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent={false} />
      <View style={styles.container}>
        <MapView
          ref={mapRef}
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          initialRegion={INITIAL_REGION}
          onRegionChangeComplete={setRegion}
          showsUserLocation={true}
        >
          {ISSUE_MARKERS.map(marker => (
            <Marker
              key={marker.id}
              coordinate={marker.coordinate}
              title={marker.title}
              description={marker.status}
              pinColor={marker.color}
            />
          ))}
        </MapView>

        <TouchableOpacity
          style={styles.locationButton}
          onPress={goToUserLocation}
          activeOpacity={0.8}
        >
          <Ionicons name="locate" size={24} color="#1E3A8A" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.reportButton}
          onPress={handleReportIssue}
          activeOpacity={0.8}
        >
          <Feather name="plus" size={30} color="#fff" />
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.headerText}>Locations</Text>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="funnel-outline" size={24} color="#1E3A8A" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  container: { flex: 1, position: 'relative', width: '100%' },
  map: { ...StyleSheet.absoluteFillObject },
  header: {
    position: 'absolute',
    top: Platform.OS === 'android' ? 10 : 0,
    left: 10,
    right: 10,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
    zIndex: 10,
  },
  headerText: { fontSize: 18, fontWeight: 'bold', color: '#1E3A8A' },
  filterButton: { padding: 5 },
  locationButton: {
    position: 'absolute',
    bottom: 150,
    right: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
    zIndex: 10,
  },
  reportButton: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1E3A8A',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    zIndex: 10,
  },
});

export default Map;
