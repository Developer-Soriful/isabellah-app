import React, { useState, useEffect } from 'react';
import { View, ScrollView, Image, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { updateUserProfile } from '../../services/auth/updateUserProfile';
import { getAuth, updateProfile } from 'firebase/auth';
import MultiStep, { Step } from '@/components/MultiStep';
import Selectable from '@/components/forms/Selectable';
import ThemedText from '@/components/ThemedText';
import { Chip } from '@/components/Chip';
import Icon, { IconName } from '@/components/Icon';
import { Button } from '@/components/Button';
import useThemeColors from '@/app/contexts/ThemeColors';
import { useAuth } from '@/app/contexts/AuthContext';
import Input from '@/components/forms/Input';
import Section from '@/components/layout/Section';
import * as ImagePicker from 'expo-image-picker';
import ShowRating from '@/components/ShowRating';
import { contentTypes, categories, platforms } from '../constants/metaOptions';

interface OnboardingData {
    profession: string; // 'ugc' | 'influencer' | 'both' | ''
    profileImage?: string;
    coverImage?: string;
    // location removed
    bio?: string;
    categories?: string[];
    platforms?: string[];
    socials?: Record<string, string>;
    experience?: string; // 👈 lägg till denna rad
}
// ExperienceStep
const ExperienceStep: React.FC<StepProps> = ({ data, updateData }) => {
    const experienceOptions = [
        { label: '0–1 år', value: '0-1' },
        { label: '2–4 år', value: '2-4' },
        { label: '5+ år', value: '5+' }
    ];
    const selectedExperience = data.experience || '';

    return (
        <ScrollView className="p-6 px-8">
            <View className="items-center">
                <View className='mb-10 w-full'>
                    <ThemedText className='text-3xl font-extrabold text-center'>Hur mycket erfarenhet har du?</ThemedText>
                    <ThemedText className='text-base text-center text-light-subtext dark:text-dark-subtext'>
                        Välj hur länge du har arbetat som kreatör
                    </ThemedText>
                </View>
                <View className="flex-row flex-wrap gap-3 justify-center">
                    {experienceOptions.map(opt => (
                        <Chip
                            key={opt.value}
                            label={opt.label}
                            isSelected={selectedExperience === opt.value}
                            onPress={() => updateData({ experience: opt.value })}
                            size="lg"
                        />
                    ))}
                </View>
            </View>
        </ScrollView>
    );
};

interface StepProps {
    data: OnboardingData;
    updateData: (updates: Partial<OnboardingData>) => void;
}


// Step 1: CreatorTypeStep
const CreatorTypeStep: React.FC<StepProps> = ({ data, updateData }) => {
    return (
        <ScrollView className="p-4 px-8">
            <View className='mb-10'>
                <ThemedText className='text-3xl font-extrabold mt-auto'>Vilken typ av kreatör är du?</ThemedText>
                <ThemedText className='text-base text-light-subtext dark:text-dark-subtext'>
                    Välj om du är UGC-skapare, Influencer eller båda.
                </ThemedText>
            </View>
            {contentTypes.map((option) => (
                <Selectable
                    key={option.value}
                    title={option.label}
                    icon={option.icon as IconName}
                    selected={data.profession === option.value}
                    onPress={() => {
                        console.log('Profession selected:', option.value);
                        updateData({ profession: option.value });
                    }}
                />
            ))}
        </ScrollView>
    );
};

// Step 2: CategoriesStep
const CategoriesStep: React.FC<StepProps> = ({ data, updateData }) => {
    const selectedCategories = data.categories || [];
    const handleToggleCategory = (cat: string) => {
        const isSelected = selectedCategories.includes(cat);
        const newCategories = isSelected
            ? selectedCategories.filter(c => c !== cat)
            : [...selectedCategories, cat];
        updateData({ categories: newCategories });
        console.log('Updated categories:', newCategories);
    };
    return (
        <ScrollView className="p-6 px-8">
          <View className="items-center">
            <View className='mb-10 w-full'>
                <ThemedText className='text-3xl font-extrabold text-center'>Vilka områden är du aktiv inom?</ThemedText>
                <ThemedText className='text-base text-center text-light-subtext dark:text-dark-subtext'>Välj dina kategorier</ThemedText>
            </View>
            <View className="flex-row flex-wrap gap-3 justify-center mb-8">
                {categories.map(cat => (
                  <Chip
                    key={cat.value}
                    label={cat.label}
                    isSelected={selectedCategories.includes(cat.value)}
                    onPress={() => handleToggleCategory(cat.value)}
                    size="lg"
                  />
                ))}
            </View>
          </View>
        </ScrollView>
    );
};

// Step 3: PlatformsStep
const PlatformsStep: React.FC<StepProps> = ({ data, updateData }) => {
    const selectedPlatforms = data.platforms || [];
    const handleTogglePlatform = (pf: string) => {
        const isSelected = selectedPlatforms.includes(pf);
        const newPlatforms = isSelected
            ? selectedPlatforms.filter(p => p !== pf)
            : [...selectedPlatforms, pf];
        updateData({ platforms: newPlatforms });
        console.log('Updated platforms:', newPlatforms);
    };
    return (
        <ScrollView className="p-6 px-8">
          <View className="items-center">
            <View className='mb-10 w-full'>
                <ThemedText className='text-3xl font-extrabold text-center'>Vilka plattformar jobbar du med?</ThemedText>
                <ThemedText className='text-base text-center text-light-subtext dark:text-dark-subtext'>Välj en eller flera</ThemedText>
            </View>
            <View className="flex-row flex-wrap gap-3 justify-center">
                {platforms.map(pf => (
                  <Chip
                    key={pf}
                    label={pf}
                    isSelected={selectedPlatforms.includes(pf)}
                    onPress={() => handleTogglePlatform(pf)}
                    size="lg"
                  />
                ))}
            </View>
          </View>
        </ScrollView>
    );
};


const SocialsStep: React.FC<StepProps> = ({ data, updateData }) => {
  const selectedPlatforms = data.platforms || [];

  const handleSocialChange = (platform: string, value: string) => {
    updateData({
      socials: {
        ...data.socials,
        [platform]: value,
      },
    });
    console.log(`Updated social for ${platform}:`, value);
  };

  return (
    <ScrollView className="p-4 px-8">
      <View className='mb-10'>
        <ThemedText className='text-3xl font-extrabold'>Dina sociala medier</ThemedText>
        <ThemedText className='text-base text-light-subtext dark:text-dark-subtext'>Fyll i användarnamn eller länk för varje plattform.</ThemedText>
      </View>

      {selectedPlatforms.map((platform) => (
        <View key={platform} className="mb-4">
          <Input
            variant='classic'
            label={platform}
            placeholder={`@dittnamn eller länk till ${platform}`}
            value={data.socials?.[platform] || ''}
            onChangeText={(text) => handleSocialChange(platform, text)}
          />
        </View>
      ))}
    </ScrollView>
  );
};

const PortfolioStep: React.FC<StepProps> = ({ data, updateData }) => {
    const [portfolio, setPortfolio] = useState<string[]>([]);

    const handleAddImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            const newImage = result.assets[0].uri;
            setPortfolio([...portfolio, newImage]);
        }
    };

    return (
        <ScrollView className="p-4 px-8">
            <View className='mb-10'>
                <ThemedText className='text-3xl font-extrabold'>Ladda upp ditt portfolio</ThemedText>
                <ThemedText className='text-base text-light-subtext dark:text-dark-subtext'>
                Ladda upp bilder eller videor från tidigare uppdrag – eller skapa egna exempel! {"\n"}
                Det ökar dina chanser att få samarbeten.
                </ThemedText>
            </View>

            <TouchableOpacity
                onPress={handleAddImage}
                activeOpacity={1}
                className="w-full h-32 mb-6 items-center justify-center rounded-lg border border-dashed border-gray-400 dark:border-gray-600 bg-white dark:bg-dark-secondary px-4"
            >
                <Icon name="Plus" size={36} className="text-gray-400" />
            </TouchableOpacity>

            <View className="flex-row flex-wrap gap-4">
                {portfolio.map((uri, index) => (
                    <Image
                        key={index}
                        source={{ uri }}
                        className="w-24 h-24 rounded-lg"
                    />
                ))}
            </View>
        </ScrollView>
    );
};

const ProfileDetailsStep: React.FC<StepProps> = ({ data, updateData }) => {
    const pickProfileImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            updateData({ profileImage: result.assets[0].uri });
        }
    };

    const pickCoverImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [16, 9],
            quality: 1,
        });

        if (!result.canceled) {
            updateData({ coverImage: result.assets[0].uri });
        }
    };

    return (
        <ScrollView className="p-4 px-8">
            <View className='mb-10'>
                <ThemedText className='text-3xl font-extrabold mt-auto'>Profil information</ThemedText>
                <ThemedText className='text-base text-light-subtext dark:text-dark-subtext'>Lägg till information för att färdigställa din profil</ThemedText>
            </View>

            <View className='flex-row items-center justify-between mb-4'>
                <View className="items-center">
                    <TouchableOpacity
                        onPress={pickProfileImage}
                        activeOpacity={1}
                        className="relative"
                    >
                        {data.profileImage ? (
                            <Image
                                source={{ uri: data.profileImage }}
                                className="w-24 h-24 rounded-full border border-light-primary dark:border-dark-primary"
                            />
                        ) : (
                            <View className="w-24 h-24 rounded-full bg-light-secondary dark:bg-dark-secondary items-center justify-center">
                                <Icon name="Plus" size={25} className="text-light-subtext dark:text-dark-subtext" />
                            </View>
                        )}
                    </TouchableOpacity>
                    <ThemedText className="mt-2 text-light-subtext dark:text-dark-subtext">
                        Profil bild
                    </ThemedText>
                </View>
                
                <View className="ml-4 flex-1">
                    <TouchableOpacity
                        onPress={pickCoverImage}
                        activeOpacity={1}
                        className="relative w-full"
                    >
                        {data.coverImage ? (
                            <Image
                                source={{ uri: data.coverImage }}
                                className="w-full h-24 rounded-lg border border-light-primary dark:border-dark-primary"
                                resizeMode="cover"
                            />
                        ) : (
                            <View className="w-full h-24 rounded-lg bg-light-secondary dark:bg-dark-secondary items-center justify-center">
                                <Icon name="Plus" size={25} className="text-light-subtext dark:text-dark-subtext" />
                            </View>
                        )}
                    </TouchableOpacity>
                    <ThemedText className="mt-2 text-center text-light-subtext dark:text-dark-subtext">
                        Omslagsbild
                    </ThemedText>
                </View>
            </View>

            {/* Location section removed */}

            <Section 
                title="Om mig" 
                titleSize="md"
                padding="sm"
            >
                <Input
                    variant='classic'
                    containerClassName="mt-1"
                    placeholder="Om dig och dina samarbeten"
                    value={data.bio}
                    onChangeText={(text) => {
                        updateData({ bio: text });
                        console.log('Updated bio:', text);
                    }}
                    isMultiline={true}
                />
            </Section>
        </ScrollView>
    );
};

const SuccessStep: React.FC<StepProps> = ({ data }) => {
    const colors = useThemeColors();
    const { user } = useAuth();
    return (
        <View className="p-8 flex-1">
            <View className="items-center mb-8">
                <ThemedText className="text-2xl font-bold mb-2">Din profil har skapats!</ThemedText>
                <ThemedText className="text-base text-light-subtext dark:text-dark-subtext text-center">
                Så här kommer den se ut för andra:
                </ThemedText>
            </View>
            <View className="w-full rounded-xl overflow-hidden bg-light-secondary dark:bg-dark-secondary mb-8">
                {/* Cover Image */}
                {data.coverImage ? (
                    <Image
                        source={{ uri: data.coverImage }}
                        className="w-full h-44 rounded-t-xl"
                        resizeMode="cover"
                    />
                ) : (
                    <Image
                        source={require('@/assets/img/banner.jpg')}
                        className="w-full h-44 rounded-t-xl"
                        resizeMode="cover"
                    />
                )}
                <View className='p-6 pt-0 items-start -mt-10'>
                    {/* Profile Picture */}
                    <View className='rounded-full border-4 border-light-secondary dark:border-dark-secondary'>
                        {data.profileImage ? (
                            <Image
                                source={{ uri: data.profileImage }}
                                className="w-16 h-16 rounded-full"
                            />
                        ) : (
                            <Image
                                source={require('@/assets/img/thomino.jpg')}
                                className="w-16 h-16 rounded-full"
                            />
                        )}
                    </View>
                    <View className='w-full flex-row items-center justify-between'>
                        <ThemedText className='text-base font-semibold mt-2'>
                            {user?.firstName || 'Namn saknas'}
                        </ThemedText>
                        <ShowRating rating={4.9} />
                    </View>
                    {data.bio ? (
                        <ThemedText className='text-sm text-light-subtext dark:text-dark-subtext mt-3'>
                            {data.bio}
                        </ThemedText>
                    ) : (
                        <ThemedText className='text-sm text-light-subtext dark:text-dark-subtext mt-3'>
                            Professional with expertise in creating high-quality solutions. Available for projects and collaborations.
                        </ThemedText>
                    )}
                </View>
            </View>
        </View>
    );
}

const VerificationStep: React.FC<StepProps> = ({ data, updateData }) => {
    // Add state for the three fields and ID images
    const [fullName, setFullName] = useState('');
    const [address, setAddress] = useState('');
    const [ssn, setSsn] = useState('');
    const [idImages, setIdImages] = useState<string[]>([]);

    // Autofill full name if available
    useEffect(() => {
        // If there are fields in data for first/last name, use them, otherwise leave as is
        // For now, just use description as fallback (since no first/last in data)
        // This can be adapted if such fields are added
    }, []);

    const handleAddIdImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });
        if (!result.canceled) {
            setIdImages([...idImages, result.assets[0].uri]);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={{ flex: 1 }}
        >
            <ScrollView className="p-4 px-8">
                <View className="mb-10">
                    <ThemedText className="text-3xl font-extrabold">
                        Snart klart!
                    </ThemedText>
                    <ThemedText className="text-base text-light-subtext dark:text-dark-subtext">
                        Vi behöver bara några uppgifter till för att verifiera dig
                    </ThemedText>
                </View>
                <View className="mb-4">
                    <Input
                        variant="classic"
                        label="Fullständigt namn"
                        placeholder="För- och efternamn"
                        value={fullName}
                        onChangeText={setFullName}
                    />
                </View>
                <View className="mb-4">
                    <Input
                        variant="classic"
                        label="Adress"
                        placeholder="Din adress"
                        value={address}
                        onChangeText={setAddress}
                    />
                </View>
                <View className="mb-4">
                    <Input
                        variant="classic"
                        label="Personnummer"
                        placeholder="ÅÅÅÅMMDD-XXXX"
                        value={ssn}
                        onChangeText={setSsn}
                        keyboardType="numeric"
                    />
                </View>
                <Section
                    title="Ladda upp ID"
                    titleSize="md"
                    padding="sm"
                >
                    <ThemedText className="text-base mb-2">
                        Ladda upp en bild på ditt ID (t.ex. körkort eller pass)
                    </ThemedText>
                    <TouchableOpacity
                        onPress={handleAddIdImage}
                        activeOpacity={1}
                        className="w-full h-32 mb-6 items-center justify-center rounded-lg border border-dashed border-gray-400 dark:border-gray-600 bg-white dark:bg-dark-secondary"
                    >
                        <Icon name="Plus" size={30} className="text-gray-400" />
                    </TouchableOpacity>
                    <View className="flex-row flex-wrap gap-4">
                        {idImages.map((uri, idx) => (
                            <Image
                                key={idx}
                                source={{ uri }}
                                className="w-24 h-24 rounded-lg"
                            />
                        ))}
                    </View>
                </Section>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

export default function OnboardingScreen() {
    const [data, setData] = useState<OnboardingData>({
        profession: '',
        profileImage: '',
        coverImage: '',
        bio: '',
        categories: [],
        platforms: [],
    });

    const updateData = (updates: Partial<OnboardingData>) => {
        if (updates.socials) {
            setData(current => ({
                ...current,
                socials: { ...current.socials, ...updates.socials }
            }));
        } else {
            setData(current => ({ ...current, ...updates }));
        }
    };

    return (
        <MultiStep
            onComplete={async () => {
                try {
                    const auth = getAuth();
                    const currentUser = auth.currentUser;

                    if (!currentUser) {
                        console.error('Ingen användare är inloggad.');
                        return;
                    }

                    // Ensure profileImage and coverImage are passed to Firestore
                    await updateUserProfile(currentUser.uid, {
                        profession: data.profession,
                        categories: data.categories,
                        platforms: data.platforms,
                        bio: data.bio,
                        profileImage: data.profileImage,
                        coverImage: data.coverImage,
                        socials: data.socials,
                        experience: data.experience, // 👈 lägg till detta
                    });

                    // Update Firebase Auth profile so AuthContext is notified
                    await updateProfile(currentUser, {
                        displayName: data.bio || '',
                        photoURL: data.profileImage || '',
                    });

                    router.push({
                        pathname: '/screens/user-profile',
                        params: {}
                    });
                } catch (error) {
                    console.error('Fel vid uppdatering av användarprofil:', error);
                }
            }}
            onClose={() => router.push('/(drawer)/(tabs)/')}
            showStepIndicator={false}
        >
            <Step title="Creator Type">
                <CreatorTypeStep data={data} updateData={updateData} />
            </Step>
            <Step title="Erfarenhet">
                <ExperienceStep data={data} updateData={updateData} />
            </Step>
            <Step title="Kategorier">
                <CategoriesStep data={data} updateData={updateData} />
            </Step>
            <Step title="Plattformar">
                <PlatformsStep data={data} updateData={updateData} />
            </Step>
            <Step title="Socials">
                <SocialsStep data={data} updateData={updateData} />
            </Step>
            <Step title="Portfolio">
                <PortfolioStep
                    data={data}
                    updateData={updateData}
                />
            </Step>
            <Step title="Profile">
                <ProfileDetailsStep
                    data={data}
                    updateData={updateData}
                />
            </Step>
            <Step title="Verifiering">
                <VerificationStep
                    data={data}
                    updateData={updateData}
                />
            </Step>
            <Step title="Success">
                <SuccessStep
                    data={data}
                    updateData={updateData}
                />
            </Step>
        </MultiStep>
    );
}