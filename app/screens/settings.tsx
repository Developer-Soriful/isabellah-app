import { View, Image, ScrollView } from 'react-native';
import Header, { HeaderIcon } from '@/components/Header';
import ThemedText from '@/components/ThemedText';
import Avatar from '@/components/Avatar';
import ListLink from '@/components/ListLink';
import AnimatedView from '@/components/AnimatedView';
import ThemedScroller from '@/components/ThemeScroller';
import Section from '@/components/layout/Section';

export default function ProfileScreen() {
  return (
    <AnimatedView
      className="flex-1 bg-light-primary dark:bg-dark-primary"
      animation="fadeIn"
      duration={350}
      playOnlyOnce={false}>
      <Header showBackButton />
      <ThemedScroller>
        <Section
          titleSize="3xl"
          className="px-4 pb-10 pt-4"
          title="Inställningar"
          subtitle="Hantera dina kontoinställningar"
        />

        <View className="px-4">
          {/* <ListLink title="Betalningar" description="Hantera betalningsmetoder" icon="CreditCard" href="/screens/profile/payments" /> */}
          {/* <ListLink
            title="Aviseringar"
            description="Push- och e-postmeddelanden"
            icon="Bell"
            href="/screens/profile/notifications"
          /> */}
          {/*<ListLink title="Valuta" description="USD - Amerikansk dollar" icon="DollarSign" href="/screens/profile/currency" /> */}
          {/* <ListLink
            title="Hjälp"
            description="Kontakta support"
            icon="HelpCircle"
            href="/screens/help"
          /> */}
          {/* <ListLink
            title="Logga ut"
            description="Logga ut från ditt konto"
            icon="LogOut"
            href="/screens/logout"
          /> */}
        </View>
      </ThemedScroller>
    </AnimatedView>
  );
}
