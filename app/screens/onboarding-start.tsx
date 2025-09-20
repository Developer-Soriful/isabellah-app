import React, { useState, useEffect } from 'react';
import { View, ScrollView, Image, Platform, Text } from 'react-native';
import ThemedText from '@/components/ThemedText';
import { Button } from '@/components/Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../global-contexts/AuthContext';
import { router } from 'expo-router';

export default function OnboardingStart() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();

  const handleStart = () => {
    try {
      // console.log("Användare:", user);
      // console.log("Användarroll är 'business':", user?.role === 'business');

      if (user?.role === 'business') {
        router.push('/screens/onboarding-business');
      } else {
        router.push('/screens/onboarding');
      }
    } catch (error) {
      console.error('❌ Navigationsfel:', error);
    }
  };

  return (
    <View className="flex h-full flex-1 justify-between bg-light-primary dark:bg-dark-primary">
      <View className="relative mb-44 w-full flex-1 flex-col items-start justify-center">
        <Image
          source={require('@/assets/img/onboarding.png')}
          style={{ objectFit: 'contain' }}
          className="w-screen"
        />
      </View>

      <View className="px-6 pb-6">
        <ThemedText className="mt-auto font-outfit-bold text-4xl">
          {user?.firstName ? `Välkommen, ${user.firstName}` : 'Välkommen'}
        </ThemedText>
        <ThemedText className="mt-2 text-base text-light-subtext dark:text-dark-subtext">
          Vi är glada att ha dig här! Nu sätter vi igång med att ställa in ditt konto i några snabba
          steg.
        </ThemedText>
      </View>
      <View className="px-6 pb-2" style={{ paddingBottom: insets.bottom }}>
        <Button
          size="large"
          className="bg-black"
          textClassName="text-white"
          rounded="full"
          title="Kom igång"
          onPress={handleStart}
        />
      </View>
    </View>
  );
}
