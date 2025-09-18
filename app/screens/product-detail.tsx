import React, { useState, useRef } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { Share } from 'react-native';
import Header, { HeaderIcon } from '@/components/Header';
import ThemedText from '@/components/ThemedText';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/Button';
import ThemedScroller from '@/components/ThemeScroller';
import ImageCarousel from '@/components/ImageCarousel';
import { ActionSheetRef } from 'react-native-actions-sheet';
import ActionSheetThemed from '@/components/ActionSheetThemed';
import { CardScroller } from '@/components/CardScroller';
import Section from '@/components/layout/Section';
import Card from '@/components/Card';
import useShadow, { shadowPresets } from '@/utils/useShadow';
import Favorite from '@/components/Favorite';
import Divider from '@/components/layout/Divider';
import ShowRating from '@/components/ShowRating';
import Icon, { IconName } from '@/components/Icon';
import { router } from 'expo-router';
import Switch from '@/components/forms/Switch';
import Avatar from '@/components/Avatar';
import { StatusBar } from 'expo-status-bar';
import { BlurView } from 'expo-blur';
import AnimatedView from '@/components/AnimatedView';

const service = {
  id: 1,
  title: 'UGC-video för hudvårdsmärke',
  description:
    'Jag skapar en autentisk UGC-video där jag visar hur jag använder era produkter och berättar om min upplevelse. Perfekt för annonser eller sociala medier. Levereras i vertikalt format.',
  price: '950 kr',
  features: {
    revisions: 'Obegränsat',
    deliveryDays: '3-5 dagar',
    contentType: 'Video',
    contentCount: '1 video + 2 bilder',
  },
  ratings: {
    overall: 4.9,
    communication: 4.8,
    quality: 5.0,
    value: 4.7,
    reviews: 82,
  },
  provider: {
    id: 101,
    name: 'Emma Larsson',
    avatar: require('@/assets/img/user-3.jpg'),
    location: 'Stockholm, Sverige',
    joinedDate: 'Mars 2024',
  },
  images: [
    require('@/assets/img/service-1.jpg'),
    require('@/assets/img/service-2.jpg'),
    require('@/assets/img/service-3.jpg'),
    require('@/assets/img/service-4.jpg'),
  ],
};

const reviewsData = [
  {
    rating: 5,
    description:
      'Emma levererade en fantastisk UGC-video som verkligen fångade vår produkt. Väldigt naturlig och engagerande!',
    date: 'Juni 12, 2024',
    username: 'SkincareLab',
    avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
  {
    rating: 5,
    description:
      'Vi är supernöjda! Hon följde briefen perfekt och levererade både video och bilder i toppkvalitet.',
    date: 'Maj 30, 2024',
    username: 'Glow Essentials',
    avatar: 'https://randomuser.me/api/portraits/men/42.jpg',
  },
  {
    rating: 4,
    description:
      'Bra kvalitet och snabb leverans. Vi hade några ändringar, men Emma fixade dem direkt.',
    date: 'Maj 8, 2024',
    username: 'Nordic Skin',
    avatar: 'https://randomuser.me/api/portraits/women/58.jpg',
  },
  {
    rating: 5,
    description:
      'Väldigt proffsig och resultatet blev bättre än väntat. Rekommenderas varmt för UGC inom skönhet.',
    date: 'April 22, 2024',
    username: 'PureGlow',
    avatar: 'https://randomuser.me/api/portraits/men/53.jpg',
  },
];

const recommendedServices = [
  {
    id: 2,
    title: 'UGC för hårvård',
    price: '790 kr',
    image: require('@/assets/img/service-1.jpg'),
  },
  {
    id: 3,
    title: 'Produktfoto för e-handel',
    price: '650 kr',
    image: require('@/assets/img/service-3.jpg'),
  },
  {
    id: 4,
    title: 'Unboxing-video med röst',
    price: '850 kr',
    image: require('@/assets/img/service-4.jpg'),
  },
  {
    id: 5,
    title: 'Lifestyle-foto med produkt',
    price: '700 kr',
    image: require('@/assets/img/service-2.jpg'),
  },
];

const ServiceDetail = () => {
  const [expressDelivery, setExpressDelivery] = useState(false);
  const actionSheetRef = useRef<ActionSheetRef>(null);
  const insets = useSafeAreaInsets();

  const totalPrice = expressDelivery
    ? `${(parseFloat(service.price.replace(/[^\d.]/g, '')) + 24).toFixed(0)} kr`
    : service.price;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this awesome service: ${service.title}\nPrice: ${service.price}`,
        title: service.title,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleOrder = () => {
    actionSheetRef.current?.show();
  };

  const rightComponents = [
    <Favorite productName={service.title} size={25} isWhite />,
    <HeaderIcon icon="Share2" onPress={handleShare} isWhite href="0" />,
  ];

  return (
    <>
      <StatusBar style="light" translucent />
      <Header variant="transparent" title="" rightComponents={rightComponents} showBackButton />
      <ThemedScroller className="bg-light-primary px-0 dark:bg-dark-primary">
        <ImageCarousel images={service.images} height={570} paginationStyle="dots" />

        <View className="p-global">
          <View className="py-global">
            <ThemedText className="text-2xl font-semibold">{service.title}</ThemedText>
            <ThemedText className="mt-2 text-lg font-normal">{service.price}</ThemedText>
          </View>

          <ThemedText className="mb-6 text-base">{service.description}</ThemedText>

          {/* Provider Information */}

          <View className="mb-4 mt-4 flex-row items-center">
            <Avatar
              size="md"
              src={service.provider.avatar}
              className="mr-4"
              link={`/screens/user-profile`}
            />
            <View className="ml-0">
              <ThemedText className="text-base font-semibold">{service.provider.name}</ThemedText>
              <View className="flex-row items-center">
                <Icon name="MapPin" size={12} className="mr-1" />
                <ThemedText className="text-xs text-light-subtext dark:text-dark-subtext">
                  {service.provider.location}
                </ThemedText>
              </View>
            </View>
          </View>

          <Divider className="mb-4 mt-8" />

          {/* Service Features */}
          <Section title="Detta ingår" titleSize="lg" className="mb-6 mt-2">
            <View className="mt-3">
              <FeatureItem icon="Repeat" label="Justeringar" value={service.features.revisions} />
              <FeatureItem icon="Clock" label="Leveranstid" value={service.features.deliveryDays} />
              <FeatureItem
                icon="Camera"
                label="Innehållstyp"
                value={service.features.contentType}
              />
              <FeatureItem
                icon="Image"
                label="Antal innehåll"
                value={service.features.contentCount}
              />
            </View>
          </Section>

          <Divider className="my-4" />

          {/* Express Delivery Option */}
          <View className="flex-row items-center justify-between">
            <Switch
              icon="Zap"
              label="Express leverans (24-48 hours)"
              description="Om ingen fysisk produkt behövs börjar leveranstiden direkt"
              value={expressDelivery}
              onChange={setExpressDelivery}
              className="flex-1 py-3"
            />
            <ThemedText className="ml-2 font-medium">+24 kr</ThemedText>
          </View>

          <Divider className="my-4" />

          {/* Ratings & Reviews */}
          <Section
            title="Recensioner"
            titleSize="lg"
            subtitle={`${service.ratings.reviews} recensioner`}
            className="mb-6">
            <View className="mt-4 rounded-lg bg-light-secondary p-4 dark:bg-dark-secondary">
              <View className="mb-4 flex-row items-center">
                <ShowRating rating={service.ratings.overall} size="lg" />
                <ThemedText className="ml-2 text-light-subtext dark:text-dark-subtext">
                  ({service.ratings.reviews})
                </ThemedText>
              </View>

              <View className="space-y-2">
                <RatingItem label="Kommunikation" rating={service.ratings.communication} />
                <RatingItem label="Kvalite" rating={service.ratings.quality} />
                <RatingItem label="Leverans i tid" rating={service.ratings.value} />
              </View>
            </View>

            <ThemedText className="mb-3 mt-6 text-lg font-semibold">Kundomdömen</ThemedText>
            <CardScroller className="mt-1" space={10}>
              {reviewsData.map((review, index) => (
                <View
                  key={index}
                  className="w-[280px] rounded-lg bg-light-secondary p-4 dark:bg-dark-secondary">
                  <View className="mb-2 flex-row items-center">
                    <Image
                      source={{ uri: review.avatar }}
                      className="mr-2 h-10 w-10 rounded-full"
                    />
                    <View>
                      <ThemedText className="font-medium">{review.username}</ThemedText>
                      <ThemedText className="text-xs text-light-subtext dark:text-dark-subtext">
                        {review.date}
                      </ThemedText>
                    </View>
                  </View>
                  <ShowRating rating={review.rating} size="sm" className="mb-2" />
                  <ThemedText className="text-sm">{review.description}</ThemedText>
                </View>
              ))}
            </CardScroller>
          </Section>

          <Divider className="my-4" />

          {/* Recommended Services */}
          <Section title="Du kanske också gillar" titleSize="lg" className="mb-4">
            <CardScroller className="mt-1" space={5}>
              {recommendedServices.map((item) => (
                <Card
                  key={item.id}
                  title={item.title}
                  rounded="lg"
                  image={item.image}
                  imageHeight={120}
                  href={`/screens/product-detail?id=${item.id}`}
                  width={150}
                  description={item.price}
                />
              ))}
            </CardScroller>
          </Section>
        </View>
      </ThemedScroller>

      {/* Bottom Order Bar */}
      <AnimatedView
        className="absolute bottom-0 left-0 right-0 p-4"
        animation="slideInBottom"
        duration={500}
        delay={400}>
        <View className="overflow-hidden rounded-full border border-black/20 dark:border-white/20">
          <BlurView
            //experimentalBlurMethod={10}
            style={{ ...shadowPresets.card }}
            intensity={60}
            tint="systemUltraThinMaterialDark"
            className="flex-row items-center justify-start rounded-full border-t border-dashed border-light-subtext py-global pl-6 pr-global pt-4 dark:border-dark-subtext/70"
            //style={{ paddingBottom: insets.bottom || 16 }}
          >
            <Image
              source={require('@/assets/img/service-1.jpg')}
              className="mr-4 h-14 w-14 rounded-xl"
            />
            <View>
              <ThemedText className="text-xs opacity-60">Totalt pris</ThemedText>
              <ThemedText className="text-2xl font-bold">{totalPrice}</ThemedText>
            </View>
            <View className="ml-auto flex-row items-center gap-x-6">
              <Button
                title="Boka nu"
                className="ml-6 bg-black px-8 dark:bg-white"
                textClassName="text-white dark:text-black"
                size="large"
                onPress={handleOrder}
                rounded="full"
              />
            </View>
          </BlurView>
        </View>
      </AnimatedView>

      {/* Order Confirmation Modal */}
      <ActionSheetThemed
        ref={actionSheetRef}
        //gestureEnabled
        containerStyle={{
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
        }}>
        <View className="px-4 pb-8 pt-4">
          <ThemedText className="mb-4 text-lg font-bold">Bekräfta din order</ThemedText>
          <View className="mb-6 flex-row items-center">
            <Image
              source={service.images[0]}
              className="h-20 w-20 rounded-lg bg-light-secondary dark:bg-dark-secondary"
            />
            <View className="ml-3">
              <ThemedText className="font-bold">{service.title}</ThemedText>
              <ThemedText className="text-light-subtext dark:text-dark-subtext">
                {totalPrice} {expressDelivery && '(inkluderad express leverans)'}
              </ThemedText>
            </View>
          </View>

          <View className="w-full flex-row gap-2">
            <Button
              title="Avbryt"
              rounded="full"
              className="flex-1 bg-light-primary dark:bg-dark-primary/40"
              textClassName="text-black dark:text-white"
              onPress={() => actionSheetRef.current?.hide()}
            />
            <Button
              className="flex-1 bg-highlight"
              rounded="full"
              textClassName="text-white"
              title="Fortsätt"
              onPress={() => {
                actionSheetRef.current?.hide();
                router.push('/screens/checkout');
              }}
            />
          </View>
        </View>
      </ActionSheetThemed>
    </>
  );
};

// Feature Item Component
interface FeatureItemProps {
  icon: IconName;
  label: string;
  value: string;
}

const FeatureItem = ({ icon, label, value }: FeatureItemProps) => (
  <View className="flex-row items-center py-4">
    <Icon name={icon} size={18} className="mr-3" />
    <ThemedText className="flex-1">{label}</ThemedText>
    <ThemedText className="font-medium">{value}</ThemedText>
  </View>
);

// Rating Item Component
interface RatingItemProps {
  label: string;
  rating: number;
}

const RatingItem = ({ label, rating }: RatingItemProps) => (
  <View className="flex-row items-center justify-between py-2">
    <ThemedText className="text-sm">{label}</ThemedText>
    <View className="flex-row items-center">
      <ShowRating rating={rating} size="sm" />
    </View>
  </View>
);

export default ServiceDetail;
