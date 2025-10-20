import { Link, router } from 'expo-router';
import { View, Text, Pressable, TouchableOpacity } from 'react-native';
import ThemedText from './ThemedText';
import Icon, { IconName } from './Icon';
import Avatar from './Avatar';
import { SearchPressable } from '@/app/(drawer)/(tabs)/index';
import ThemeToggle from '@/components/ThemeToggle';
import ThemedScroller from './ThemeScroller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CustomDrawerContent() {
  const insets = useSafeAreaInsets();
  return (
    <ThemedScroller
      className="flex-1 bg-white p-8 dark:bg-dark-primary"
      style={{ paddingTop: insets.top }}>
      <ThemedText className="mb-8 mt-4 font-outfit-bold text-2xl">
        Multia<Text className="text-highlight">.</Text>
      </ThemedText>
      <SearchPressable />

      <View className="mb-6 mt-10 flex-col border-b border-light-secondary pb-6 dark:border-dark-secondary">
        <NavItem href="/(drawer)/(tabs)/profile" icon="User" label="Profil" />
        {/* <NavItem href="/screens/onboarding-start" icon="Lightbulb" label="Kom igång" /> */}
        <NavItem href="/screens/welcome-new" icon="Package" label="Välkommen" />
        <NavItem href="/screens/notification-permission" icon="ShieldCheck" label="Behörigheter" />
        <NavItem href="/screens/profile/notifications" icon="Bell" label="Aviseringar" />
        {/* <NavItem href="/screens/chat/list" icon="MessageCircle" label="Chatt" /> */}
        {/* <NavItem href="/screens/login" icon="ArrowLeft" label="Logga ut" /> */}
      </View>
      <View className="flex-row items-center justify-between">
        <ThemedText className="text-sm text-light-subtext dark:text-dark-subtext">
          Version 1.0.0
        </ThemedText>
        {/* <ThemeToggle /> */}
      </View>
    </ThemedScroller>
  );
}

type NavItemProps = {
  href: string;
  icon: IconName;
  label: string;
  className?: string;
  description?: string;
};

export const NavItem = ({ href, icon, label, description }: NavItemProps) => (
  <TouchableOpacity onPress={() => router.push(href)} className={`flex-row items-center py-3`}>
    <View className="h-10 w-10 flex-row items-center justify-center rounded-xl bg-light-secondary dark:bg-dark-secondary">
      <Icon name={icon} size={18} className="" />
    </View>
    <View className="ml-4 flex-1">
      {label && (
        <ThemedText className="text-lg font-bold text-gray-800 dark:text-gray-200">
          {label}
        </ThemedText>
      )}
      {description && <ThemedText className="text-xs opacity-50">{description}</ThemedText>}
    </View>
  </TouchableOpacity>
);
