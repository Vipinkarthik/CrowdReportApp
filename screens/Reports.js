import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const REPORT_DATA = [
  {
    id: '1',
    title: 'Broken Streetlight',
    description: 'The streetlight on Oak Street near the park entrance has been broken...',
    date: '3 days ago',
    location: 'Oak Street',
    status: 'In Progress',
    reportId: '12345',
    imageSource: require('../assets/streetlight.webp'),
  },
  {
    id: '2',
    title: 'Pothole on Main Street',
    description: 'Large pothole causing traffic issues and potential vehicle damage.',
    date: '1 week ago',
    location: 'Main Street',
    status: 'Resolved',
    reportId: '12344',
    imageSource: require('../assets/pothole.jpg'),
  },
  {
    id: '3',
    title: 'Garbage Overflow',
    description: 'Trash bin overflowing on 5th Avenue creating unsanitary conditions.',
    date: '2 days ago',
    location: '5th Avenue',
    status: 'Pending',
    reportId: '12346',
    imageSource: require('../assets/garbage.jpg'),
  },
  {
    id: '4',
    title: 'Water Pipe Leak',
    description: 'Water leak from underground pipe causing flooding on sidewalk.',
    date: '5 days ago',
    location: 'Park Avenue',
    status: 'In Progress',
    reportId: '12347',
    imageSource: require('../assets/waterleak.webp'),
  },
  {
    id: '5',
    title: 'Graffiti Vandalism',
    description: 'Extensive graffiti on public building wall affecting neighborhood aesthetics.',
    date: '2 weeks ago',
    location: 'City Hall',
    status: 'Resolved',
    reportId: '12343',
    imageSource: require('../assets/graffitti.jpeg'),
  },
  {
    id: '6',
    title: 'Cracked Sidewalk',
    description: 'Multiple cracks in sidewalk creating trip hazards for pedestrians.',
    date: '1 day ago',
    location: 'Elm Street',
    status: 'Pending',
    reportId: '12348',
    imageSource: require('../assets/sidewalk.webp'),
  },
];

const FILTER_TABS = ['All', 'Pending', 'Active', 'Newest'];

const StatBox = ({ label, count }) => (
  <View style={styles.statBox}>
    <Text style={styles.statCount}>{count}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const ReportItem = ({ title, description, date, location, status, reportId, imageSource }) => {
  let statusStyle = styles.statusPending;
  let statusText = 'Pending';
  if (status === 'In Progress') {
    statusStyle = styles.statusProgress;
    statusText = 'In Progress';
  } else if (status === 'Resolved') {
    statusStyle = styles.statusResolved;
    statusText = 'Resolved';
  }

  return (
    <TouchableOpacity style={styles.itemContainer} activeOpacity={0.8}>
      <Image source={imageSource} style={styles.itemImage} />
      <View style={styles.itemTextContent}>
        <View style={styles.itemHeader}>
          <Text style={styles.itemTitle}>{title}</Text>
          <View style={[styles.statusBadge, statusStyle]}>
            <Text style={styles.statusText}>{statusText}</Text>
          </View>
        </View>
        <Text style={styles.itemDescription} numberOfLines={2}>{description}</Text>
        <View style={styles.itemFooter}>
          <View style={styles.footerInfo}>
            <Ionicons name="calendar-outline" size={14} color="#888" />
            <Text style={styles.footerText}>{date}</Text>
          </View>
          <View style={styles.footerInfo}>
            <Ionicons name="location-outline" size={14} color="#888" />
            <Text style={styles.footerText}>{location}</Text>
          </View>
          <Text style={styles.footerTextId}>#{reportId}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const Reports = () => {
  const navigation = useNavigation(); // <-- useNavigation hook
  const [activeFilter, setActiveFilter] = useState('All');

  const total = 8, pending = 2, progress = 3, resolved = 3;

  const renderItem = ({ item }) => <ReportItem {...item} />;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />
      <View style={styles.headerContainer}>
        <View style={styles.headerTitleRow}>
          <Text style={styles.headerTitle}>My Reports</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('ReportIssue')} // <-- Navigate to ReportIssue
          >
            <Feather name="plus" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text style={styles.headerSubtitle}>Track your submitted issues</Text>
        <View style={styles.statsRow}>
          <StatBox label="Total" count={total} />
          <StatBox label="Pending" count={pending} />
          <StatBox label="Progress" count={progress} />
          <StatBox label="Resolved" count={resolved} />
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterBarScroll}
        contentContainerStyle={styles.filterBarContent}
      >
        {FILTER_TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.filterButton,
              activeFilter === tab &&
                (tab === 'All' ? styles.filterButtonAllActive : styles.filterButtonDefaultActive),
            ]}
            onPress={() => setActiveFilter(tab)}
          >
            <Text
              style={[
                styles.filterText,
                activeFilter === tab &&
                  (tab === 'All' ? styles.filterTextAllActive : styles.filterTextDefaultActive),
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={REPORT_DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  headerContainer: {
    backgroundColor: '#1E3A8A',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 20,
  },
  headerTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  addButton: { padding: 8 },
  headerSubtitle: { fontSize: 14, color: '#D1D5DB', marginBottom: 20 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { alignItems: 'center', flex: 1 },
  statCount: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  statLabel: { fontSize: 14, color: '#D1D5DB' },
  filterBarScroll: { borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  filterBarContent: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 10 },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  filterButtonAllActive: { backgroundColor: '#1E3A8A', borderColor: '#1E3A8A' },
  filterButtonDefaultActive: { backgroundColor: '#fff', borderColor: '#fff' },
  filterText: { fontSize: 14, color: '#6B7280', fontWeight: '600' },
  filterTextAllActive: { color: '#fff' },
  filterTextDefaultActive: { color: '#1E3A8A' },
  listContent: { paddingBottom: 20 },
  itemContainer: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    width: '100%',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: '#E5E7EB',
    resizeMode: 'cover',
  },
  itemTextContent: { flex: 1 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  itemTitle: { fontSize: 16, fontWeight: 'bold', color: '#1F2937', flexShrink: 1 },
  itemDescription: { fontSize: 13, color: '#6B7280', marginBottom: 8 },
  statusBadge: { paddingHorizontal: 6, paddingVertical: 3, borderRadius: 4, marginLeft: 8 },
  statusText: { fontSize: 10, fontWeight: 'bold', color: '#fff' },
  statusPending: { backgroundColor: '#F59E0B' },
  statusProgress: { backgroundColor: '#3B82F6' },
  statusResolved: { backgroundColor: '#10B981' },
  itemFooter: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  footerInfo: { flexDirection: 'row', alignItems: 'center', marginRight: 10 },
  footerText: { fontSize: 12, color: '#888', marginLeft: 4 },
  footerTextId: { fontSize: 12, color: '#888', marginLeft: 'auto' },
});

export default Reports;
