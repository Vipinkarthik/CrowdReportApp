import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const StatBox = ({ label, count, color }) => (
  <View style={styles.statBox}>
    <Text style={[styles.statCount, { color: color }]}>{count}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const SettingsCard = ({ iconName, iconColor, title, subtitle, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
    <View style={[styles.cardIconWrapper, { backgroundColor: iconColor + '10' }]}>
      <Ionicons name={iconName} size={24} color={iconColor} />
    </View>
    <View style={styles.cardTextContent}>
      <Text style={[styles.cardTitle, iconColor === '#EF4444' && styles.logoutTitle]}>{title}</Text>
      <Text style={styles.cardSubtitle}>{subtitle}</Text>
    </View>
    <Ionicons
      name="chevron-forward-outline"
      size={24}
      color={iconColor === '#EF4444' ? '#EF4444' : '#9CA3AF'}
    />
  </TouchableOpacity>
);

const Profile = ({ navigation }) => {
  const activeReports = 8;
  const resolvedReports = 24;
  const communityPoints = 156;
  const userName = 'Jagadeesh';
  const userEmail = 'jagadeesh@gmail.com';

  // --- Moved inside component ---
  const handleLogout = () => {
    console.log('User logging out...');
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }], // replace with your actual login screen name
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#fff"
        translucent={false}
      />
      <ScrollView style={styles.container}>
        {/* Top Header */}
        <View style={styles.topHeader}>
          <Text style={styles.headerTitle}>Profile</Text>
          <Image
            source={require('../assets/profileicon.jpg')}
            style={styles.headerImage}
          />
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <Image
            source={require('../assets/profileicon.jpg')}
            style={styles.mainProfileImage}
          />
          <Text style={styles.userName}>{userName}</Text>
          <Text style={styles.userEmail}>{userEmail}</Text>

          <TouchableOpacity style={styles.editButton} activeOpacity={0.8}>
            <Feather name="edit-3" size={18} color="#fff" />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>

          <View style={styles.statsRow}>
            <StatBox label="Active Reports" count={activeReports} color="#F59E0B" />
            <StatBox label="Resolved Reports" count={resolvedReports} color="#10B981" />
            <StatBox label="Community Points" count={communityPoints} color="#1E3A8A" />
          </View>
        </View>

        {/* Settings */}
        <View style={styles.settingsContainer}>
          <SettingsCard
            iconName="settings-outline"
            iconColor="#6B7280"
            title="Account Settings"
            subtitle="Manage your account preferences"
            onPress={() => navigation.navigate('AccountSettings')} 
          />
          <SettingsCard
            iconName="notifications-outline"
            iconColor="#F59E0B"
            title="Notifications"
            subtitle="Configure notification settings"
            onPress={() => navigation.navigate('Notifications')} 
          />
          <SettingsCard
            iconName="help-circle-outline"
            iconColor="#3B82F6"
            title="Help & Support"
            subtitle="Get help and contact support"
            onPress={() => navigation.navigate('HelpSupport')} 
          />
          <SettingsCard
            iconName="log-out-outline"
            iconColor="#EF4444"
            title="Logout"
            subtitle="Sign out of your account"
            onPress={handleLogout} // works correctly now
          />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1E3A8A',
    paddingHorizontal: 0,
    paddingTop: 15,
    paddingBottom: 25,
    width: '100%',
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginLeft: 15 },
  headerImage: {
    width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: '#fff', marginRight: 15,
  },
  profileCard: {
    backgroundColor: '#fff',
    marginHorizontal: 0,
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginTop: -20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    width: '100%',
  },
  mainProfileImage: {
    width: 100, height: 100, borderRadius: 50, marginBottom: 10,
    borderWidth: 3, borderColor: '#E5E7EB',
  },
  userName: { fontSize: 20, fontWeight: 'bold', color: '#1F2937', marginTop: 5 },
  userEmail: { fontSize: 14, color: '#6B7280', marginBottom: 15 },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3B82F6',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginBottom: 20,
  },
  editButtonText: { color: '#fff', fontSize: 16, fontWeight: '600', marginLeft: 8 },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  statBox: { alignItems: 'center', flex: 1, paddingHorizontal: 5 },
  statCount: { fontSize: 22, fontWeight: 'bold', marginBottom: 2 },
  statLabel: { fontSize: 12, color: '#6B7280', textAlign: 'center' },
  settingsContainer: { paddingHorizontal: 0, width: '100%' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
    width: '100%',
  },
  cardIconWrapper: {
    width: 50, height: 50, borderRadius: 10,
    justifyContent: 'center', alignItems: 'center', marginRight: 15,
  },
  cardTextContent: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#1F2937' },
  cardSubtitle: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  logoutTitle: { color: '#EF4444' },
});

export default Profile;
