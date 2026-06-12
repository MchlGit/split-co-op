import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/Button';
import { colors, spacing } from '@/constants/theme';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.logo}>Split Co-op</Text>
          <Text style={styles.tagline}>
            Share what you have. Find what you need.
          </Text>
          <Text style={styles.description}>
            A community space to post items you are willing to share with neighbors
            and browse what others are offering.
          </Text>
        </View>

        <View style={styles.actions}>
          <Button title="Sign Up" onPress={() => router.push('/(auth)/sign-up')} />
          <Button
            title="Log In"
            variant="outline"
            onPress={() => router.push('/(auth)/login')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    padding: spacing.lg,
    paddingTop: spacing.xl * 2,
  },
  header: {
    flex: 1,
    justifyContent: 'center',
  },
  logo: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: spacing.md,
  },
  tagline: {
    fontSize: 20,
    fontWeight: '500',
    color: colors.text,
    marginBottom: spacing.md,
    lineHeight: 28,
  },
  description: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  actions: {
    gap: spacing.md,
    paddingBottom: spacing.lg,
  },
});
