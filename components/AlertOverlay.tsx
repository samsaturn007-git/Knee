import { Colors } from '@/constants/theme';
import { BlurView } from 'expo-blur';
import { AlertTriangle } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, useColorScheme, Vibration, View } from 'react-native';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';

interface AlertOverlayProps {
    visible: boolean;
    type: 'fall' | 'gait';
    onDismiss: () => void;
}

export function AlertOverlay({ visible, type, onDismiss }: AlertOverlayProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const theme = Colors[isDark ? 'dark' : 'light'];

    useEffect(() => {
        if (visible) {
            Vibration.vibrate([500, 500, 500]);
        }
    }, [visible]);

    if (!visible) return null;

    const isFall = type === 'fall';
    const title = isFall ? 'FALL DETECTED!' : 'Abnormal Gait Detected';
    const message = isFall
        ? 'A potential fall has been detected. Emergency contacts will be notified in 30 seconds.'
        : 'Your walking pattern shows irregularities. Please check your posture.';
    const color = isFall ? theme.notification : theme.warning;

    return (
        <Modal transparent animationType="none" visible={visible}>
            <BlurView intensity={80} tint={isDark ? 'dark' : 'light'} style={styles.container}>
                <Animated.View
                    entering={SlideInDown}
                    exiting={SlideOutDown}
                    style={[styles.card, { backgroundColor: isDark ? '#1E293B' : '#fff', borderColor: color }]}
                >
                    <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
                        <AlertTriangle size={48} color={color} />
                    </View>

                    <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
                    <Text style={[styles.message, { color: theme.icon }]}>{message}</Text>

                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: color }]}
                        onPress={onDismiss}
                    >
                        <Text style={styles.buttonText}>I&apos;m Safe</Text>
                    </TouchableOpacity>
                </Animated.View>
            </BlurView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    card: {
        width: '100%',
        padding: 24,
        borderRadius: 24,
        alignItems: 'center',
        borderWidth: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center',
    },
    message: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 24,
    },
    button: {
        width: '100%',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
