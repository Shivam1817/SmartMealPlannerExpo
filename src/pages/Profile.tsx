import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Card } from '../components/UI/Card';
import { mockUser } from '../data/mockData';

const Profile = () => {
  const [user] = useState(mockUser);

  const handleLogout = () => {
    // Logout logic
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <Card>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Icon name="person" size={24} color="white" />
          </View>
          <View>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Goals & Preferences</Text>
        <View style={styles.infoRow}>
          <Icon name="flag-outline" style={styles.infoIcon} />
          <Text style={styles.infoLabel}>Daily Calorie Goal</Text>
          <Text style={styles.infoValue}>{user.dailyCalorieGoal} calories</Text>
        </View>
        <View style={styles.infoRow}>
          <Icon name="trending-up-outline" style={styles.infoIcon} />
          <Text style={styles.infoLabel}>Weight Goal</Text>
          <Text style={styles.infoValue}>{user.weightGoal}</Text>
        </View>
        <View style={styles.infoRow}>
          <Icon name="shield-checkmark-outline" style={styles.infoIcon} />
          <Text style={styles.infoLabel}>Diet Preferences</Text>
          <Text style={styles.infoValue}>{user.dietaryPreferences.join(', ')}</Text>
        </View>
        <View style={styles.infoRow}>
          <Icon name="alert-circle-outline" style={styles.infoIcon} />
          <Text style={styles.infoLabel}>Allergies</Text>
          <Text style={styles.infoValue}>{user.allergies.join(', ')}</Text>
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Settings</Text>
        <TouchableOpacity style={styles.menuItem}>
          <Icon name="notifications-outline" style={styles.menuIcon} />
          <Text style={styles.menuText}>Notification Settings</Text>
          <Icon name="chevron-forward" style={styles.menuArrow} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Icon name="lock-closed-outline" style={styles.menuIcon} />
          <Text style={styles.menuText}>Privacy Settings</Text>
          <Icon name="chevron-forward" style={styles.menuArrow} />
        </TouchableOpacity>
      </Card>

      <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
        <Icon name="log-out-outline" size={20} color="#EF4444" />
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white' },
  editButton: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: '#4F46E5', borderRadius: 8 },
  editButtonText: { color: 'white', fontWeight: '500' },
  profileHeader: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#4F46E5', justifyContent: 'center', alignItems: 'center' },
  userName: { fontSize: 20, fontWeight: 'bold', color: 'white' },
  userEmail: { color: '#9CA3AF' },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: 'white', marginBottom: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  infoIcon: { fontSize: 16, color: '#9CA3AF', width: 24 },
  infoLabel: { color: '#D1D5DB', flex: 1 },
  infoValue: { color: 'white', fontWeight: '500' },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  menuIcon: { fontSize: 18, color: '#9CA3AF', width: 28 },
  menuText: { color: 'white', flex: 1 },
  menuArrow: { fontSize: 16, color: '#9CA3AF' },
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 16, backgroundColor: '#1F2937', borderRadius: 8, marginTop: 16 },
  logoutText: { color: '#EF4444', fontWeight: '500' },
});

export default Profile;
