import React, { useState } from 'react';
import { View, Pressable, StyleSheet, Text, ScrollView } from 'react-native';
import { Link, router } from 'expo-router';
import Input from '@/components/forms/Input';
import ThemedText from '@/components/ThemedText';
import { Button } from '@/components/Button';
import useThemeColors from '@/app/contexts/ThemeColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { registerUser } from '@/services/auth/registerUser';
import { useBusinessMode } from '../../global-contexts/BusinesModeContext';
import { useAuth } from '../../global-contexts/AuthContext';

export default function SignupScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [strengthText, setStrengthText] = useState('');

  // Role selection state
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [roleError, setRoleError] = useState(false);

  // Context hooks
  const { setIsBusinessMode } = useBusinessMode();
  const { login } = useAuth();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setEmailError('E-post krävs');
      return false;
    } else if (!emailRegex.test(email)) {
      setEmailError('Ange en giltig e-postadress');
      return false;
    }
    setEmailError('');
    return true;
  };

  const checkPasswordStrength = (password: string) => {
    let strength = 0;
    let feedback = [];

    // Length check
    if (password.length >= 8) {
      strength += 25;
    } else {
      feedback.push('Minst 8 tecken');
    }

    // Uppercase check
    if (/[A-Z]/.test(password)) {
      strength += 25;
    } else {
      feedback.push('Minst en stor bokstav krävs');
    }

    // Lowercase check
    if (/[a-z]/.test(password)) {
      strength += 25;
    } else {
      feedback.push('Minst en liten bokstav krävs');
    }

    // Numbers or special characters check
    if (/[0-9!@#$%^&*(),.?":{}|<>]/.test(password)) {
      strength += 25;
    } else {
      feedback.push('Lägg till siffra eller specialtecken');
    }

    setPasswordStrength(strength);
    setStrengthText(feedback.join(' • ') || 'Starkt lösenord!');
    return strength >= 75;
  };

  const validatePassword = (password: string) => {
    if (!password) {
      setPasswordError('Lösenord krävs');
      return false;
    } else if (password.length < 8) {
      setPasswordError('Lösenord måste vara minst 8 tecken');
      return false;
    }
    const isStrong = checkPasswordStrength(password);
    if (!isStrong) {
      setPasswordError('Skapa ett starkare lösenord');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const validateConfirmPassword = (confirmPassword: string) => {
    if (!confirmPassword) {
      setConfirmPasswordError('Bekräfta lösenord krävs');
      return false;
    } else if (confirmPassword !== password) {
      setConfirmPasswordError('Lösenorden matchar inte');
      return false;
    }
    setConfirmPasswordError('');
    return true;
  };

  const handleSignup = async () => {
    if (!selectedRole) {
      setRoleError(true);
      return;
    } else {
      setRoleError(false);
    }
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    const isConfirmPasswordValid = validateConfirmPassword(confirmPassword);

    if (isEmailValid && isPasswordValid && isConfirmPasswordValid) {
      setIsLoading(true);
      try {
        await registerUser({
          email,
          password,
          firstName,
          lastName,
          role: selectedRole === 'creator' ? 'creator' : 'business',
        });

        // Set business mode based on role
        if (selectedRole === 'creator') {
          setIsBusinessMode(true);
        } else {
          setIsBusinessMode(false);
        }

        // Create user object and login
        const userData = {
          uid: 'user-' + Date.now(),
          email: email,
          firstName: firstName,
          lastName: lastName,
          role: selectedRole as 'creator' | 'business',
        };
        
        login(userData);

        setIsLoading(false);

        // Navigate to onboarding based on role
        if (selectedRole === 'creator') {
          router.replace('./onboarding-start');
        } else {
          router.replace('./onboarding-business');
        }
      } catch (error) {
        console.error('Registration failed:', error);
        setIsLoading(false);
        // Optional: show user-friendly error message
      }
    }
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider}`);
    // Implement social login logic here
  };

  return (
    <ScrollView
      className="flex-1 bg-light-primary dark:bg-dark-primary"
      style={{ paddingTop: insets.top }}
      contentContainerStyle={{ padding: 24, paddingBottom: insets.bottom + 20 }}
      keyboardShouldPersistTaps="handled">
      <View>
        <View className="mt-8">
          <ThemedText className="mb-14 font-outfit-bold text-4xl">
            Multia<Text className="text-highlight">.</Text>
          </ThemedText>
          <ThemedText className="mb-4 text-xl font-bold">Skapa konto</ThemedText>

          <View className="flex-row justify-between">
            <View className="mr-2 flex-1">
              <Input
                label="Förnamn"
                value={firstName}
                onChangeText={(text) => setFirstName(text)}
                autoCapitalize="words"
              />
            </View>
            <View className="ml-2 flex-1">
              <Input
                label="Efternamn"
                value={lastName}
                onChangeText={(text) => setLastName(text)}
                autoCapitalize="words"
              />
            </View>
          </View>

          <Input
            label="Email"
            //leftIcon="mail"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (emailError) validateEmail(text);
            }}
            error={emailError}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />

          <Input
            label="Lösenord"
            //leftIcon="lock"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              checkPasswordStrength(text);
              if (passwordError) validatePassword(text);
            }}
            error={passwordError}
            isPassword={true}
            autoCapitalize="none"
          />

          <Input
            label="Bekräfta lösenord"
            //leftIcon="lock"
            value={confirmPassword}
            onChangeText={(text) => {
              setConfirmPassword(text);
              if (confirmPasswordError) validateConfirmPassword(text);
            }}
            error={confirmPasswordError}
            isPassword={true}
            autoCapitalize="none"
          />
          {password.length > 0 && (
            <View className="mb-4">
              <View className="h-1 w-full overflow-hidden rounded-full bg-light-secondary dark:bg-dark-secondary">
                <View
                  className={`h-full rounded-full ${passwordStrength >= 75 ? 'bg-green-500' : passwordStrength >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                  style={{ width: `${passwordStrength}%` }}
                />
              </View>
              <ThemedText className="mt-1 text-xs text-light-subtext dark:text-dark-subtext">
                {strengthText}
              </ThemedText>
            </View>
          )}

          <View className="mb-6 flex-row justify-center space-x-4">
            <Pressable
              onPress={() => {
                setSelectedRole('creator');
                setRoleError(false);
              }}
              className={`rounded-full border px-8 py-4 ${
                selectedRole === 'creator'
                  ? 'border-black bg-black'
                  : roleError
                    ? 'border-red-500 bg-gray-200'
                    : 'border-gray-200 bg-gray-200'
              }`}
              android_ripple={{ color: 'rgba(0,0,0,0.1)' }}>
              <ThemedText
                className={`text-sm font-semibold ${
                  selectedRole === 'creator' ? 'text-white' : 'text-gray-700'
                }`}>
                Kreatör
              </ThemedText>
            </Pressable>
            <Pressable
              onPress={() => {
                setSelectedRole('business');
                setRoleError(false);
              }}
              className={`rounded-full border px-8 py-4 ${
                selectedRole === 'business'
                  ? 'border-black bg-black'
                  : roleError
                    ? 'border-red-500 bg-gray-200'
                    : 'border-gray-200 bg-gray-200'
              }`}
              android_ripple={{ color: 'rgba(0,0,0,0.1)' }}>
              <ThemedText
                className={`text-sm font-semibold ${
                  selectedRole === 'business' ? 'text-white' : 'text-gray-700'
                }`}>
                Företagare
              </ThemedText>
            </Pressable>
          </View>

          <Button
            title="Skapa konto"
            onPress={handleSignup}
            loading={isLoading}
            size="large"
            className="mb-6"
          />

          <View className="flex-row justify-center">
            <ThemedText className="text-light-subtext dark:text-dark-subtext">
              Har du redan ett konto?{' '}
            </ThemedText>
            <Link href="/screens/login" asChild>
              <Pressable>
                <ThemedText className="underline">Logga in</ThemedText>
              </Pressable>
            </Link>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
