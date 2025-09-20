import React, { useState } from 'react';
import { View, TextInput, Text } from 'react-native';
import MultiStep, { Step } from '@/components/MultiStep';
import { useRouter } from 'expo-router';
import { useBusinessMode } from '@/global-contexts/BusinesModeContext';

const OnboardingBusiness = () => {
  const [companyName, setCompanyName] = useState('');
  const [orgNumber, setOrgNumber] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [interests, setInterests] = useState('');
  const [category, setCategory] = useState('');
  const router = useRouter();

  const inputStyle = {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 14,
    marginTop: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    fontSize: 18,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  };

  const { isBusinessMode, toggleMode } = useBusinessMode();

  const handleComplete = () => {
    if (isBusinessMode) {
      router.push('(drawer)/(tabs)/dashboard');
    } else {
      toggleMode();
      router.push('(drawer)/(tabs)/dashboard');
    }
  };

  return (
    <MultiStep onComplete={handleComplete}>
      <Step title="Företagsnamn">
        <View style={{ padding: 20, justifyContent: 'center', flex: 1 }}>
          <Text>Företagsnamn</Text>
          <TextInput
            placeholder="Ex. Noeva AB"
            value={companyName}
            onChangeText={setCompanyName}
            style={inputStyle}
            placeholderTextColor="#9CA3AF"
          />
        </View>
      </Step>
      <Step title="Organisationsnummer">
        <View style={{ padding: 20, justifyContent: 'center', flex: 1 }}>
          <Text>Organisationsnummer</Text>
          <TextInput
            placeholder="Ex. 556123-4567"
            value={orgNumber}
            onChangeText={setOrgNumber}
            style={inputStyle}
            placeholderTextColor="#9CA3AF"
          />
        </View>
      </Step>
      <Step title="Företagsadress">
        <View style={{ padding: 20, justifyContent: 'center', flex: 1 }}>
          <Text>Företagsadress</Text>
          <TextInput
            placeholder="Ex. Storgatan 5, 111 22 Stockholm"
            value={address}
            onChangeText={setAddress}
            style={inputStyle}
            placeholderTextColor="#9CA3AF"
          />
        </View>
      </Step>
      <Step title="Telefonnummer">
        <View style={{ padding: 20, justifyContent: 'center', flex: 1 }}>
          <Text>Telefonnummer</Text>
          <TextInput
            placeholder="Ex. 070-123 45 67"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={inputStyle}
            placeholderTextColor="#9CA3AF"
          />
        </View>
      </Step>
      <Step title="Vad söker ni hos kreatörer?">
        <View style={{ padding: 20, justifyContent: 'center', flex: 1 }}>
          <Text>Vad söker ni hos kreatörer?</Text>
          <TextInput
            placeholder="Ex. Kreativitet, erfarenhet inom sociala medier..."
            value={interests}
            onChangeText={setInterests}
            style={[inputStyle, { height: 120, textAlignVertical: 'top' }]}
            placeholderTextColor="#9CA3AF"
            multiline
          />
        </View>
      </Step>
      <Step title="Kategorier att samarbeta inom">
        <View style={{ padding: 20, justifyContent: 'center', flex: 1 }}>
          <Text>Vilka kategorier vill ni samarbeta inom?</Text>
          <TextInput
            placeholder="Ex. Mode, skönhet, tech..."
            value={category}
            onChangeText={setCategory}
            style={[inputStyle, { height: 120, textAlignVertical: 'top' }]}
            placeholderTextColor="#9CA3AF"
            multiline
          />
        </View>
      </Step>
    </MultiStep>
  );
};

export default OnboardingBusiness;
