import { Ionicons } from '@expo/vector-icons';
import { Platform, ScrollView, Text, View } from 'react-native';
import { COLORS } from '../../constants/worker';

// Shadow sa iOS lang; sa Android, manipis na border (ang elevation ang nagdudulot ng black border)
const CARD = Platform.select({
  ios: { shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } },
  default: { borderWidth: 1, borderColor: 'rgba(15, 23, 42, 0.06)' },
});

export default function WorkerQR() {
  return (
    <ScrollView
      className="flex-1 bg-field"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
    >
      <Text className="mb-5 text-[26px] font-extrabold text-ink">QR</Text>

      {/* ===== QR scanner ===== */}
      <View className="mb-4 rounded-3xl bg-white p-4" style={[{ width: '100%' }, CARD]}>
        {/* ilagay ang content dito */}
        <View className="items-center py-10">
          <Ionicons name="qr-code-outline" size={96} color={COLORS.brand} />
          <Text className="mt-4 text-[13px] text-muted">QR scanner coming soon</Text>
        </View>
      </View>
    </ScrollView>
  );
}