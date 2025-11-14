// screens/onboarding-success.js
import React, { useState } from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Header from '@/components/Header';
import ThemedText from '@/components/ThemedText';
import { Button } from '@/components/Button';
import Icon from '@/components/Icon';

export default function OnboardingSuccessScreen() {
    const { companyName } = useLocalSearchParams();

    const goNext = () => router.replace('/screens/notification-permission');

    return (
        <>
            <Header showBackButton={false} />

            <View className="flex-1 bg-light-background justify-center items-center px-6">

                <View className="items-center w-full">

                    {/* Success Icon */}
                    <View className="w-28 h-28 rounded-full bg-green-500 items-center justify-center mb-10 shadow-xl shadow-green-500/40">
                        <Icon name="Check" size={54} className="text-white" />
                    </View>

                    {/* Main Title */}
                    <ThemedText className="text-4xl font-extrabold text-center text-light-text mb-4">
                        Välkommen! 🎉
                    </ThemedText>

                    {/* Subtitle */}
                    <ThemedText className="text-lg text-center text-light-subtext mb-3 leading-7">
                        {companyName
                            ? `${companyName} är nu redo att börja!`
                            : 'Ditt företag är nu redo att börja!'
                        }
                    </ThemedText>

                    {/* Info */}
                    <ThemedText className="text-base text-center text-light-subtext mb-10 leading-6">
                        Du kan nu börja samarbeta med kreatörer och nå dina mål.
                    </ThemedText>

                    {/* Buttons */}
                    <View className="w-full gap-4">
                        <Button
                            title="Gå till Dashboard"
                            onPress={goNext}
                            size="lg"
                            variant="primary"
                            className="w-full h-[45px]"
                        />
                    </View>

                </View>
            </View>
        </>
    );
}


