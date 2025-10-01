import { View, ImageBackground, Text, TouchableOpacity } from 'react-native';
import Header, { HeaderIcon } from '@/components/Header';
import ThemedText from '@/components/ThemedText';
import { useBusinessMode } from '@/contexts/global/BusinesModeContext';
import Avatar from '@/components/Avatar';
import ListLink from '@/components/ListLink';
import AnimatedView from '@/components/AnimatedView';
import ThemedScroller from '@/components/ThemeScroller';
import { Link } from 'expo-router';
import BusinessSwitch from '@/components/BusinessSwitch';
import React from 'react';
import { useAuth } from '@/contexts/global/AuthContext';


export default function ProfileScreen() {
    const { isBusinessMode } = useBusinessMode();
    const { user } = useAuth();
    return (
        <View className="flex-1 bg-light-primary dark:bg-dark-primary">
            <Header rightComponents={[<HeaderIcon icon="Settings" href="/screens/settings" />]} />
            <View className='flex-1 bg-light-primary dark:bg-dark-primary'>

                <ThemedScroller>

                    <View className="flex-col  items-center justify-center mb-10">
                        <AnimatedView className="" animation='scaleIn' duration={1000}>
                            <Avatar src={require('@/assets/img/thomino.jpg')} size="xxl" />
                        </AnimatedView>
                        <View className="flex-1 mt-4 items-center justify-center">
                            <ThemedText className="text-2xl font-bold">{user?.firstName} {user?.lastName}</ThemedText>
                            <View className='flex flex-row items-center'>
                                <ThemedText className='text-sm text-light-subtext dark:text-dark-subtext ml-2'>{user?.email}</ThemedText>
                            </View>
                        </View>

                    </View>
                    
                    {/* PROFILE FOR CREATOR AND PROFILE FOR BUSINESS */}
                    {isBusinessMode ? (
                        <>
                            <AnimatedView className='gap-1 px-4' animation='scaleIn'>
                                <ListLink showChevron title="Orders" description="View your orders" icon="Calendar" href="/(creator-drawer)/(creator-tabs)/provider-orders" />
                                <ListLink showChevron title="Analytics" description="View your analytics" icon="ChartBar" href="/(creator-drawer)/(creator-tabs)/analytics" />
                                <ListLink showChevron title="Customers" description="Manage your customers" icon="Users" href="/screens/admin/customers" />
                                <ListLink showChevron title="Your services" description="Manage your services" icon="ShoppingBag" href="/screens/admin/services" />
                                <ListLink showChevron title="View profile" description="View your profile" icon="User" href="/screens/user-profile" />
                            </AnimatedView>
                        </>
                        
                    ) :  (
                        <AnimatedView className='' animation='scaleIn'>
                            <BecomeProvider />
                            <View className='gap-1 px-4'>
                                <ListLink showChevron title="Ändra profil" description="Profilbild, email, lösenord" icon="Edit2" href="/screens/edit-profile" />
                                <ListLink showChevron title="Mina samarbeten" description="Se alla mina samarbeten" icon="Calendar" href="/(business-drawer)/(business-tabs)/orders" />
                                <ListLink showChevron title="?????" description="??????" icon="CreditCard" href="/screens/payments" />
                            </View>
                        </AnimatedView>
                    )}

                </ThemedScroller>
                <BusinessSwitch />

            </View>
        </View>
    );
}

export const BecomeProvider = () => {
    return (
        <View>
            <ImageBackground source={require('@/assets/img/banner-2.jpg')} className='w-full object-cover rounded-xl overflow-hidden mb-4'>
                <View className='w-full p-6 flex-row items-center justify-between'>
                    <View>
                        <Text className='text-xl text-white font-outfit-bold'>Skapa uppdrag</Text>
                        <Text className='text-sm text-white/90 mt-1'>Kommer snart</Text>
                    </View>
                    <Text className='text-white text-2xl ml-4'>🔒</Text>
                </View>
            </ImageBackground>
        </View>
    );
}
