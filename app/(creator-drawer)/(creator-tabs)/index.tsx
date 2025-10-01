import { Redirect } from 'expo-router';

export default function CreatorTabsIndex() {
  console.log('CreatorTabsIndex - Redirecting to dashboard');
  return <Redirect href="/(creator-drawer)/(creator-tabs)/dashboard" />;
}
