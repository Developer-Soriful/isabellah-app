import Header, { HeaderIcon } from '@/components/Header';
import ThemeScroller from '@/components/ThemeScroller';
import React, { useState } from 'react';
import CustomCard from '@/components/CustomCard';
import {
  View,
  Text,
  Pressable,
  Image,
  ImageBackground,
  Modal,
  TextInput,
  ScrollView,
} from 'react-native';
import Icon, { IconName } from '@/components/Icon';
import useShadow from '@/utils/useShadow';
import Section from '@/components/layout/Section';
import { CardScroller } from '@/components/CardScroller';
import Card from '@/components/Card';
import ThemedText from '@/components/ThemedText';
import { Link } from 'expo-router';
import Avatar from '@/components/Avatar';
import ShowRating from '@/components/ShowRating';
import DrawerButton from '@/components/DrawerButton';
import useCollapsibleHeader from '@/app/hooks/useCollapsibleHeader';
import AnimatedView from '@/components/AnimatedView';
import { shadowPresets } from '@/utils/useShadow';

const HomeScreen = () => {
  console.log('Business HomeScreen - Loading home screen for business users');
  const { headerVisible, scrollHandler } = useCollapsibleHeader();
  const rightComponents = [
    <HeaderIcon key="notifications-icon" hasBadge icon="Bell" href="/screens/notifications" />,
  ];
  const middleComponent = [
    <ThemedText key="app-title" className="font-outfit-bold text-2xl">
      Multia<Text className="text-highlight">.</Text>
    </ThemedText>,
  ];
  const leftComponent = [<DrawerButton key="drawer-button" />];

  const [showPlatformModal, setShowPlatformModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const allPlatforms = [
    'Instagram',
    'Tiktok',
    'Youtube',
    'Snapchat',
    'Facebook',
    'X',
    'Threads',
    'LinkedIn',
    'Pinterest',
    'Twitch',
    'Kick',
    'BeReal',
    'OnlyFans',
  ];

  return (
    <View className="flex-1 bg-light-primary dark:bg-dark-primary">
      <Header
        leftComponent={leftComponent}
        rightComponents={rightComponents}
        middleComponent={middleComponent}
      />

      <ThemeScroller>
        <AnimatedView animation="scaleIn" className="flex-1">
          <Link href="/search" asChild>
            <Pressable
              style={{
                elevation: 10,
                shadowColor: '#000',
                shadowOpacity: 0.15,
                shadowRadius: 6.84,
                shadowOffset: { width: 0, height: 4 },
              }}
              className="relative mb-8 mt-3 rounded-full bg-light-primary px-10 py-3 dark:bg-white/20">
              <Icon name="Search" className="absolute left-3 top-2.5 z-50" size={20} />
              <ThemedText className="text-black dark:text-white">Sök här</ThemedText>
            </Pressable>
          </Link>

          <View>
            <Section
              title="Kategorier"
              titleSize="lg"
              link="/screens/products" /*linkText="Visa alla"*/
            >
              <CardScroller space={5} className="mt-1">
                <View className="flex-row flex-wrap gap-2 px-1 py-1">
                  {[
                    { label: 'Skönhet', icon: 'Star' as IconName },
                    { label: 'Hälsa', icon: 'Heart' as IconName },
                    { label: 'Mode', icon: 'Shirt' as IconName },
                    { label: 'Resor', icon: 'Globe' as IconName },
                    { label: 'Hem', icon: 'Home' as IconName },
                    { label: 'Livsstil', icon: 'Star' as IconName },
                  ].map((item) => (
                    <Link key={item.label} href="/screens/products" asChild>
                      <Pressable className="flex-row items-center rounded-full border border-gray-200 bg-white px-3 py-1.5">
                        <Icon name={item.icon} size={14} className="mr-2" />
                        <Text className="text-xs text-black">{item.label}</Text>
                      </Pressable>
                    </Link>
                  ))}
                </View>
              </CardScroller>
            </Section>

            <View className="flex-row flex-wrap gap-2 px-4 py-2">
              {['Instagram', 'Tiktok', 'Youtube', 'Snapchat'].map((filter) => (
                <Pressable
                  key={filter}
                  className="rounded-full border border-gray-300 bg-white px-3 py-1">
                  <Text className="text-xs text-black">{filter}</Text>
                </Pressable>
              ))}
              <Pressable
                onPress={() => setShowPlatformModal(true)}
                className="rounded-full border border-gray-300 bg-white px-3 py-1">
                <Text className="text-xs text-black">+ Fler plattformar</Text>
              </Pressable>
            </View>

            <CustomCard
              backgroundImage={require('@/assets/img/homebanner.png')}
              className="mt-6 w-full"
              rounded="xl"
              overlayOpacity={0}
              href="/screens/products">
              <View className="flex h-44 w-full flex-col justify-end p-6">
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="font-outfit-bold text-2xl text-white">Hitta din kreatör.</Text>
                    <Text className="mb-3 text-xs text-white">
                      Upptäck det senaste från våra kreatörer{' '}
                    </Text>
                  </View>
                </View>
                <View className="mr-auto mt-1 flex-row items-center justify-start rounded-full bg-white px-4 py-1">
                  <Text className="text-sm text-black">Visa alla</Text>
                </View>
              </View>
            </CustomCard>

            <Section
              title="Senast visade"
              titleSize="lg"
              className="pt-10"
              link="/screens/products" /*linkText="Visa alla"*/
            >
              <CardScroller space={5} className="mt-1 pb-4">
                <Card
                  title="Have a website for your business"
                  rounded="xl"
                  href="/screens/product-detail"
                  price="$100"
                  hasShadow={true}
                  width={160}
                  imageHeight={120}
                  image={require('@/assets/img/service-1.jpg')}
                />
                <Card
                  title="Creating art for your brand"
                  rounded="xl"
                  href="/screens/product-detail"
                  price="$100"
                  hasShadow={true}
                  width={160}
                  imageHeight={120}
                  image={require('@/assets/img/service-3.jpg')}
                />
                <Card
                  title="Creating a logo for your business"
                  rounded="xl"
                  href="/screens/product-detail"
                  price="$100"
                  hasShadow={true}
                  width={160}
                  imageHeight={120}
                  image={require('@/assets/img/service-2.jpg')}
                />
                <Card
                  title="Vibrant illustrations for your business"
                  rounded="xl"
                  href="/screens/product-detail"
                  price="$100"
                  hasShadow={true}
                  width={160}
                  imageHeight={120}
                  image={require('@/assets/img/service-4.jpg')}
                />
              </CardScroller>
            </Section>

            <Section
              title="Populära kreatörer"
              titleSize="lg"
              className="mt-6"
              link="/screens/products" /*linkText="Visa alla"*/
            >
              <CardScroller space={5} className="mt-1 pb-4">
                <PopularUsers
                  image={require('@/assets/img/banner.jpg')}
                  avatar={require('@/assets/img/thomino.jpg')}
                  name="John Doe"
                  rating={4.5}
                  descfiption="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit"
                />
                <PopularUsers
                  image={require('@/assets/img/banner-4.jpg')}
                  avatar={require('@/assets/img/thomino.jpg')}
                  name="John Doe"
                  rating={4.5}
                  descfiption="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit"
                />
                <PopularUsers
                  image={require('@/assets/img/banner-3.jpg')}
                  avatar={require('@/assets/img/thomino.jpg')}
                  name="John Doe"
                  rating={4.5}
                  descfiption="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit"
                />
              </CardScroller>
            </Section>
          </View>
        </AnimatedView>
      </ThemeScroller>

      <Modal
        visible={showPlatformModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowPlatformModal(false)}>
        <View className="flex-1 justify-end bg-black/30">
          <View className="max-h-[70%] rounded-t-3xl bg-white p-6 dark:bg-dark-primary">
            <Text className="mb-4 text-lg font-bold text-black dark:text-white">
              Välj en plattform
            </Text>
            <TextInput
              placeholder="Sök plattform..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              className="mb-4 rounded-full border border-gray-300 bg-white px-4 py-2 text-black"
              placeholderTextColor="#999"
            />
            <ScrollView className="mb-4">
              {allPlatforms
                .filter((p) => p.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((p) => (
                  <Pressable
                    key={p}
                    className="border-b border-gray-100 py-2"
                    onPress={() => {
                      setSearchQuery('');
                      setShowPlatformModal(false);
                      console.log('Vald plattform:', p);
                    }}>
                    <Text className="text-base text-black dark:text-white">{p}</Text>
                  </Pressable>
                ))}
            </ScrollView>
            <Pressable onPress={() => setShowPlatformModal(false)} className="mt-2">
              <Text className="text-center font-semibold text-red-500">Stäng</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export const SearchPressable = () => {
  return (
    <Link href="/screens/search-form" asChild>
      <Pressable
        style={{ ...shadowPresets.card }}
        className="relative flex-1 rounded-full bg-light-primary px-10 py-3 dark:bg-white/20">
        <Icon name="Search" className="absolute left-3 top-2.5 z-50" size={20} />
        <ThemedText className="text-black dark:text-white">Sök här</ThemedText>
      </Pressable>
    </Link>
  );
};

const CategorySelect = (props: any) => {
  return (
    <ImageBackground
      source={props.image}
      className="h-32 w-28 overflow-hidden rounded-xl"
      imageStyle={{ borderRadius: 12 }}>
      <Link href="/screens/products" asChild>
        <Pressable className="h-full w-full flex-col justify-end pb-5 pl-4 pr-3.5">
          <Text className="w-full text-right text-xs font-semibold text-white">{props.title}</Text>
        </Pressable>
      </Link>
    </ImageBackground>
  );
};

const PopularUsers = (props: any) => {
  return (
    <Link href="/screens/user-profile" asChild>
      <Pressable
        style={shadowPresets.card}
        className="w-44 items-center rounded-xl bg-transparent p-0">
        <View className="relative h-64 w-full overflow-hidden rounded-xl">
          <Image source={props.avatar} className="h-full w-full rounded-xl" resizeMode="cover" />
          <View className="absolute bottom-2 left-2">
            <ThemedText className="text-sm font-semibold text-white dark:text-white">
              {props.name}
            </ThemedText>
            <ShowRating rating={props.rating} className="mt-0.5 text-white" color="white" />
            <View className="mt-1 flex-row gap-1">
              <Text className="rounded-full bg-white px-2 py-0.5 text-[10px] text-black">
                Instagram
              </Text>
              <Text className="rounded-full bg-white px-2 py-0.5 text-[10px] text-black">
                Tiktok
              </Text>
            </View>
          </View>
          {/* Right-side rating removed since now displayed under name */}
        </View>
      </Pressable>
    </Link>
  );
};

const EventCard = (props: any) => {
  return (
    <Pressable
      style={{
        ...shadowPresets.card,
      }}
      className="mb-2 flex w-full flex-row items-center rounded-xl bg-light-secondary p-2 dark:bg-dark-secondary">
      <Image source={props.image} className="h-16 w-16 rounded-xl" />
      <View className="ml-4">
        <ThemedText className="text-sm font-semibold">{props.title}</ThemedText>
        <ThemedText className="text-xs text-gray-500">
          Upptäck kreatörer inom {props.title}
        </ThemedText>
      </View>
    </Pressable>
  );
};

const PlatformCard = (props: any) => {
  return (
    <Link href="/screens/products" asChild>
      <Pressable
        style={{ ...shadowPresets.card, backgroundColor: props.bgColor }}
        className="mx-[0.90%] mb-6 w-[30%] items-center rounded-lg p-2">
        <Image source={props.image} className="h-10 w-10 rounded-xl" />
        <ThemedText className="mt-2 text-sm font-semibold text-black">{props.title}</ThemedText>
      </Pressable>
    </Link>
  );
};

export default HomeScreen;
