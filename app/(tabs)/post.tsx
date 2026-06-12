import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import {
  validateListingDescription,
  validateListingTitle,
} from '@/lib/validations';
import { colors, spacing } from '@/constants/theme';

export default function CreateListingScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const nextErrors = {
      title: validateListingTitle(title),
      description: validateListingDescription(description),
    };

    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) return;
    if (!user) {
      Alert.alert('Error', 'You must be logged in to post a listing.');
      return;
    }

    setLoading(true);

    const { error } = await supabase.from('listings').insert({
      user_id: user.id,
      title: title.trim(),
      description: description.trim(),
    });

    setLoading(false);

    if (error) {
      Alert.alert('Failed to post listing', error.message);
      return;
    }

    setTitle('');
    setDescription('');
    setErrors({});
    Alert.alert('Posted!', 'Your listing is now visible to the community.', [
      { text: 'View Feed', onPress: () => router.push('/(tabs)') },
      { text: 'Post Another', style: 'cancel' },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.subtitle}>
          Share an item you are willing to lend or give away to community members.
        </Text>

        <Input
          label="Title"
          value={title}
          onChangeText={setTitle}
          placeholder='e.g. "Cordless Drill", "Camping Tent"'
          error={errors.title}
        />
        <Input
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="What is it? Any conditions? Pickup info?"
          multiline
          numberOfLines={5}
          style={styles.descriptionInput}
          error={errors.description}
        />

        <Button title="Post Listing" onPress={handleSubmit} loading={loading} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  descriptionInput: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
});
