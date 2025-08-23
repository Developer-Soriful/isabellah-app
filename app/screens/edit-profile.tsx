import React, { useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import Header from '@/components/Header';
import ThemedScroller from '@/components/ThemeScroller';
import Expandable from '@/components/Expandable';
import Input from '@/components/forms/Input';
import ThemeToggle from '@/components/ThemeToggle';
import Toggle from '@/components/Toggle';
import ThemedText from '@/components/ThemedText';
import Select from '@/components/forms/Select';
import Section from '@/components/layout/Section';
import { Button } from '@/components/Button';
import Divider from '@/components/layout/Divider';
import Checkbox from '@/components/forms/Checkbox';
import FormTabs, { FormTab } from '@/components/forms/FormTabs';
import { Chip } from '@/components/Chip';
import Icon from '@/components/Icon';

export default function EditProfileScreen() {
  const [profileImage, setProfileImage] = useState<string | null>(null);

  // Kontaktperson
  const [firstName, setFirstName] = useState('John');
  const [lastName, setLastName] = useState('Doe');
  const [email, setEmail] = useState('john.doe@example.com');

  // Företagsinfo
  const [companyName, setCompanyName] = useState('');
  const [organizationNumber, setOrganizationNumber] = useState('');
  const [companyAddress, setCompanyAddress] = useState('');
  const [industry, setIndustry] = useState('');
  const [website, setWebsite] = useState('');
  const [companyDescription, setCompanyDescription] = useState('');

  // TODO: hantera visning baserat på roll (köpare/säljare)

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  return (
    <>
      <Header
        showBackButton
        rightComponents={[
          <Button title="Spara ändringar" />
        ]}
      />
      <ThemedScroller>
        <Section titleSize='3xl' className='pt-4 pb-10' title="Profilinställningar" subtitle="Hantera dina kontoinställningar" />

        <View className="items-center flex-row mb-8 mt-6">
          <TouchableOpacity
            onPress={pickImage}
            className="relative"
            activeOpacity={0.9}
          >
            {profileImage ? (
              <Image
                source={{ uri: profileImage }}
                className="w-28 h-28 rounded-full border border-light-primary dark:border-dark-primary"
              />
            ) : (
              <View className="w-24 h-24 rounded-full bg-light-secondary dark:bg-dark-secondary items-center justify-center">
                <Icon name="Plus" size={25} className="text-light-subtext dark:text-dark-subtext" />
              </View>
            )}
          </TouchableOpacity>
          <View className="ml-4">
            <Button title={profileImage ? 'Byt bild' : 'Ladda upp bild'} className="text-sm text-light-subtext dark:text-dark-subtext" onPress={pickImage} />

            {profileImage && (
              <Button
                className='mt-2'
                title="Ta bort bild"
                variant="ghost"
                onPress={() => setProfileImage(null)}
              />
            )}
          </View>
        </View>

        {/* Kontaktperson */}
        <Section titleSize='xl' className='pt-4 pb-8' title="Kontaktperson" subtitle="Din information som företagsrepresentant" />
        <Input
          label="Förnamn"
          value={firstName}
          onChangeText={setFirstName}
          autoCapitalize="words"
        />
        <Input
          label="Efternamn"
          value={lastName}
          onChangeText={setLastName}
          autoCapitalize="words"
        />
        <Input
          label="E-post"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Divider className='my-4' />

        {/* Företagsinfo */}
        <Section titleSize='xl' className='pt-4 pb-8' title="Företagsinformation" subtitle="Information om företaget" />
        <Input
          label="Företagsnamn"
          value={companyName}
          onChangeText={setCompanyName}
          autoCapitalize="words"
        />
        <Input
          label="Organisationsnummer"
          value={organizationNumber}
          onChangeText={setOrganizationNumber}
          keyboardType="number-pad"
          autoCapitalize="none"
        />
        <Input
          label="Adress"
          value={companyAddress}
          onChangeText={setCompanyAddress}
          autoCapitalize="words"
        />
        <Input
          label="Bransch"
          value={industry}
          onChangeText={setIndustry}
          autoCapitalize="words"
        />
        <Input
          label="Webbplats"
          value={website}
          onChangeText={setWebsite}
          autoCapitalize="none"
        />
        <Input
          label="Beskrivning av företaget"
          value={companyDescription}
          onChangeText={setCompanyDescription}
          multiline
          numberOfLines={4}
        />

      </ThemedScroller>
    </>
  );
}