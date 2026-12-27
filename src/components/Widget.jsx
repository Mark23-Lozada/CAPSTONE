import { Platform, Pressable, Text, View } from 'react-native';

// Shadow sa iOS lang; sa Android, manipis na border (ang elevation ang nagdudulot ng black border habang lumilipat ng page)
const cardShadow = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  default: {
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.06)',
  },
});

export default function Widget({ title, children, half = false, onPress }) {
  const Body = onPress ? Pressable : View;
  return (
    <Body
      onPress={onPress}
      className="mb-4 rounded-3xl bg-white p-4"
      style={[{ width: half ? '48.5%' : '100%' }, cardShadow]}
    >
      {title ? <Text className="mb-3 text-[13px] font-bold text-ink">{title}</Text> : null}
      {children ?? (
        <View className="h-24 items-center justify-center rounded-2xl border border-dashed border-muted/60 bg-field">
          <Text className="text-[12px] text-muted">Widget here</Text>
        </View>
      )}
    </Body>
  );
}