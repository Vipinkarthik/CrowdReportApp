import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      title: 'Pothole Resolved',
      message: 'The reported pothole on Main St has been fixed.',
      time: '2 hrs ago',
      type: 'resolved',
    },
    {
      id: '2',
      title: 'Issue In Progress',
      message: 'The broken streetlight is being repaired.',
      time: '5 hrs ago',
      type: 'progress',
    },
    {
      id: '3',
      title: 'New Report',
      message: 'Garbage overflow issue reported nearby.',
      time: '1 day ago',
      type: 'new',
    },
  ]);

  const renderNotification = ({ item }) => {
    let iconColor = '#1E3A8A';
    if (item.type === 'resolved') iconColor = '#10B981';
    else if (item.type === 'progress') iconColor = '#3B82F6';
    else if (item.type === 'new') iconColor = '#F59E0B';

    return (
      <View style={styles.notificationCard}>
        <Ionicons name="notifications" size={28} color={iconColor} />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.message}>{item.message}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
      </View>
    );
  };

  const refreshNotifications = () => {
    alert('Notifications refreshed!');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#fff"
        translucent={false}
      />
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Notifications</Text>
        </View>

        {/* Notifications List */}
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderNotification}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No new notifications</Text>
          }
        />

        {/* Floating Refresh Button */}
        <TouchableOpacity
          style={styles.refreshButton}
          onPress={refreshNotifications}
          activeOpacity={0.8}
        >
          <Feather name="refresh-cw" size={26} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: { flex: 1 },

  // Header
  header: {
    paddingVertical: 15,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    zIndex: 10,
    width: '100%',
    alignItems: 'center',
  },
  headerText: { fontSize: 20, fontWeight: 'bold', color: '#1E3A8A' },

  // Notifications
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 0,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    width: '98%',
    alignSelf: 'center',
  },
  textContainer: { marginLeft: 12, flex: 1 },
  title: { fontSize: 16, fontWeight: 'bold', color: '#1E3A8A' },
  message: { fontSize: 14, color: '#4B5563', marginTop: 2 },
  time: { fontSize: 12, color: '#9CA3AF', marginTop: 4 },

  // Refresh Button
  refreshButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1E3A8A',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    zIndex: 10,
  },

  // List content spacing
  listContent: { paddingTop: 10, paddingBottom: 80 },
  emptyText: { textAlign: 'center', marginTop: 120, fontSize: 16, color: '#9CA3AF' },
});

export default Notifications;
