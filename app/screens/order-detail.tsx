import React, { useMemo } from 'react';
import { View, ScrollView, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import Header from '@/components/Header';
import ThemedText from '@/components/ThemedText';
import AnimatedView from '@/components/AnimatedView';
import Icon from '@/components/Icon';
import { Button } from '@/components/Button';
import Divider from '@/components/layout/Divider';
import Section from '@/components/layout/Section';
import Avatar from '@/components/Avatar';
import ShowRating from '@/components/ShowRating';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Order status types
type OrderStatus = 'pending' | 'completed' | 'canceled';

// Service provider interface
interface ServiceProvider {
  id: string;
  name: string;
  avatar: string;
  rating: number;
}

// Simplified order service interface
interface OrderService {
  id: string;
  name: string;
  image: any;
  price: string;
  description: string;
  category: string;
}

// Order data structure
interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: OrderStatus;
  service: OrderService;
  provider: ServiceProvider;
  subtotal: string;
  serviceFee: string;
  discount?: string;
  tax: string;
  total: string;
  deliveryDate: string;
  paymentMethod: {
    type: 'credit_card' | 'paypal' | 'apple_pay';
    details: string;
  };
  timeline: {
    ordered: string;
    accepted?: string;
    inProgress?: string;
    completed?: string;
    canceled?: string;
  };
}

// Sample orders data
const ordersData: Order[] = [
  {
    id: '1',
    orderNumber: '#SRV-12345',
    date: 'May 12, 2025',
    status: 'pending',
    service: {
      id: 'serv1',
      name: 'Custom Logo Design Package',
      image: require('@/assets/img/service-2.jpg'),
      price: '$999.00',
      description:
        'Professional logo design with unlimited revisions, source files included, and commercial usage rights.',
      category: 'Design',
    },
    provider: {
      id: 'prov1',
      name: 'Alex Thompson',
      avatar: require('@/assets/img/user-3.jpg'),
      rating: 4.8,
    },
    subtotal: '$8.00',
    serviceFee: '$2.00',
    tax: '$8.90',
    total: '$1018.90',
    deliveryDate: 'May 22, 2023',
    paymentMethod: {
      type: 'credit_card',
      details: 'Visa •••• 1234',
    },
    timeline: {
      ordered: 'May 12, 2025 09:15 AM',
      accepted: 'May 12, 2025 11:30 AM',
      inProgress: 'May 13, 2025 10:45 AM',
    },
  },
  {
    id: '2',
    orderNumber: '#SRV-12346',
    date: 'Apr 28, 2025',
    status: 'completed',
    service: {
      id: 'serv2',
      name: 'Website Development',
      image: require('@/assets/img/service-1.jpg'),
      price: '$250.00',
      description:
        'Professional website design and development, mobile responsive, with SEO optimization included.',
      category: 'Development',
    },
    provider: {
      id: 'prov2',
      name: 'Sarah Miller',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      rating: 4.9,
    },
    subtotal: '$250.00',
    serviceFee: '$15.00',
    tax: '$26.50',
    total: '$291.50',
    deliveryDate: 'May 15, 2023',
    paymentMethod: {
      type: 'paypal',
      details: 'john.doe@example.com',
    },
    timeline: {
      ordered: 'Apr 28, 2023 14:22 PM',
      accepted: 'Apr 28, 2023 16:35 PM',
      inProgress: 'Apr 30, 2023 09:20 AM',
      completed: 'May 15, 2023 10:30 AM',
    },
  },
  {
    id: '3',
    orderNumber: '#SRV-12347',
    date: 'May 5, 2025',
    status: 'canceled',
    service: {
      id: 'serv3',
      name: 'Social Media Graphics Package',
      image: require('@/assets/img/service-3.jpg'),
      price: '$65.00',
      description:
        '10 custom social media graphics for multiple platforms, including Instagram, Facebook, and Twitter.',
      category: 'Design',
    },
    provider: {
      id: 'prov3',
      name: 'Michael Chen',
      avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
      rating: 4.7,
    },
    subtotal: '$65.00',
    serviceFee: '$3.50',
    tax: '$6.85',
    total: '$75.35',
    deliveryDate: 'May 15, 2023',
    paymentMethod: {
      type: 'credit_card',
      details: 'Mastercard •••• 5678',
    },
    timeline: {
      ordered: 'May 5, 2023 16:43 PM',
      accepted: 'May 6, 2023 08:15 AM',
      canceled: 'May 7, 2023 11:20 AM',
    },
  },
];

// Get status color and icon
const getStatusDetails = (status: OrderStatus) => {
  switch (status) {
    case 'pending':
      return {
        color: 'text-white',
        bgColor: 'bg-yellow-500',
        label: 'Pågående',
      };
    case 'completed':
      return {
        color: 'text-white',
        bgColor: 'bg-green-500',
        label: 'Slutförd',
      };
    case 'canceled':
      return {
        color: 'text-white',
        bgColor: 'bg-red-500',
        label: 'Avbruten',
      };
    default:
      return {
        color: 'text-white',
        bgColor: 'bg-gray-500',
        label: 'Okänd',
      };
  }
};

export default function OrderDetailScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  // Find the order by id
  const order = useMemo(() => {
    return ordersData.find((order) => order.id === id);
  }, [id]);

  if (!order) {
    return (
      <View className="flex-1 bg-light-primary dark:bg-dark-primary">
        <Header title="Orderdetaljer" showBackButton />
        <View className="flex-1 items-center justify-center px-6">
          <Icon
            name="FileX"
            size={64}
            className="mb-4 text-light-secondary dark:text-dark-secondary"
          />
          <ThemedText className="mb-2 text-xl font-bold">Order hittades inte</ThemedText>
          <ThemedText className="text-center text-light-subtext dark:text-dark-subtext">
            Den tjänstorder du söker finns inte eller har raderats.
          </ThemedText>
        </View>
      </View>
    );
  }

  const statusDetails = getStatusDetails(order.status);

  return (
    <View className="flex-1 bg-light-primary dark:bg-dark-primary">
      <Header showBackButton title="Orderdetaljer" />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 80 }}>
        <AnimatedView animation="fadeIn" duration={400} delay={100}>
          {/* Order header */}
          <View className="px-global pb-6 pt-4">
            <View className="mb-2 flex-row items-center justify-between">
              <View>
                <ThemedText className="text-base">{order.orderNumber}</ThemedText>
                <ThemedText className="text-xl font-bold">{order.date}</ThemedText>
              </View>
              <View
                className={`flex-row items-center rounded-full px-3 py-1 ${statusDetails.bgColor}`}>
                <ThemedText className={`text-sm font-medium ${statusDetails.color}`}>
                  {statusDetails.label}
                </ThemedText>
              </View>
            </View>
          </View>

          <Divider className="h-1 bg-light-secondary dark:bg-dark-darker" />

          {/* Service Provider */}
          <Section title="Leverantör" titleSize="lg" className="px-global pt-4">
            <View className="mb-6 mt-4 flex-row items-center">
              <View className="mr-3">
                <Avatar src={order.provider.avatar} size="lg" link={`/screens/user-profile`} />
              </View>
              <View className="flex-1">
                <ThemedText className="text-lg font-semibold">{order.provider.name}</ThemedText>
                <ShowRating rating={order.provider.rating} size="sm" />
              </View>
            </View>
          </Section>

          <Divider className="mt-4 h-1 bg-light-secondary dark:bg-dark-darker" />

          {/* Service details */}
          <Section title="Tjänstedetaljer" titleSize="lg" className="px-global pt-4">
            <View className="py-3">
              <Image
                source={order.service.image}
                className="mb-3 h-48 w-full rounded-lg"
                resizeMode="cover"
              />
              <ThemedText className="text-base font-semibold">{order.service.name}</ThemedText>
              <ThemedText className="mt-1 text-sm text-light-subtext dark:text-dark-subtext">
                Kategori: {order.service.category}
              </ThemedText>
              <ThemedText className="mt-3 text-sm">{order.service.description}</ThemedText>
              <View className="mt-3 flex-row items-center justify-between">
                <ThemedText className="text-sm text-light-subtext dark:text-dark-subtext">
                  Förväntad leverans: {order.deliveryDate}
                </ThemedText>
                <ThemedText className="font-bold">{order.service.price}</ThemedText>
              </View>
            </View>
          </Section>

          <Divider className="mt-4 h-1 bg-light-secondary dark:bg-dark-darker" />

          {/* Order summary */}
          <Section title="Ordersammanfattning" titleSize="lg" className="px-global pt-4">
            <View className="mt-2 space-y-2">
              <View className="flex-row justify-between">
                <ThemedText className="text-light-subtext dark:text-dark-subtext">
                  Delsumma
                </ThemedText>
                <ThemedText>{order.subtotal}</ThemedText>
              </View>

              <View className="flex-row justify-between">
                <ThemedText className="text-light-subtext dark:text-dark-subtext">
                  Serviceavgift
                </ThemedText>
                <ThemedText>{order.serviceFee}</ThemedText>
              </View>

              {order.discount && (
                <View className="flex-row justify-between">
                  <ThemedText className="text-light-subtext dark:text-dark-subtext">
                    Rabatt
                  </ThemedText>
                  <ThemedText className="text-green-500">{order.discount}</ThemedText>
                </View>
              )}

              <View className="flex-row justify-between">
                <ThemedText className="text-light-subtext dark:text-dark-subtext">Skatt</ThemedText>
                <ThemedText>{order.tax}</ThemedText>
              </View>

              <Divider className="my-2" />

              <View className="flex-row justify-between">
                <ThemedText className="text-base font-bold">Totalt</ThemedText>
                <ThemedText className="text-base font-bold">{order.total}</ThemedText>
              </View>
            </View>
          </Section>

          <Divider className="mt-4 h-1 bg-light-secondary dark:bg-dark-darker" />

          {/* Payment method */}
          <Section title="Betalningsmetod" titleSize="lg" className="px-global pt-4">
            <View className="mt-2 flex-row items-center">
              <Icon
                name={
                  order.paymentMethod.type === 'credit_card'
                    ? 'CreditCard'
                    : order.paymentMethod.type === 'paypal'
                      ? 'CreditCard'
                      : 'CreditCard'
                }
                size={20}
                className="mr-2"
              />
              <ThemedText>{order.paymentMethod.details}</ThemedText>
            </View>
          </Section>

          <Divider className="mt-4 h-1 bg-light-secondary dark:bg-dark-darker" />

          {/* Order timeline */}
          <Section title="Orderhistorik" titleSize="lg" className="px-global pb-4 pt-4">
            <View className="mt-6">
              {/* Ordered */}
              <View className="mb-1 flex-row">
                <View className="mr-3 items-center">
                  <View className="bg-light-nude-pink h-8 w-8 items-center justify-center rounded-full">
                    <Icon name="ClipboardCheck" size={16} color="white" />
                  </View>
                  {(order.timeline.accepted ||
                    order.timeline.inProgress ||
                    order.timeline.completed ||
                    order.timeline.canceled) && (
                    <View className="mt-1 h-12 w-px bg-light-subtext dark:bg-dark-subtext" />
                  )}
                </View>
                <View>
                  <ThemedText className="font-semibold">Order lagd</ThemedText>
                  <ThemedText className="mt-1 text-sm text-light-subtext dark:text-dark-subtext">
                    {order.timeline.ordered}
                  </ThemedText>
                </View>
              </View>

              {/* Accepted */}
              {order.timeline.accepted && (
                <View className="mb-1 flex-row">
                  <View className="mr-3 items-center">
                    <View className="bg-soft-lavender h-8 w-8 items-center justify-center rounded-full">
                      <Icon name="Check" size={16} color="white" />
                    </View>
                    {(order.timeline.inProgress || order.timeline.completed) && (
                      <View className="mt-1 h-12 w-px bg-light-subtext dark:bg-dark-subtext" />
                    )}
                  </View>
                  <View>
                    <ThemedText className="font-semibold">Order accepterad</ThemedText>
                    <ThemedText className="mt-1 text-sm text-light-subtext dark:text-dark-subtext">
                      {order.timeline.accepted}
                    </ThemedText>
                  </View>
                </View>
              )}

              {/* In Progress */}
              {order.timeline.inProgress && (
                <View className="mb-1 flex-row">
                  <View className="mr-3 items-center">
                    <View className="bg-soft-lavender h-8 w-8 items-center justify-center rounded-full">
                      <Icon name="Clock" size={16} color="white" />
                    </View>
                    {order.timeline.completed && (
                      <View className="mt-1 h-12 w-px bg-light-subtext dark:bg-dark-subtext" />
                    )}
                  </View>
                  <View>
                    <ThemedText className="font-semibold">Pågående</ThemedText>
                    <ThemedText className="mt-1 text-sm text-light-subtext dark:text-dark-subtext">
                      {order.timeline.inProgress}
                    </ThemedText>
                  </View>
                </View>
              )}

              {/* Completed */}
              {order.timeline.completed && (
                <View className="flex-row">
                  <View className="mr-3 items-center">
                    <View className="bg-light-nude-pink h-8 w-8 items-center justify-center rounded-full">
                      <Icon name="CheckCircle" size={16} color="white" />
                    </View>
                  </View>
                  <View>
                    <ThemedText className="font-semibold">Slutförd</ThemedText>
                    <ThemedText className="mt-1 text-sm text-light-subtext dark:text-dark-subtext">
                      {order.timeline.completed}
                    </ThemedText>
                  </View>
                </View>
              )}

              {/* Cancelled */}
              {order.timeline.canceled && (
                <View className="flex-row">
                  <View className="mr-3 items-center">
                    <View className="h-8 w-8 items-center justify-center rounded-full bg-red-500">
                      <Icon name="X" size={16} color="white" />
                    </View>
                  </View>
                  <View>
                    <ThemedText className="font-semibold">Order avbruten</ThemedText>
                    <ThemedText className="mt-1 text-sm text-light-subtext dark:text-dark-subtext">
                      {order.timeline.canceled}
                    </ThemedText>
                  </View>
                </View>
              )}
            </View>
          </Section>
        </AnimatedView>
      </ScrollView>

      {/* Actions */}
      {order.status !== 'canceled' && (
        <View
          className="border-t border-light-secondary px-global py-4 dark:border-dark-secondary"
          style={{ paddingBottom: insets.bottom }}>
          {order.status === 'pending' ? (
            <View className="flex-row space-x-3">
              <Button title="Avbryt order" variant="outline" className="flex-1" rounded="full" />
              <Button
                title="Kontakta leverantör"
                href={`/screens/chat/conversation?id=${order.provider.id}`}
                className="flex-1"
                rounded="full"
              />
            </View>
          ) : (
            <Button
              title="Lämna en recension"
              href="/screens/review"
              className="w-full"
              rounded="full"
            />
          )}
        </View>
      )}
    </View>
  );
}
