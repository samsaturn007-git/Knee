import { BlurView } from 'expo-blur';
import React from 'react';
import { Platform, StyleProp, StyleSheet, useColorScheme, View, ViewStyle } from 'react-native';

interface GlassCardProps {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    intensity?: number;
    variant?: 'default' | 'highlight';
    glowColor?: string;
}

export function GlassCard({ children, style, intensity = 30, variant = 'default', glowColor }: GlassCardProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const backgroundColor = isDark
        ? (variant === 'highlight' ? 'rgba(56, 189, 248, 0.1)' : 'rgba(30, 41, 59, 0.4)')
        : (variant === 'highlight' ? 'rgba(14, 165, 233, 0.05)' : 'rgba(255, 255, 255, 0.6)');

    const borderColor = glowColor || (isDark
        ? (variant === 'highlight' ? 'rgba(56, 189, 248, 0.3)' : 'rgba(255, 255, 255, 0.1)')
        : (variant === 'highlight' ? 'rgba(14, 165, 233, 0.2)' : 'rgba(255, 255, 255, 0.4)'));

    const shadowStyle = glowColor ? {
        shadowColor: glowColor,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 10,
        borderColor: glowColor,
        borderWidth: 1,
    } : {};

    return (
        <View style={[styles.wrapper, style, shadowStyle]}>
            <BlurView intensity={intensity} tint={isDark ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
            <View style={[styles.container, { backgroundColor, borderColor: glowColor || borderColor }]}>
                {children}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        borderRadius: 24,
        overflow: 'hidden',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.15,
                shadowRadius: 16,
            },
            android: {
                elevation: 8,
            },
        }),
    },
    container: {
        padding: 20,
        borderRadius: 24,
        borderWidth: 1,
        width: '100%',
        height: '100%',
    },
});
