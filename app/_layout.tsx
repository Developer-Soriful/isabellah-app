import './global.css';
import React from 'react';
import { Stack } from 'expo-router';
import { ThemeProvider } from './contexts/ThemeContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import useThemedNavigation from './hooks/useThemedNavigation';
import { Platform } from 'react-native';
import { BusinessModeProvider } from '../global-contexts/BusinesModeContext';
import { AuthProvider, useAuth } from '../global-contexts/AuthContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// nativewind v4 no longer requires manual output configuration

function ThemedLayout() {
  const { ThemedStatusBar, screenOptions } = useThemedNavigation();
  const { isAuthenticated, user } = useAuth();

  console.log('ThemedLayout - isAuthenticated:', isAuthenticated);
  console.log('ThemedLayout - user role:', user?.role);
  console.log('ThemedLayout - user data:', user);

  return (
    <>
      <ThemedStatusBar />
      <Stack screenOptions={screenOptions}>
        {isAuthenticated ? (
          <>
            {/* Business Layout */}
            <Stack.Screen 
              name="(business-drawer)" 
              options={{ headerShown: false }}
            />
            {/* Creator Layout */}
            <Stack.Screen 
              name="(creator-drawer)" 
              options={{ headerShown: false }}
            />
          </>
        ) : (
          <>
            <Stack.Screen name="screens/welcome" options={{ headerShown: false }} />
            <Stack.Screen name="screens/login" options={{ headerShown: false }} />
            <Stack.Screen name="screens/signup" options={{ headerShown: false }} />
            <Stack.Screen name="screens/role-selection" options={{ headerShown: false }} />
            <Stack.Screen name="screens/onboarding-start" options={{ headerShown: false }} />
            <Stack.Screen name="screens/onboarding-business" options={{ headerShown: false }} />
            <Stack.Screen name="screens/onboarding" options={{ headerShown: false }} />
          </>
        )}
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView
      className={`bg-light-primary dark:bg-dark-primary ${Platform.OS === 'ios' ? 'pb-0' : ''}`}
      style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <BusinessModeProvider>
            <ThemeProvider>
              <ThemedLayout />
            </ThemeProvider>
          </BusinessModeProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
