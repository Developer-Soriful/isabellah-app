import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Pressable, Platform } from 'react-native';
import ThemedText from '@/components/ThemedText';
import ThemedScroller from '@/components/ThemeScroller';
import Section from '@/components/layout/Section';
import { Chip } from '@/components/Chip';
import { CardScroller } from '@/components/CardScroller';
import { Link } from 'expo-router';
import Avatar from '@/components/Avatar';
import { shadowPresets } from '@/utils/useShadow';
import AnimatedView from '@/components/AnimatedView';
import Header from '@/components/Header';

type OrderStatus = 'all' | 'pending' | 'completed' | 'canceled';

interface MarketplaceOrder {
    id: number;
    serviceName: string;
    providerName: string;
    providerAvatar: string;
    date: string;
    status: 'pending' | 'completed' | 'canceled';
    totalPaid: string;
    image: any;
}

const OrdersScreen = () => {
    const [selectedStatus, setSelectedStatus] = useState<OrderStatus>('all');

    const orders: MarketplaceOrder[] = [
        {
            id: 1,
            serviceName: 'Produktrecension',
            providerName: 'Alex Thompson',
            providerAvatar: require('@/assets/img/user-3.jpg'),
            date: 'Oct 15, 2023',
            status: 'completed',
            totalPaid: '$85.00',
            image: require('@/assets/img/service-2.jpg')
        },
        {
            id: 2,
            serviceName: 'Unboxing-video',
            providerName: 'Sarah Miller',
            providerAvatar: require('@/assets/img/user-2.jpg'),
            date: 'Nov 3, 2023',
            status: 'pending',
            totalPaid: '$250.00',
            image: require('@/assets/img/service-1.jpg')
        },
        {
            id: 3,
            serviceName: '1 video + 2 bilder',
            providerName: 'Michael Chen',
            providerAvatar: require('@/assets/img/user-1.jpg'),
            date: 'Sep 20, 2023',
            status: 'canceled',
            totalPaid: '$65.00',
            image: require('@/assets/img/service-3.jpg')
        },
        {
            id: 4,
            serviceName: 'Produktpresentation',
            providerName: 'Jamie Wilson',
            providerAvatar: require('@/assets/img/user-4.jpg'),
            date: 'Dec 5, 2023',
            status: 'completed',
            totalPaid: '$175.00',
            image: require('@/assets/img/service-4.jpg')
        },
        {
            id: 5,
            serviceName: 'Sociala medier-inlägg',
            providerName: 'Alex Thompson',
            providerAvatar: require('@/assets/img/thomino.jpg'),
            date: 'Jan 10, 2024',
            status: 'pending',
            totalPaid: '$95.00',
            image: require('@/assets/img/service-3.jpg')
        }
    ];

    const filteredOrders = selectedStatus === 'all'
        ? orders
        : orders.filter(order => order.status === selectedStatus);

    // Count orders by status
    const pendingCount = orders.filter(order => order.status === 'pending').length;
    const completedCount = orders.filter(order => order.status === 'completed').length;
    const canceledCount = orders.filter(order => order.status === 'canceled').length;

    return (
        <View className="flex-1 bg-light-primary dark:bg-dark-primary">
            <AnimatedView animation="scaleIn" className='flex-1'>
                <Header />
                <ThemedScroller>
                    <Section
                        titleSize='3xl'
                        className='my-16'
                        title="Samarbeten med kreatörer"
                        subtitle={`Totalt ${filteredOrders.length} ordrar`}
                    />

                    <CardScroller className='mb-4' space={5}>
                        <Chip
                            label="Alla"
                            isSelected={selectedStatus === 'all'}
                            onPress={() => setSelectedStatus('all')}
                        />
                        <Chip
                            label={`Pågående (${pendingCount})`}
                            isSelected={selectedStatus === 'pending'}
                            onPress={() => setSelectedStatus('pending')}
                        />
                        <Chip
                            label={`Slutförda (${completedCount})`}
                            isSelected={selectedStatus === 'completed'}
                            onPress={() => setSelectedStatus('completed')}
                        />
                        <Chip
                            label={`Avbrutna (${canceledCount})`}
                            isSelected={selectedStatus === 'canceled'}
                            onPress={() => setSelectedStatus('canceled')}
                        />
                    </CardScroller>

                    <View className="flex-row flex-wrap justify-between">
                        {filteredOrders.map((order) => (
                            <Link key={order.id} href={`/screens/order-detail?id=${order.id}`} asChild>
                                <Pressable
                                  style={{ ...shadowPresets.card }}
                                  className="w-full mb-4 rounded-xl bg-white dark:bg-dark-secondary p-4 border border-black/5 dark:border-white/10"
                                >
                                  <View className="flex-row items-center">
                                    {/* Profilbild */}
                                    <View className="rounded-full border-4 border-light-secondary dark:border-dark-secondary mr-4">
                                      <Avatar src={order.providerAvatar} size="md" />
                                    </View>

                                    {/* Textinformation */}
                                    <View className="flex-1">
                                      <ThemedText className="text-base font-semibold">{order.serviceName}</ThemedText>
                                      <ThemedText className="text-xs opacity-60">{order.providerName}</ThemedText>
                                    </View>

                                    {/* Status */}
                                    <View className={`px-2 py-1 rounded-md 
                                      ${order.status === 'completed' ? 'bg-green-500/90' : 
                                        order.status === 'pending' ? 'bg-yellow-500/90' : 
                                        'bg-red-500/90'}`}>
                                      <ThemedText className="text-xs text-white capitalize">
                                        {order.status === 'completed'
                                          ? 'Slutförd'
                                          : order.status === 'pending'
                                          ? 'Pågående'
                                          : 'Avbruten'}
                                      </ThemedText>
                                    </View>
                                  </View>

                                  {/* Under textdelen kan du lägga till totalpris och datum om du vill */}
                                  <View className="flex-row justify-between mt-4 px-2">
                                    {/* Ta bort eller behåll datum-raden om du vill */}
                                    <ThemedText className="text-xs text-gray-500">{order.date}</ThemedText>
                                    <ThemedText className="text-sm font-bold">{order.totalPaid}</ThemedText>
                                  </View>
                                </Pressable>
                            </Link>
                        ))}
                    </View>
                </ThemedScroller>
            </AnimatedView>
        </View>
    );
};

export default OrdersScreen;