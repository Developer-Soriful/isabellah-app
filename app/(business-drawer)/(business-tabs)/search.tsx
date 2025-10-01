import React from 'react';
import { View, Pressable, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import Icon from '@/components/Icon';
import ThemedScroller from '@/components/ThemeScroller';
import ThemedText from '@/components/ThemedText';
import AnimatedView from '@/components/AnimatedView';
import Header from '@/components/Header';
import { SearchPressable } from './index';
const MainSearchScreen = () => {

  const arrivals = [
    {
      id: 1,
      title: 'Premium Cotton T-Shirt',
      description: 'High-quality cotton t-shirt with a comfortable fit. Perfect for everyday wear.',
      price: '$29.99',
      rating: 4.8,
      image: require('@/assets/img/male.jpg'),
    },
    {
      id: 2,
      title: 'Classic Denim Jeans',
      description: 'Classic fit denim jeans with premium quality fabric.',
      price: '$59.99',
      rating: 4.6,
      image: require('@/assets/img/female-2.jpg'),
    },
    {
      id: 3,
      title: 'Leather Sneakers',
      description: 'Stylish leather sneakers with cushioned sole.',
      price: '$89.99',
      rating: 4.9,
      image: require('@/assets/img/female-1.jpg'),
    },
    {
      id: 4,
      title: 'Wool Sweater',
      description: 'Warm and cozy wool sweater for cold days.',
      price: '$79.99',
      rating: 4.7,
      image: require('@/assets/img/male-2.jpg'),
    },
  ];

  return (
    <View className="flex-1 bg-light-primary dark:bg-dark-primary">
      <AnimatedView animation="scaleIn" className='flex-1'>
        <Header className='pb-4'>
            <SearchPressable />
        </Header>


        <ThemedScroller>

          <Category bg="bg-pink-300" name="Skönhet" description="Smink, hudvård, hårvård" icon="Feather" />
          <Category bg="bg-purple-400" name="Mode" description="Kläder, accessoarer, styling" icon="ShoppingBag" />
          <Category bg="bg-green-400" name="Hälsa" description="Välmående, kost, träning" icon="Heart" />
          <Category bg="bg-yellow-400" name="Livsstil" description="Resor, vardag, inspiration" icon="Coffee" />
          <Category bg="bg-teal-400" name="Inredning" description="Hem, dekoration, design" icon="Home" />
          <Category bg="bg-blue-400" name="Teknik" description="Gadgets, appar, prylar" icon="Cpu" />
          <Category bg="bg-orange-400" name="Mat & Dryck" description="Recept, matlagning, drycker" icon="Coffee" />
          <Category bg="bg-red-400" name="Träning & Sport" description="Fitness, sport, aktiviteter" icon="Activity" />
          <Category bg="bg-indigo-400" name="Resor" description="Semester, äventyr, tips" icon="MapPin" />
          <Category bg="bg-pink-400" name="Underhållning" description="Film, musik, spel" icon="Music" />




        </ThemedScroller>
      </AnimatedView>
    </View>
  );
};

const Category = (props: any) => (
  <Link href="/screens/products" asChild>
    <TouchableOpacity activeOpacity={0.8} className='flex-row mb-1 items-center py-4 rounded-xl border-b border-light-secondary dark:border-dark-secondary'>
      <View className={`w-12 h-12 bg-light-secondary mr-4 items-center justify-center dark:bg-dark-secondary rounded-lg ${props.bg}`}>
        <Icon name={props.icon} size={24} strokeWidth={1.3} color="white" />
      </View>
      <View className='mr-auto flex-1'>
        <ThemedText className='text-base font-bold'>{props.name}</ThemedText>
        <ThemedText className='text-sm'>{props.description}</ThemedText>
      </View>
      <Icon name="ChevronRight" size={24} strokeWidth={1.3} color="white" className="opacity-50 ml-auto " />
    </TouchableOpacity>
  </Link>
)

export default MainSearchScreen;
