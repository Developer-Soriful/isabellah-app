import { doc, getDoc } from 'firebase/firestore';
import React, { useState } from 'react';
import { View, Pressable, StyleSheet, Text } from 'react-native';
import { Stack, Link, router } from 'expo-router';
import Input from '@/components/forms/Input';
import ThemedText from '@/components/ThemedText';
import { Button } from '@/components/Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useThemeColors from '@/app/contexts/ThemeColors';
import { auth, db } from '../../firebaseConfig'; 
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useBusinessMode } from '../contexts/BusinesModeContext';
import { useAuth } from '../contexts/AuthContext';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { setIsBusinessMode } = useBusinessMode();
  const { setUser } = useAuth();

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
      try {
        await signInWithEmailAndPassword(auth, email, password);
        const user = auth.currentUser;
        if (user) {
          const userDocRef = doc(db,'users', user.uid);
          const userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            const userData = userDocSnap.data();
            if (userData.role === 'creator') {
              setIsBusinessMode(true);
            } else {
              setIsBusinessMode(false);
            }
          }
        }
        // Inloggning lyckades, navigera vidare
        router.replace('/(drawer)/(tabs)/dashboard');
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
    <View className="flex-1 bg-light-primary dark:bg-dark-primary p-6" style={{paddingTop: insets.top}}>
     
      
      <View className="mt-8">
      <ThemedText className="text-4xl font-outfit-bold mb-14">Multia<Text className="text-highlight">.</Text></ThemedText>
        <ThemedText className="text-3xl font-bold mb-1">Välkommen tillbaka</ThemedText>
        <ThemedText className="text-light-subtext dark:text-dark-subtext mb-14">Logga in på ditt konto</ThemedText>
        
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
        
        <Link className='underline text-black dark:text-white text-sm mb-4' href="/screens/forgot-password">
            Glömt lösenord?
        </Link>
       
        {loginError ? (
          <ThemedText className="text-red-500 text-xs mt-4 mb-4 text-center">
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
          <ThemedText className="text-light-subtext dark:text-dark-subtext">Har du inget konto? </ThemedText>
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

const styles = StyleSheet.create({
  googleIcon: {
    width: 20,
    height: 20,
    backgroundColor: '#4285F4',
    borderRadius: 2,
  },
});