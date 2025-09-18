import { useThemeColors } from 'app/contexts/ThemeColors';
import { TabButton } from 'components/TabButton';
import { Tabs, TabList, TabTrigger, TabSlot } from 'expo-router/ui';
import React from 'react';
import { useBusinessMode } from '@/global-contexts/BusinesModeContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Layout() {
  const colors = useThemeColors();
  const { isBusinessMode } = useBusinessMode();
  const insets = useSafeAreaInsets();
  return (

   
        <Tabs
        
        >
          <TabSlot />
          <TabList
            style={{
              //height: 80,
              backgroundColor: colors.bg,
              borderTopColor: colors.secondary,
              borderTopWidth: 1,
              // paddingTop: insets.top,
              paddingBottom: insets.bottom,
            }}
          >
            {/* Business mode tabs */}
            <TabTrigger 
              name="dashboard" 
              href="/(drawer)/(tabs)/dashboard" 
              asChild
              style={{ display: isBusinessMode ? 'flex' : 'none' }}
            >
              <TabButton labelAnimated={true} icon="LayoutGrid">Översikt</TabButton>
            </TabTrigger>
            
            <TabTrigger 
              name="provider-orders" 
              href="/(drawer)/(tabs)/provider-orders" 
              asChild
              style={{ display: isBusinessMode ? 'flex' : 'none' }}
            >
              <TabButton labelAnimated={true} icon="FileText">Ordrar</TabButton>
            </TabTrigger>
            
            <TabTrigger 
              name="analytics" 
              href="/(drawer)/(tabs)/analytics" 
              asChild
              style={{ display: isBusinessMode ? 'flex' : 'none' }}
            >
              <TabButton labelAnimated={true} icon="PieChart">Analys</TabButton>
            </TabTrigger>
            
            <TabTrigger 
              name="chat" 
              href="/(drawer)/(tabs)/chat" 
              asChild
              style={{ display: isBusinessMode ? 'flex' : 'none' }}
            >
              <TabButton labelAnimated={true} icon="MessageSquare" hasBadge>Meddelanden</TabButton>
            </TabTrigger>

            {/* Consumer mode tabs */}
            <TabTrigger 
              name="index" 
              href="/(drawer)/(tabs)" 
              asChild
              style={{ display: isBusinessMode ? 'none' : 'flex' }}
            >
              <TabButton labelAnimated={true} icon="Home">Hem</TabButton>
            </TabTrigger>
            
            <TabTrigger 
              name="orders" 
              href="/(drawer)/(tabs)/orders" 
              asChild
              style={{ display: isBusinessMode ? 'none' : 'flex' }}
            >
              <TabButton labelAnimated={true} icon="Package">Samarbeten</TabButton>
            </TabTrigger>
            
            <TabTrigger 
              name="search" 
              href="/(drawer)/(tabs)/search" 
              asChild
              style={{ display: isBusinessMode ? 'none' : 'flex' }}
            >
              <TabButton labelAnimated={true} icon="Search">Sök</TabButton>
            </TabTrigger>
            
            <TabTrigger 
              name="bookmarks" 
              href="/(drawer)/(tabs)/bookmarks" 
              asChild
              style={{ display: isBusinessMode ? 'none' : 'flex' }}
            >
              <TabButton labelAnimated={true} icon="Bookmark">Favoriter</TabButton>
            </TabTrigger>

            {/* Profile tab - always visible */}
            <TabTrigger name="profile" href="/(drawer)/(tabs)/profile" asChild>
              <TabButton avatar={require('@/assets/img/thomino.jpg')} />
            </TabTrigger>
          </TabList>
        </Tabs>

  );
}
