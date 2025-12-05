import { AlertOverlay } from '@/components/AlertOverlay';
import { CircularProgress } from '@/components/CircularProgress';
import { GlassCard } from '@/components/GlassCard';
import { KneeAngleGauge } from '@/components/KneeAngleGauge';
import { NotificationCenter } from '@/components/NotificationCenter';
import { ScreenWrapper } from '@/components/ScreenWrapper';
import { SensorGraph } from '@/components/SensorGraph';
import { Colors } from '@/constants/theme';
import { useActivity } from '@/context/ActivityContext';
import { useAlerts } from '@/context/AlertContext';
import { useSimulatedData } from '@/hooks/useSimulatedData';
import { useSmartAlertLogic } from '@/hooks/useSmartAlertLogic';
import { LinearGradient } from 'expo-linear-gradient';
import { Activity, Battery, Bell, Footprints, LayoutDashboard, Timer, TrendingUp, Zap } from 'lucide-react-native';
import { MotiView } from 'moti';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48) / 2;

export default function Dashboard() {
  const { current, history } = useSimulatedData();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const theme = Colors[isDark ? 'dark' : 'light'];
  const { unreadCount } = useAlerts();
  const { mode } = useActivity();
  const [showNotifications, setShowNotifications] = useState(false);

  useSmartAlertLogic(current);

  const stabilityHistory = history.map(d => d.stability);
  const isFallDetected = current.stability < 40;

  return (
    <ScreenWrapper>
      <LinearGradient
        colors={isDark ? ['#020617', '#0F172A', '#1E293B'] : ['#F1F5F9', '#E2E8F0', '#CBD5E1']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Background Blobs for Atmosphere */}
      <View style={[styles.blob, { backgroundColor: theme.primary, opacity: isDark ? 0.1 : 0.05, top: -100, left: -50 }]} />
      <View style={[styles.blob, { backgroundColor: theme.secondary, opacity: isDark ? 0.1 : 0.05, bottom: 100, right: -50 }]} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
          <View>
            <Text style={[styles.date, { color: theme.icon }]}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>
            <Text style={[styles.greeting, { color: theme.text }]}>Hello, Samuel</Text>
          </View>
          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }]}
            onPress={() => setShowNotifications(true)}
          >
            <Bell size={22} color={theme.text} />
            {unreadCount > 0 && (
              <View style={[styles.badge, { backgroundColor: theme.notification }]}>
                <Text style={styles.badgeText}>{unreadCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </Animated.View>



        {/* System Status Bar */}
        <MotiView
          from={{ opacity: 0, translateY: -10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 150 }}
          style={styles.systemBar}
        >
          <GlassCard style={styles.systemBarInner} intensity={20}>
            <View style={styles.systemItem}>
              <Zap size={16} color={theme.success} />
              <Text style={[styles.systemText, { color: theme.text }]}>
                {mode.charAt(0).toUpperCase() + mode.slice(1)} Mode
              </Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.systemItem}>
              <Battery size={16} color={theme.primary} />
              <Text style={[styles.systemText, { color: theme.text }]}>94% Battery</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.systemItem}>
              <View style={[styles.statusDot, { backgroundColor: theme.success }]} />
              <Text style={[styles.systemText, { color: theme.text }]}>Connected</Text>
            </View>
          </GlassCard>
        </MotiView>

        {/* Bento Grid */}
        <View style={styles.grid}>

          {/* Row 1: Main Health Score & Daily Goal */}
          <View style={styles.row}>
            {/* Col 1: Health Score */}
            <MotiView
              from={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', delay: 200 }}
              style={{ width: COLUMN_WIDTH, height: COLUMN_WIDTH * 1.2 }}
            >
              <GlassCard variant="highlight" style={styles.fullSize}>
                <View style={styles.cardHeader}>
                  <Activity size={20} color={theme.primary} />
                  <Text style={[styles.cardLabel, { color: theme.text }]}>Knee Health</Text>
                </View>
                <View style={styles.centerContent}>
                  <KneeAngleGauge angle={current.kneeAngle} size={100} strokeWidth={12} />
                  <Text style={[styles.scoreLabel, { color: theme.icon }]}>Flexion Angle</Text>
                </View>
              </GlassCard>
            </MotiView>

            {/* Col 2: Daily Goal */}
            <MotiView
              from={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', delay: 300 }}
              style={{ width: COLUMN_WIDTH, height: COLUMN_WIDTH * 1.2 }}
            >
              <GlassCard style={styles.fullSize}>
                <View style={styles.cardHeader}>
                  <Footprints size={20} color={theme.secondary} />
                  <Text style={[styles.cardLabel, { color: theme.text }]}>Daily Goal</Text>
                </View>
                <View style={styles.centerContent}>
                  <CircularProgress
                    progress={Math.min(current.stepCount / 10000, 1)}
                    size={100}
                    strokeWidth={12}
                    label={current.stepCount.toString()}
                    subLabel="/ 10k"
                    color={theme.secondary}
                  />
                  <Text style={[styles.scoreLabel, { color: theme.icon }]}>Steps Taken</Text>
                </View>
              </GlassCard>
            </MotiView>
          </View>

          {/* Row 2: Wide Stability Graph */}
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'spring', delay: 500 }}
            style={styles.wideCard}
          >
            <GlassCard style={styles.fullSize}>
              <View style={styles.cardHeaderRow}>
                <View style={styles.rowItem}>
                  <TrendingUp size={20} color={theme.secondary} />
                  <Text style={[styles.cardTitle, { color: theme.text, marginLeft: 8 }]}>Stability Analysis</Text>
                </View>
                <View style={[styles.pill, { backgroundColor: current.stability > 80 ? theme.success + '20' : theme.warning + '20' }]}>
                  <Text style={[styles.pillText, { color: current.stability > 80 ? theme.success : theme.warning }]}>
                    {current.stability > 80 ? 'Stable' : 'Unstable'}
                  </Text>
                </View>
              </View>
              <SensorGraph data={stabilityHistory} label="" color={theme.secondary} />
            </GlassCard>
          </MotiView>

          {/* Row 3: Metrics Grid */}
          <View style={styles.metricsGrid}>
            <MetricCard
              icon={<Footprints size={20} color={theme.accent} />}
              label="Step Count"
              value={current.stepCount.toString()}
              unit="steps"
              delay={600}
              theme={theme}
            />
            <MetricCard
              icon={<Timer size={20} color={theme.warning} />}
              label="Cadence"
              value={Math.round(current.cadence).toString()}
              unit="spm"
              delay={700}
              theme={theme}
            />
            <MetricCard
              icon={<LayoutDashboard size={20} color={theme.notification} />}
              label="Pressure"
              value={Math.round(current.pressure).toString()}
              unit="psi"
              delay={800}
              theme={theme}
            />
          </View>

        </View>
      </ScrollView>

      <AlertOverlay visible={isFallDetected} type="fall" onDismiss={() => { }} />
      <NotificationCenter visible={showNotifications} onClose={() => setShowNotifications(false)} />
    </ScreenWrapper>
  );
}

function MetricCard({ icon, label, value, unit, delay, theme }: any) {
  return (
    <MotiView
      from={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', delay }}
      style={styles.metricItem}
    >
      <GlassCard style={styles.metricInner}>
        <View style={styles.metricHeader}>
          {icon}
        </View>
        <View>
          <Text style={[styles.metricValue, { color: theme.text }]}>{value}</Text>
          <Text style={[styles.metricUnit, { color: theme.icon }]}>{label}</Text>
        </View>
      </GlassCard>
    </MotiView>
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
    opacity: 0.5, // Just use opacity, blur is hard on native without specific libs
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  date: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  greeting: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#000',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  grid: {
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  fullSize: {
    flex: 1,
    width: '100%',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
    opacity: 0.8,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreLabel: {
    fontSize: 12,
    marginTop: 8,
    fontWeight: '500',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
  },
  bigValue: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 4,
  },
  subValue: {
    fontSize: 12,
    marginTop: 4,
  },
  wideCard: {
    width: '100%',
    height: 220,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    width: '100%',
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  metricItem: {
    flex: 1,
    height: 140,
  },
  metricInner: {
    justifyContent: 'space-between',
    padding: 16,
  },
  metricHeader: {
    alignItems: 'flex-start',
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  metricUnit: {
    fontSize: 12,
    fontWeight: '500',
  },
  systemBar: {
    marginBottom: 24,
  },
  systemBarInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
  },
  systemItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  systemText: {
    fontSize: 12,
    fontWeight: '600',
  },
  divider: {
    width: 1,
    height: 16,
    backgroundColor: 'rgba(150,150,150,0.2)',
  },
});
