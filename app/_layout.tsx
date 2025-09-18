import './global.css';
import React from 'react';
import { Stack } from 'expo-router';
import { ThemeProvider } from './contexts/ThemeContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import useThemedNavigation from './hooks/useThemedNavigation';
import { Platform } from 'react-native';
import { BusinessModeProvider } from '../global-contexts/BusinesModeContext';
import { AuthProvider } from '../global-contexts/AuthContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// nativewind v4 no longer requires manual output configuration

function ThemedLayout() {
  const { ThemedStatusBar, screenOptions } = useThemedNavigation();

  return (
    <>
      <ThemedStatusBar />
        <Stack screenOptions={screenOptions}>
          <Stack.Screen
            name="(drawer)"
            options={{ headerShown: false }}
          />

        </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView className={`bg-light-primary dark:bg-dark-primary ${Platform.OS === 'ios' ? 'pb-0 ' : ''}`} style={{ flex: 1 }}>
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
