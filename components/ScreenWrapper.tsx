import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, useColorScheme, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ScreenWrapperProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

export function ScreenWrapper({ children, style }: ScreenWrapperProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const backgroundColors = isDark
        ? ['#0F172A', '#1E293B'] as const
        : ['#F8FAFC', '#E2E8F0'] as const;

    return (
        <LinearGradient
            colors={backgroundColors}
            style={styles.container}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
        >
            <SafeAreaView style={[styles.safeArea, style]}>
                {children}
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
});
