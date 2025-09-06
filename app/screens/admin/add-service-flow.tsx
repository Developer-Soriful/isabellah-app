import { Image, Pressable, Text, View, Alert, BackHandler, Easing, StyleSheet, ActivityIndicator, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import ActionSheet, { ActionSheetRef, FlatList } from 'react-native-actions-sheet';
import Icon from '@/components/Icon';
import { useNavigation } from '@react-navigation/native';
import useThemeColors from '@/app/contexts/ThemeColors';

import Input from '@/components/forms/Input';
import Select from '@/components/forms/Select';

import ServiceVariantCreator from '@/components/ServiceVariantCreator';
import { MultipleImagePicker } from '@/components/MultipleImagePicker';
import ThemedText from '@/components/ThemedText';
import MultiStep, { Step } from '@/components/MultiStep';
import { Button } from '@/components/Button';

import { categories, taskTypes } from '../../constants/metaOptions';

import { db } from '@/firebaseConfig';
import { collection, addDoc, Timestamp, doc, getDoc, setDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

import { useLocalSearchParams } from 'expo-router';

const AddServiceFlow = () => {
    const navigation = useNavigation();
    const { serviceId } = useLocalSearchParams();
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    
    const [selectedTaskType, setSelectedTaskType] = useState<string | null>(null);

    const categorySheetRef = useRef<ActionSheetRef>(null);
    const [selectedCategory, setSelectedCategory] = useState<any>(null);
    
    // Define state for form data
    const [serviceName, setServiceName] = useState('');
    const [description, setDescription] = useState('');
    const [basePrice, setBasePrice] = useState('');
    const [baseDeliveryTime, setBaseDeliveryTime] = useState('');
    const [serviceVariants, setServiceVariants] = useState<any[]>([]);

    useEffect(() => {
        const fetchService = async () => {
            if (serviceId) {
                const docRef = doc(db, 'services', serviceId as string);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    const data = docSnap.data();
                    setServiceName(data.title || '');
                    setDescription(data.description || '');
                    setSelectedCategory(data.category || null);
                    setSelectedTaskType(data.taskType || null);
                    setBasePrice(data.basePrice?.toString() || '');
                    setBaseDeliveryTime(data.baseDeliveryTime?.toString() || '');
                    setServiceVariants(data.serviceVariants || []);
                }
            }
        };

        fetchService();
    }, [serviceId]);
    
    const handleDeleteService = () => {
        Alert.alert(
            "Delete service?",
            "Are you sure you want to delete the service?",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Exit", onPress: () => navigation.goBack() },
            ]
        );
    };

    const handleClose = () => {
        Alert.alert(
            "Exit Session",
            "Are you sure you want to go back? Your progress will not be saved.",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Exit", onPress: () => navigation.goBack() },
            ]
        );
        return true; // Prevent default back behavior
    };

    const handleComplete = async () => {
        if (!basePrice.trim() || !baseDeliveryTime.trim()) {
            Alert.alert("Vänligen fyll i baspris och normal leveranstid innan du slutför.");
            return;
        }

        try {
            const auth = getAuth();
            const user = auth.currentUser;

            if (!user) {
                Alert.alert("Fel", "Ingen användare är inloggad.");
                return;
            }

            const serviceData = {
                userId: user.uid,
                userEmail: user.email,
                title: serviceName,
                description,
                category: selectedCategory,
                taskType: selectedTaskType,
                basePrice: Number(basePrice),
                baseDeliveryTime: Number(baseDeliveryTime),
                updatedAt: Timestamp.now(),
                serviceVariants: serviceVariants,
            };

            if (serviceId) {
                const serviceRef = doc(db, "services", serviceId as string);
                await setDoc(serviceRef, serviceData, { merge: true });
                console.log("Service updated successfully");
            } else {
                const newDoc = await addDoc(collection(db, "services"), {
                    ...serviceData,
                    createdAt: Timestamp.now(),
                });
                console.log("Service created successfully with ID:", newDoc.id);
            }

            navigation.goBack();
        } catch (error) {
            console.error("Fel vid uppladdning av uppdrag:", error);
            Alert.alert("Fel", "Något gick fel när uppdraget skulle sparas.");
        }
    };

    const validateStep = (index: number) => {
        switch (index) {
            case 0:
                return !!selectedTaskType;
            case 1:
                return !!serviceName && !!description && !!selectedCategory;
            case 2:
                return !!basePrice.trim() && !!baseDeliveryTime.trim();
            default:
                return true;
        }
    };
    
    const handleStepChange = (nextStep: number) => {
        if (!validateStep(currentStepIndex)) {
            Alert.alert("Vänligen fyll i alla obligatoriska fält innan du går vidare.");
            return false;
        }
        setCurrentStepIndex(nextStep);
        return true;
    };
    
    // Handle hardware back button
    useEffect(() => {
        const backHandler = BackHandler.addEventListener("hardwareBackPress", () => {
            if (currentStepIndex > 0) {
                setCurrentStepIndex((prev) => prev - 1);
                return true; // Prevent default back behavior
            } else {
                handleClose();
                return true;
            }
        });
        return () => backHandler.remove();
    }, [currentStepIndex]);

    return (
        <View className='bg-light-primary flex-1 dark:bg-dark-primary'>
            <View className='absolute top-4 left-4 z-10'>
                <Pressable onPress={handleDeleteService} className='w-12 h-12 rounded-full items-center justify-center'>
                    <Icon name="Trash2" size={25} />
                </Pressable>
            </View>
            
            <MultiStep
                onComplete={handleComplete}
                onClose={() => navigation.goBack()}
                showHeader={true}
                showStepIndicator={true}
                onStepChange={handleStepChange}
            >
                <Step title="Category">
                    <View className="px-4 pt-6">
                        <Text className='dark:text-white text-2xl font-medium mb-6'>Vad är detta för typ av uppdrag?</Text>
                        {taskTypes.map((task) => (
                            <PickerBox
                                key={task.value}
                                title={task.label}
                                description={task.description}
                                selected={selectedTaskType === task.value}
                                onPress={() => setSelectedTaskType(task.value)}
                            />
                        ))}
                    </View>
                </Step>
                
                <Step title="Grundläggande information">
                    <View className="px-4 pt-6">
                        <ThemedText className='text-2xl font-medium'>Grundläggande information</ThemedText>
                        <ThemedText className='text-light-subtext dark:text-dark-subtext text-sm mb-4'>Beskriv ditt uppdrag med några meningar och lägg till bilder</ThemedText>

                        <MultipleImagePicker />
                        <View className='mt-6'>
                            <Input rightIcon='Tag' label="Titel på uppdrag" value={serviceName} onChangeText={setServiceName} />
                            <Input
                                label="Kategori"
                                value={selectedCategory?.label || ''}
                                onPressIn={() => categorySheetRef.current?.show()}
                                editable={false}
                                rightIcon="ChevronDown"
                            />
                            <Input isMultiline label="Beskrivning" value={description} onChangeText={setDescription} />
                        </View>
                    </View>
                </Step>
                
                <Step title="Pris">
                    <View className="px-4 pt-6">
                        <ThemedText className='text-2xl font-medium'>Pris</ThemedText>
                        <ThemedText className='text-light-subtext dark:text-dark-subtext text-sm mb-4'>Ange ett baspris för ditt uppdrag</ThemedText>
                        <Input
                            keyboardType="numeric"
                            label="Baspris (SEK)"
                            value={basePrice}
                            onChangeText={setBasePrice}
                        />
                        <Input
                            keyboardType="numeric"
                            label="Normal leveranstid (dagar)"
                            value={baseDeliveryTime}
                            onChangeText={setBaseDeliveryTime}
                        />
                        <ThemedText className='text-light-subtext dark:text-dark-subtext text-xs mt-0.5 ml-1 mb-2'>
                            Om uppdraget kräver att en fysisk produkt skickas till dig, räknas leveranstiden från och med den dag du mottagit produkten.
                        </ThemedText>
                        <View className='mt-8 flex-row items-center'>
                            <View className='mr-auto'>
                                <ThemedText className=' text-xl font-medium'>Tillval</ThemedText>
                                <ThemedText className='text-light-subtext dark:text-dark-subtext text-sm mb-4'>Paketalternativ, längd, leveranstid</ThemedText>
                            </View>
                            <Suggestion isOptions />
                        </View>
                        <ServiceVariantCreator
                            value={serviceVariants}
                            onVariantsChange={(variants) => setServiceVariants(variants)}
                        />
                        <View className='h-20 w-full' />
                    </View>
                </Step>
            </MultiStep>

            <ActionSheet
                ref={categorySheetRef}
                containerStyle={{
                    backgroundColor: useThemeColors().bg,
                    borderTopLeftRadius: 20,
                    borderTopRightRadius: 20,
                    paddingBottom: 20,
                    paddingTop: 12,
                    paddingHorizontal: 20,
                }}
            >
                <FlatList
                    style={{ maxHeight: 280 }}
                    data={categories}
                    keyExtractor={(item) => item.value}
                    renderItem={({ item }) => (
                        <Pressable
                            onPress={() => {
                                setSelectedCategory(item);
                                categorySheetRef.current?.hide();
                            }}
                            className="py-3 px-2"
                        >
                            <Text className="text-base">{item.label}</Text>
                        </Pressable>
                    )}
                />
            </ActionSheet>
        </View>
    );
}

interface PickerBoxProps {
    title: string;
    description: string;
    selected: boolean;
    onPress: () => void;
}

const PickerBox: React.FC<PickerBoxProps> = ({ title, description, selected, onPress }) => {
    return (
        <Pressable
            onPress={onPress}
            className={`w-full p-4 relative items-center flex-row justify-between rounded-lg border ${selected ? 'border-sky-500 border-2 mb-[8px]' : 'mb-[10px] border-black/40 dark:border-white/40'}`}
        >
            <View>
                <ThemedText className="text-sm font-medium line-clamp-1">{title}</ThemedText>
                <ThemedText className="text-xs">{description}</ThemedText>
            </View>
        </Pressable>
    );
};

interface SuggestionProps {
    isOptions?: boolean;
}

export const Suggestion: React.FC<SuggestionProps> = ({ isOptions }) => {
    const colors = useThemeColors();
    const actionSheetRef = useRef<ActionSheetRef>(null);

    const handlePresentModal = () => {
        actionSheetRef.current?.show();
    };

    return (
        <>
            <Pressable onPress={handlePresentModal} className='h-[40px] w-[40px] bg-light-secondary dark:bg-dark-secondary rounded-full flex flex-row items-center justify-center'>
                <Icon name="Search" size={20} />
            </Pressable>
            <ActionSheet
                ref={actionSheetRef}
                containerStyle={{
                    backgroundColor: colors.bg,
                    borderTopLeftRadius: 20,
                    borderTopRightRadius: 20
                }}
            >
                <View className="p-4">
                    <ThemedText className='text-sm font-bold mx-auto mb-4'>Suggestions</ThemedText>
                    <View className='w-full'>
                        {isOptions ? (
                            <>
                                <SuggestionItem hasCheckbox title="Paketalternativ" description="Basic, Standard, Premium" />
                                <SuggestionItem hasCheckbox title="Leveranstid" description="1 day, 3 days, 7 days, 14 days" />
                                <SuggestionItem hasCheckbox title="Revideringar" description="1 revision, 3 revisions, Unlimited" />
                                <SuggestionItem hasCheckbox title="Ytterligare tjänster" description="Source files, Commercial use, Rush delivery" />
                                <SuggestionItem hasCheckbox title="Antal koncept" description="1, 3, 5, 10 concepts" />
                            </>
                        ) : (
                            <>
                                <SuggestionItem title="Logo Design Package" description="Professional logo design with multiple concepts and revisions until satisfaction." />
                                <SuggestionItem title="Website Development" description="Custom website development with responsive design and SEO optimization." />
                                <SuggestionItem title="Social Media Management" description="Content creation, scheduling, and engagement for your social media accounts." />
                                <SuggestionItem title="Content Writing" description="High-quality, SEO-optimized content for blogs, websites, and marketing materials." />
                                <SuggestionItem title="UI/UX Design" description="User-centered interface design for web and mobile applications." />
                                <SuggestionItem title="Video Editing" description="Professional video editing for marketing, social media, or personal content." />
                                <SuggestionItem title="SEO Optimization" description="Improve your website's visibility in search engines with targeted optimization." />
                                <SuggestionItem title="Mobile App Development" description="Custom mobile application development for iOS and Android platforms." />
                            </>
                        )}
                    </View>
                </View>
            </ActionSheet>
        </>
    )
}

interface SuggestionItemProps {
    title: string;
    description: string;
    hasCheckbox?: boolean;
}

export const SuggestionItem: React.FC<SuggestionItemProps> = ({ title, description, hasCheckbox }) => {
    return (
        <Pressable onPress={() => {}} className='py-5 border-b border-light-secondary dark:border-dark-secondary flex flex-row items-center'>
            <View className='flex-1 pr-4'>
                <ThemedText className='text-base font-semibold'>{title}</ThemedText>
                <ThemedText numberOfLines={1} className='text-xs text-light-subtext dark:text-dark-subtext'>{description}</ThemedText>
            </View>
           
        </Pressable>
    )
}

export default AddServiceFlow;