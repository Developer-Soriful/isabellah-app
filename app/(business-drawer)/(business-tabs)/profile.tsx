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
import Ionicons from '@expo/vector-icons/Ionicons';

export default function ProfileScreen() {
  const { user } = useAuth();
  return (
    <View className="flex-1 bg-light-primary dark:bg-dark-primary">
      <Header
        leftComponent={[
          <ThemedText key="title" className="mb-8 mt-4 font-outfit-bold text-2xl">
            Multia<Text className="text-highlight">.</Text>
          </ThemedText>,
        ]}
        //  rightComponents={[<HeaderIcon icon="Settings" href="/screens/settings" />]}
      />

      <View className="flex-1 bg-light-primary dark:bg-dark-primary">
        <ThemedScroller>
          {/* Profile Header Card */}
          <Section padding="none" className="px-4">
            {/* Profile Info */}
            <View className="flex-row-reverse items-center justify-between">
              {/* profile image */}
              <AnimatedView className="relative" animation="scaleIn" duration={1000}>
                <Avatar
                  src={
                    user?.profileImage
                      ? { uri: user.profileImage }
                      : require('@/assets/img/user-2.jpg')
                  }
                  size="xxl"
                />
              </AnimatedView>

              {/* username and email */}
              <View>
                <View className="flex-row items-center gap-2">
                  <ThemedText className="text-3xl font-bold">
                    {user?.businessName || `${user?.firstName || 'Md'} ${user?.lastName || 'Anik'}`}
                  </ThemedText>
                  <ThemedText className="border-hairline rounded-md px-2 text-sm font-bold">
                    Business
                  </ThemedText>
                </View>

                <ThemedText className="text-md my-1.5 text-light-subtext dark:text-dark-subtext">
                  {user?.email || 'amdanikzz@gmail.com'}
                </ThemedText>

                <View className="mt-1 flex-row gap-2">
                  <View className="border-hairline flex-row items-center gap-1 rounded-sm px-1.5 py-1">
                    <Ionicons name="logo-tiktok" size={14} color="black" />
                    <ThemedText className="text-sm font-semibold text-light-subtext dark:text-dark-subtext">
                      Tiktok
                    </ThemedText>
                  </View>

                  <View className="border-hairline flex-row items-center gap-1 rounded-sm px-1.5 py-1">
                    <Ionicons name="logo-instagram" size={14} color="black" />
                    <ThemedText className="text-sm font-semibold text-light-subtext dark:text-dark-subtext">
                      Instagram
                    </ThemedText>
                  </View>
                </View>
              </View>
            </View>

            <ThemedText className="mt-4 text-sm text-light-subtext dark:text-dark-subtext">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque, sequi. Sapiente
              quidem nobis, amet nemo earum voluptatem beatae voluptatum? Lorem ipsum dolor sit.
            </ThemedText>
          </Section>

          {/* Profile Menu */}
          <Section title="Meny" titleSize="xl" padding="xl" className="px-4">
            <View>
              <ListLink
                className="px-2"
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
                className="px-2"
                showChevron
                title="Betalningar"
                description="Hantera dina betalningar"
                icon="CreditCard"
                href="/screens/profile/payments"
              />
              <ListLink
                className="px-2"
                title="Hjälp"
                description="Kontakta support"
                icon="HelpCircle"
                href="/screens/help"
              />
              <ListLink
                className="px-2"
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
