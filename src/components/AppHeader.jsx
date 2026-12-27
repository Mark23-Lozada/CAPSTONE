import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, USER_NAME } from '../constants/worker';

// Kung may sarili kang profile picture, ilagay dito ang require, halimbawa:
// const PROFILE_PHOTO = require('../app/img/profile.jpg');
const PROFILE_PHOTO = null;

// Header background: halos kapareho ng page, bahagyang mas maliwanag lang (hindi halata)
const HEADER_BG = '#FAFBFA';

// `title` ay ang pangalan ng kasalukuyang page (Home, Report, QR, Alerts, Profile)
export default function AppHeader({ title = '' }) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="rounded-b-[24px] px-5 pb-4"
      style={{
        paddingTop: insets.top + 12,
        backgroundColor: HEADER_BG,
        borderBottomWidth: 1,
        borderColor: 'rgba(15, 23, 42, 0.05)',
      }}
    >
      <View className="flex-row items-center">
        {/* Sa Home: Hello + pangalan. Sa iba: pangalan ng page */}
        <View className="flex-1">
          {title === 'Home' ? (
            <Text>
              <Text className="text-base text-muted" numberOfLines={1}>
  Hello, <Text className="font-extrabold text-ink">{USER_NAME}</Text>
</Text>
              
            </Text>
          ) : (
            <Text className="text-[24px] font-extrabold text-ink" numberOfLines={1}>
              {title}
            </Text>
          )}
        </View>

        {/* Bell na may notification dot */}
        <Pressable
          onPress={() => router.navigate('/worker_alerts')}
          hitSlop={10}
          className="h-11 w-11 items-center justify-center rounded-full bg-field"
        >
          <Ionicons name="notifications-outline" size={22} color={COLORS.brand} />
          <View
            className="absolute rounded-full bg-brand"
            style={{ width: 9, height: 9, top: 10, right: 11, borderWidth: 2, borderColor: '#F3F5F4' }}
          />
        </Pressable>

        {/* Profile pic */}
        <Pressable
          onPress={() => router.navigate('/worker_profile')}
          hitSlop={10}
          className="ml-3 h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-brand"
        >
          {PROFILE_PHOTO ? (
            <Image source={PROFILE_PHOTO} resizeMode="cover" style={{ width: 44, height: 44 }} />
          ) : (
            <Text className="text-[18px] font-extrabold text-white">{USER_NAME.charAt(0).toUpperCase()}</Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}