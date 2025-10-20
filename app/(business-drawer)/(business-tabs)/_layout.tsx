import { useThemeColors } from 'contexts/ThemeColors';
import { TabButton } from 'components/TabButton';
import { Tabs, TabList, TabTrigger, TabSlot } from 'expo-router/ui';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function BusinessTabsLayout() {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();

  return (
    <Tabs>
      <TabSlot />
      <TabList
        style={{
          backgroundColor: colors.bg,
          borderTopColor: colors.secondary,
          borderTopWidth: 1,
          paddingBottom: insets.bottom,
        }}>
        {/* Creator functionality for business users */}
        <TabTrigger name="index" href="/(business-drawer)/(business-tabs)" asChild>
          <TabButton labelAnimated={true} icon="Home">
            Hem
          </TabButton>
        </TabTrigger>

        <TabTrigger name="orders" href="/(business-drawer)/(business-tabs)/orders" asChild>
          <TabButton labelAnimated={true} icon="Package">
            Samarbeten
          </TabButton>
        </TabTrigger>

        <TabTrigger name="search" href="/(business-drawer)/(business-tabs)/search" asChild>
          <TabButton labelAnimated={true} icon="Search">
            Sök
          </TabButton>
        </TabTrigger>

        {/* <TabTrigger
          name="bookmarks"
          href="/(business-drawer)/(business-tabs)/bookmarks"
          asChild>
          <TabButton labelAnimated={true} icon="Bookmark">
            Favoriter
          </TabButton>
        </TabTrigger> */}
        <TabTrigger name="chat" href="/(business-drawer)/(business-tabs)/chat" asChild>
          <TabButton labelAnimated={true} icon="MessageSquare" hasBadge>
            Meddelanden
          </TabButton>
        </TabTrigger>

        {/* Profile tab - always visible */}
        <TabTrigger name="profile" href="/(business-drawer)/(business-tabs)/profile" asChild>
          <TabButton avatar={require('@/assets/img/thomino.jpg')} />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}
