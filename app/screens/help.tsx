import React from 'react';
import { View, ScrollView, TouchableOpacity, Linking } from 'react-native';
import Header from '@/components/Header';
import ThemedText from '@/components/ThemedText';
import Expandable from '@/components/Expandable';
import Section from '@/components/layout/Section';
import Icon from '@/components/Icon';
import { Button } from '@/components/Button';
import AnimatedView from '@/components/AnimatedView';
import Divider from '@/components/layout/Divider';

// FAQ data
const faqData = [
  {
    id: '1',
    question: 'Vad är UGC och hur kan det hjälpa mitt företag?',
    answer: 'UGC står för användargenererat innehåll och kan hjälpa ditt företag genom att skapa autentiskt och engagerande marknadsföringsmaterial från verkliga användare.'
  },
  {
    id: '2',
    question: 'Hur hittar jag rätt kreatörer för mitt projekt?',
    answer: 'Använd plattformens sök- och filtreringsverktyg för att enkelt hitta kreatörer som matchar dina behov och mål.'
  },
  {
    id: '3',
    question: 'Hur går en beställning till?',
    answer: 'Lägg en beställning genom att välja kreatör och beskriva ditt projekt. Granska och godkänn materialet innan leverans avslutas.'
  },
  {
    id: '4',
    question: 'Vilka typer av innehåll kan jag beställa?',
    answer: 'Du kan beställa olika typer av innehåll som video, bilder, recensioner och textinlägg beroende på vad som passar ditt varumärke.'
  },
  {
    id: '7',
    question: 'Hur fungerar betalningen?',
    answer: 'Betalningen hanteras tryggt via plattformen med säkra betalningsmetoder och eventuellt escrow-skydd.'
  },
  {
    id: '8',
    question: 'Vad händer om jag inte är nöjd med det levererade innehållet?',
    answer: 'Du kan begära revisioner eller reklamera innehållet enligt våra riktlinjer för att säkerställa att du blir nöjd.'
  },
  {
    id: '9',
    question: 'Hur lång tid tar det att få mitt innehåll levererat?',
    answer: 'Leveranstider varierar beroende på projektets omfattning men du kan följa statusen direkt i plattformen.'
  },
  {
    id: '10',
    question: 'Hur fungerar rättigheter och licenser för det innehåll jag beställer?',
    answer: 'Du får full användningsrätt för det innehåll du beställer, enligt de avtal som finns på plattformen.'
  }
];

// Contact information
const contactInfo = [
  {
    id: 'email',
    type: 'E-post',
    value: 'support@velora.com',
    icon: 'Mail' as const,
    action: () => Linking.openURL('mailto:support@velora.com')
  },
  {
    id: 'phone',
    type: 'Telefon',
    value: '+1 (800) 555-1234',
    icon: 'Phone' as const,
    action: () => Linking.openURL('tel:+18005551234')
  },
  {
    id: 'hours',
    type: 'Öppettider',
    value: 'Monday-Friday: 9am-6pm EST',
    icon: 'Clock' as const,
    action: undefined
  }
];

export default function HelpScreen() {
  return (
    <View className="flex-1 bg-light-primary dark:bg-dark-primary">
      <Header title="Hjälp & Support" showBackButton />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        <AnimatedView animation="fadeIn" duration={400}>
          {/* FAQ Section */}
          <Section 
            title="Vanliga frågor och svar" 
            titleSize="xl" 
            className="px-global pt-6 pb-2"
          />
          
          <View className="px-global">
            {faqData.map((faq) => (
              <Expandable 
                key={faq.id}
                title={faq.question}
                className="py-1"
              >
                <ThemedText className="text-light-text dark:text-dark-text leading-6">
                  {faq.answer}
                </ThemedText>
              </Expandable>
            ))}
          </View>
          

          
          {/* Contact Section */}
          <Section 
            title="Kontakta oss" 
            titleSize="xl" 
            className="px-global pb-2 mt-14"
            subtitle="Vi finns här för att hjälpa dig med frågor eller funderingar"
          />
          
          <View className="px-global pb-8">
            {contactInfo.map((contact) => (
              <TouchableOpacity 
                key={contact.id}
                onPress={contact.action}
                disabled={!contact.action}
                className="flex-row items-center py-4 border-b border-light-secondary dark:border-dark-secondary"
              >
                <View className="w-10 h-10 rounded-full bg-light-secondary dark:bg-dark-secondary items-center justify-center mr-4">
                  <Icon name={contact.icon} size={20} />
                </View>
                <View>
                  <ThemedText className="text-sm text-light-subtext dark:text-dark-subtext">
                    {contact.type}
                  </ThemedText>
                  <ThemedText className="font-medium">
                    {contact.value}
                  </ThemedText>
                </View>
                {contact.action && (
                  <Icon name="ChevronRight" size={20} className="ml-auto text-light-subtext dark:text-dark-subtext" />
                )}
              </TouchableOpacity>
            ))}
            
            <Button 
              title="Skicka e-post" 
              iconStart="Mail"
              className="mt-8"
              onPress={() => Linking.openURL('mailto:support@velora.com')}
            />
          </View>
        </AnimatedView>
      </ScrollView>
    </View>
  );
}
