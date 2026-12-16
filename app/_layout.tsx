import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { ActivityProvider } from '@/context/ActivityContext';
import { AlertProvider } from '@/context/AlertContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { useColorScheme } from 'react-native';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const { user, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync();
    }
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;

    // Check if we are in sign-in or sign-up
    const inSignIn = segments[0] === 'sign-in';
    const inSignUp = segments[0] === 'sign-up';
    const inOnboarding = segments[0] === 'onboarding';

    if (!user) {
      // If not logged in and not in sign-in/sign-up, redirect to sign-in
      if (!inSignIn && !inSignUp) {
        router.replace('/sign-in');
      }
    } else if (user && !user.isOnboarded) {
      // If logged in but not onboarded, redirect to onboarding
      if (!inOnboarding) {
        router.replace('/onboarding');
      }
    } else if (user && user.isOnboarded) {
      // If logged in and onboarded, redirect to dashboard if in auth screens
      if (inSignIn || inSignUp || inOnboarding) {
        router.replace('/(tabs)');
      }
    }
  }, [user, isLoading, segments, router]);

  if (isLoading) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="sign-in" options={{ headerShown: false }} />
        <Stack.Screen name="sign-up" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <ActivityProvider>
        <AlertProvider>
          <RootLayoutNav />
        </AlertProvider>
      </ActivityProvider>
    </AuthProvider>
  );
}
