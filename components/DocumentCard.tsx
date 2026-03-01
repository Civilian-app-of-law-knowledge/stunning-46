import { View, Text, TouchableOpacity } from 'react-native';
import { WalletDocument } from '@/lib/wallet-storage';
import { CategoryChip } from './CategoryChip';
import { PrimaryBadge } from './PrimaryBadge';
import { useColors } from '@/hooks/use-colors';
import { IconSymbol } from './ui/icon-symbol';

interface DocumentCardProps {
  document: WalletDocument;
  onPress?: () => void;
  onDelete?: () => void;
}

export function DocumentCard({ document, onPress, onDelete }: DocumentCardProps) {
  const colors = useColors();

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={{
        backgroundColor: colors.surface,
        borderRadius: 14,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      {/* Top row: category chip + badges + delete */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 6 }}>
        <CategoryChip category={document.category} />
        {document.isPrimary && <PrimaryBadge />}
        {document.isPrivate && (
          <View
            style={{
              backgroundColor: colors.muted + '20',
              borderRadius: 999,
              paddingHorizontal: 8,
              paddingVertical: 3,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <IconSymbol name="lock.fill" size={10} color={colors.muted} />
            <Text style={{ color: colors.muted, fontSize: 11, fontWeight: '600', marginLeft: 3 }}>
              Private
            </Text>
          </View>
        )}
        <View style={{ flex: 1 }} />
        {onDelete && (
          <TouchableOpacity
            onPress={onDelete}
            activeOpacity={0.7}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <IconSymbol name="trash" size={18} color={colors.error} />
          </TouchableOpacity>
        )}
      </View>

      {/* Title */}
      <Text
        style={{ fontSize: 16, fontWeight: '600', color: colors.foreground, marginBottom: 4 }}
        numberOfLines={2}
      >
        {document.title}
      </Text>

      {/* Notes preview */}
      {!!document.notes && (
        <Text style={{ fontSize: 13, color: colors.muted }} numberOfLines={2}>
          {document.notes}
        </Text>
      )}

      {/* Footer: date */}
      <Text style={{ fontSize: 11, color: colors.muted, marginTop: 8 }}>
        Added {new Date(document.createdAt).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })}
      </Text>
    </TouchableOpacity>
  );
}
