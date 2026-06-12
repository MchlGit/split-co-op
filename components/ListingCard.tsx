import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { formatDate } from '@/lib/format';
import { colors, borderRadius, spacing } from '@/constants/theme';
import type { ListingWithPoster } from '@/types';

type ListingCardProps = {
  listing: ListingWithPoster;
};

export function ListingCard({ listing }: ListingCardProps) {
  const router = useRouter();

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => router.push(`/listing/${listing.id}`)}
    >
      <Text style={styles.title} numberOfLines={2}>
        {listing.title}
      </Text>
      <View style={styles.meta}>
        <Text style={styles.poster}>{listing.poster_name}</Text>
        <Text style={styles.date}>{formatDate(listing.created_at)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.9,
    backgroundColor: '#F3F4F6',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  poster: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },
  date: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});
