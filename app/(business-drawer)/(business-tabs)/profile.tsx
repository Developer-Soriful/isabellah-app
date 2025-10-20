import { View, ImageBackground, Text, TouchableOpacity } from 'react-native';
import Header, { HeaderIcon } from '@/components/Header';
import ThemedText from '@/components/ThemedText';
import { useBusinessMode } from '@/contexts/global/BusinesModeContext';
import Avatar from '@/components/Avatar';
import ListLink from '@/components/ListLink';
import AnimatedView from '@/components/AnimatedView';
import ThemedScroller from '@/components/ThemeScroller';
import Section from '@/components/layout/Section';
import Card from '@/components/Card';
import { Link } from 'expo-router';
import React from 'react';
import { useAuth } from '@/contexts/global/AuthContext';

export default function ProfileScreen() {
  const { user } = useAuth();
  return (
    <View className="flex-1 bg-light-primary dark:bg-dark-primary">
      <Header
      //  rightComponents={[<HeaderIcon icon="Settings" href="/screens/settings" />]}
      />

      <View className="flex-1 bg-light-primary dark:bg-dark-primary">
        <ThemedScroller>
          {/* Profile Header Card */}
          <Section padding="none" className="px-4">
            <View className="overflow-hidden rounded-xl bg-light-secondary shadow-md shadow-black/10 dark:bg-dark-secondary">
              {/* Cover Photo */}
              <View className="relative h-40 w-full">
                <ImageBackground
                  source={
                    user?.coverImage
                      ? { uri: user.coverImage }
                      : require('@/assets/img/banner-2.jpg')
                  }
                  className="h-full w-full"
                  resizeMode="cover">
                  <View className="absolute inset-0 bg-black/20" />
                </ImageBackground>
              </View>

              {/* Profile Info */}
              <View className="relative -mt-20 items-center px-6 pb-6">
                <AnimatedView className="relative" animation="scaleIn" duration={1000}>
                  <Avatar
                    src={
                      user?.profileImage
                        ? { uri: user.profileImage }
                        : require('@/assets/img/thomino.jpg')
                    }
                    size="xxl"
                  />
                </AnimatedView>

                {/* Business Badge */}
                <View className="mt-3 rounded-full border border-blue-400 bg-blue-600 px-4 py-2 shadow-lg">
                  <ThemedText className="text-sm font-bold text-white">🏢 Business</ThemedText>
                </View>

                <View className="mt-4 items-center">
                  <ThemedText className="text-center text-2xl font-bold">
                    {user?.businessName ||
                      `${user?.firstName || 'Namn'} ${user?.lastName || 'Saknas'}`}
                  </ThemedText>

                  <View className="mt-2 flex flex-row items-center">
                    <ThemedText className="text-sm text-light-subtext dark:text-dark-subtext">
                      {user?.email || 'email@example.com'}
                    </ThemedText>
                  </View>
                </View>
              </View>
            </View>
          </Section>

          {/* Profile Menu */}
          <Section title="Meny" titleSize="lg" padding="md" className="px-4">
            <View className="space-y-1 rounded-2xl bg-light-secondary/30 p-2 dark:bg-dark-secondary/30">
              <ListLink
                showChevron
                title="Ändra profil"
                description="Profilbild, email, lösenord"
                icon="Edit2"
                href="/screens/edit-profile"
              />
              {/* <ListLink
                showChevron
                title="Mina samarbeten"
                description="Se alla mina samarbeten"
                icon="Calendar"
                href="/(business-drawer)/(business-tabs)/orders"
              /> */}
              <ListLink
                showChevron
                title="Betalningar"
                description="Hantera dina betalningar"
                icon="CreditCard"
                href="/screens/profile/payments"
              />
              <ListLink
                title="Hjälp"
                description="Kontakta support"
                icon="HelpCircle"
                href="/screens/help"
              />
              <ListLink
                showChevron
                title="Logga ut"
                description="Logga ut från ditt konto"
                icon="LogOut"
                href="/screens/logout"
              />
            </View>
          </Section>
        </ThemedScroller>
      </View>
    </View>
  );
}
