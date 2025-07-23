import Header, { HeaderIcon } from '@/components/Header';
import ThemeScroller from '@/components/ThemeScroller';
import React from 'react';
import CustomCard from '@/components/CustomCard';
import { View, Text, Pressable, Image, ImageBackground } from 'react-native';
import Icon from '@/components/Icon';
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
    const { headerVisible, scrollHandler } = useCollapsibleHeader();
    const rightComponents = [
        <HeaderIcon key="notifications-icon" hasBadge icon="Bell" href="/screens/notifications" />
    ];
    const middleComponent = [
        <ThemedText key="app-title" className='text-2xl font-outfit-bold'>Multia<Text className="text-highlight">.</Text></ThemedText>
    ];
    const leftComponent = [
        <DrawerButton key="drawer-button" />
    ];

    return (
        <View className="flex-1 bg-light-primary dark:bg-dark-primary">
            <Header
                
                leftComponent={leftComponent}
                rightComponents={rightComponents}
                middleComponent={middleComponent}
            />

            <ThemeScroller
            >
                <AnimatedView animation="scaleIn" className='flex-1'>
                    <Link href="/search" asChild>
                        <Pressable
                            style={{ elevation: 10, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 6.84, shadowOffset: { width: 0, height: 4 } }}
                            className='bg-light-primary py-3 px-10 mb-8 mt-3  dark:bg-white/20 rounded-full relative'>
                            <Icon name="Search" className="absolute top-2.5 left-3 z-50" size={20} />
                            <ThemedText className='text-black dark:text-white'>Sök här</ThemedText>
                        </Pressable>
                    </Link>

                    <View>
                        <Section title="Kategorier" titleSize="lg" link="/screens/products" linkText="Visa alla">
                            <CardScroller space={5} className='mt-1'>
                                <CategorySelect image={require('@/assets/img/beauty.jpg')} bg="bg-teal-600" title="Skönhet" />
                                <CategorySelect image={require('@/assets/img/health.png')} bg="bg-sky-600" title="Hälsa" />
                                <CategorySelect image={require('@/assets/img/fashion.jpg')} bg="bg-lime-600" title="Mode" />
                                <CategorySelect image={require('@/assets/img/travels.jpg')} bg="bg-purple-600" title="Resor" />
                                <CategorySelect image={require('@/assets/img/home.jpg')} bg="bg-pink-600" title="Hem" />
                                <CategorySelect image={require('@/assets/img/lifestyle.jpg')} bg="bg-lime-600" title="Livsstil" />
                            </CardScroller>
                        </Section>

                        <CustomCard
                            backgroundImage={require('@/assets/img/findcreator.png')}
                            className='w-full mt-6'
                            rounded='xl'
                            overlayOpacity={0}
                            href="/screens/products"
                        >
                            <View className="p-6 w-full h-64 flex flex-col justify-end">
                                <View className="flex-row items-center justify-between">
                                    <View>
                                        <Text className="text-white text-2xl font-outfit-bold">Hitta din kreatör.</Text>
                                        <Text className="text-white text-xs mb-3">Upptäck det senaste från våra kreatörer </Text>
                                    </View>
                                </View>
                                <View className='flex-row items-center justify-start bg-white rounded-full mr-auto py-1 px-4 mt-1'>
                                    <Text className="text-sm text-black">
                                        Visa alla
                                    </Text>
                                </View>
                            </View>
                        </CustomCard>

                        <Section title="Senast visade" titleSize="lg" className='pt-10' link="/screens/products" linkText="Visa alla">
                            <CardScroller space={5} className='mt-1 pb-4' >
                                <Card
                                    title="Have a website for your business"
                                    rounded="xl"
                                    href="/screens/product-detail"
                                    price="$100"
                                    hasShadow={true}
                                    width={160}
                                    imageHeight={120}
                                    image={require('@/assets/img/service-1.jpg')} />
                                <Card
                                    title="Creating art for your brand"
                                    rounded="xl"
                                    href="/screens/product-detail"
                                    price="$100"
                                    hasShadow={true}
                                    width={160}
                                    imageHeight={120}
                                    image={require('@/assets/img/service-3.jpg')} />
                                <Card
                                    title="Creating a logo for your business"
                                    rounded="xl"
                                    href="/screens/product-detail"
                                    price="$100"
                                    hasShadow={true}
                                    width={160}
                                    imageHeight={120}
                                    image={require('@/assets/img/service-2.jpg')} />
                                <Card
                                    title="Vibrant illustrations for your business"
                                    rounded="xl"
                                    href="/screens/product-detail"
                                    price="$100"
                                    hasShadow={true}
                                    width={160}
                                    imageHeight={120}
                                    image={require('@/assets/img/service-4.jpg')} />
                            </CardScroller>
                        </Section>

                        <Section title="Populära kreatörer" titleSize="lg" className='mt-6' link="/screens/products" linkText="Visa alla">

                            <CardScroller space={5} className='mt-1 pb-4'>
                                <PopularUsers image={require('@/assets/img/banner.jpg')} avatar={require('@/assets/img/thomino.jpg')} name="John Doe" rating={4.5} descfiption="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit" />
                                <PopularUsers image={require('@/assets/img/banner-4.jpg')} avatar={require('@/assets/img/thomino.jpg')} name="John Doe" rating={4.5} descfiption="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit" />
                                <PopularUsers image={require('@/assets/img/banner-3.jpg')} avatar={require('@/assets/img/thomino.jpg')} name="John Doe" rating={4.5} descfiption="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit" />
                            </CardScroller>
                        </Section>

                        <Section title="Plattformar" titleSize="lg" className='mt-10' link="/screens/products" linkText="Visa alla">

                            <CardScroller space={5} className='mt-1'>
                                <View className='w-80'>
                                    <EventCard image={require('@/assets/img/tik-tok.png')} title="Tiktok" location="New York" />
                                    <EventCard image={require('@/assets/img/instagram.png')} title="Instagram" location="Barcelona" />
                                    <EventCard image={require('@/assets/img/youtube.png')} title="Youtube" location="New York" />
                                </View>
                                <View className='w-80'>
                                    <EventCard image={require('@/assets/img/snapchat.png')} title="Snapchat" location="New York" />
                                    <EventCard image={require('@/assets/img/facebook.png')} title="Facebook" location="New York" />
                                    <EventCard image={require('@/assets/img/twitter.png')} title="Twitter" location="New York" />
                                </View>
                            </CardScroller>
                        </Section>
                    </View>
                </AnimatedView>
            </ThemeScroller>
        </View>
    );
}

export const SearchPressable = () => {
    return (
        <Link href="/screens/search-form" asChild>
            <Pressable
                style={{ ...shadowPresets.card }}
                className='bg-light-primary py-3 px-10   dark:bg-white/20 rounded-full relative flex-1'>
                <Icon name="Search" className="absolute top-2.5 left-3 z-50" size={20} />
                <ThemedText className='text-black dark:text-white'>Sök här</ThemedText>
            </Pressable>
        </Link>
    )
}

const CategorySelect = (props: any) => {
    return (
        <ImageBackground
            source={props.image}
            className="h-32 w-28 rounded-xl overflow-hidden"
            imageStyle={{ borderRadius: 12 }}
        >
            <Link href="/screens/products" asChild>
                <Pressable className="flex-col justify-end pl-4 pr-3.5 pb-5 h-full w-full">
                    <Text className="text-xs w-full text-right font-semibold text-white">{props.title}</Text>
                </Pressable>
            </Link>
        </ImageBackground>
    )
}

const PopularUsers = (props: any) => {
    return (
        <Link href="/screens/user-profile" asChild>
            <Pressable
                style={shadowPresets.card}
                className="w-40 rounded-xl bg-transparent items-center p-0"
            >
                <View className="w-full h-60 rounded-xl overflow-hidden relative">
                    <Image source={props.avatar} className="w-full h-full rounded-xl" resizeMode="cover" />
                    <View className="absolute bottom-2 left-2">
                        <ThemedText className='text-sm font-semibold text-white dark:text-white'>{props.name}</ThemedText>
                    </View>
                    <View className="absolute bottom-2 right-2">
                        <ShowRating rating={props.rating} className="text-white" color="white" />
                    </View>
                </View>
                <View className="w-full px-2 pb-2 mt-2">
                    <ThemedText
                        numberOfLines={1}
                        ellipsizeMode="tail"
                        className="text-xs text-gray-600 dark:text-gray-300 font-normal"
                    >
                        Skönhet, Mode, Inredning, Resor
                    </ThemedText>
                </View>
            </Pressable>
        </Link>
    )
}

const EventCard = (props: any) => {
    return (
        <Pressable 
        style={{
            ...shadowPresets.card
        }}
        className="w-full flex flex-row mb-2 items-center p-2 rounded-xl  bg-light-secondary dark:bg-dark-secondary">
            <Image source={props.image} className=" w-16 h-16 rounded-xl" />
            <View className='ml-4'>
                <ThemedText className='text-sm font-semibold  '>{props.title}</ThemedText>
                <ThemedText className='text-xs text-gray-500'>Upptäck innehåll på {props.title}</ThemedText>
            </View>
        </Pressable>
    )
}

export default HomeScreen;