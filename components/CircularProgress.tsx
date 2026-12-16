import { Colors } from '@/constants/theme';
import React, { useEffect } from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import Animated, { useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface CircularProgressProps {
    size?: number;
    strokeWidth?: number;
    progress: number; // 0 to 1
    label?: string;
    subLabel?: string;
    color?: string;
}

export function CircularProgress({
    size = 120,
    strokeWidth = 12,
    progress,
    label,
    subLabel,
    color,
}: CircularProgressProps) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
    const activeColor = color || theme.primary;

    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const animatedProgress = useSharedValue(0);

    useEffect(() => {
        animatedProgress.value = withTiming(progress, { duration: 1500 });
    }, [progress, animatedProgress]);

    const animatedProps = useAnimatedProps(() => ({
        strokeDashoffset: circumference * (1 - animatedProgress.value),
    }));

    return (
        <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={size} height={size} style={styles.svg}>
                {/* Background Circle */}
                <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={theme.border}
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    strokeOpacity={0.3}
                />
                {/* Progress Circle */}
                <AnimatedCircle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={activeColor}
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    strokeDasharray={circumference}
                    animatedProps={animatedProps}
                    strokeLinecap="round"
                    rotation="-90"
                    origin={`${size / 2}, ${size / 2}`}
                />
            </Svg>
            <View style={styles.textContainer}>
                {label && (
                    <Text style={[styles.label, { color: theme.text, fontSize: size * 0.22 }]}>
                        {label}
                    </Text>
                )}
                {subLabel && (
                    <Text style={[styles.subLabel, { color: theme.icon, fontSize: size * 0.1 }]}>
                        {subLabel}
                    </Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    svg: {
        position: 'absolute',
    },
    textContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        fontWeight: 'bold',
    },
    subLabel: {
        marginTop: 2,
        fontWeight: '600',
    },
});
