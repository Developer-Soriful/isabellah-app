import React, { useState } from 'react';
import { View, ScrollView, Image, TouchableOpacity, Alert, Text, Modal } from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import MultiStep, { Step } from '@/components/MultiStep';
import { useAuth } from '@/contexts/global/AuthContext';
import ThemedText from '@/components/ThemedText';
import Input from '@/components/forms/Input';
import { Button } from '@/components/Button';
import Icon from '@/components/Icon';
import { categories } from '@/constants/metaOptions';

// Business goals options
const BUSINESS_GOALS = [
  { label: 'Brand Awareness', value: 'brand-awareness', emoji: '🎯' },
  { label: 'Increase Sales', value: 'increase-sales', emoji: '💰' },
  { label: 'Product Launch', value: 'product-launch', emoji: '🚀' },
  { label: 'UGC Content Bank', value: 'ugc-content-bank', emoji: '📸' },
  { label: 'Social Media Growth', value: 'social-media-growth', emoji: '📱' },
  { label: 'Customer Engagement', value: 'customer-engagement', emoji: '💬' },
];

// Simple Custom Select Component
const CustomSelect = ({
  label,
  placeholder,
  value,
  onValueChange,
  options,
  required
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <View>
      <ThemedText style={{
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
        color: '#374151'
      }}>
        {label} {required && <Text style={{ color: '#EF4444' }}>*</Text>}
      </ThemedText>

      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        style={{
          borderWidth: 2,
          borderColor: '#E5E7EB',
          borderRadius: 12,
          paddingVertical: 16,
          paddingHorizontal: 16,
          backgroundColor: '#FFFFFF',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <ThemedText style={{
          fontSize: 16,
          color: selectedOption ? '#1F2937' : '#9CA3AF'
        }}>
          {selectedOption ? selectedOption.label : placeholder}
        </ThemedText>
        <Icon name="ChevronDown" size={20} style={{ color: '#6B7280' }} />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{
          flex: 1,
          justifyContent: 'flex-end',
          backgroundColor: 'rgba(0,0,0,0.5)'
        }}>
          <View style={{
            backgroundColor: '#FFFFFF',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            padding: 20,
            maxHeight: '80%'
          }}>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 20
            }}>
              <ThemedText style={{
                fontSize: 20,
                fontWeight: '700',
                color: '#1F2937'
              }}>
                {label}
              </ThemedText>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Icon name="X" size={24} style={{ color: '#6B7280' }} />
              </TouchableOpacity>
            </View>

            <ScrollView>
              {options.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => {
                    onValueChange(option.value);
                    setModalVisible(false);
                  }}
                  style={{
                    paddingVertical: 16,
                    paddingHorizontal: 12,
                    borderBottomWidth: 1,
                    borderBottomColor: '#F3F4F6',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <ThemedText style={{
                    fontSize: 16,
                    color: value === option.value ? '#4F46E5' : '#374151',
                    fontWeight: value === option.value ? '600' : '400'
                  }}>
                    {option.label}
                  </ThemedText>
                  {value === option.value && (
                    <Icon name="Check" size={20} style={{ color: '#4F46E5' }} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const OnboardingBusiness = () => {
  const [companyName, setCompanyName] = useState('');
  const [orgNumber, setOrgNumber] = useState('');
  const [vatNumber, setVatNumber] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTitle, setContactTitle] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [companyLogo, setCompanyLogo] = useState('');
  const [companyDescription, setCompanyDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  const { setUser, user } = useAuth();

  const pickLogo = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

      if (!result.canceled) {
        setCompanyLogo(result.assets[0].uri);
      }
    } catch (error) {
      console.warn('Error picking logo:', error);
    }
  };

  const handleGoalToggle = (goalValue: string) => {
    setSelectedGoals(prev =>
      prev.includes(goalValue)
        ? prev.filter(g => g !== goalValue)
        : [...prev, goalValue]
    );
  };

  const handleComplete = () => {
    // Validation
    const errors: string[] = [];
    if (!companyName.trim()) errors.push('Företagsnamn är obligatoriskt');
    if (!contactName.trim()) errors.push('Kontaktperson namn är obligatoriskt');
    if (!contactEmail.trim()) errors.push('E-post är obligatoriskt');
    if (!selectedCategory) errors.push('Välj en branschkategori');

    if (errors.length > 0) {
      Alert.alert('Obligatoriska fält', errors.join('\n'));
      return;
    }

    // Save business onboarding data
    const businessData = {
      companyName,
      organizationNumber: orgNumber,
      vatNumber,
      contactPerson: {
        name: contactName,
        email: contactEmail,
        title: contactTitle,
        phone: contactPhone,
      },
      companyLogo,
      companyDescription,
      businessCategory: selectedCategory,
      goals: selectedGoals,
    };

    setUser({
      uid: user?.uid || 'temp-uid',
      email: contactEmail || user?.email || '',
      firstName: contactName.split(' ')[0] || user?.firstName || '',
      lastName: contactName.split(' ').slice(1).join(' ') || user?.lastName || '',
      businessName: companyName,
      role: 'business',
      category: selectedCategory,
      businessData: businessData,
    });

    console.log('Business Onboarding Completed:', businessData);

    // Navigate to success screen
    router.replace({
      pathname: '/screens/onboarding-success',
      params: {
        companyName: companyName,
      }
    });
  };
  // Simple styling
  const containerStyle = {
    flex: 1,
    backgroundColor: '#F8FAFC',
  };

  const contentStyle = {
    padding: 20,
  };

  const cardStyle = {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  };

  const titleStyle = {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
    color: '#1F2937',
  };

  const subtitleStyle = {
    fontSize: 16,
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 32,
    lineHeight: 22,
  };

  const iconContainerStyle = {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(79,70,229,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    alignSelf: 'center',
  };

  return (
    <MultiStep
      onComplete={handleComplete}
      onClose={() => router.back()}
      showStepIndicator={true}
    >
      {/* Step 1: Company Name */}
      <Step title="Företagsnamn">
        <ScrollView style={containerStyle}>
          <View style={contentStyle}>
            <View style={cardStyle}>
              <View style={iconContainerStyle}>
                <Text style={{ fontSize: 24 }}>🏢</Text>
              </View>

              <ThemedText style={titleStyle}>
                Vad heter ditt företag?
              </ThemedText>

              <ThemedText style={subtitleStyle}>
                Ange det officiella företagsnamnet som ska visas på profilen.
              </ThemedText>

              <Input
                label="Företagsnamn *"
                placeholder="Ange företagets namn"
                value={companyName}
                onChangeText={setCompanyName}
                autoCapitalize="words"
              />

              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 16,
                padding: 12,
                backgroundColor: 'rgba(79,70,229,0.05)',
                borderRadius: 12
              }}>
                <Icon name="Info" size={20} style={{ color: '#4F46E5', marginRight: 8 }} />
                <ThemedText style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>
                  Detta namn kommer att visas för kreatörer och på din offentliga profil.
                </ThemedText>
              </View>
            </View>
          </View>
        </ScrollView>
      </Step>

      {/* Step 2: Organization/VAT Number */}
      <Step title="Organisationsinfo">
        <ScrollView style={containerStyle}>
          <View style={contentStyle}>
            <View style={cardStyle}>
              <View style={iconContainerStyle}>
                <Text style={{ fontSize: 24 }}>📊</Text>
              </View>

              <ThemedText style={titleStyle}>
                Organisationsinformation
              </ThemedText>

              <ThemedText style={subtitleStyle}>
                Valfritt - hjälper oss med verifiering och fakturering.
              </ThemedText>

              <View style={{ gap: 16 }}>
                <Input
                  label="Organisationsnummer"
                  placeholder="t.ex. 556012-3456"
                  value={orgNumber}
                  onChangeText={setOrgNumber}
                  keyboardType="number-pad"
                />

                <Input
                  label="Momsregistreringsnummer (VAT)"
                  placeholder="t.ex. SE556012345601"
                  value={vatNumber}
                  onChangeText={setVatNumber}
                  keyboardType="default"
                />
              </View>

              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 16,
                padding: 12,
                backgroundColor: 'rgba(0,0,0,0.03)',
                borderRadius: 12
              }}>
                <Icon name="Lock" size={20} style={{ color: '#6B7280', marginRight: 8 }} />
                <ThemedText style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>
                  Denna information används endast för verifiering och faktureringsändamål.
                </ThemedText>
              </View>
            </View>
          </View>
        </ScrollView>
      </Step>

      {/* Step 3: Contact Person */}
      <Step title="Kontaktperson">
        <ScrollView style={containerStyle}>
          <View style={contentStyle}>
            <View style={cardStyle}>
              <View style={iconContainerStyle}>
                <Text style={{ fontSize: 24 }}>👤</Text>
              </View>

              <ThemedText style={titleStyle}>
                Kontaktperson
              </ThemedText>

              <ThemedText style={subtitleStyle}>
                Vem ska vara huvudkontakten för kreatörssamarbeten?
              </ThemedText>

              <View style={{ gap: 16 }}>
                <Input
                  label="Namn *"
                  placeholder="För- och efternamn"
                  value={contactName}
                  onChangeText={setContactName}
                  autoCapitalize="words"
                />

                <Input
                  label="E-post *"
                  placeholder="email@foretag.se"
                  value={contactEmail}
                  onChangeText={setContactEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <Input
                  label="Titel/roll"
                  placeholder="t.ex. Marketing Manager, Brand Director"
                  value={contactTitle}
                  onChangeText={setContactTitle}
                  autoCapitalize="words"
                />

                <Input
                  label="Telefon"
                  placeholder="+46 XX XXX XX XX"
                  value={contactPhone}
                  onChangeText={setContactPhone}
                  keyboardType="phone-pad"
                />
              </View>
            </View>
          </View>
        </ScrollView>
      </Step>

      {/* Step 4: Company Logo */}
      <Step title="Företagslogo">
        <ScrollView style={containerStyle}>
          <View style={contentStyle}>
            <View style={cardStyle}>
              <View style={iconContainerStyle}>
                <Text style={{ fontSize: 24 }}>🖼️</Text>
              </View>

              <ThemedText style={titleStyle}>
                Företagslogo
              </ThemedText>

              <ThemedText style={subtitleStyle}>
                Lägg till din logotyp för ökad igenkänning.
              </ThemedText>

              <View style={{ alignItems: 'center', marginBottom: 24 }}>
                <TouchableOpacity
                  onPress={pickLogo}
                  activeOpacity={0.8}
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: 20,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: 2,
                    borderColor: companyLogo ? 'transparent' : '#4F46E5',
                    borderStyle: companyLogo ? 'solid' : 'dashed',
                    backgroundColor: companyLogo ? 'transparent' : 'rgba(79,70,229,0.05)',
                    overflow: 'hidden',
                  }}
                >
                  {companyLogo ? (
                    <Image
                      source={{ uri: companyLogo }}
                      style={{ width: '100%', height: '100%', borderRadius: 18 }}
                    />
                  ) : (
                    <View style={{ alignItems: 'center' }}>
                      <Icon name="Plus" size={24} style={{ color: '#4F46E5', marginBottom: 8 }} />
                      <ThemedText style={{ fontSize: 12, color: '#4F46E5', fontWeight: '600' }}>
                        Lägg till logo
                      </ThemedText>
                    </View>
                  )}
                </TouchableOpacity>

                <View style={{ flexDirection: 'row', gap: 12, marginTop: 16 }}>
                  <Button
                    title={companyLogo ? 'Byt logo' : 'Välj logo'}
                    onPress={pickLogo}
                    variant={companyLogo ? 'outline' : 'primary'}
                    size="md"
                  />
                  {companyLogo && (
                    <Button
                      title="Ta bort"
                      variant="ghost"
                      onPress={() => setCompanyLogo('')}
                      size="md"
                    />
                  )}
                </View>
              </View>

              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 12,
                backgroundColor: 'rgba(0,0,0,0.03)',
                borderRadius: 12
              }}>
                <Icon name="Image" size={20} style={{ color: '#6B7280', marginRight: 8 }} />
                <ThemedText style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>
                  Rekommenderad storlek: 512x512 px. PNG eller JPG format.
                </ThemedText>
              </View>
            </View>
          </View>
        </ScrollView>
      </Step>

      {/* Step 5: Company Description */}
      <Step title="Om företaget">
        <ScrollView style={containerStyle}>
          <View style={contentStyle}>
            <View style={cardStyle}>
              <View style={iconContainerStyle}>
                <Text style={{ fontSize: 24 }}>📝</Text>
              </View>

              <ThemedText style={titleStyle}>
                Om företaget
              </ThemedText>

              <ThemedText style={subtitleStyle}>
                Beskriv kortfattat vad ditt företag gör och vad ni står för.
              </ThemedText>

              <Input
                label="Företagsbeskrivning"
                placeholder="Berätta om ditt företag, era värderingar och vad ni erbjuder..."
                value={companyDescription}
                onChangeText={setCompanyDescription}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />

              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 12
              }}>
                <ThemedText style={{ fontSize: 12, color: '#6B7280' }}>
                  Beskrivning
                </ThemedText>
                <ThemedText style={{
                  fontSize: 12,
                  color: companyDescription.length > 500 ? '#EF4444' : '#6B7280',
                }}>
                  {companyDescription.length}/500 tecken
                </ThemedText>
              </View>
            </View>
          </View>
        </ScrollView>
      </Step>

      {/* Step 6: Business Category */}
      <Step title="Bransch">
        <ScrollView style={containerStyle}>
          <View style={contentStyle}>
            <View style={cardStyle}>
              <View style={iconContainerStyle}>
                <Text style={{ fontSize: 24 }}>🏷️</Text>
              </View>

              <ThemedText style={titleStyle}>
                Vilken bransch?
              </ThemedText>

              <ThemedText style={subtitleStyle}>
                Välj den kategori som bäst passar ditt företag.
              </ThemedText>

              <CustomSelect
                label="Bransch *"
                placeholder="Välj bransch"
                value={selectedCategory}
                onValueChange={setSelectedCategory}
                options={categories.map(cat => ({
                  label: cat.label,
                  value: cat.value,
                }))}
                required
              />

              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 16,
                padding: 12,
                backgroundColor: 'rgba(79,70,229,0.05)',
                borderRadius: 12
              }}>
                <Icon name="Target" size={20} style={{ color: '#4F46E5', marginRight: 8 }} />
                <ThemedText style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>
                  Detta hjälper oss att matcha dig med rätt kreatörer för ditt behov.
                </ThemedText>
              </View>
            </View>
          </View>
        </ScrollView>
      </Step>

      {/* Step 7: Business Goals */}
      <Step title="Mål">
        <ScrollView style={containerStyle}>
          <View style={contentStyle}>
            <View style={cardStyle}>
              <View style={iconContainerStyle}>
                <Text style={{ fontSize: 24 }}>🎯</Text>
              </View>

              <ThemedText style={titleStyle}>
                Vad är dina mål?
              </ThemedText>

              <ThemedText style={subtitleStyle}>
                Välj de mål som bäst beskriver vad du vill uppnå med kreatörssamarbeten.
              </ThemedText>

              <View style={{ gap: 12 }}>
                {BUSINESS_GOALS.map((goal) => (
                  <TouchableOpacity
                    key={goal.value}
                    onPress={() => handleGoalToggle(goal.value)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      padding: 16,
                      borderRadius: 12,
                      borderWidth: 2,
                      borderColor: selectedGoals.includes(goal.value) ? '#4F46E5' : '#E5E7EB',
                      backgroundColor: selectedGoals.includes(goal.value) ? 'rgba(79,70,229,0.05)' : '#FFFFFF',
                    }}
                  >
                    <Text style={{ fontSize: 20, marginRight: 12 }}>{goal.emoji}</Text>

                    <View style={{ flex: 1 }}>
                      <ThemedText style={{
                        fontSize: 16,
                        fontWeight: '600',
                        color: selectedGoals.includes(goal.value) ? '#4F46E5' : '#1F2937',
                      }}>
                        {goal.label}
                      </ThemedText>
                      <ThemedText style={{
                        fontSize: 14,
                        color: '#6B7280',
                        marginTop: 2,
                      }}>
                        {getGoalSubtitle(goal.value)}
                      </ThemedText>
                    </View>

                    <View style={{
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      borderWidth: 2,
                      borderColor: selectedGoals.includes(goal.value) ? '#4F46E5' : '#9CA3AF',
                      backgroundColor: selectedGoals.includes(goal.value) ? '#4F46E5' : 'transparent',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {selectedGoals.includes(goal.value) && (
                        <Icon name="Check" size={12} style={{ color: '#FFFFFF' }} />
                      )}
                    </View>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 16,
                padding: 12,
                backgroundColor: 'rgba(0,0,0,0.03)',
                borderRadius: 12
              }}>
                <Icon name="Lightbulb" size={20} style={{ color: '#6B7280', marginRight: 8 }} />
                <ThemedText style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>
                  Välj ett eller flera mål som passar ditt företags behov.
                </ThemedText>
              </View>
            </View>
          </View>
        </ScrollView>
      </Step>
    </MultiStep>
  );
};

// Helper function for goal subtitles
const getGoalSubtitle = (goalValue: string) => {
  const subtitles: { [key: string]: string } = {
    'brand-awareness': 'Öka varumärkeskännedom och synlighet',
    'increase-sales': 'Driva försäljning och konverteringar',
    'product-launch': 'Lansera nya produkter eller tjänster',
    'ugc-content-bank': 'Skapa ett bibliotek med användargenererat innehåll',
    'social-media-growth': 'Växa på sociala medier och engagera följare',
    'customer-engagement': 'Öka kundengagemang och lojalitet'
  };
  return subtitles[goalValue] || '';
};

export default OnboardingBusiness;