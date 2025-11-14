import React, { useEffect, useState } from 'react';
import { View, Image, TouchableOpacity, Text, Share, StyleSheet, ActivityIndicator } from 'react-native';
import { useVideoPlayer, VideoView, VideoSource } from 'expo-video';
import { ScrollView } from 'react-native';
import { router, Link } from 'expo-router';
import ThemeTabs, { ThemeTab } from '@/components/ThemeTabs';
import ThemedText from '@/components/ThemedText';
import Icon, { IconName } from '@/components/Icon';
import Header, { HeaderIcon } from '@/components/Header';
import List from '@/components/layout/List';
import Section from '@/components/layout/Section';
import { LinearGradient } from 'expo-linear-gradient';
import Favorite from '@/components/Favorite';
import ShowRating from '@/components/ShowRating';
import Avatar from '@/components/Avatar';
import Divider from '@/components/layout/Divider';
import { useAuth } from '../../contexts/global/AuthContext';
import { categories as allCategories } from '@/constants/metaOptions';
import { Dimensions } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
const screenWidth = Dimensions.get('window').width;
const columnWidth = (screenWidth - 48) / 2; // Subtract padding, divide by 2

export default function UserProfileScreen() {
    const { user } = useAuth();
    const [firstName, setFirstName] = useState('Md Soriful Islam');
    const [lastName, setLastName] = useState('');
    const [bio, setBio] = useState('');
    const [categories, setCategories] = useState<string[]>([]);
    const [platforms, setPlatforms] = useState('');
    const [experience, setExperience] = useState('');
    const [videosLoading, setVideosLoading] = useState<boolean[]>([true, true, true]);

    // Mock user data
    const userStatic = {
        id: 1,
        name: 'Alex Johnson',
        location: 'Stockholm, Sverige',
        rating: 4.9,
        reviewCount: 78,
        bio: 'Jag älskar shopping, träning och att skapa inspirerande innehåll inom hudvård, hår och kläder. Jag anpassar mig lätt efter ditt varumärke och era önskemål. Skicka gärna ett meddelande om du vill samarbeta!',
        features: {
            experience: '1+ år',
            projects: '85+ avklarade',
            response: '1 h',
            platforms: 'Tiktok, Instagram'
        },
        specialties: ['Hudvård', 'Pilates', 'Hund', 'Hårvård', 'Kläder'],
        services: [
            { id: 1, title: 'Custom Website Development', price: '$2,500', image: 'https://images.unsplash.com/photo-1547658719-da2b51169166', rating: 4.8 },
            { id: 2, title: 'Web App Development', price: '$4,800', image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e', rating: 4.9 },
            { id: 3, title: 'Frontend Optimization', price: '$1,200', image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d', rating: 4.7 },
            { id: 4, title: 'API Development & Integration', price: '$1,800', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c', rating: 4.9 },
            { id: 5, title: 'E-commerce Solutions', price: '$3,500', image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3', rating: 4.6 },
        ],
        reviews: [
            {
                id: 1,
                user: 'Jamie Wilson',
                avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
                rating: 5,
                content: 'Alex är otroligt professionell och skapade engagerande innehåll som verkligen ökade vår synlighet. Rekommenderas varmt!',
                date: '2 veckor sedan'
            },
            {
                id: 2,
                user: 'Michael Chen',
                avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
                rating: 5,
                content: 'Fantastisk kreativitet och snabb respons! Samarbetet med Alex överträffade våra förväntningar.',
                date: '1 månad sedan'
            },
            {
                id: 3,
                user: 'Sarah Miller',
                avatar: 'https://randomuser.me/api/portraits/women/63.jpg',
                rating: 4,
                content: 'Bra innehåll med hög kvalitet. Kommunikation och leverans fungerade smidigt.',
                date: '2 månader sedan'
            },
        ],
    };

    useEffect(() => {
        const fetchUserData = async () => {
            if (user?.uid) {
                // TODO: Replace with MongoDB API call to fetch user data
            }
        };
        fetchUserData();
    }, [user?.uid]);

    // Profile header component
    const ProfileHeader = () => (
        <View>
            {/* <View className="h-56 relative px-3 rounded-lg overflow-hidden">
                <Image
                    source={require('@/assets/img/banner.jpg')}
                    className="w-full h-full rounded-2xl"
                    resizeMode="cover"
                />
            </View> */}

            <View className="px-4 -mt-12 mb-4 ">
                <View className="flex-row items-end pt-[50px]">
                    <Avatar
                        src={require('@/assets/img/user-3.jpg')}
                        size="xxl"
                        border
                        className='border-4 border-light-primary dark:border-dark-primary'
                    />

                </View>
                <View className='flex flex-row items-end justify-between'>
                    <View>
                        <ThemedText className="text-2xl font-bold mt-2">{firstName} {lastName}</ThemedText>
                        <View className="flex-row items-center mt-1">
                            <Icon name="MapPin" size={16} />
                            <ThemedText className="ml-1 text-light-subtext dark:text-dark-subtext">
                                {userStatic.location}
                            </ThemedText>
                        </View>
                    </View>
                    <View>
                        <View>
                            <View className="flex-row items-center justify-end">
                                <ShowRating rating={userStatic.rating} />
                                <ThemedText className="ml-1 font-normal opacity-50">({userStatic.reviewCount} omdömen)</ThemedText>
                            </View>
                        </View>
                        <View className="mt-1 flex-row gap-2">
                            <View className="border-hairline flex-row items-center gap-1 rounded-sm px-1.5 py-1">
                                <Ionicons name="logo-tiktok" size={14} color="black" />
                                <ThemedText className="text-sm font-semibold text-light-subtext dark:text-dark-subtext">
                                    Tiktok
                                </ThemedText>
                            </View>

                            <View className="border-hairline flex-row items-center gap-1 rounded-sm px-1.5 py-1">
                                <Ionicons name="logo-instagram" size={14} color="black" />
                                <ThemedText className="text-sm font-semibold text-light-subtext dark:text-dark-subtext">
                                    Instagram
                                </ThemedText>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );

    const ServiceCard = (props: any) => {
        return (
            <Link asChild href={`/screens/product-detail`}>
                <TouchableOpacity activeOpacity={0.8} className='w-full mb-4 flex flex-row rounded-lg overflow-hidden bg-light-secondary dark:bg-dark-secondary'>
                    <View className='w-1/3 h-[140px] relative'>
                        <Image source={{ uri: props.image }} className='w-full h-full' />
                        <LinearGradient dither={false} colors={['rgba(0,0,0,0.4)', 'rgba(0,0,0,0)']} className='absolute w-full h-full top-0 left-0 items-start justify-start p-3'>
                            <Favorite isWhite size={20} />
                        </LinearGradient>
                    </View>
                    <View className='p-4 flex-1 justify-between'>
                        <View className='flex-1 justify-start'>
                            <ThemedText className='text-base'>{props.title}</ThemedText>
                        </View>
                        <View className='flex-row justify-between items-end flex-1'>
                            <ShowRating size='sm' rating={props.rating} />
                            <ThemedText className='text-sm font-semibold'> {props.price}
                            </ThemedText>
                        </View>
                    </View>
                </TouchableOpacity>
            </Link>
        );
    };

    // Feature item component for the About tab
    const FeatureItem = ({ icon, label, value }: { icon: IconName, label: string, value: string }) => (
        <View className="flex-row items-start py-3 border-b border-light-secondary/20 dark:border-dark-secondary/20">
            <View className="w-10 h-10 rounded-full bg-light-secondary/20 dark:bg-dark-secondary/20 items-center justify-center mr-3 pb-3">
                <Icon name={icon} size={18} />
            </View>
            <View>
                <ThemedText className="text-light-subtext dark:text-dark-subtext">{label}</ThemedText>
                <ThemedText className="font-semibold">{value}</ThemedText>
            </View>
        </View>
    );

    // Render reviews as a list
    const renderReviews = () => (
        <List variant="divided" className="py-4 px-4" spacing={16}>
            {userStatic.reviews.map(review => (
                <View key={review.id} className=" p-4 bg-light-secondary/10 dark:bg-dark-secondary/10 rounded-lg">
                    <View className="flex-row items-center mb-2">
                        <Image
                            source={{ uri: review.avatar }}
                            className="w-8 h-8 rounded-full"
                        />
                        <View className="ml-2 flex-1">

                            <View className="flex-row items-center justify-between flex-1">
                                <ThemedText className="font-bold">{review.user}</ThemedText>
                                <ThemedText className="text-xs text-light-subtext dark:text-dark-subtext ml-2">
                                    {review.date}
                                </ThemedText>
                            </View>
                            <View className="flex-row">
                                <ShowRating size='sm' rating={review.rating} />

                            </View>
                        </View>
                    </View>
                    <ThemedText>{review.content}</ThemedText>
                </View>
            ))}
        </List>
    );

    const handleShare = async () => {
        try {
            await Share.share({
                message: `Vill du samarbeta med ${firstName} ${lastName}? Spana in profilen!`,
                title: `${firstName} ${lastName}`
            });
        } catch (error) {
            console.error('Error sharing:', error);
        }
    };

    const videoSources: VideoSource[] = [
        require('@/assets/img/videoprofile.mov'),
        require('@/assets/img/videoprofile.mov'),
        require('@/assets/img/videoprofile.mov'),
    ].map((assetId) => ({
        assetId,
    }));

    const videoPlayers = videoSources.map((source, index) =>
        useVideoPlayer(source, (player) => {
            player.loop = true;
            // Mark video as loaded when it's ready
            player.addListener('statusChange', (status) => {
                if (status.status === 'readyToPlay') {
                    setVideosLoading(prev => {
                        const newState = [...prev];
                        newState[index] = false;
                        return newState;
                    });
                }
            });
        })
    );

    return (
        <View className="flex-1 bg-light-primary dark:bg-dark-primary">
            <Header
                showBackButton
                onBackPress={() => router.back()}
                rightComponents={[
                    <HeaderIcon icon="Share2" onPress={handleShare} href="0" />,
                    <HeaderIcon icon="MessageCircle" href="/screens/chat/user" />,
                ]}
            />
            <ThemeTabs
                headerComponent={<ProfileHeader />}
                type="fixed"

            >
                <ThemeTab name="Om mig">
                    <View className="p-4">
                        <Section titleSize="md" title="Bio" className="">
                            {/* this is for bio */}
                            <View className='mt-2'>
                                <ThemedText className="text-light-subtext dark:text-dark-subtext">{userStatic.bio}</ThemedText>
                            </View>
                        </Section>
                        <Divider className='my-4' />
                        <Section title="Profilinformation" titleSize="md" className="">
                            <View className="mt-3 bg-light-primary dark:bg-dark-primary rounded-lg">
                                <FeatureItem icon="Clock" label="Erfarenhet" value={experience} />
                                <FeatureItem icon="CheckCircle" label="Projekt" value={userStatic.features.projects} />
                                <FeatureItem icon="MessageCircle" label="Svarstid" value={userStatic.features.response} />
                                <FeatureItem icon="Globe" label="Plattformar" value={platforms} />
                            </View>
                        </Section>
                        <Divider className='my-4' />
                        <Section titleSize="md" title="Specialiteter" className="mb-4">
                            <View className="flex-row flex-wrap mt-2">
                                {categories.map((label: string, index: number) => (
                                    <View
                                        key={index}
                                        className="bg-light-secondary dark:bg-dark-secondary rounded-full px-4 py-2 mr-2 mb-2"
                                    >
                                        <ThemedText className="text-sm font-medium">{label}</ThemedText>
                                    </View>
                                ))}
                            </View>
                        </Section>
                        <Divider className='my-4' />
                        <Section titleSize="md" title="Content" className="mb-4">
                            <View className="mt-3">
                                <ScrollView
                                    horizontal={true}
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={styles.scrollContent}
                                >
                                    <View style={styles.column}>
                                        {videoPlayers.slice(0, Math.ceil(videoPlayers.length / 2)).map((player, index) => (
                                            <View key={index} style={styles.videoWrapper}>
                                                {videosLoading[index] && (
                                                    <View style={styles.videoSkeleton}>
                                                        <ActivityIndicator size="large" color="#666" />
                                                    </View>
                                                )}
                                                <VideoView
                                                    player={player}
                                                    style={[styles.video, videosLoading[index] && styles.videoHidden]}
                                                    fullscreenOptions={{ enable: true }}
                                                />
                                            </View>
                                        ))}
                                    </View>
                                    <View style={styles.column}>
                                        {videoPlayers.slice(Math.ceil(videoPlayers.length / 2)).map((player, index) => {
                                            const actualIndex = index + Math.ceil(videoPlayers.length / 2);
                                            return (
                                                <View key={actualIndex} style={styles.videoWrapper}>
                                                    {videosLoading[actualIndex] && (
                                                        <View style={styles.videoSkeleton}>
                                                            <ActivityIndicator size="large" color="#666" />
                                                        </View>
                                                    )}
                                                    <VideoView
                                                        player={player}
                                                        style={[styles.video, videosLoading[actualIndex] && styles.videoHidden]}
                                                        fullscreenOptions={{ enable: true }}
                                                    />
                                                </View>
                                            );
                                        })}
                                    </View>
                                </ScrollView>
                            </View>
                        </Section>
                    </View>
                </ThemeTab>

                <ThemeTab name="Uppdrag">
                    <View className="p-4">
                        {userStatic.services.map(service => (
                            <ServiceCard
                                key={service.id}
                                id={service.id}
                                title={service.title}
                                price={service.price}
                                image={service.image}
                                rating={service.rating}
                            />
                        ))}
                    </View>
                </ThemeTab>

                <ThemeTab name="Omdömen">
                    {renderReviews()}
                </ThemeTab>
            </ThemeTabs>
        </View>
    );
}
const styles = StyleSheet.create({
    scrollContent: {
        flexDirection: 'row',
    },
    column: {
        flexDirection: 'column',
        width: columnWidth, // Dynamic width
        marginRight: 12,
    },
    videoWrapper: {
        position: 'relative',
        marginBottom: 12,
    },
    video: {
        width: 165,
        height: 400,
        borderRadius: 12,
    },
    videoHidden: {
        opacity: 0,
    },
    videoSkeleton: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: 165,
        height: 400,
        borderRadius: 12,
        backgroundColor: '#e0e0e0',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },
});