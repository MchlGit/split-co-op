import { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Button } from '@/components/Button';
import { ListingCard } from '@/components/ListingCard';
import { EmptyState } from '@/components/EmptyState';
import { LoadingScreen } from '@/components/LoadingScreen';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { colors, spacing, borderRadius } from '@/constants/theme';
import type { ListingWithPoster } from '@/types';

export default function ProfileScreen() {
  const { profile, user, profileLoading, signOut, refreshProfile } = useAuth();
  const [listings, setListings] = useState<ListingWithPoster[]>([]);
  const [listingsLoading, setListingsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const userId = profile?.id ?? user?.id;
  const displayName =
    profile?.display_name ??
    (typeof user?.user_metadata?.display_name === 'string'
      ? user.user_metadata.display_name
      : undefined) ??
    user?.email?.split('@')[0] ??
    'User';
  const email = profile?.email ?? user?.email ?? '';

  const fetchMyListings = useCallback(async () => {
    if (!userId) return;

    const { data } = await supabase
      .from('listings_with_poster')
      .select('id, user_id, title, description, created_at, poster_name')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    setListings(data ?? []);
  }, [userId]);

  useFocusEffect(
    useCallback(() => {
      if (!userId) {
        setListingsLoading(false);
        return;
      }

      setListingsLoading(true);
      fetchMyListings().finally(() => setListingsLoading(false));
    }, [fetchMyListings, userId])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([refreshProfile(), fetchMyListings()]);
    setRefreshing(false);
  };

  const handleSignOut = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: signOut,
      },
    ]);
  };

  if (profileLoading && !user) {
    return <LoadingScreen />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={listings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ListingCard listing={item} />}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        ListHeaderComponent={
          <View>
            <View style={styles.profileCard}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {displayName.charAt(0).toUpperCase()}
                </Text>
              </View>
              <Text style={styles.displayName}>{displayName}</Text>
              <Text style={styles.email}>{email}</Text>
              {!profile && user ? (
                <Text style={styles.profileWarning}>
                  Profile is still syncing. Pull down to refresh.
                </Text>
              ) : null}
            </View>

            <Text style={styles.sectionTitle}>My Listings</Text>
          </View>
        }
        ListEmptyComponent={
          listingsLoading ? (
            <LoadingScreen />
          ) : (
            <EmptyState
              title="No listings yet"
              message="You haven't posted any items. Tap Post to share something with your community."
            />
          )
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <Button title="Log Out" variant="danger" onPress={handleSignOut} />
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    flexGrow: 1,
  },
  profileCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  displayName: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  email: {
    fontSize: 15,
    color: colors.textSecondary,
  },
  profileWarning: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
  },
  footer: {
    marginTop: spacing.lg,
  },
});
