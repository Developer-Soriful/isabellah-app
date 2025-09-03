import React, { useState, useEffect } from 'react';
import { View, ScrollView, Image, Platform } from 'react-native';
import ThemedText from '@/components/ThemedText';
import { Button } from '@/components/Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../contexts/AuthContext';

export default function OnboardingStart() {
    const insets = useSafeAreaInsets();
    const { user } = useAuth();
    
    
    return (
        <View className=" flex-1 flex justify-between h-full bg-light-primary dark:bg-dark-primary">
            <View className='w-full flex-col flex-1  mb-44 items-start justify-center relative'>
                <Image source={require('@/assets/img/onboarding.png')} style={{objectFit: 'contain'}} className='w-screen ' />
            </View>

            <View className='px-6 pb-6'>
                <ThemedText className='text-4xl font-outfit-bold mt-auto'>
                  {user?.firstName ? `Välkommen, ${user.firstName}` : 'Välkommen'}
                </ThemedText>
                <ThemedText className='text-base text-light-subtext dark:text-dark-subtext mt-2'>Vi är glada att ha dig här! Nu sätter vi igång med att ställa in ditt konto i några snabba steg.</ThemedText>
            </View>
            <View className='px-6 pb-2' style={{paddingBottom: insets.bottom}}>
                <Button size="large" className='bg-black' textClassName='text-white' rounded="full" title="Kom igång" href='/screens/onboarding' />
            </View>
        </View>
    );
} 