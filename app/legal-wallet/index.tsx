import { useState, useCallback } from 'react';
import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';

import { ScreenContainer } from '@/components/screen-container';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { WalletStorage, WalletDocument, WALLET_CATEGORIES, WalletDocumentCategory } from '@/lib/wallet-storage';
import { DocumentCard } from '@/components/DocumentCard';
import { CategoryChip } from '@/components/CategoryChip';

export default function LegalWalletScreen() {
  const router = useRouter();
  const colors = useColors();
  const [documents, setDocuments] = useState<WalletDocument[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<WalletDocumentCategory | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadDocuments = async () => {
    const docs = await WalletStorage.getDocuments();
    setDocuments(docs);
  };

  useFocusEffect(
    useCallback(() => {
      loadDocuments();
    }, []),
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDocuments();
    setRefreshing(false);
  };

  const handleDelete = (doc: WalletDocument) => {
    Alert.alert('Delete Document', `Are you sure you want to delete "${doc.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await WalletStorage.deleteDocument(doc.id);
          await loadDocuments();
        },
      },
    ]);
  };

  const filtered =
    selectedCategory === null
      ? documents
      : documents.filter((d) => d.category === selectedCategory);

  const primaryAffidavit = documents.find((d) => d.category === 'Affidavit' && d.isPrimary);

  return (
    <ScreenContainer>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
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
            <Text className="text-xl font-bold text-foreground">Legal Wallet</Text>
            <Text className="text-sm text-muted">Your personal document vault</Text>
          </View>
          <TouchableOpacity
            className="w-10 h-10 rounded-full items-center justify-center"
            style={{ backgroundColor: colors.primary + '20' }}
            onPress={() => router.push('/legal-wallet/add-document' as any)}
            activeOpacity={0.7}
          >
            <IconSymbol name="plus" size={20} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Affidavit on Hand banner */}
        {primaryAffidavit && (
          <View className="px-4 pt-3">
            <TouchableOpacity
              className="rounded-xl p-4 border"
              style={{ backgroundColor: '#6366F115', borderColor: '#6366F140' }}
              onPress={() =>
                router.push({
                  pathname: '/legal-wallet/add-document',
                  params: { id: primaryAffidavit.id },
                } as any)
              }
              activeOpacity={0.8}
            >
              <View className="flex-row items-center mb-1">
                <Text style={{ fontSize: 16, marginRight: 6 }}>⭐</Text>
                <Text style={{ fontSize: 13, fontWeight: '700', color: '#6366F1' }}>
                  AFFIDAVIT ON HAND
                </Text>
              </View>
              <Text className="text-base font-semibold text-foreground">
                {primaryAffidavit.title}
              </Text>
              {!!primaryAffidavit.notes && (
                <Text className="text-xs text-muted mt-1" numberOfLines={2}>
                  {primaryAffidavit.notes}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        )}

        {/* Category filter chips */}
        <View className="px-4 pt-4">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              className="mr-2"
              style={{
                backgroundColor: selectedCategory === null ? colors.primary : colors.surface,
                borderWidth: 1,
                borderColor: selectedCategory === null ? colors.primary : colors.border,
                borderRadius: 999,
                paddingHorizontal: 14,
                paddingVertical: 6,
              }}
              onPress={() => setSelectedCategory(null)}
              activeOpacity={0.7}
            >
              <Text
                style={{
                  color: selectedCategory === null ? '#FFFFFF' : colors.foreground,
                  fontSize: 13,
                  fontWeight: '600',
                }}
              >
                All ({documents.length})
              </Text>
            </TouchableOpacity>
            {WALLET_CATEGORIES.map((cat) => {
              const count = documents.filter((d) => d.category === cat).length;
              const isSelected = selectedCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  className="mr-2"
                  onPress={() => setSelectedCategory(isSelected ? null : cat)}
                  activeOpacity={0.7}
                >
                  <CategoryChip category={cat} selected={isSelected} />
                  {count > 0 && (
                    <View
                      style={{
                        position: 'absolute',
                        top: -4,
                        right: -4,
                        backgroundColor: colors.primary,
                        borderRadius: 8,
                        minWidth: 16,
                        height: 16,
                        alignItems: 'center',
                        justifyContent: 'center',
                        paddingHorizontal: 3,
                      }}
                    >
                      <Text style={{ color: '#FFFFFF', fontSize: 9, fontWeight: '700' }}>
                        {count}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Document list */}
        <View className="px-4 pt-4">
          {filtered.length === 0 ? (
            <View className="bg-surface rounded-xl p-6 border border-border items-center">
              <View
                className="w-16 h-16 rounded-full items-center justify-center mb-4"
                style={{ backgroundColor: colors.primary + '20' }}
              >
                <IconSymbol name="doc.text" size={32} color={colors.primary} />
              </View>
              <Text className="text-lg font-semibold text-foreground mb-2">
                {selectedCategory ? `No ${selectedCategory} Documents` : 'No Documents Yet'}
              </Text>
              <Text className="text-sm text-muted text-center mb-4">
                Tap the + button to add your first legal document.
              </Text>
              <TouchableOpacity
                className="bg-primary rounded-xl px-6 py-3"
                onPress={() => router.push('/legal-wallet/add-document' as any)}
                activeOpacity={0.7}
              >
                <Text className="text-white font-semibold">Add Document</Text>
              </TouchableOpacity>
            </View>
          ) : (
            filtered.map((doc) => (
              <DocumentCard
                key={doc.id}
                document={doc}
                onPress={() =>
                  router.push({
                    pathname: '/legal-wallet/add-document',
                    params: { id: doc.id },
                  } as any)
                }
                onDelete={() => handleDelete(doc)}
              />
            ))
          )}
        </View>

        {/* Security Notice */}
        <View className="px-4 py-4 mb-4">
          <View className="bg-success/10 rounded-xl p-3 border border-success/30 flex-row items-center">
            <IconSymbol name="checkmark.shield.fill" size={16} color={colors.success} />
            <Text className="flex-1 text-xs text-muted ml-2">
              All documents are stored privately on your device only.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
