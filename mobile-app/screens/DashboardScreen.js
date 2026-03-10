// =============================================
// MOBILE DASHBOARD SCREEN
// =============================================
// This screen is shown after successful login.
// It displays:
// - "Mobile App Dashboard" heading
// - The logged-in user's email
// - A logout button that clears the stored token
//   and navigates back to the Login screen
// =============================================

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DashboardScreen({ route, navigation }) {
  // Get the email passed from the Login screen
  const { email } = route.params;

  const handleLogout = async () => {
    // Clear the stored token and user data from AsyncStorage
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('userEmail');

    // Navigate back to Login screen
    // Using replace prevents going back to Dashboard with the back button
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Mobile App Dashboard</Text>
        <Text style={styles.label}>Logged in as:</Text>
        <Text style={styles.email}>{email}</Text>
        <TouchableOpacity style={styles.button} onPress={handleLogout}>
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f2f5',
    padding: 20
  },
  card: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 8,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20
  },
  label: {
    fontSize: 14,
    color: '#888',
    marginBottom: 5
  },
  email: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4a90d9',
    marginBottom: 30
  },
  button: {
    backgroundColor: '#e74c3c',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 4
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600'
  }
});
