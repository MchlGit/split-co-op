import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { LoadingScreen } from '@/components/LoadingScreen';
import { EmptyState } from '@/components/EmptyState';
import { supabase } from '@/lib/supabase';
import { formatDate } from '@/lib/format';
import { colors, spacing, borderRadius } from '@/constants/theme';
import type { ListingWithPoster } from '@/types';

export default function ListingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [listing, setListing] = useState<ListingWithPoster | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    supabase
      .from('listings_with_poster')
      .select('id, user_id, title, description, created_at, poster_name')
      .eq('id', id)
      .single()
      .then(({ data, error: fetchError }) => {
        if (fetchError) {
          setError(fetchError.message);
        } else {
          setListing(data);
        }
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <LoadingScreen />;
  }

  if (error || !listing) {
    return (
      <EmptyState
        title="Listing not found"
        message={error ?? 'This listing may have been removed.'}
      />
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{listing.title}</Text>

      <View style={styles.metaCard}>
        <View>
          <Text style={styles.metaLabel}>Posted by</Text>
          <Text style={styles.poster}>{listing.poster_name}</Text>
        </View>
        <View style={styles.metaRight}>
          <Text style={styles.metaLabel}>Date</Text>
          <Text style={styles.date}>{formatDate(listing.created_at)}</Text>
        </View>
      </View>

      <View style={styles.descriptionCard}>
        <Text style={styles.descriptionLabel}>Description</Text>
        <Text style={styles.description}>{listing.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.lg,
    lineHeight: 34,
  },
  metaCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  metaRight: {
    alignItems: 'flex-end',
  },
  metaLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  poster: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  date: {
    fontSize: 15,
    color: colors.text,
  },
  descriptionCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  descriptionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
  },
});
