import { GlassCard } from '@/components/GlassCard';
import { ScreenWrapper } from '@/components/ScreenWrapper';
import { Colors } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { AlertCircle, Brain, CheckCircle } from 'lucide-react-native';
import { MotiView } from 'moti';
import React from 'react';
import { ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AnalysisScreen() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const theme = Colors[isDark ? 'dark' : 'light'];

    const problems = [
        { id: 1, title: 'Abnormal Gait', status: 'Normal', description: 'Walking pattern is consistent.', severity: 'low' },
        { id: 2, title: 'Knee Joint Flexion', status: 'Warning', description: 'Range of motion is slightly limited (110° max).', severity: 'medium' },
        { id: 3, title: 'Balance & Stability', status: 'Normal', description: 'Center of mass is stable.', severity: 'low' },
        { id: 4, title: 'Weight Distribution', status: 'Normal', description: 'Even pressure on both feet.', severity: 'low' },
        { id: 5, title: 'Walking Speed', status: 'Normal', description: 'Cadence is within normal range.', severity: 'low' },
    ];

    return (
        <ScreenWrapper>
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
                    <Text style={[styles.title, { color: theme.text }]}>AI Analysis Report</Text>
                    <Text style={[styles.subtitle, { color: theme.icon }]}>Real-time diagnostic insights</Text>
                </Animated.View>

                {/* AI Confidence Card */}
                <MotiView
                    from={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', delay: 200 }}
                >
                    <GlassCard style={styles.aiCard} variant="highlight">
                        <View style={styles.aiHeader}>
                            <Brain size={24} color={theme.primary} />
                            <Text style={[styles.aiTitle, { color: theme.text }]}>AI Model Confidence</Text>
                        </View>
                        <View style={styles.confidenceRow}>
                            <Text style={[styles.confidenceValue, { color: theme.primary }]}>98.5%</Text>
                            <Text style={[styles.confidenceLabel, { color: theme.icon }]}>Accuracy</Text>
                        </View>
                        <Text style={[styles.modelInfo, { color: theme.icon }]}>Model: Random Forest / TinyML</Text>
                    </GlassCard>
                </MotiView>

                {/* Problems List */}
                <Text style={[styles.sectionTitle, { color: theme.text }]}>Diagnostic Checklist</Text>

                {problems.map((item, index) => (
                    <MotiView
                        key={item.id}
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ delay: 300 + index * 100 }}
                    >
                        <GlassCard
                            style={styles.problemCard}
                            glowColor={item.status !== 'Normal' ? theme.warning : undefined}
                        >
                            <View style={styles.problemHeader}>
                                <View style={styles.problemTitleRow}>
                                    {item.status === 'Normal' ? (
                                        <CheckCircle size={20} color={theme.success} />
                                    ) : (
                                        <AlertCircle size={20} color={theme.warning} />
                                    )}
                                    <Text style={[styles.problemTitle, { color: theme.text }]}>{item.title}</Text>
                                </View>
                                <View style={[
                                    styles.badge,
                                    { backgroundColor: item.status === 'Normal' ? theme.success + '20' : theme.warning + '20' }
                                ]}>
                                    <Text style={[
                                        styles.badgeText,
                                        { color: item.status === 'Normal' ? theme.success : theme.warning }
                                    ]}>
                                        {item.status}
                                    </Text>
                                </View>
                            </View>
                            <Text style={[styles.description, { color: theme.icon }]}>{item.description}</Text>

                            {/* Detailed Breakdown for Warnings */}
                            {item.status !== 'Normal' && (
                                <View style={[styles.detailsContainer, { backgroundColor: theme.background + '40', borderColor: theme.border }]}>
                                    <Text style={[styles.detailLabel, { color: theme.text }]}>Recommendation:</Text>
                                    <Text style={[styles.detailText, { color: theme.icon }]}>
                                        Consider reducing stride length and focusing on heel-to-toe transition. Consult a specialist if pain persists.
                                    </Text>
                                </View>
                            )}
                        </GlassCard>
                    </MotiView>
                ))}

            </ScrollView>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    scrollContent: {
        padding: 24,
        paddingTop: 60,
        paddingBottom: 100,
    },
    blob: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        opacity: 0.5,
    },
    header: {
        marginBottom: 32,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 16,
        marginTop: 8,
        opacity: 0.8,
    },
    aiCard: {
        marginBottom: 32,
        padding: 24,
    },
    aiHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    aiTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginLeft: 12,
    },
    confidenceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: 8,
    },
    confidenceValue: {
        fontSize: 48,
        fontWeight: 'bold',
    },
    confidenceLabel: {
        fontSize: 16,
        marginLeft: 8,
    },
    modelInfo: {
        fontSize: 12,
        opacity: 0.7,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 16,
    },
    problemCard: {
        marginBottom: 12,
        padding: 16,
    },
    problemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    problemTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    problemTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginLeft: 12,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '600',
    },
    description: {
        fontSize: 14,
        marginLeft: 32,
        lineHeight: 20,
        opacity: 0.8,
    },
    detailsContainer: {
        marginTop: 16,
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
    },
    detailLabel: {
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    detailText: {
        fontSize: 12,
        lineHeight: 18,
    },
});
