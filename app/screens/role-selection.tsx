import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/Button';

interface Role {
  id: 'buyer' | 'creator';
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  benefits: string[];
  color: string;
  gradient: string;
}

const RoleSelectionScreen = () => {
  const [selectedRole, setSelectedRole] = useState<'buyer' | 'creator' | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const roles: Role[] = [
    {
      id: 'buyer',
      title: "I'm looking to hire",
      subtitle: 'Find Services',
      description: 'Get your projects done by talented freelancers',
      icon: 'search',
      benefits: [
        'Browse thousands of services',
        'Work with top-rated professionals',
        'Secure payments & money-back guarantee',
        'Get projects done quickly',
      ],
      color: 'bg-soft-lavender',
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      id: 'creator',
      title: "I'm here to create",
      subtitle: 'Offer Services',
      description: 'Start earning by offering your skills and creativity',
      icon: 'brush',
      benefits: [
        'Showcase your creative portfolio',
        'Set your own prices & schedule',
        'Access to millions of buyers',
        'Build your personal brand',
      ],
      color: 'bg-light-nude-pink',
      gradient: 'from-purple-500 to-purple-600',
    },
  ];

  const handleRoleSelect = (roleId: 'buyer' | 'creator') => {
    setSelectedRole(roleId);
  };

  const handleContinue = async () => {
    if (!selectedRole) {
      Alert.alert('Please select a role', 'Choose whether you want to buy or sell services');
      return;
    }

    setIsLoading(true);

    try {
      // Here you would typically save the role to your backend/storage
      // await saveUserRole(selectedRole);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Navigate based on role
      if (selectedRole === 'creator') {
        router.replace('./onboarding-start');
      } else {
        router.replace('./onboarding-business');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const RoleCard = ({ role }: { role: Role }) => {
    const isSelected = selectedRole === role.id;

    return (
      <TouchableOpacity
        onPress={() => handleRoleSelect(role.id)}
        className={`relative mb-4 overflow-hidden rounded-2xl border-2 bg-white p-6 transition-all duration-200 dark:bg-gray-800 ${
          isSelected
            ? `border-${role.id === 'buyer' ? 'blue' : 'purple'}-500`
            : 'border-transparent'
        } `}
        activeOpacity={0.8}
        style={{
          shadowColor: isSelected ? (role.id === 'buyer' ? '#3B82F6' : '#8B5CF6') : '#000',
          shadowOffset: { width: 0, height: isSelected ? 8 : 2 },
          shadowOpacity: isSelected ? 0.3 : 0.1,
          shadowRadius: isSelected ? 12 : 4,
          elevation: isSelected ? 8 : 2,
        }}>
        {/* Selection indicator */}
        {isSelected && (
          <View className="absolute right-4 top-4 z-10">
            <View
              className={`h-6 w-6 rounded-full ${role.id === 'buyer' ? 'bg-soft-lavender' : 'bg-light-nude-pink'} items-center justify-center`}>
              <Ionicons name="checkmark" size={16} color="white" />
            </View>
          </View>
        )}

        {/* Header */}
        <View className="mb-4 flex-row items-center">
          <View className={`h-12 w-12 rounded-xl ${role.color} mr-4 items-center justify-center`}>
            <Ionicons name={role.icon as any} size={24} color="white" />
          </View>
          <View className="flex-1">
            <Text className="text-lg font-bold text-gray-900 dark:text-white">{role.title}</Text>
            <Text className="text-sm text-gray-600 dark:text-gray-300">{role.subtitle}</Text>
          </View>
        </View>

        {/* Description */}
        <Text className="mb-4 text-sm text-gray-600 dark:text-gray-300">{role.description}</Text>

        {/* Benefits */}
        <View className="space-y-2">
          {role.benefits.map((benefit, index) => (
            <View key={index} className="flex-row items-center">
              <Ionicons
                name="checkmark-circle"
                size={16}
                color={role.id === 'buyer' ? '#A18CFF' : '#e6a1aa'}
              />
              <Text className="ml-2 flex-1 text-xs text-gray-500 dark:text-gray-400">
                {benefit}
              </Text>
            </View>
          ))}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <View className="flex-1 px-6 py-8">
        {/* Header */}
        <View className="mb-8 items-center">
          <View className="mb-4 h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600">
            <Ionicons name="people" size={32} color="black" />
          </View>
          <Text className="mb-2 text-center text-2xl font-bold text-gray-900 dark:text-white">
            How do you plan to use our platform?
          </Text>
          <Text className="text-center text-base text-gray-600 dark:text-gray-300">
            Choose your role to get started with a personalized experience
          </Text>
        </View>

        {/* Role Cards */}
        <View className="flex-1">
          {roles.map((role) => (
            <RoleCard key={role.id} role={role} />
          ))}
        </View>

        {/* Continue Button */}
        <View className="pt-6">
          <Button
            title="Continue"
            onPress={handleContinue}
            className={`text-lg font-semibold ${selectedRole ? 'text-white' : 'text-gray-500'}`}
            disabled={!selectedRole || isLoading}
            loading={isLoading}
            size="large"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default RoleSelectionScreen;
