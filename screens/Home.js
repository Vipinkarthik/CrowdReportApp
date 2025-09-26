import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
  StatusBar,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

const StatBox = ({ label, count }) => (
  <View style={styles.statBox}>
    <Text style={styles.statCount}>{count}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const NavCard = ({ iconName, iconColor, title, subtitle, onPress }) => (
  <TouchableOpacity style={styles.cardContainer} onPress={onPress} activeOpacity={0.8}>
    <View style={styles.cardContent}>
      <View style={[styles.iconWrapper, { backgroundColor: iconColor + '10' }]}>
        <Feather name={iconName} size={30} color={iconColor} />
      </View>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSubtitle}>{subtitle}</Text>
    </View>
  </TouchableOpacity>
);

const Home = ({ navigation, route }) => {
  const [username, setUsername] = useState('Guest');

  useEffect(() => {
    if (route?.params?.username) {
      setUsername(route.params.username);
    }
  }, [route]);

  const activeReports = 3;
  const resolvedReports = 12;
  const communityMembers = 47;

  const recentActivity = [
    { id: '1', title: 'Pothole on Main St', status: 'Resolved' },
    { id: '2', title: 'Broken Streetlight on Oak St', status: 'In Progress' },
    { id: '3', title: 'Garbage Overflow on 5th Ave', status: 'Pending' },
    { id: '4', title: 'Water Pipe Leak on Park Ave', status: 'In Progress' },
    { id: '5', title: 'Graffiti Vandalism at City Hall', status: 'Resolved' },
  ];

  const handleCardPress = (screen) => {
    if (navigation) navigation.navigate(screen);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.headerContainer}>
          <View style={styles.greetingRow}>
            <View>
              <Text style={styles.greetingText}>Good Morning</Text>
              <Text style={styles.userName}>{username}</Text>
            </View>
            <Image
              source={require('../assets/profileicon.jpg')}
              style={styles.profileImage}
            />
          </View>

          <View style={styles.statsRow}>
            <StatBox label="Active Reports" count={activeReports} />
            <StatBox label="Resolved" count={resolvedReports} />
            <StatBox label="Community" count={communityMembers} />
          </View>
        </View>

        {/* Cards */}
        <View style={styles.cardsGrid}>
          <NavCard
            iconName="plus"
            iconColor="#3B82F6"
            title="Report Issue"
            subtitle="Submit new civic issue"
            onPress={() => handleCardPress('ReportIssue')}
          />
          <NavCard
            iconName="list"
            iconColor="#F59E0B"
            title="My Reports"
            subtitle="Track your submissions"
            onPress={() => handleCardPress('Reports')}
          />
          <NavCard
            iconName="map-pin"
            iconColor="#10B981"
            title="Nearby Issues"
            subtitle="See local reports"
            onPress={() => handleCardPress('Map')}
          />
          <NavCard
            iconName="bell"
            iconColor="#EF4444"
            title="Notifications"
            subtitle="Updates & alerts"
            onPress={() => handleCardPress('Notifications')}
          />
        </View>

        {/* Recent Activity */}
        <View style={styles.recentActivityContainer}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {recentActivity.map((activity) => (
            <View key={activity.id} style={styles.activityItem}>
              <MaterialCommunityIcons
                name={activity.status === 'Resolved' ? "check-circle" : activity.status === 'In Progress' ? "progress-clock" : "alert-circle"}
                size={24}
                color={activity.status === 'Resolved' ? "#10B981" : activity.status === 'In Progress' ? "#3B82F6" : "#F59E0B"}
              />
              <Text style={styles.activityTitle}>{activity.title}</Text>
              <View
                style={[
                  styles.activityStatusBadge,
                  {
                    backgroundColor:
                      activity.status === 'Resolved'
                        ? '#D1FAE5'
                        : activity.status === 'In Progress'
                        ? '#DBEAFE'
                        : '#FEF3C7',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.activityStatusText,
                    {
                      color:
                        activity.status === 'Resolved'
                          ? '#10B981'
                          : activity.status === 'In Progress'
                          ? '#3B82F6'
                          : '#B45309',
                    },
                  ]}
                >
                  {activity.status}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  scrollContent: {
    paddingBottom: 20,
    width: '100%',
  },

  headerContainer: {
    backgroundColor: '#1E3A8A',
    paddingHorizontal: 15,
    paddingTop: 20,
    paddingBottom: 25,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greetingText: { fontSize: 16, color: '#D1D5DB' },
  userName: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  profileImage: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, borderColor: '#fff' },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { alignItems: 'center', flex: 1 },
  statCount: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  statLabel: { fontSize: 14, color: '#D1D5DB' },

  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: -20,
    paddingHorizontal: 10,
  },
  cardContainer: {
    width: '48%',
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 15,
    height: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    overflow: 'hidden',
  },
  cardContent: { flex: 1, padding: 15, justifyContent: 'space-between' },
  iconWrapper: { width: 50, height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#1F2937' },
  cardSubtitle: { fontSize: 13, color: '#6B7280', marginTop: 2 },

  recentActivityContainer: { marginTop: 10, paddingHorizontal: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1F2937', marginBottom: 10 },
  activityItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 15, borderRadius: 10, borderLeftWidth: 5, borderLeftColor: '#10B981', marginBottom: 10 },
  activityTitle: { fontSize: 15, color: '#1F2937', marginLeft: 10, flex: 1 },
  activityStatusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, marginLeft: 10 },
  activityStatusText: { fontSize: 12, fontWeight: 'bold' },
});

export default Home;
