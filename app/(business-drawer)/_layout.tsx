import React from 'react';
import { Drawer } from 'expo-router/drawer';
import { useThemeColors } from '../contexts/ThemeColors';
import CustomDrawerContent from '@/components/CustomDrawerContent';
import { useFonts, Outfit_400Regular, Outfit_700Bold } from '@expo-google-fonts/outfit';
import { DrawerProvider } from '../contexts/DrawerContext';

// Create a ref to the drawer instance that can be used across the app
export const drawerRef = React.createRef();

export default function BusinessDrawerLayout() {
    const colors = useThemeColors();
    const [fontsLoaded] = useFonts({
        Outfit_400Regular,
        Outfit_700Bold,
    });

    if (!fontsLoaded) {
        return null;
    }

    return (
        <DrawerProvider>
            <Drawer
                ref={drawerRef}
                screenOptions={{
                    headerShown: false,
                    drawerType: 'slide',
                    drawerPosition: 'left',
                    drawerStyle: {
                        backgroundColor: colors.bg,
                        width: '85%',
                        flex: 1,
                    },
                    overlayColor: 'rgba(0,0,0, 0.4)',
                    swipeEdgeWidth: 100
                }}
                drawerContent={(props) => <CustomDrawerContent />}
            >
                <Drawer.Screen
                    name="(business-tabs)"
                    options={{
                        title: 'Business Menu',
                        drawerLabel: 'Business Menu',
                    }}
                />
            </Drawer>
        </DrawerProvider>
    );
}
