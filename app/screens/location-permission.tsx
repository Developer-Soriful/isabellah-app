import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import ThemedText from '@/components/ThemedText';
import { Button } from '@/components/Button';
import Icon from '@/components/Icon';
import { useAuth } from '@/contexts/global/AuthContext';

export default function LocationPermissionScreen() {
  const { user } = useAuth();
  console.log(user?.role);

  const handleAllowLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status === 'granted') {
      console.log('location permission granted!');
    }

    if (user?.role === 'business') {
      router.push('/(business-drawer)/(business-tabs)');
    } else if (user?.role === 'creator') {
      router.push('/(creator-drawer)/(creator-tabs)/dashboard');
    }
  };

  const handleSkip = () => {
    if (user?.role === 'business') {
      router.push('/(business-drawer)/(business-tabs)');
    } else if (user?.role === 'creator') {
      router.push('/(creator-drawer)/(creator-tabs)/dashboard');
    }
  };

  return (
    <View className="flex-1 bg-light-primary p-6 dark:bg-dark-primary">
      <View className="flex-1 items-center justify-center">
        <Icon name="MapPinned" size={80} strokeWidth={0.7} />
        <ThemedText className="mb-4 mt-8 text-center text-3xl font-bold">
          Enable Location
        </ThemedText>
        <ThemedText className="mb-12 text-center text-light-subtext dark:text-dark-subtext">
          Allow access to your location to find nearby properties and get accurate recommendations
        </ThemedText>
      </View>

      <View className="gap-4">
        <Button title="Allow Location Access" onPress={handleAllowLocation} size="large" />
        <Button title="Skip for Now" onPress={handleSkip} variant="ghost" size="large" />
      </View>
    </View>
  );
}
