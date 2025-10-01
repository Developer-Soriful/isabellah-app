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
    const { isBusinessMode } = useBusinessMode();
    const { user } = useAuth();
    return (
        <View className="flex-1 bg-light-primary dark:bg-dark-primary">
            <Header rightComponents={[<HeaderIcon icon="Settings" href="/screens/settings" />]} />
            <View className='flex-1 bg-light-primary dark:bg-dark-primary'>

                <ThemedScroller>
                    {/* Profile Header Card */}
                    <Section padding="none" className="px-4">
                        <View className="bg-light-secondary dark:bg-dark-secondary rounded-xl overflow-hidden shadow-md shadow-black/10">
                            {/* Cover Photo */}
                            <View className="relative h-40 w-full">
                                <ImageBackground 
                                    source={user?.coverImage ? { uri: user.coverImage } : require('@/assets/img/banner-2.jpg')}
                                    className="h-full w-full"
                                    resizeMode="cover"
                                >
                                    <View className="absolute inset-0 bg-black/20" />
                                </ImageBackground>
                            </View>
                            
                            {/* Profile Info */}
                            <View className="relative -mt-20 items-center px-6 pb-6">
                                <AnimatedView className="relative" animation='scaleIn' duration={1000}>
                                    <Avatar 
                                        src={user?.profileImage ? { uri: user.profileImage } : require('@/assets/img/thomino.jpg')} 
                                        size="xxl" 
                                    />
                                </AnimatedView>
                                
                                {/* Business Badge */}
                                <View className="mt-3 bg-blue-600 px-4 py-2 rounded-full shadow-lg border border-blue-400">
                                    <ThemedText className="text-white text-sm font-bold">🏢 Business</ThemedText>
                                </View>
                                
                                <View className="mt-4 items-center">
                                    <ThemedText className="text-2xl font-bold text-center">
                                        {user?.businessName || `${user?.firstName || 'Namn'} ${user?.lastName || 'Saknas'}`}
                                    </ThemedText>
                                    
                                    <View className='flex flex-row items-center mt-2'>
                                        <ThemedText className='text-sm text-light-subtext dark:text-dark-subtext'>
                                            {user?.email || 'email@example.com'}
                                        </ThemedText>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </Section>
                    
                    {/* Profile Menu */}
                    <Section title="Meny" titleSize="lg" padding="md" className="px-4">
                        <View className="bg-light-secondary/30 dark:bg-dark-secondary/30 rounded-2xl p-2 space-y-1">
                            {isBusinessMode ? (
                                <>
                                    <ListLink showChevron title="Orders" description="View your orders" icon="Calendar" href="/(creator-drawer)/(creator-tabs)/provider-orders" />
                                    <ListLink showChevron title="Analytics" description="View your analytics" icon="ChartBar" href="/(creator-drawer)/(creator-tabs)/analytics" />
                                    <ListLink showChevron title="Customers" description="Manage your customers" icon="Users" href="/screens/admin/customers" />
                                    <ListLink showChevron title="Your services" description="Manage your services" icon="ShoppingBag" href="/screens/admin/services" />
                                    <ListLink showChevron title="View profile" description="View your profile" icon="User" href="/screens/user-profile" />
                                </>
                            ) : (
                                <>
                                    <ListLink showChevron title="Ändra profil" description="Profilbild, email, lösenord" icon="Edit2" href="/screens/edit-profile" />
                                    <ListLink showChevron title="Mina samarbeten" description="Se alla mina samarbeten" icon="Calendar" href="/(business-drawer)/(business-tabs)/orders" />
                                    <ListLink showChevron title="Betalningar" description="Hantera dina betalningar" icon="CreditCard" href="/screens/payments" />
                                </>
                            )}
                        </View>
                    </Section>

                </ThemedScroller>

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
