import { View, Text } from 'react-native';

export function PrimaryBadge() {
  return (
    <View
      style={{
        backgroundColor: '#F59E0B20',
        borderWidth: 1,
        borderColor: '#F59E0B',
        borderRadius: 999,
        paddingHorizontal: 8,
        paddingVertical: 3,
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
      }}
    >
      <Text style={{ fontSize: 10, marginRight: 3 }}>⭐</Text>
      <Text style={{ color: '#F59E0B', fontSize: 11, fontWeight: '700' }}>PRIMARY</Text>
    </View>
  );
}
