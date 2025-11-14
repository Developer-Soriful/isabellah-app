import React, { useState, useEffect } from 'react';
import {
  View, ScrollView, Image, TouchableOpacity, TextInput,
  KeyboardAvoidingView, Platform, Alert
} from 'react-native';
import { router } from 'expo-router';
import { updateUserProfile } from '../../services/auth/updateUserProfile';
import { getAuth, updateProfile } from 'firebase/auth';
import MultiStep, { Step } from '@/components/MultiStep';
import Selectable from '@/components/forms/Selectable';
import ThemedText from '@/components/ThemedText';
import Icon, { IconName } from '@/components/Icon';
import { Button } from '@/components/Button';
import useThemeColors from '@/contexts/ThemeColors';
import { useAuth } from '@/contexts/global/AuthContext';
import Input from '@/components/forms/Input';
import * as ImagePicker from 'expo-image-picker';
import ShowRating from '@/components/ShowRating';
import { contentTypes, categories, platforms } from '@/constants/metaOptions';
import AsyncStorage from '@react-native-async-storage/async-storage';
// UI theme accents for onboarding
const ACCENT_COLOR = '#e38ca8'; // rosa accent
const CARD_CLASS = 'w-full p-6'; // no box/frame styling
const SUBTEXT_CLASS = 'text-base text-center text-light-subtextdark: text - dark - subtext';
// Reusable square option tile (tech/stilrent, no checkbox, accent bar, border,shadow, padding / typography polish)
const SquareOption: React.FC<{
  label: string;
  selected?: boolean;
  onPress: () => void;
  subtitle?: string;
  disabled?: boolean;
  iconEmoji?: string;
  iconImage?: any;
}> = ({ label, selected, onPress, subtitle, disabled, iconEmoji, iconImage }) => (
  <TouchableOpacity
    activeOpacity={0.9}
    onPress={onPress}
    disabled={disabled}
    className="w-[46%] rounded-2xl p-5 mb-4 items-center justify-center"
    style={{
      borderWidth: 1.25,
      borderColor: selected ? ACCENT_COLOR : 'rgba(0,0,0,0.08)',
      backgroundColor: selected ? 'rgba(227,140,168,0.08)' : 'transparent',
      opacity: disabled && !selected ? 0.6 : 1,
      shadowColor: selected ? ACCENT_COLOR : 'transparent',
      shadowOpacity: selected ? 0.12 : 0,
      shadowRadius: selected ? 6 : 0,
      shadowOffset: { width: 0, height: selected ? 3 : 0 },
      elevation: selected ? 3 : 0
    }}
  >
    {iconImage ? (
      <View style={{
        width: 40, height: 40, borderRadius: 20, alignItems: 'center',
        justifyContent: 'center', marginBottom: 6, backgroundColor: selected ? '#fff' :
          'rgba(0,0,0,0.04)', overflow: 'hidden'
      }}>
        <Image source={iconImage} style={{
          width: 24, height: 24, resizeMode:
            'contain', tintColor: selected ? ACCENT_COLOR : '#000'
        }} />
      </View>
    ) : iconEmoji ? (
      <View style={{
        width: 36, height: 36, borderRadius: 18, alignItems: 'center',
        justifyContent: 'center', marginBottom: 6, backgroundColor: selected ? '#fff' :
          'rgba(0,0,0,0.04)'
      }}>
        <ThemedText className="text-lg">{iconEmoji}</ThemedText>
      </View>
    ) : null}
    <ThemedText className="text-base font-semibold text-center" style={{
      letterSpacing: 0.2
    }}>{label}</ThemedText>
    {subtitle ? (
      <ThemedText className="mt-1 text-xs text-center text-light-subtext
dark:text-dark-subtext" style={{ letterSpacing: 0.1 }}>{subtitle}</ThemedText>
    ) : null}
  </TouchableOpacity>
);
interface OnboardingData {
  profession: string; // 'ugc' | 'influencer' | 'both' | ''
  profileImage?: string;
  coverImage?: string;
  // location removed
  bio?: string;
  categories?: string[];
  platforms?: string[];
  socials?: Record<string, string>;
  socialsVerified?: Record<string, boolean>;
  portfolio?: string[];
}
interface StepProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}
// Step 1: CreatorTypeStep
const CreatorTypeStep: React.FC<StepProps> = ({ data, updateData }) => {
  return (
    <ScrollView className="p-6 px-8">
      <View className="items-center">
        <View className={CARD_CLASS}>
          <View className='mb-6'>
            <ThemedText className='text-3xl font-extrabold text-center'>Hur jobbar
              du som kreatör?</ThemedText>
            <ThemedText className={SUBTEXT_CLASS} style={{
              maxWidth: 320, alignSelf:
                'center'
            }}>
              Välj det som passar bäst – du kan ändra senare.
            </ThemedText>
          </View>
          {/* Two-tile multi-select without explicit "Båda" */}
          <View className="flex-row flex-wrap justify-between">
            {(() => {
              const p = data.profession || '';
              const selectedUGC = p === 'ugc' || p === 'both';
              const selectedInfluencer = p === 'influencer' || p === 'both';
              const toggleUGC = () => {
                const cur = data.profession || '';
                let next: string = cur;
                if (cur === 'ugc') next = '';
                else if (cur === 'influencer') next = 'both';
                else if (cur === 'both') next = 'influencer';
                else next = 'ugc';
                updateData({ profession: next });
              };
              const toggleInfluencer = () => {
                const cur = data.profession || '';
                let next: string = cur;
                if (cur === 'influencer') next = '';
                else if (cur === 'ugc') next = 'both';
                else if (cur === 'both') next = 'ugc';
                else next = 'influencer';
                updateData({ profession: next });
              };
              return (
                <>
                  <SquareOption
                    label="UGC-kreatör"
                    subtitle="Skapar råmaterial/annonser till varumärken"
                    selected={selectedUGC}
                    onPress={toggleUGC}
                  />
                  <SquareOption
                    label="Influencer"
                    subtitle="Publicerar i egna kanaler för räckvidd"
                    selected={selectedInfluencer}
                    onPress={toggleInfluencer}
                  />
                </>
              );
            })()}
          </View>
          <View className='mt-3'>
            <ThemedText className='text-xs text-center text-light-subtext
dark:text-dark-subtext'>Tips: Osäker? Markera både UGC-kreatör och Influencer – du
              kan finjustera i profilen.</ThemedText>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
// Step 2: CategoriesStep
const CategoriesStep: React.FC<StepProps> = ({ data, updateData }) => {
  const MAX_CATS = 5;
  const selectedCategories = data.categories || [];
  const count = selectedCategories.length;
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
        <View className={CARD_CLASS}>
          <View className='mb-4 w-full'>
            <ThemedText className='text-3xl font-extrabold text-center'>Vilka
              områden är du aktiv inom?</ThemedText>
            <ThemedText className={SUBTEXT_CLASS} style={{
              maxWidth: 320, alignSelf:
                'center'
            }}>
              Välj 1–5 kategorier (du kan ändra senare).
            </ThemedText>
          </View>
          {/* Counter and "Rensa val" removed */}
          <View className="mt-4 flex-row flex-wrap justify-between">
            {categories.map((cat: any) => (
              <SquareOption
                key={cat.value}
                label={cat.label}
                selected={selectedCategories.includes(cat.value)}
                onPress={() => handleToggleCategory(cat.value)}
                disabled={!selectedCategories.includes(cat.value) && count >=
                  MAX_CATS}
                subtitle={cat.subtitle}
              />
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
// Step 3: PlatformsStep
const PlatformOption: React.FC<{
  label: string;
  selected: boolean;
  onPress: () => void;
  iconEmoji?: string;
  subtitle?: string;
}> = ({ label, selected, onPress, iconEmoji, subtitle }) => (
  <TouchableOpacity
    activeOpacity={0.9}
    onPress={onPress}
    className="w-[46%] rounded-2xl p-5 mb-4 items-center justify-center"
    style={{
      borderWidth: 1.25,
      borderColor: selected ? ACCENT_COLOR : 'rgba(0,0,0,0.08)',
      backgroundColor: selected ? 'rgba(227,140,168,0.08)' : 'transparent',
      shadowColor: selected ? ACCENT_COLOR : 'transparent',
      shadowOpacity: selected ? 0.12 : 0,
      shadowRadius: selected ? 6 : 0,
      shadowOffset: { width: 0, height: selected ? 3 : 0 },
      elevation: selected ? 3 : 0
    }}
  >
    {iconEmoji ? (
      <View style={{
        width: 36, height: 36, borderRadius: 18, alignItems: 'center',
        justifyContent: 'center', marginBottom: 6, backgroundColor: selected ? '#fff' :
          'rgba(0,0,0,0.04)'
      }}>
        <ThemedText className="text-lg">{iconEmoji}</ThemedText>
      </View>
    ) : null}
    <ThemedText className="text-base font-semibold text-center" style={{
      letterSpacing: 0.2
    }}>{label}</ThemedText>
    {subtitle ? (
      <ThemedText className="mt-1 text-xs text-center text-light-subtext
dark:text-dark-subtext" style={{ letterSpacing: 0.1 }}>{subtitle}</ThemedText>
    ) : null}
  </TouchableOpacity>
);
const PlatformsStep: React.FC<StepProps> = ({ data, updateData }) => {
  const selectedPlatforms = data.platforms || [];
  const platformMeta: Record<string, { emoji: string; subtitle: string }> = {
    Instagram: { emoji: '��', subtitle: 'Reels, Stories & inlägg' },
    TikTok: { emoji: '��', subtitle: 'Shortform & trender' },
    YouTube: { emoji: '▶️', subtitle: 'Long/short video' },
    Pinterest: { emoji: '��', subtitle: 'Idéer & moodboards' },
    Blog: { emoji: '��', subtitle: 'Längre artiklar/SEO' },
    Website: { emoji: '��', subtitle: 'Längre artiklar/SEO' },
    'UGC off-platform': { emoji: '��', subtitle: 'Råmaterial för ads' },
  };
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
        <View className={CARD_CLASS}>
          <View className='mb-4 w-full'>
            <ThemedText className='text-3xl font-extrabold text-center'>Vilka
              plattformar jobbar du med?</ThemedText>
            <ThemedText className={SUBTEXT_CLASS} style={{
              maxWidth: 320, alignSelf:
                'center'
            }}>
              Välj minst en. Länkar fylls i sen.
            </ThemedText>
          </View>
          <View className="flex-row flex-wrap justify-between">
            {platforms.map((pf: any) => (
              <PlatformOption
                key={pf}
                label={pf}
                selected={selectedPlatforms.includes(pf)}
                onPress={() => handleTogglePlatform(pf)}
                iconEmoji={(platformMeta[pf] && platformMeta[pf].emoji) || '��'}
                subtitle={(platformMeta[pf] && platformMeta[pf].subtitle) || ''}
              />
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
// Card for each social platform in SocialsStep (sleeker, dynamic, clear, chip)
const SocialPlatformCard: React.FC<{
  platform: string;
  verified: boolean;
  value: string;
  placeholder: string;
  validateValue: (pf: string, v: string) => boolean;
  invalidHint: (pf: string) => string;
  onChange: (text: string) => void;
  emoji: string;
  subtitle: string;
}> = ({
  platform,
  verified,
  value,
  placeholder,
  validateValue,
  invalidHint,
  onChange,
  emoji,
  subtitle
}) => {
    const [focused, setFocused] = React.useState(false);
    const hasVal = (value || '').trim().length > 0;
    const valid = hasVal ? validateValue(platform, value) : false;
    const status = verified ? 'Verifierad' : hasVal && !valid ? 'Ogiltig' :
      'Overifierad';
    const statusColor = verified ? '#27AE60' : hasVal && !valid ? '#D35454' :
      'rgba(0,0,0,0.55)';
    const borderColor = focused
      ? ACCENT_COLOR
      : verified
        ? 'rgba(227,140,168,0.7)'
        : hasVal && !valid
          ? '#D35454'
          : 'rgba(0,0,0,0.08)';
    return (
      <View
        className="mb-5 rounded-2xl p-4"
        style={{
          borderWidth: 1,
          borderColor,
          backgroundColor: verified ? 'rgba(227,140,168,0.06)' : '#fff',
          shadowColor: 'rgba(0,0,0,0.12)',
          shadowOpacity: 0.08,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 3 },
          elevation: 2
        }}
      >
        {/* Header row */}
        <View className="flex-row items-center justify-between mb-3">
          <View className="flex-row items-center">
            <View
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(0,0,0,0.05)',
                marginRight: 10
              }}
            >
              <ThemedText className="text-base">{emoji || '��'}</ThemedText>
            </View>
            <View>
              <ThemedText className="text-base font-semibold">{platform}</ThemedText>
              {!!subtitle && (
                <ThemedText className="text-[11px]" style={{
                  color: 'rgba(0,0,0,0.5)'
                }}>
                  {subtitle}
                </ThemedText>
              )}
            </View>
          </View>
          {/* Status chip */}
          <View
            className="px-2 py-1 rounded-full"
            style={{ borderWidth: 1, borderColor: statusColor }}
          >
            <ThemedText className="text-[11px]" style={{ color: statusColor }}>
              {verified ? '✓ ' : hasVal && !valid ? '!' : '• '} {status}
            </ThemedText>
          </View>
        </View>
        {/* Input field with inline clear */}
        <View style={{ position: 'relative' }}>
          <TextInput
            placeholder={placeholder}
            value={value}
            onChangeText={onChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={{
              borderWidth: 1,
              borderColor,
              borderRadius: 12,
              paddingHorizontal: 14,
              paddingVertical: 12,
              fontSize: 15
            }}
          />
          {hasVal ? (
            <TouchableOpacity
              accessibilityLabel="Rensa"
              onPress={() => onChange('')}
              style={{
                position: 'absolute',
                right: 10,
                top: 10,
                width: 28,
                height: 28,
                borderRadius: 14,
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ThemedText className="text-base">✕</ThemedText>
            </TouchableOpacity>
          ) : null}
        </View>
        {/* Helper / validation */}
        {hasVal ? (
          valid ? (
            <ThemedText className="mt-1 text-xs" style={{ color: '#27AE60' }}>
              Ser bra ut ✅
            </ThemedText>
          ) : (
            <ThemedText className="mt-1 text-xs" style={{ color: '#D35454' }}>
              Ogiltigt format. {invalidHint(platform)}
            </ThemedText>
          )
        ) : (
          <View style={{ height: 4 }} />
        )}
      </View>
    );
  };
const SocialsStep: React.FC<StepProps> = ({ data, updateData }) => {
  const selectedPlatforms = data.platforms || [];
  // Verification helpers
  const isVerified = (pf: string) => Boolean(data.socialsVerified?.[pf]);
  // --- Validators and helpers ---
  // Simple validators and helpers
  const isUrl = (s: string) => /^https?:\/\//i.test((s || '').trim());
  const igHandleOk = (s: string) => /^[A-Za-z0-9._]{1,30}$/.test((s ||
    '').replace(/^@/, ''));
  const ttHandleOk = (s: string) => /^[A-Za-z0-9._]{2,24}$/.test((s ||
    '').replace(/^@/, ''));
  const ytHandleOk = (s: string) => /^@[A-Za-z0-9._-]{3,30}$/.test((s ||
    '').trim());
  const platformRequiresUrl = (pf: string) => pf === 'Website' || pf === 'Blog';
  const validateValue = (pf: string, val: string) => {
    const v = (val || '').trim();
    if (!v) return false;
    if (platformRequiresUrl(pf)) return isUrl(v);
    if (isUrl(v)) return true;
    // Handle checks per platform
    if (pf === 'Instagram') return igHandleOk(v);
    if (pf === 'TikTok') return ttHandleOk(v);
    if (pf === 'YouTube') return ytHandleOk(v) || /youtube\.com|youtu\.be/i.test(v);
    // default: accept simple handle or url
    return /^[A-Za-z0-9._-]{2,50}$/.test(v) || isUrl(v);
  };
  const placeholderFor = (pf: string) => {
    if (pf === 'Instagram') return '@dittnamn eller https://instagram.com/dittnamn';
    if (pf === 'TikTok') return '@dittnamn eller https://www.tiktok.com/@dittnamn';
    if (pf === 'YouTube') return '@dittnamn eller https://youtube.com/@dittnamn';
    if (pf === 'Pinterest') return '@dittnamn eller https://pinterest.se/dittnamn';
    if (pf === 'Website') return 'https://din-hemsida.se';
    if (pf === 'Blog') return 'https://dinblogg.se/min-artikel';
    return '@dittnamn eller https://länk';
  };
  const invalidHint = (pf: string) => {
    if (pf === 'Instagram') return 'Ex: @dittnamn eller instagram.com/dittnamn';
    if (pf === 'TikTok') return 'Ex: @dittnamn eller tiktok.com/@dittnamn';
    if (pf === 'YouTube') return 'Ex: @dittnamn eller youtube.com/@dittnamn';
    if (pf === 'Website' || pf === 'Blog') return 'Ex: https://din-hemsida.se';
    return 'Ex: @dittnamn eller en full https-länk';
  };
  const handleSocialChange = (platform: string, value: string) => {
    updateData({
      socials: {
        ...data.socials,
        [platform]: value,
      },
    });
    console.log(`Updated social for ${platform}:`, value);
  };
  // meta outside the map
  const meta = {
    emoji: {
      Instagram: '��', TikTok: '��', YouTube: '▶️', Pinterest: '��', Blog: '��',
      Website: '��', 'UGC off-platform': '��'
    } as Record<string, string>,
    subtitle: {
      Instagram: 'Reels, Stories & inlägg',
      TikTok: 'Shortform & trender',
      YouTube: 'Long/short video',
      Pinterest: 'Idéer & moodboards',
      Blog: 'Längre artiklar/SEO',
      Website: 'Länka din portfolio/hemsida',
      'UGC off-platform': 'Råmaterial för ads'
    } as Record<string, string>
  };
  return (
    <ScrollView className="px-6 pt-6">
      <View className={CARD_CLASS}>
        <View className='mb-8'>
          <ThemedText className='text-3xl font-extrabold text-center'>Dina sociala
            medier</ThemedText>
          <ThemedText className={SUBTEXT_CLASS} style={{
            maxWidth: 320, alignSelf:
              'center'
          }}>
            Länka minst en vald kanal – användarnamn eller full länk.
          </ThemedText>
        </View>
        <View className="mt-2">
          {selectedPlatforms.map((platform) => {
            const verified = isVerified(platform);
            const value = data.socials?.[platform] || '';
            return (
              <SocialPlatformCard
                key={platform}
                platform={platform}
                verified={verified}
                value={value}
                placeholder={placeholderFor(platform)}
                validateValue={validateValue}
                invalidHint={invalidHint}
                onChange={(text: string) => handleSocialChange(platform, text)}
                emoji={meta.emoji[platform] || '��'}
                subtitle={meta.subtitle[platform] || ''}
              />
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
};
const PortfolioStep: React.FC<StepProps> = ({ data, updateData }) => {
  const [portfolio, setPortfolio] = useState<string[]>(data.portfolio || []);
  const handleAddMedia = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: false,
      quality: 1,
    });
    if (!result.canceled) {
      const newUri = result.assets[0].uri;
      const newArray = [...portfolio, newUri];
      setPortfolio(newArray);
      updateData({ portfolio: newArray });
    }
  };
  return (
    <ScrollView className="p-4 px-8">
      <View className={CARD_CLASS}>
        <View className='mb-6'>
          <ThemedText className='text-3xl font-extrabold text-center'>
            Ladda upp ditt portfolio</ThemedText>
          <ThemedText className={SUBTEXT_CLASS} style={{
            maxWidth: 320,
            alignSelf: 'center'
          }}>
            Ladda upp 1–3 exempel (bild/video). Demo funkar.
          </ThemedText>
        </View>
        <TouchableOpacity
          onPress={handleAddMedia}
          activeOpacity={1}
          className="w-full h-32 mb-6 items-center justify-center
rounded-lg border border-dashed bg-white dark:bg-dark-secondary px-4"
          style={{ borderColor: ACCENT_COLOR }}
        >
          <Icon name="Plus" size={36} className="text-gray-400" />
        </TouchableOpacity>
        <View className="flex-row flex-wrap gap-4">
          {portfolio.map((uri, index) => {
            const lower = uri.toLowerCase();
            const isImage = lower.endsWith('.jpg') ||
              lower.endsWith('.jpeg') || lower.endsWith('.png') || lower.endsWith('.webp');
            return (
              <View key={index} className="w-24 h-24 rounded-lg
overflow-hidden bg-light-secondary dark:bg-dark-secondary items-center
justify-center">
                {isImage ? (
                  <Image source={{ uri }} className="w-24 h-24" />
                ) : (
                  <Icon name="Video" size={28}
                    className="text-light-subtext dark:text-dark-subtext" />
                )}
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
};
const ProfilePhotoStep: React.FC<StepProps> = ({ data, updateData }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const pickProfileImage = async () => {
    try {
      setIsProcessing(true);
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });
      if (!result.canceled) {
        // Försök att komprimera/resize om expo-image-manipulator finns installerat.
        const src = result.assets[0].uri;
        let finalUri = src;
        try {
          // Lazy import så att appen funkar även om paketet inte är installerat.
          // @ts-ignore
          const ImageManipulator = await import('expo-image-manipulator').then(m =>
            m).catch(() => null);
          if (ImageManipulator?.manipulateAsync) {
            const manipulatedRes = await ImageManipulator.manipulateAsync(
              src,
              [{ resize: { width: 1024 } }],
              { compress: 0.85, format: ImageManipulator.SaveFormat.JPEG }
            );
            finalUri = manipulatedRes.uri;
          }
        } catch (e) {
          console.warn('Hoppar över komprimering (paket saknas eller fel uppstod):',
            e);
        }
        updateData({ profileImage: finalUri });
      }
    } finally {
      setIsProcessing(false);
    }
  };
  const removeProfileImage = () => {
    updateData({ profileImage: '' });
  };
  return (
    <ScrollView className="p-4 px-8">
      <View className={CARD_CLASS}>
        <View className='mb-12'>
          <ThemedText className='text-3xl font-extrabold
text-center'>Profilbild</ThemedText>
          <ThemedText className={SUBTEXT_CLASS} style={{
            maxWidth: 320, alignSelf:
              'center'
          }}>
            Lägg till en bild så att varumärken känner igen dig.
          </ThemedText>
        </View>
        <View className='items-center mb-6'>
          <TouchableOpacity
            onPress={pickProfileImage}
            accessibilityLabel="Lägg till profilbild"
            activeOpacity={0.9}
            className="relative"
          >
            {data.profileImage ? (
              <View
                className="w-36 h-36 rounded-full items-center justify-center"
                style={{
                  shadowColor: 'rgba(0,0,0,0.2)',
                  shadowOpacity: 0.15,
                  shadowRadius: 6,
                  shadowOffset: { width: 0, height: 3 },
                  borderWidth: 1,
                  borderColor: 'rgba(0,0,0,0.08)'
                }}
              >
                <Image
                  source={{ uri: data.profileImage }}
                  className="w-36 h-36 rounded-full border border-light-primary
dark:border-dark-primary"
                />
              </View>
            ) : (
              <View
                className="w-36 h-36 rounded-full items-center justify-center"
                style={{
                  backgroundColor: 'rgba(227,140,168,0.06)',
                  shadowColor: 'rgba(0,0,0,0.2)',
                  shadowOpacity: 0.15,
                  shadowRadius: 6,
                  shadowOffset: { width: 0, height: 3 },
                  borderWidth: 1,
                  borderColor: 'rgba(227,140,168,0.25)'
                }}
              >
                <Icon name="Plus" size={28} className="text-light-subtext
dark:text-dark-subtext active:opacity-80" />
              </View>
            )}
          </TouchableOpacity>
          {isProcessing ? (
            <ThemedText className="mt-2 text-xs text-light-subtext
dark:text-dark-subtext">
              Bearbetar bild…
            </ThemedText>
          ) : null}
          <ThemedText className="mt-2 text-light-subtext dark:text-dark-subtext">
            Profilbild
          </ThemedText>
          {data.profileImage ? (
            <View className="mt-3 flex-row items-center gap-4">
              <TouchableOpacity onPress={pickProfileImage} activeOpacity={0.8}>
                <ThemedText className="text-sm font-semibold" style={{
                  color:
                    '#e38ca8'
                }}>Byt</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity onPress={removeProfileImage} activeOpacity={0.8}>
                <ThemedText className="text-sm font-semibold" style={{
                  color:
                    '#D35454'
                }}>Ta bort</ThemedText>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      </View>
    </ScrollView>
  );
};
const AboutMeStep: React.FC<StepProps> = ({ data, updateData }) => {
  const [focused, setFocused] = useState(false);
  return (
    <ScrollView className="p-2 px-4">
      <View className="flex-1 items-center">
        <View className="w-full max-w-[720px] self-center mt-8">
          <View className='mb-16'>
            <ThemedText className='text-3xl font-extrabold text-center'>Om
              mig</ThemedText>
            <ThemedText className={SUBTEXT_CLASS} style={{
              maxWidth: 320, alignSelf:
                'center'
            }}>
              Skriv 2–3 meningar om vem du är och vad du gör.
            </ThemedText>
          </View>
          {/* Bio textarea */}
          <View
            className="w-full"
            style={{
              borderWidth: 1.25,
              borderColor: focused ? ACCENT_COLOR : 'rgba(0,0,0,0.2)',
              backgroundColor: '#fff',
              borderRadius: 14,
              paddingHorizontal: 14,
              paddingVertical: 10,
            }}
          >
            <TextInput
              multiline
              placeholder="Ex: Jag är en kreativ UGC‑kreatör som gör naturliga
videos för beauty &amp; fitness. Snabb leverans, tydlig kommunikation och fokus på
resultat."
              value={data.bio}
              onChangeText={(text) => {
                updateData({ bio: text });
                console.log('Updated bio:', text);
              }}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              style={{
                fontSize: 16,
                lineHeight: 22,
                minHeight: 160,
                textAlignVertical: 'top',
              }}
            />
          </View>
          {/* Helper + counter */}
          <View className="flex-row items-center justify-between mt-2">
            <ThemedText className="text-xs text-light-subtext
dark:text-dark-subtext">
              Minst 40 tecken. Håll det kort och konkret.
            </ThemedText>
            <ThemedText className="text-xs text-light-subtext
dark:text-dark-subtext">
              {(data.bio?.length || 0)} tecken
            </ThemedText>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
const SuccessStep: React.FC<StepProps> = ({ data }) => {
  const colors = useThemeColors();
  const { user } = useAuth();
  return (
    <View className="p-8 flex-1">
      <View className="items-center mb-8">
        <ThemedText className="text-2xl font-bold mb-2">Klart! Detta är din
          profil ✨</ThemedText>
        <ThemedText className="text-base text-light-subtext
dark:text-dark-subtext text-center">
          Så här ser den ut för andra – du kan alltid förbättra den i
          efterhand.
        </ThemedText>
      </View>
      <View className="w-full rounded-xl overflow-hidden bg-light-secondary
dark:bg-dark-secondary mb-8 p-6 items-start">
        {/* Profile Picture */}
        <View className='rounded-full border-4 border-light-secondary
dark:border-dark-secondary'>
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
        <View className='w-full flex-row items-center justify-between mt-2'>
          <ThemedText className='text-base font-semibold'>
            {user?.firstName || 'Namn saknas'}
          </ThemedText>
          <ShowRating rating={4.9} />
        </View>
        {data.bio ? (
          <ThemedText className='text-sm text-light-subtext
dark:text-dark-subtext mt-3'>
            {data.bio}
          </ThemedText>
        ) : (
          <ThemedText className='text-sm text-light-subtext
dark:text-dark-subtext mt-3'>
            Professional with expertise in creating high-quality solutions.
            Available for projects and collaborations.
          </ThemedText>
        )}
      </View>
    </View>
  );
}
export default function OnboardingScreen() {
  console.log('====================================');
  console.log("OnboardingScreen");
  console.log('====================================');
  const [data, setData] = useState<OnboardingData>({
    profession: '',
    profileImage: '',
    coverImage: '',
    bio: '',
    categories: [],
    platforms: [],
    portfolio: [],
  });
  // Draft autosave/load
  const DRAFT_KEY = 'onboarding_draft_v1'; 
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(DRAFT_KEY);
        if (raw) {
          const parsed: OnboardingData = JSON.parse(raw);
          setData(current => ({ ...current, ...parsed }));
        }
      } catch (e) {
        console.warn('Kunde inte läsa onboarding-draft:', e);
      }
    })();
  }, []);
  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(DRAFT_KEY, JSON.stringify(data));
      } catch (e) {
        console.warn('Kunde inte spara onboarding-draft:', e);
      }
    })();
  }, [data]);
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
        // Basic validation to avoid ofullständig profil
        const errors: string[] = [];
        if (!data.profession) errors.push('Välj vilken typ av kreatör duär.');
        if (!data.categories || data.categories.length < 1)
          errors.push('Välj minst en kategori.');
        if (!data.platforms || data.platforms.length < 1) errors.push('Väljminst en plattform.');
        const nonEmptySocials = Object.values(data.socials || {}).filter(v => (v || '').trim().length > 0).length;
        if (nonEmptySocials < 1) errors.push('Fyll i minst ettanvändarnamn / länk till en vald plattform.');
        if (!data.portfolio || data.portfolio.length < 1) errors.push('Laddaupp minst ett portfolio - exempel(bild eller video).');
        if (!data.profileImage) errors.push('Lägg till en profilbild.');
        if (!data.bio || data.bio.trim().length < 40) errors.push('Skriv enkort bio(minst 40 tecken).');
        if (errors.length > 0) {
          Alert.alert('Komplettera profilen', errors.join('\n'));
          return;
        }
        // ====== AUTHENTICATION TEMPORARILY DISABLED ======
        // TODO: Re-enable Firebase authentication when ready
        /*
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
            portfolio: data.portfolio,
          });
          // Update Firebase Auth profile so AuthContext is notified
          await updateProfile(currentUser, {
            displayName: data.bio || '',
            photoURL: data.profileImage || '',
          });
        } catch (error) {
          console.error('Fel vid uppdatering av användarprofil:', error);
        }
        */
        // Navigate to next page without authentication
        console.log('Onboarding completed with data:', data);
        router.push({
          pathname: '/screens/user-profile',
          params: {}
        });
      }}
      onClose={() => router.push('/(drawer)/(tabs)/')}
      showStepIndicator={true}
    >
      <Step title="Creator Type">
        <CreatorTypeStep data={data} updateData={updateData} />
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
      <Step title="Profilbild">
        <ProfilePhotoStep
          data={data}
          updateData={updateData}
        />
      </Step>
      <Step title="Om mig">
        <AboutMeStep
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
