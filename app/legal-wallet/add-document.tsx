import { useState, useEffect } from 'react';
import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Switch,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

import { ScreenContainer } from '@/components/screen-container';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import {
  WalletStorage,
  WalletDocument,
  WalletDocumentCategory,
  WALLET_CATEGORIES,
} from '@/lib/wallet-storage';
import { CategoryChip } from '@/components/CategoryChip';

export default function AddDocumentScreen() {
  const router = useRouter();
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const isEditing = !!id;

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<WalletDocumentCategory>('Other');
  const [notes, setNotes] = useState('');
  const [isPrivate, setIsPrivate] = useState(true);
  const [isPrimary, setIsPrimary] = useState(false);
  const [saving, setSaving] = useState(false);

  // Load existing document when editing
  useEffect(() => {
    if (!id) return;
    (async () => {
      const docs = await WalletStorage.getDocuments();
      const existing = docs.find((d) => d.id === id);
      if (existing) {
        setTitle(existing.title);
        setCategory(existing.category);
        setNotes(existing.notes);
        setIsPrivate(existing.isPrivate);
        setIsPrimary(existing.isPrimary);
      }
    })();
  }, [id]);

  const categoryOptions: { value: WalletDocumentCategory; emoji: string }[] = [
    { value: 'Affidavit', emoji: '📜' },
    { value: 'Docket', emoji: '📋' },
    { value: 'Disposition', emoji: '⚖️' },
    { value: 'Probation', emoji: '✅' },
    { value: 'Expungement', emoji: '🔒' },
    { value: 'Other', emoji: '📁' },
  ];

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Required', 'Please enter a title for this document.');
      return;
    }

    setSaving(true);
    try {
      const data = {
        title: title.trim(),
        category,
        notes: notes.trim(),
        isPrivate,
        isPrimary: category === 'Affidavit' ? isPrimary : false,
      };

      if (isEditing && id) {
        await WalletStorage.updateDocument(id, data);
      } else {
        await WalletStorage.addDocument(data);
      }

      Alert.alert('Saved', `Document ${isEditing ? 'updated' : 'added'} successfully!`, [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (error) {
      console.error('Error saving wallet document:', error);
      Alert.alert('Error', 'Failed to save document. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenContainer>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-5 pt-4 pb-4 bg-surface flex-row items-center">
          <TouchableOpacity
            className="mr-3 p-1"
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <IconSymbol name="chevron.left" size={24} color={colors.foreground} />
          </TouchableOpacity>
          <View className="flex-1">
            <Text className="text-xl font-bold text-foreground">
              {isEditing ? 'Edit Document' : 'Add Document'}
            </Text>
            <Text className="text-sm text-muted">Legal Wallet</Text>
          </View>
        </View>

        <View className="px-4 py-4">
          {/* Title */}
          <View className="mb-5">
            <Text className="text-sm font-semibold text-foreground mb-2">Title *</Text>
            <TextInput
              className="bg-surface border border-border rounded-xl px-4 py-3 text-foreground"
              placeholder="e.g., Sworn Affidavit – Character Witness"
              placeholderTextColor={colors.muted}
              value={title}
              onChangeText={setTitle}
            />
          </View>

          {/* Category */}
          <View className="mb-5">
            <Text className="text-sm font-semibold text-foreground mb-2">Category</Text>
            <View className="flex-row flex-wrap" style={{ gap: 8 }}>
              {categoryOptions.map((opt) => (
                <TouchableOpacity
                  key={opt.value}
                  onPress={() => {
                    setCategory(opt.value);
                    if (opt.value !== 'Affidavit') setIsPrimary(false);
                  }}
                  activeOpacity={0.7}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
                >
                  <Text style={{ fontSize: 14 }}>{opt.emoji}</Text>
                  <CategoryChip category={opt.value} selected={category === opt.value} />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Pin as Primary (Affidavit only) */}
          {category === 'Affidavit' && (
            <View className="mb-5">
              <View
                className="bg-surface border border-border rounded-xl px-4 py-3 flex-row items-center"
              >
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-foreground">
                    Pin as Primary Affidavit
                  </Text>
                  <Text className="text-xs text-muted mt-1">
                    Shows as "Affidavit on Hand" on Home and Wallet screens
                  </Text>
                </View>
                <Switch
                  value={isPrimary}
                  onValueChange={setIsPrimary}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </View>
          )}

          {/* Privacy toggle */}
          <View className="mb-5">
            <View
              className="bg-surface border border-border rounded-xl px-4 py-3 flex-row items-center"
            >
              <IconSymbol
                name={isPrivate ? 'lock.fill' : 'lock.open'}
                size={18}
                color={isPrivate ? colors.primary : colors.muted}
              />
              <View className="flex-1 ml-3">
                <Text className="text-sm font-semibold text-foreground">Private Document</Text>
                <Text className="text-xs text-muted mt-1">
                  {isPrivate
                    ? 'Hidden from shared views and exports'
                    : 'Visible in shared views and exports'}
                </Text>
              </View>
              <Switch
                value={isPrivate}
                onValueChange={setIsPrivate}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>

          {/* Notes */}
          <View className="mb-5">
            <Text className="text-sm font-semibold text-foreground mb-2">Notes</Text>
            <TextInput
              className="bg-surface border border-border rounded-xl px-4 py-3 text-foreground"
              placeholder="Additional notes about this document..."
              placeholderTextColor={colors.muted}
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={4}
              style={{ minHeight: 100, textAlignVertical: 'top' }}
            />
          </View>
        </View>

        {/* Save */}
        <View className="px-4 py-4">
          <TouchableOpacity
            className={`rounded-xl p-4 items-center ${saving ? 'bg-primary/50' : 'bg-primary'}`}
            onPress={handleSave}
            disabled={saving}
            activeOpacity={0.7}
          >
            <Text className="text-white font-semibold">
              {saving ? 'Saving...' : isEditing ? 'Update Document' : 'Save Document'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
