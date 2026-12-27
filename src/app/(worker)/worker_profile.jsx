import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { USER_EMAIL, USER_NAME } from '../../constants/worker';

// Shadow sa iOS lang; sa Android, manipis na border (ang elevation ang nagdudulot ng black border)
const CARD = Platform.select({
  ios: { shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } },
  default: { borderWidth: 1, borderColor: 'rgba(15, 23, 42, 0.06)' },
});

export default function WorkerProfile() {
  return (
    <ScrollView
      className="flex-1 bg-field"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
    >
      <View className="mb-6 items-center">
        <View className="mb-3 h-20 w-20 items-center justify-center rounded-full bg-brand">
          <Text className="text-3xl font-extrabold text-white">{USER_NAME.charAt(0).toUpperCase()}</Text>
        </View>
        <Text className="text-xl font-extrabold text-ink">{USER_NAME}</Text>
        <Text className="mt-0.5 text-[13px] text-muted">{USER_EMAIL}</Text>
      </View>

      {/* ===== Account ===== */}
      <View className="mb-4 rounded-3xl bg-white p-4" style={[{ width: '100%' }, CARD]}>
        <Text className="mb-3 text-[13px] font-bold text-ink">Account</Text>
        <Pressable className="flex-row items-center py-2">
          <Ionicons name="person-outline" size={18} color="#0f172a" />
          <Text className="ml-3 text-[14px] text-ink">Edit profile</Text>
        </Pressable>
        <Pressable className="flex-row items-center py-2">
          <Ionicons name="settings-outline" size={18} color="#0f172a" />
          <Text className="ml-3 text-[14px] text-ink">Settings</Text>
        </Pressable>
      </View>

      <Pressable
        onPress={() => router.replace('/')}
        className="flex-row items-center justify-center rounded-2xl bg-white py-4"
      >
        <Ionicons name="log-out-outline" size={20} color="#ef4444" />
        <Text className="ml-2 text-[15px] font-bold text-red-500">Log out</Text>
      </Pressable>
    </ScrollView>
  );
}