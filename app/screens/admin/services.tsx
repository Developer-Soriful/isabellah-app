import React, { useState, useEffect, useContext } from 'react';
import { View, Image, FlatList, TextInput, TouchableOpacity, Pressable } from 'react-native';
import { router } from 'expo-router';
import Icon from '@/components/Icon';
import Header from '@/components/Header';
import ThemedText from '@/components/ThemedText';
import AnimatedView from '@/components/AnimatedView';
import { Chip } from '@/components/Chip';
import Section from '@/components/layout/Section';
import FloatingButton from '@/components/FloatingButton';
// Removed Firestore imports; will use placeholder fetch instead.
import { useAuth } from '../../../contexts/global/AuthContext';

// Sample service data using existing images
/*
const serviceData = [
  {
    id: '1',
    title: 'Logo Design Package',
    price: '$85',
    image: require('@/assets/img/service-1.jpg'),
    category: 'design'
  },
  {
    id: '2',
    title: 'Website Development',
    price: '$250',
    image: require('@/assets/img/service-2.jpg'),
    category: 'development'
  },
  {
    id: '3',
    title: 'Social Media Management',
    price: '$120',
    image: require('@/assets/img/service-3.jpg'),
    category: 'marketing'
  },
  {
    id: '4',
    title: 'Content Writing',
    price: '$75',
    image: require('@/assets/img/service-4.jpg'),
    category: 'content'
  },
  {
    id: '5',
    title: 'SEO Optimization',
    price: '$150',
    image: require('@/assets/img/service-1.jpg'),
    category: 'marketing'
  },
  {
    id: '6',
    title: 'UI/UX Design',
    price: '$200',
    image: require('@/assets/img/service-2.jpg'),
    category: 'design'
  },
  {
    id: '7',
    title: 'Mobile App Development',
    price: '$350',
    image: require('@/assets/img/service-3.jpg'),
    category: 'development'
  },
  {
    id: '8',
    title: 'Video Editing',
    price: '$95',
    image: require('@/assets/img/service-4.jpg'),
    category: 'content'
  }
];
*/

// Categories for filtering
import { taskTypes } from '@/constants/metaOptions';

const categories = [
  { id: 'all', label: 'Alla' },
  ...taskTypes.map((type) => ({
    id: type.value,
    label: type.label,
  }))
];

export default function AdminServicesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [services, setServices] = useState<any[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user?.uid) return;

    // Simulate fetching services from a MongoDB API
    let isMounted = true;
    const fetchServices = () => {
      setTimeout(() => {
        if (isMounted) {
          // Dummy data simulating fetched services
          setServices([
            {
              id: '1',
              title: 'Logo Design Package',
              basePrice: 850,
              image: require('@/assets/img/service-1.jpg'),
              taskType: 'design'
            },
            {
              id: '2',
              title: 'Website Development',
              basePrice: 2500,
              image: require('@/assets/img/service-2.jpg'),
              taskType: 'development'
            },
            {
              id: '3',
              title: 'Social Media Management',
              basePrice: 1200,
              image: require('@/assets/img/service-3.jpg'),
              taskType: 'marketing'
            },
            {
              id: '4',
              title: 'Content Writing',
              basePrice: 750,
              image: require('@/assets/img/service-4.jpg'),
              taskType: 'content'
            }
          ]);
        }
      }, 600); // Simulate network delay
    };
    fetchServices();
    return () => {
      isMounted = false;
    };
  }, [user?.uid]);

  // Simple filtering logic
  const filteredServices = services.filter(service => {
    const matchesQuery = service.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' ||
      service.taskType === selectedCategory;
    return matchesQuery && matchesCategory;
  });

  const handleServicePress = (serviceId: string) => {
    router.push(`/screens/admin/add-service-flow?serviceId=${serviceId}`);
  };

  return (
    <View className="flex-1 bg-light-primary dark:bg-dark-primary">
      <Header 
        title="Your services" 
        showBackButton 
        rightComponents={[
          <TouchableOpacity 
            key="add" 
            className="ml-2" 
            onPress={() => router.push('/screens/admin/add-service-flow')}
          >
            <Icon name="Plus" size={24} />
          </TouchableOpacity>
        ]}
      />
      

        {/* Search bar */}
        <View className="px-global py-3">
          <View className="relative">
            <TextInput
              className="bg-light-secondary dark:bg-dark-secondary text-light-text dark:text-dark-text py-3 px-10 rounded-lg"
              placeholder="Search services..."
              placeholderTextColor="#888"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <Icon name="Search" size={20} className="absolute top-3.5 left-3" />
            {searchQuery.length > 0 && (
              <TouchableOpacity 
                className="absolute top-3 right-3" 
                onPress={() => setSearchQuery('')}
              >
                <Icon name="X" size={20} />
              </TouchableOpacity>
            )}
          </View>
        </View>
        
        {/* Category filters */}
        <View className="px-global py-2">
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={categories}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Chip
                label={item.label}
                selectable
                isSelected={selectedCategory === item.id}
                onPress={() => setSelectedCategory(item.id)}
                className="mr-2"
              />
            )}
            contentContainerStyle={{ paddingRight: 20 }}
          />
        </View>
        
        {/* Services list */}
        {filteredServices.length > 0 ? (
          <FlatList
            data={filteredServices}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => handleServicePress(item.id)}
                className="flex-row items-center px-global py-3 border-b border-light-secondary dark:border-dark-secondary"
              >
                <Image
                  source={item.image}
                  className="w-32 h-20 rounded-md"
                  resizeMode="cover"
                />
                <View className="flex-1 ml-3">
                  <ThemedText className="font-semibold mb-1">{item.title}</ThemedText>
                  <ThemedText className="text-sm text-light-subtext dark:text-dark-subtext">
                    {item.basePrice ? `${item.basePrice} kr` : ''}
                  </ThemedText>
                </View>
                <Icon name="ChevronRight" size={20} className="opacity-30" />
              </TouchableOpacity>
            )}
          />
        ) : (
          <View className="flex-1 items-center justify-center px-6">
            <Icon name="Briefcase" size={64} className="text-light-secondary dark:text-dark-secondary mb-4" />
            <ThemedText className="text-xl font-bold mb-2">Inga aktiva uppdrag</ThemedText>
            <ThemedText className="text-center text-light-subtext dark:text-dark-subtext">
              Skapa ditt första uppdrag genom att trycka på plus-ikonen uppe till höger
            </ThemedText>
          </View>
        )}
      
    </View>
  );
}
