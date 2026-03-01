import { View, Text } from 'react-native';
import { WalletDocumentCategory } from '@/lib/wallet-storage';
import { useColors } from '@/hooks/use-colors';

interface CategoryChipProps {
  category: WalletDocumentCategory;
  selected?: boolean;
}

const CATEGORY_COLORS: Record<WalletDocumentCategory, string> = {
  Affidavit: '#6366F1',
  Docket: '#0EA5E9',
  Disposition: '#F59E0B',
  Probation: '#10B981',
  Expungement: '#8B5CF6',
  Other: '#6B7280',
};

export function CategoryChip({ category, selected = false }: CategoryChipProps) {
  const color = CATEGORY_COLORS[category];
  return (
    <View
      style={{
        backgroundColor: selected ? color : color + '20',
        borderWidth: 1,
        borderColor: color,
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 4,
        alignSelf: 'flex-start',
      }}
    >
      <Text
        style={{
          color: selected ? '#FFFFFF' : color,
          fontSize: 12,
          fontWeight: '600',
        }}
      >
        {category}
      </Text>
    </View>
  );
}

export { CATEGORY_COLORS };
