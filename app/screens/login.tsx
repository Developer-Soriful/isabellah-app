import React, { useState } from 'react';
import { View, Pressable, StyleSheet, Text } from 'react-native';
import { Stack, Link, router } from 'expo-router';
import Input from '@/components/forms/Input';
import ThemedText from '@/components/ThemedText';
import { Button } from '@/components/Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useThemeColors from '@/app/contexts/ThemeColors';
// No longer need BusinessModeContext since we have separate layouts
import { useAuth } from '../../global-contexts/AuthContext';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  // No longer need business mode since we have separate layouts
  const { login } = useAuth();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setEmailError('E-post krävs');
      return false;
    } else if (!emailRegex.test(email)) {
      setEmailError('Ange en giltig e-post');
      return false;
    }
    setEmailError('');
    return true;
  };

  const validatePassword = (password: string) => {
    if (!password) {
      setPasswordError('Lösenord krävs');
      return false;
    } else if (password.length < 6) {
      setPasswordError('Lösenord måste vara minst 6 tecken');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const handleLogin = async () => {
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);

    if (isEmailValid && isPasswordValid) {
      setIsLoading(true);
      setLoginError('');
      try {
        // Simulate backend call to MongoDB
        await new Promise((resolve) => setTimeout(resolve, 1000));
        
        // Determine user role based on email or other logic
        const userRole = email.toLowerCase().includes('creator') ? 'creator' : 'business';
        
        console.log('Login - Email:', email);
        console.log('Login - Determined role:', userRole);
        
        // No need to set business mode since we have separate layouts
        
        // Create user object and login
        const userData = {
          uid: 'user-' + Date.now(),
          email: email,
          firstName: 'User',
          lastName: 'Name',
          role: userRole as 'creator' | 'business',
        };
        
        login(userData);
        
        // Navigate to appropriate layout based on role (NOW CORRECTLY NAMED)
        console.log('Login - Navigating to:', userRole === 'creator' ? 'creator layout' : 'business layout');
        if (userRole === 'creator') {
          router.replace('/(creator-drawer)/(creator-tabs)');
        } else {
          router.replace('/(business-drawer)/(business-tabs)');
        }
      } catch (error: any) {
        setLoginError('Inloggningen misslyckades. Vänligen försök igen.');
        setEmailError('');
        setPasswordError('');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider}`);
    // Implement social login logic here
  };

  return (
    <View
      className="flex-1 bg-light-primary p-6 dark:bg-dark-primary"
      style={{ paddingTop: insets.top }}>
      <View className="mt-8">
        <ThemedText className="mb-14 font-outfit-bold text-4xl">
          Multia<Text className="text-highlight">.</Text>
        </ThemedText>
        <ThemedText className="mb-1 text-3xl font-bold">Välkommen tillbaka</ThemedText>
        <ThemedText className="mb-14 text-light-subtext dark:text-dark-subtext">
          Logga in på ditt konto
        </ThemedText>

        <Input
          label="E-post"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setLoginError('');
            if (emailError) validateEmail(text);
          }}
          error={emailError}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />

        <Input
          label="Lösenord"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setLoginError('');
            if (passwordError) validatePassword(text);
          }}
          error={passwordError}
          isPassword={true}
          autoCapitalize="none"
        />

        <Link
          className="mb-4 text-sm text-black underline dark:text-white"
          href="/screens/forgot-password">
          Glömt lösenord?
        </Link>

        {loginError ? (
          <ThemedText className="mb-4 mt-4 text-center text-xs text-red-500">
            {loginError}
          </ThemedText>
        ) : null}

        <Button
          title="Logga in"
          onPress={handleLogin}
          loading={isLoading}
          size="large"
          className="mb-6"
        />

        <View className="flex-row justify-center">
          <ThemedText className="text-light-subtext dark:text-dark-subtext">
            Har du inget konto?{' '}
          </ThemedText>
          <Link href="/screens/signup" asChild>
            <Pressable>
              <ThemedText className="underline">Registrera dig</ThemedText>
            </Pressable>
          </Link>
        </View>
      </View>
    </View>
  );
}
