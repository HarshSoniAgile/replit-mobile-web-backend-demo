// =============================================
// MOBILE APP - Main Entry Point
// =============================================
// This is the root component of the React Native app.
// It uses React Navigation to switch between screens:
// - LoginScreen: shown when user is not authenticated
// - DashboardScreen: shown after successful login
//
// Navigation flow:
// 1. App starts on LoginScreen
// 2. After successful login, navigates to DashboardScreen
// 3. On logout, navigates back to LoginScreen
// =============================================

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
