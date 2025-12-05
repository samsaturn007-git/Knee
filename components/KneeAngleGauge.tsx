import { Colors } from '@/constants/theme';
import React from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import Animated, { useAnimatedProps, withTiming } from 'react-native-reanimated';
import Svg, { Circle, G } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface KneeAngleGaugeProps {
    angle: number;
    size?: number;
    strokeWidth?: number;
}

export function KneeAngleGauge({ angle, size = 150, strokeWidth = 15 }: KneeAngleGaugeProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;

    // Angle is 0-180 usually for knee flexion
    // Map 0-120 to 0-1 progress for the gauge
    const progress = Math.min(Math.max(angle / 120, 0), 1);

    const animatedProps = useAnimatedProps(() => {
        return {
            strokeDashoffset: withTiming(circumference * (1 - progress), { duration: 100 }),
        };
    });

    const color = progress > 0.8 ? Colors[isDark ? 'dark' : 'light'].notification : Colors[isDark ? 'dark' : 'light'].primary;

    return (
        <View style={[styles.container, { width: size, height: size }]}>
            <Svg width={size} height={size}>
                <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
                    <Circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke={isDark ? '#334155' : '#E2E8F0'}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                    />
                    <AnimatedCircle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke={color}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        strokeDasharray={circumference}
                        animatedProps={animatedProps}
                        strokeLinecap="round"
                    />
                </G>
            </Svg>
            <View style={styles.textContainer}>
                <Text style={[styles.value, { color: isDark ? '#fff' : '#000', fontSize: size * 0.25 }]}>
                    {Math.round(angle)}°
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    textContainer: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
    },
    value: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    label: {
        fontSize: 14,
        marginTop: 4,
    },
});
