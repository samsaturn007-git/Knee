import { GlassCard } from '@/components/GlassCard';
import { ScreenWrapper } from '@/components/ScreenWrapper';
import { Colors } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

export default function ModalScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const theme = Colors[isDark ? 'dark' : 'light'];

  return (
    <ScreenWrapper>
      <LinearGradient
        colors={isDark ? ['#020617', '#0F172A', '#1E293B'] : ['#F1F5F9', '#E2E8F0', '#CBD5E1']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <View style={styles.container}>
        <GlassCard style={styles.card}>
          <Text style={[styles.title, { color: theme.text }]}>Settings</Text>
          <Text style={[styles.text, { color: theme.icon }]}>
            This is a placeholder for settings or additional options.
          </Text>

          <Link href="../" dismissTo asChild>
            <TouchableOpacity style={[styles.button, { backgroundColor: theme.primary }]}>
              <Text style={styles.buttonText}>Close</Text>
            </TouchableOpacity>
          </Link>
        </GlassCard>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    padding: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
