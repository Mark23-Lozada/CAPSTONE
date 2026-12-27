import { Platform, ScrollView, Text, View } from 'react-native';

// Shadow sa iOS lang; sa Android, manipis na border (ang elevation ang nagdudulot ng black border)
const CARD = Platform.select({
  ios: { shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } },
  default: { borderWidth: 1, borderColor: 'rgba(15, 23, 42, 0.06)' },
});

export default function WorkerReport() {
  return (
    <ScrollView
      className="flex-1 bg-field"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
    >
      <Text className="mb-5 text-[26px] font-extrabold text-ink">Report</Text>

      {/* ===== Submit daily report ===== */}
      <View className="mb-4 rounded-3xl bg-white p-4" style={[{ width: '100%' }, CARD]}>
        <Text className="mb-3 text-[13px] font-bold text-ink">Submit daily report</Text>
        {/* ilagay ang content dito */}
        <View className="h-24 items-center justify-center rounded-2xl border border-dashed border-muted/60 bg-field">
          <Text className="text-[12px] text-muted">Content here</Text>
        </View>
      </View>

      {/* ===== Past reports ===== */}
      <View className="mb-4 rounded-3xl bg-white p-4" style={[{ width: '100%' }, CARD]}>
        <Text className="mb-3 text-[13px] font-bold text-ink">Past reports</Text>
        {/* ilagay ang content dito */}
        <View className="h-24 items-center justify-center rounded-2xl border border-dashed border-muted/60 bg-field">
          <Text className="text-[12px] text-muted">Content here</Text>
        </View>
      </View>
    </ScrollView>
  );
}