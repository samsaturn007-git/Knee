import { GlassCard } from '@/components/GlassCard';
import { ScreenWrapper } from '@/components/ScreenWrapper';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';
import { Ruler, User as UserIcon, Weight } from 'lucide-react-native';
import { MotiView } from 'moti';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function Onboarding() {
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [age, setAge] = useState('');
    const [name, setName] = useState('');

    const { updateProfile } = useAuth();
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const theme = Colors[isDark ? 'dark' : 'light'];

    const handleComplete = async () => {
        if (!height || !weight || !age || !name) {
            Alert.alert('Missing Information', 'Please fill in all fields to calibrate the system.');
            return;
        }

        try {
            await updateProfile({
                name,
                height,
                weight,
                age,
                isOnboarded: true,
            });
        } catch (error) {
            Alert.alert('Error', 'Failed to save profile');
        }
    };

    return (
        <ScreenWrapper style={styles.container}>
            <LinearGradient
                colors={isDark ? ['#020617', '#0F172A', '#1E293B'] : ['#F1F5F9', '#E2E8F0', '#CBD5E1']}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />
            {/* Background Blobs */}
            <View style={[styles.blob, { backgroundColor: theme.accent, opacity: isDark ? 0.1 : 0.05, top: -50, right: -100 }]} />
            <View style={[styles.blob, { backgroundColor: theme.primary, opacity: isDark ? 0.1 : 0.05, bottom: 50, left: -100 }]} />

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
                    <Text style={[styles.title, { color: theme.text }]}>Setup Profile</Text>
                    <Text style={[styles.subtitle, { color: theme.icon }]}>
                        We need your physical metrics to calibrate the gait analysis algorithms accurately.
                    </Text>
                </Animated.View>

                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'spring', delay: 200 }}
                >
                    <GlassCard style={styles.formCard}>
                        {/* Name Input */}
                        <View style={styles.inputContainer}>
                            <View style={styles.labelRow}>
                                <UserIcon size={16} color={theme.primary} />
                                <Text style={[styles.label, { color: theme.text }]}>Full Name</Text>
                            </View>
                            <TextInput
                                style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.5)' }]}
                                placeholder="John Doe"
                                placeholderTextColor={theme.icon}
                                value={name}
                                onChangeText={setName}
                            />
                        </View>

                        {/* Height Input */}
                        <View style={styles.inputContainer}>
                            <View style={styles.labelRow}>
                                <Ruler size={16} color={theme.primary} />
                                <Text style={[styles.label, { color: theme.text }]}>Height (cm)</Text>
                            </View>
                            <TextInput
                                style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.5)' }]}
                                placeholder="175"
                                placeholderTextColor={theme.icon}
                                value={height}
                                onChangeText={setHeight}
                                keyboardType="numeric"
                            />
                        </View>

                        {/* Weight Input */}
                        <View style={styles.inputContainer}>
                            <View style={styles.labelRow}>
                                <Weight size={16} color={theme.primary} />
                                <Text style={[styles.label, { color: theme.text }]}>Weight (kg)</Text>
                            </View>
                            <TextInput
                                style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.5)' }]}
                                placeholder="70"
                                placeholderTextColor={theme.icon}
                                value={weight}
                                onChangeText={setWeight}
                                keyboardType="numeric"
                            />
                        </View>

                        {/* Age Input */}
                        <View style={styles.inputContainer}>
                            <View style={styles.labelRow}>
                                <Text style={[styles.label, { color: theme.text }]}>Age</Text>
                            </View>
                            <TextInput
                                style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.5)' }]}
                                placeholder="25"
                                placeholderTextColor={theme.icon}
                                value={age}
                                onChangeText={setAge}
                                keyboardType="numeric"
                            />
                        </View>

                        <TouchableOpacity
                            style={[styles.button, { backgroundColor: theme.primary }]}
                            onPress={handleComplete}
                        >
                            <Text style={styles.buttonText}>Complete Setup</Text>
                        </TouchableOpacity>
                    </GlassCard>
                </MotiView>
            </ScrollView>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    blob: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        opacity: 0.5,
    },
    scrollContent: {
        padding: 24,
        paddingTop: 60,
    },
    header: {
        marginBottom: 32,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        lineHeight: 24,
        opacity: 0.8,
    },
    formCard: {
        padding: 24,
    },
    inputContainer: {
        marginBottom: 20,
    },
    labelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        gap: 8,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 16,
    },
    button: {
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 16,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
