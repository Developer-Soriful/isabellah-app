import { useThemeColors } from 'app/contexts/ThemeColors';
import { TabButton } from 'components/TabButton';
import { Tabs, TabList, TabTrigger, TabSlot } from 'expo-router/ui';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CreatorTabsLayout() {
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
        
        {/* Business functionality for creators */}
        <TabTrigger
          name="dashboard"
          href="/(creator-drawer)/(creator-tabs)/dashboard"
          asChild>
          <TabButton labelAnimated={true} icon="LayoutGrid">
            Översikt
          </TabButton>
        </TabTrigger>

        <TabTrigger
          name="provider-orders"
          href="/(creator-drawer)/(creator-tabs)/provider-orders"
          asChild>
          <TabButton labelAnimated={true} icon="FileText">
            Ordrar
          </TabButton>
        </TabTrigger>

        <TabTrigger
          name="analytics"
          href="/(creator-drawer)/(creator-tabs)/analytics"
          asChild>
          <TabButton labelAnimated={true} icon="PieChart">
            Analys
          </TabButton>
        </TabTrigger>

        <TabTrigger
          name="chat"
          href="/(creator-drawer)/(creator-tabs)/chat"
          asChild>
          <TabButton labelAnimated={true} icon="MessageSquare" hasBadge>
            Meddelanden
          </TabButton>
        </TabTrigger>

        {/* Profile tab - always visible */}
        <TabTrigger name="profile" href="/(creator-drawer)/(creator-tabs)/profile" asChild>
          <TabButton avatar={require('@/assets/img/thomino.jpg')} />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}
