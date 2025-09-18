import React, { useState } from 'react';
import { View, Pressable, Modal, ScrollView, Keyboard, Alert, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAvoidingView, Platform } from 'react-native';
import Icon, { IconName } from './Icon';
import Input from './forms/Input';
import ThemedText from './ThemedText';
import useThemeColors from '@/app/contexts/ThemeColors';
import { Button } from './Button';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { useAuth } from '@/app/contexts/AuthContext';

interface ServiceVariantCreatorProps {
    value: {
        variantTitle: string;
        variantValues: {
            variantValue: string;
            variantPrice: string;
            variantDays: string;
        }[];
    }[];
    onVariantsChange?: (variants: {
        variantTitle: string;
        variantValues: {
            variantValue: string;
            variantPrice: string;
            variantDays: string;
        }[];
    }[]) => void;
}

interface Option {
    name: string;
    values: { value: string; price: string; deliveryDays: string }[];
}

interface Variant extends Record<string, string | null> {
    price: string;
    deliveryDays: string;
}

const ServiceVariantCreator: React.FC<ServiceVariantCreatorProps> = ({ value, onVariantsChange }) => {
    const colors = useThemeColors();
    const [options, setOptions] = useState<Option[]>(() =>
      value.map((variant) => ({
          name: variant.variantTitle,
          values: variant.variantValues.map(v => ({
              value: v.variantValue,
              price: v.variantPrice,
              deliveryDays: v.variantDays
          }))
      }))
    );
    const [variants, setVariants] = useState<Variant[]>([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [currentOption, setCurrentOption] = useState<Option>({ name: '', values: [{ value: '', price: '', deliveryDays: '' }] });
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const { user } = useAuth();

    const addOption = () => {
        if (options.length < 3) {
            setModalVisible(true);
            setCurrentOption({ name: '', values: [{ value: '', price: '', deliveryDays: '' }] });
            setEditingIndex(null);
        }
    };

    const editOption = (index: number) => {
        setCurrentOption(options[index]);
        setEditingIndex(index);
        setModalVisible(true);
    };

    const handleSaveOption = async () => {
        const trimmedValues = currentOption.values.filter(v => v.value.trim());

        if (!currentOption.name.trim()) {
            Alert.alert("Missing Option Name", "Please enter an option name before saving.");
            return;
        }

        if (trimmedValues.length === 0) {
            Alert.alert("Missing Values", "Please enter at least one value before saving.");
            return;
        }

        let updatedOptions = [...options];
        if (editingIndex !== null) {
            updatedOptions[editingIndex] = { ...currentOption, values: trimmedValues };
        } else {
            updatedOptions.push({ ...currentOption, values: trimmedValues });
        }

        setOptions(updatedOptions);

        // Format data to match desired Firebase structure
        const formattedVariants = updatedOptions.map(option => ({
          variantTitle: option.name,
          variantValues: option.values.map(v => ({
            variantValue: v.value,
            variantPrice: v.price,
            variantDays: v.deliveryDays
          }))
        }));

        if (typeof onVariantsChange === 'function') {
          onVariantsChange(formattedVariants);
        }

        setModalVisible(false);
        generateVariants(updatedOptions);
    };


    const addValue = () => {
        // Adds a new empty value to the current option values
        setCurrentOption(prevOption => ({
            ...prevOption,
            values: [...prevOption.values, { value: '', price: '', deliveryDays: '' }]
        }));
    };
    const deleteOption = () => {
        if (editingIndex === null) return;
        let updatedOptions = [...options];
        updatedOptions.splice(editingIndex, 1); // Removes the option at the index being edited
        setOptions(updatedOptions);
        setModalVisible(false);
        generateVariants(updatedOptions); // Update variants after deleting an option
    };

    const removeValue = (index: number) => {
        let updatedValues = [...currentOption.values];
        updatedValues.splice(index, 1);
        setCurrentOption({ ...currentOption, values: updatedValues.length ? updatedValues : [{ value: '', price: '', deliveryDays: '' }] });
    };

    const generateVariants = (updatedOptions: Option[]) => {
        let combinations = updatedOptions.reduce((acc: Record<string, string>[], option) => {
            if (acc.length === 0) return option.values.map(v => ({ [option.name]: v.value, price: v.price, deliveryDays: v.deliveryDays }));
            return acc.flatMap(prev =>
                option.values.map(v => ({
                    ...prev,
                    [option.name]: v.value,
                    price: v.price,
                    deliveryDays: v.deliveryDays
                }))
            );
        }, []);
        setVariants(combinations.map(variant => ({
            ...variant,
            price: variant.price ?? '',
            deliveryDays: variant.deliveryDays ?? ''
        })));
    };



    return (
        <>

            <View className={`mb-2  border-neutral-400 rounded-xl mt-2 overflow-hidden ${options.length > 0 ? 'border' : ''}`}>
                {options.map((option, index) => (
                    <Pressable onPress={() => editOption(index)} key={index} className="p-4 border-b border-neutral-300 -mb-px">
                        <View className="flex-row justify-between items-center">
                            <ThemedText className="font-semibold">{option.name}</ThemedText>
                            <View className="rounded-lg">
                                <Icon name="Edit" size={20} />
                            </View>
                        </View>
                        <View className="flex-row flex-wrap gap-1 mt-1">
                            {option.values.map((value, i) => (
                                <View key={i} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-lg text-sm">
                                    <ThemedText key={i} className="text-sm">{value.value}</ThemedText>
                                </View>
                            ))}
                        </View>
                    </Pressable>
                ))}

            </View>
            {options.length < 3 ? (
                <Pressable
                    onPress={addOption} // Calls addValue to add a new empty input
                    className=" py-3 px-4 rounded-lg border border-neutral-400 items-center flex-row justify-center relative z-50"
                >
                    <Icon name="Plus" size={20} />
                    <Text className="dark:text-white ml-2">Lägg till alternativ </Text>
                </Pressable>
            )
                :
                <View className=" py-3 px-4 rounded-lg bg-neutral-100 items-center flex-row justify-center relative z-50">
                    <Text className="dark:text-white text-neutral-400">You've reached 3 options limit </Text>
                </View>
            }


            <Modal visible={modalVisible} transparent animationType="slide">
                <SafeAreaView className='flex-1 bg-light-primary dark:bg-dark-primary'>
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                        className="flex-1 w-full bg-light-primary dark:bg-dark-primary"
                    >
                        <View className='flex-row w-full justify-between px-4'>
                            <Pressable onPress={() => setModalVisible(false)} className='w-12 h-12 rounded-full items-start justify-center'>
                                <Icon name="X" size={25} />
                            </Pressable>
                            <View className='flex-row'>
                                <Pressable
                                    onPress={() => {
                                        Alert.alert(
                                            "Delete Option",
                                            "Are you sure you want to delete this option?",
                                            [
                                                { text: "Cancel", style: "cancel" },
                                                { text: "Delete", style: "destructive", onPress: () => deleteOption() },
                                            ]
                                        );
                                    }}
                                    className='w-12 h-12  rounded-full items-center justify-center'>
                                    <Icon name="Trash" size={18} />
                                </Pressable>
                                <Button
                                    onPress={() => {
                                        console.log("Save button pressed");
                                        handleSaveOption();
                                    }}
                                    title="Save"
                                    size="medium"
                                    className="bg-black dark:bg-white px-6 items-center ml-2 justify-center"
                                />
                            </View>
                        </View>
                        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
                            <View className="px-4 w-full mt-8">
                                <ThemedText className='text-xl font-medium'>Typ</ThemedText>
                                <ThemedText className='text-sm w-full mb-4'>Exempel: Pakettyp, leveranstid, antal revideringar</ThemedText>
                                <Input label="Typ" value={currentOption.name} onChangeText={(text) => setCurrentOption({ ...currentOption, name: text })} />
                                <ThemedText className='text-xl font-medium mt-8'>Värden</ThemedText>
                                <ThemedText className='text-light-subtext dark:text-dark-subtext text-sm w-full'>Exempel: Bas, Standard, Premium</ThemedText>
                                <View className='mt-3 border border-neutral-500 rounded-lg relative'>
                                    {currentOption.values.map((item, index) => (
                                        <View key={index} className="border-b border-neutral-400 p-4">
                                            <Input
                                                label="Värde"
                                                value={item.value}
                                                containerClassName="mb-1"
                                                onChangeText={(text) => {
                                                    const updatedValues = currentOption.values.map((val, i) => (
                                                        i === index ? { ...val, value: text } : val
                                                    ));
                                                    setCurrentOption({ ...currentOption, values: updatedValues });
                                                }}
                                            />
                                            <View className="flex-row gap-4 mt-0">
                                                <View className="flex-1">
                                                    <Input
                                                        label="Pris"
                                                        keyboardType="numeric"
                                                        value={item.price}
                                                        onChangeText={(text) => {
                                                            const updatedValues = currentOption.values.map((val, i) => (
                                                                i === index ? { ...val, price: text } : val
                                                            ));
                                                            setCurrentOption({ ...currentOption, values: updatedValues });
                                                        }}
                                                    />
                                                </View>
                                                <View className="flex-1">
                                                    <Input
                                                        label="Dagar"
                                                        keyboardType="numeric"
                                                        value={item.deliveryDays}
                                                        onChangeText={(text) => {
                                                            const updatedValues = currentOption.values.map((val, i) => (
                                                                i === index ? { ...val, deliveryDays: text } : val
                                                            ));
                                                            setCurrentOption({ ...currentOption, values: updatedValues });
                                                        }}
                                                    />
                                                </View>
                                            </View>
                                            <Pressable onPress={() => removeValue(index)} className="mt-2">
                                                <Icon name="Trash" size={20} />
                                            </Pressable>
                                        </View>
                                    ))}
                                    <Pressable
                                        onPress={addValue}
                                        className="py-3 px-4 rounded-lg items-center flex-row justify-center"
                                    >
                                        <Icon name="Plus" size={20} />
                                        <ThemedText className="ml-2">Lägg till värde</ThemedText>
                                    </Pressable>
                                </View>
                            </View>
                        </ScrollView>
                    </KeyboardAvoidingView>
                </SafeAreaView>
            </Modal>

        </>
    );
};

export default ServiceVariantCreator;
