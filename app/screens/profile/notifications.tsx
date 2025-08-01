import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '@/components/Header';
import ThemedText from '@/components/ThemedText';
import Switch from '@/components/forms/Switch';
import { Button } from '@/components/Button';
import ThemedScroller from '@/components/ThemeScroller';
import Section from '@/components/layout/Section';
const NotificationsScreen = () => {
  const navigation = useNavigation();
  
  const [notifications, setNotifications] = useState({
    pushEnabled: true,
    orderUpdates: true,
    promotions: true,
    newArrivals: true,
    backInStock: true,
    priceDrops: true,
    deliveryUpdates: false,
    marketingEmails: false,
  });

  const handleToggle = (setting: keyof typeof notifications, value: boolean) => {
    setNotifications(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const saveSettings = () => {
    navigation.goBack();
  };

  return (
    <View className="flex-1 bg-light-bg dark:bg-dark-bg">
        <Header showBackButton 
        rightComponents={[
            <Button title="Save changes" onPress={saveSettings} />
        ]}
        />
      <ThemedScroller >
      <Section titleSize='3xl' className='mt-10 pb-10' title="Aviseringar" subtitle="Hantera hur du får aviseringar och uppdateringar" />  

        <View className="mb-8">
          <ThemedText className="text-lg font-bold mb-4">Push-aviseringar</ThemedText>
          
          
            <Switch 
              label="Beställningsuppdateringar"
              description="Få notiser om din beställningsstatus"
              value={notifications.orderUpdates}
              onChange={(value) => handleToggle('orderUpdates', value)}
              disabled={!notifications.pushEnabled}
              className="mb-4"
            />
            
            <Switch 
              label="Kampanjer"
              description="Erbjudanden, rabatter och specialerbjudanden"
              value={notifications.promotions}
              onChange={(value) => handleToggle('promotions', value)}
              disabled={!notifications.pushEnabled}
              className="mb-4"
            />
            
            {/*
            <Switch 
              label="Nya produkter"
              description="Var först med att få veta om nya produkter"
              value={notifications.newArrivals}
              onChange={(value) => handleToggle('newArrivals', value)}
              disabled={!notifications.pushEnabled}
              className="mb-4"
            />
            
            <Switch 
              label="Tillbaka i lager"
              description="När produkter du är intresserad av finns tillgängliga"
              value={notifications.backInStock}
              onChange={(value) => handleToggle('backInStock', value)}
              disabled={!notifications.pushEnabled}
              className="mb-4"
            />
            
            <Switch 
              label="Prisfall"
              description="Få notiser när produkter på din önskelista sjunker i pris"
              value={notifications.priceDrops}
              onChange={(value) => handleToggle('priceDrops', value)}
              disabled={!notifications.pushEnabled}
              className="mb-2"
            />
            */}
        </View>

        <View className="mt-8">
          <ThemedText className="text-lg font-bold mb-4">E-postaviseringar</ThemedText>
          
          {/*
          <Switch 
            label="Leveransuppdateringar"
            description="Spårningsinformation och leveransbekräftelser"
            value={notifications.deliveryUpdates}
            onChange={(value) => handleToggle('deliveryUpdates', value)}
            className="mb-4"
          />
          */}
          
          <Switch 
            label="Marknadsföringsmail"
            description="Nyhetsbrev, kampanjer och produktrekommendationer"
            value={notifications.marketingEmails}
            onChange={(value) => handleToggle('marketingEmails', value)}
            className="mb-2"
          />
        </View>
        
        
        
      </ThemedScroller>
    </View>
  );
};

export default NotificationsScreen;
