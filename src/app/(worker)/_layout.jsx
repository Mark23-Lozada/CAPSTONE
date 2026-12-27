import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Animated, Platform, Pressable, StatusBar, Text, View } from 'react-native';
import AppHeader from '../../components/AppHeader';
import { COLORS } from '../../constants/worker';

const PAGE_BG = '#f3f5f9';
const BAR_HEIGHT = 64;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const press = (v, to) =>
  Animated.spring(v, { toValue: to, useNativeDriver: true, speed: 40, bounciness: 8 }).start();

// Icon na tumatalbog at lumalaki kapag napili
function TabIcon({ name, color, focused }) {
  const t = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(t, { toValue: focused ? 1 : 0, useNativeDriver: true, friction: 5, tension: 140 }).start();
  }, [focused]);

  const scale = t.interpolate({ inputRange: [0, 1], outputRange: [1, 1.18] });
  const translateY = t.interpolate({ inputRange: [0, 1], outputRange: [0, -3] });

  return (
    <Animated.View style={{ transform: [{ scale }, { translateY }] }}>
      <Ionicons name={focused ? name : `${name}-outline`} size={24} color={color} />
    </Animated.View>
  );
}

const icon =
  (name) =>
  ({ color, focused }) => <TabIcon name={name} color={color} focused={focused} />;

// Tab button: walang grey ripple, may smooth na pag-liit kapag pinindot
function PlainTabButton({ children, onPress, onLongPress, style, accessibilityState, accessibilityLabel, testID }) {
  const s = useRef(new Animated.Value(1)).current;
  return (
    <AnimatedPressable
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={() => press(s, 0.88)}
      onPressOut={() => press(s, 1)}
      accessibilityRole="button"
      accessibilityState={accessibilityState}
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      android_ripple={null}
      style={[style, { transform: [{ scale: s }] }]}
    >
      {children}
    </AnimatedPressable>
  );
}

// Gitnang QR button: ang makapal na ring na kapareho ng kulay ng background
// ang gumagawa ng "notch" effect na parang nakaukit sa bar.
function QRButton({ onPress, accessibilityState }) {
  const focused = !!accessibilityState?.selected;
  const pressed = useRef(new Animated.Value(1)).current;
  const active = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(active, { toValue: focused ? 1 : 0, useNativeDriver: true, friction: 5, tension: 140 }).start();
  }, [focused]);

  const activeScale = active.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] });
  const scale = Animated.multiply(pressed, activeScale);
  const rotate = active.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '90deg'] });

  return (
    <View style={{ flex: 1, alignItems: 'center' }} pointerEvents="box-none">
      <AnimatedPressable
        onPress={onPress}
        onPressIn={() => press(pressed, 0.9)}
        onPressOut={() => press(pressed, 1)}
        android_ripple={null}
        style={{
          top: -26,
          width: 66,
          height: 66,
          borderRadius: 33,
          backgroundColor: COLORS.brand,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 6,
          borderColor: PAGE_BG,
          elevation: 6,
          shadowColor: COLORS.brand,
          shadowOpacity: focused ? 0.55 : 0.35,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 4 },
          transform: [{ scale }],
        }}
      >
        <Animated.View style={{ transform: [{ rotate }] }}>
          <Ionicons name="qr-code" size={26} color="#fff" />
        </Animated.View>
      </AnimatedPressable>
      <Text
        style={{
          position: 'absolute',
          bottom: 9,
          fontSize: 11,
          fontWeight: '600',
          color: focused ? COLORS.brand : COLORS.muted,
        }}
      >
        QR
      </Text>
    </View>
  );
}

export default function WorkerLayout() {
  const isWeb = Platform.OS === 'web';

  return (
    <View
      style={[
        { flex: 1, backgroundColor: PAGE_BG },
        isWeb && { maxWidth: 480, width: '100%', alignSelf: 'center' },
      ]}
    >
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      <Tabs
        screenOptions={{
          header: ({ options }) => <AppHeader title={options.title} />,
          // Solid na background para walang black/dark na lumalabas habang lumilipat ng page
          sceneStyle: { backgroundColor: PAGE_BG },
          lazy: false, // i-load na agad ang lahat ng page para hindi nag-lag kapag lumipat
          tabBarShowLabel: true,
          tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginTop: 2 },
          tabBarButton: (props) => <PlainTabButton {...props} />,
          tabBarActiveTintColor: COLORS.brand,
          tabBarInactiveTintColor: COLORS.muted,
          tabBarHideOnKeyboard: true,
          tabBarStyle: {
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: 16,
            height: BAR_HEIGHT,
            borderRadius: BAR_HEIGHT / 2,
            backgroundColor: '#fff',
            borderTopWidth: 0,
            paddingTop: 0,
            paddingBottom: 0,
            paddingHorizontal: 8,
            elevation: 12,
            shadowColor: '#000',
            shadowOpacity: 0.12,
            shadowRadius: 16,
            shadowOffset: { width: 0, height: 6 },
          },
          tabBarItemStyle: { height: BAR_HEIGHT, justifyContent: 'center' },
        }}
      >
        <Tabs.Screen name="worker_home" options={{ title: 'Home', tabBarIcon: icon('home') }} />
        <Tabs.Screen name="worker_report" options={{ title: 'Report', tabBarIcon: icon('document-text') }} />
        <Tabs.Screen
          name="worker_qr"
          options={{ title: 'QR', tabBarButton: (props) => <QRButton {...props} /> }}
        />
        <Tabs.Screen name="worker_alerts" options={{ title: 'Alerts', tabBarIcon: icon('notifications') }} />
        <Tabs.Screen name="worker_profile" options={{ title: 'Profile', tabBarIcon: icon('person') }} />
      </Tabs>
    </View>
  );
}