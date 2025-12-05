import { GlassCard } from '@/components/GlassCard';
import { ScreenWrapper } from '@/components/ScreenWrapper';
import { SensorGraph } from '@/components/SensorGraph';
import { Colors } from '@/constants/theme';
import { ActivityMode, useActivity } from '@/context/ActivityContext';
import { useSimulatedData } from '@/hooks/useSimulatedData';
import { LinearGradient } from 'expo-linear-gradient';
import { Armchair, Footprints, Stethoscope, Timer, Zap } from 'lucide-react-native';
import { MotiView } from 'moti';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function ModesScreen() {
    const { mode, setMode, duration } = useActivity();
    const { history } = useSimulatedData();
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const theme = Colors[isDark ? 'dark' : 'light'];

    const modes: { id: ActivityMode; label: string; icon: any; description: string }[] = [
        { id: 'resting', label: 'Resting', icon: Armchair, description: 'Monitoring static pressure and swelling.' },
        { id: 'walking', label: 'Walking', icon: Footprints, description: 'Gait analysis and step tracking.' },
        { id: 'running', label: 'Running', icon: Zap, description: 'High-impact performance monitoring.' },
        { id: 'rehab', label: 'Rehab', icon: Stethoscope, description: 'Controlled range of motion exercises.' },
    ];

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const getModeMetrics = () => {
        const lastData = history[history.length - 1] || { kneeAngle: 0, pressure: 0, stability: 0, cadence: 0 };

        switch (mode) {
            case 'resting':
                return [
                    { label: 'Avg Pressure', value: lastData.pressure.toFixed(1), unit: 'mmHg' },
                    { label: 'Stability', value: lastData.stability.toFixed(0), unit: '%' },
                ];
            case 'walking':
                return [
                    { label: 'Cadence', value: lastData.cadence.toFixed(0), unit: 'spm' },
                    { label: 'Symmetry', value: '98', unit: '%' }, // Simulated
                ];
            case 'running':
                return [
                    { label: 'Impact', value: (lastData.pressure * 1.5).toFixed(0), unit: 'N' },
                    { label: 'Cadence', value: lastData.cadence.toFixed(0), unit: 'spm' },
                ];
            case 'rehab':
                return [
                    { label: 'Max Flexion', value: '110', unit: 'deg' },
                    { label: 'Reps', value: Math.floor(duration / 5).toString(), unit: '' },
                ];
        }
    };

    return (
        <ScreenWrapper>
            <LinearGradient
                colors={isDark ? ['#020617', '#0F172A', '#1E293B'] : ['#F1F5F9', '#E2E8F0', '#CBD5E1']}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />
            {/* Background Blobs */}
            <View style={[styles.blob, { backgroundColor: theme.secondary, opacity: isDark ? 0.1 : 0.05, top: 100, left: -100 }]} />
            <View style={[styles.blob, { backgroundColor: theme.accent, opacity: isDark ? 0.1 : 0.05, bottom: 100, right: -100 }]} />

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
                    <Text style={[styles.title, { color: theme.text }]}>Activity Mode</Text>
                    <Text style={[styles.subtitle, { color: theme.icon }]}>Select your current activity for tailored monitoring.</Text>
                </Animated.View>

                {/* Mode Selector */}
                <View style={styles.modeGrid}>
                    {modes.map((item, index) => (
                        <MotiView
                            key={item.id}
                            from={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 100 }}
                            style={styles.modeItem}
                        >
                            <TouchableOpacity onPress={() => setMode(item.id)}>
                                <GlassCard
                                    style={[styles.modeCard, mode === item.id ? { borderColor: theme.primary, borderWidth: 2 } : {}]}
                                    variant={mode === item.id ? 'highlight' : 'default'}
                                >
                                    <item.icon size={32} color={mode === item.id ? theme.primary : theme.icon} />
                                    <Text style={[styles.modeLabel, { color: theme.text }]}>{item.label}</Text>
                                </GlassCard>
                            </TouchableOpacity>
                        </MotiView>
                    ))}
                </View>

                {/* Active Mode Details */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ delay: 400 }}
                >
                    <GlassCard style={styles.detailsCard}>
                        <View style={styles.detailsHeader}>
                            <View>
                                <Text style={[styles.activeModeTitle, { color: theme.text }]}>{modes.find(m => m.id === mode)?.label} Session</Text>
                                <Text style={[styles.activeModeDesc, { color: theme.icon }]}>{modes.find(m => m.id === mode)?.description}</Text>
                            </View>
                            <View style={[styles.timerBadge, { backgroundColor: theme.primary + '20' }]}>
                                <Timer size={16} color={theme.primary} />
                                <Text style={[styles.timerText, { color: theme.primary }]}>{formatTime(duration)}</Text>
                            </View>
                        </View>

                        <View style={styles.metricsRow}>
                            {getModeMetrics().map((metric, i) => (
                                <View key={i} style={styles.metricItem}>
                                    <Text style={[styles.metricValue, { color: theme.text }]}>{metric.value}</Text>
                                    <Text style={[styles.metricLabel, { color: theme.icon }]}>{metric.label} {metric.unit && `(${metric.unit})`}</Text>
                                </View>
                            ))}
                        </View>
                    </GlassCard>
                </MotiView>

                {/* Mode Specific Graph */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ delay: 500 }}
                >
                    <GlassCard style={styles.graphCard}>
                        <SensorGraph
                            data={history.map(h => mode === 'resting' ? h.pressure : h.kneeAngle)}
                            label={mode === 'resting' ? 'Pressure Trend' : 'Flexion Pattern'}
                            color={theme.accent}
                        />
                    </GlassCard>
                </MotiView>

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
        marginBottom: 24,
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
    modeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 32,
    },
    modeItem: {
        width: '48%',
    },
    modeCard: {
        padding: 16,
        alignItems: 'center',
        justifyContent: 'center',
        height: 100,
    },
    modeLabel: {
        marginTop: 8,
        fontWeight: '600',
        fontSize: 16,
    },
    detailsCard: {
        padding: 24,
        marginBottom: 24,
    },
    detailsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 24,
    },
    activeModeTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    activeModeDesc: {
        fontSize: 14,
        marginTop: 4,
        maxWidth: 200,
    },
    timerBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 6,
    },
    timerText: {
        fontWeight: 'bold',
        fontVariant: ['tabular-nums'],
    },
    metricsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    metricItem: {
        alignItems: 'center',
    },
    metricValue: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    metricLabel: {
        fontSize: 14,
        marginTop: 4,
    },
    graphCard: {
        padding: 16,
    },
});
