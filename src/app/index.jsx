import { BlurView } from 'expo-blur';
import { router } from 'expo-router';
import { memo, useEffect, useRef, useState } from 'react';
import {
  Animated,
  BackHandler,
  Dimensions,
  Easing,
  Image,
  ImageBackground,
  Keyboard,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';

// ============================================================
// Mga larawan (nasa src/app/img)
// ============================================================
const BG_IMAGE = require('./img/Gemini_Generated_Image.jpeg');
const LOGO = require('./img/237553759_109134984814877_6651060974002383779_n.jpg');

// ============================================================
// Constants
// ============================================================
const COLORS = {
  brand: '#FF8C00',
  primary: '#0B4A8F',
  muted: '#94a3b8',
};

const TOP_PAD = Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 12 : 56;
const BOTTOM_PAD = Platform.OS === 'ios' ? 40 : 32;

const GAP = 24;
const HERO_PAD_BOTTOM = 32;
const MIN_SCALE = 0.5;
const clamp = { extrapolate: 'clamp' };

// Swipe button
const THUMB = 52;
const TRACK_PAD = 6;
const TRACK_H = THUMB + TRACK_PAD * 2;

// Splash
const BRAND_TEXT = 'VALTA'; // <- palitan dito ang pangalan sa intro
const BRAND_BOX = 44;
const LOGO_SIZE = 220;
const SPLASH_BLOCK_H = LOGO_SIZE + 24 + BRAND_BOX + 65;
const SCENE_MS = 2600;

// Isang timeline (scene: 0 -> 1). Bawat bahagi ay may sariling "window".
const seg = (v, a, b, from, to, easing) =>
  v.interpolate({ inputRange: [a, b], outputRange: [from, to], extrapolate: 'clamp', easing });

// ============================================================
// PressableScale: pressable na may scale animation
// ============================================================
function PressableScale({ className, children, onPress, scaleTo = 0.96 }) {
  const scale = useRef(new Animated.Value(1)).current;
  const to = (v) =>
    Animated.spring(scale, { toValue: v, useNativeDriver: true, speed: 30, bounciness: 6 }).start();

  return (
    <Pressable onPressIn={() => to(scaleTo)} onPressOut={() => to(1)} onPress={onPress}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <View className={className}>{children}</View>
      </Animated.View>
    </Pressable>
  );
}

// ============================================================
// SwipeButton: i-slide pakanan para buksan ang login card
// ============================================================
function SwipeButton({ label, onComplete }) {
  const [trackW, setTrackW] = useState(0);
  const x = useRef(new Animated.Value(0)).current;
  const maxRef = useRef(0);
  const doneRef = useRef(false);
  const completeRef = useRef(onComplete);

  const max = Math.max(0, trackW - THUMB - TRACK_PAD * 2);
  maxRef.current = max;
  completeRef.current = onComplete;

  const springBack = () =>
    Animated.spring(x, { toValue: 0, useNativeDriver: true, speed: 18, bounciness: 8 }).start();

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_, g) => {
        if (doneRef.current) return;
        x.setValue(Math.min(Math.max(0, g.dx), maxRef.current));
      },
      onPanResponderRelease: (_, g) => {
        if (doneRef.current) return;
        const m = maxRef.current;
        if (m > 0 && g.dx > m * 0.7) {
          doneRef.current = true;
          Animated.timing(x, { toValue: m, duration: 120, useNativeDriver: true }).start(() => {
            completeRef.current();
            // ibalik ang thumb sa simula habang nakabukas na ang card
            setTimeout(() => {
              Animated.timing(x, { toValue: 0, duration: 300, useNativeDriver: true }).start(() => {
                doneRef.current = false;
              });
            }, 700);
          });
        } else {
          springBack();
        }
      },
      onPanResponderTerminate: () => {
        if (!doneRef.current) springBack();
      },
    })
  ).current;

  const m1 = Math.max(max, 1);
  const labelOpacity = x.interpolate({
    inputRange: [0, Math.max(max * 0.6, 1)],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });
  const labelShift = x.interpolate({ inputRange: [0, m1], outputRange: [0, 24], extrapolate: 'clamp' });
  const fillStart = THUMB + TRACK_PAD * 2 - trackW;
  const fillX = x.interpolate({ inputRange: [0, m1], outputRange: [fillStart, fillStart + m1] });

  return (
    <View
      className="justify-center overflow-hidden rounded-full border border-white/40 bg-white/20 px-1.5"
      style={{ height: TRACK_H }}
      onLayout={(e) => setTrackW(e.nativeEvent.layout.width)}
    >
      {/* Orange na sumusunod sa thumb */}
      <Animated.View
        pointerEvents="none"
        style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: trackW, transform: [{ translateX: fillX }] }}
      >
        <View className="flex-1 rounded-full bg-brand/[0.55]" />
      </Animated.View>

      {/* Label */}
      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { justifyContent: 'center', opacity: labelOpacity, transform: [{ translateX: labelShift }] },
        ]}
      >
        <Text className="pl-[26px] text-center text-[15px] font-bold tracking-[0.5px] text-white">
          {label}  ›››
        </Text>
      </Animated.View>

      {/* Thumb */}
      <Animated.View {...pan.panHandlers} style={{ width: THUMB, height: THUMB, transform: [{ translateX: x }] }}>
        <View className="h-full w-full items-center justify-center rounded-full bg-white" style={{ elevation: 6 }}>
          <Text className="text-[26px] font-extrabold text-brand">→</Text>
        </View>
      </Animated.View>
    </View>
  );
}

// ============================================================
// Splash: logo + pangalan na letra-letrang umaakyat
// ============================================================
function Letter({ ch, scene, i }) {
  const y = seg(scene, 0.28 + i * 0.07, 0.46 + i * 0.07, BRAND_BOX, 0, Easing.out(Easing.cubic));
  return (
    <View className="mx-1 overflow-hidden" style={{ height: BRAND_BOX }}>
      <Animated.View style={{ transform: [{ translateY: y }] }}>
        <Text className="text-[34px] font-black leading-[44px] text-navy-mid">{ch}</Text>
      </Animated.View>
    </View>
  );
}

function SplashIntroBase({ a, W, H }) {
  const curtainY = a.out.interpolate({ inputRange: [0, 1], outputRange: [0, -H - 80] });
  const contentFade = a.out.interpolate({ inputRange: [0, 0.45], outputRange: [1, 0], extrapolate: 'clamp' });

  // Background na kapareho ng logo: orange, puting linya, asul na guhit, puti sa ibaba
  const logoTop = Math.max(0, (H - SPLASH_BLOCK_H) / 2);
  const orangeEnd = logoTop + LOGO_SIZE * 0.507;
  const gapH = LOGO_SIZE * 0.0188;
  const blueH = LOGO_SIZE * 0.0329;

  const orangeY = seg(a.scene, 0, 0.2, -orangeEnd, 0, Easing.out(Easing.cubic));
  const bandScale = seg(a.scene, 0.08, 0.3, 0, 1, Easing.out(Easing.cubic));
  const textY = a.text.interpolate({ inputRange: [0, 1], outputRange: [14, 0] });

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: W,
        height: H,
        zIndex: 100,
        elevation: 100,
        transform: [{ translateY: curtainY }],
      }}
    >
      <View className="flex-1 overflow-hidden rounded-b-[56px] bg-white">
        {/* Orange sa taas (bumababa) */}
        <View className="absolute left-0 top-0 overflow-hidden" style={{ width: W, height: orangeEnd }}>
          <Animated.View
            style={{ width: W, height: orangeEnd, backgroundColor: COLORS.brand, transform: [{ translateY: orangeY }] }}
          />
        </View>

        {/* Asul na guhit */}
        <Animated.View
          style={{
            position: 'absolute',
            left: 0,
            top: orangeEnd + gapH,
            width: W,
            height: blueH,
            backgroundColor: COLORS.primary,
            transform: [{ scaleX: bandScale }],
          }}
        />

        <Animated.View
          style={{ position: 'absolute', left: 0, top: logoTop, width: W, alignItems: 'center', opacity: contentFade }}
        >
          <Animated.View style={{ opacity: a.v }}>
            <Image source={LOGO} resizeMode="contain" style={{ width: LOGO_SIZE, height: LOGO_SIZE }} />
          </Animated.View>

          <View className="mt-6 flex-row items-center">
            {BRAND_TEXT.split('').map((ch, i) => (
              <Letter key={i} ch={ch} scene={a.scene} i={i} />
            ))}
          </View>

          <Animated.View style={{ alignItems: 'center', opacity: a.text, transform: [{ translateY: textY }] }}>
            <Text className="mt-3 pl-[2.5px] text-center text-[10px] font-bold tracking-[2.5px] text-navy-mid">
              ENTERPRISE AND BUILDING SOLUTION
            </Text>
            <View className="my-3 h-[3px] w-14 rounded-sm bg-brand" />
            <Text className="pl-0.5 text-center text-[11px] font-extrabold tracking-[2px] text-brand">
              {'STP  •  PIPELINE  •  CIVIL WORKS'}
            </Text>
          </Animated.View>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const SplashIntro = memo(SplashIntroBase);

// ============================================================
// Field: input na may label at focus highlight
// ============================================================
function Field({ label, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <>
      <Text className="mb-2 text-[13px] font-semibold text-white">{label}</Text>
      <View
        className={`mb-5 flex-row items-center rounded-2xl border-[1.5px] px-4 ${
          focused ? 'border-brand bg-white' : 'border-transparent bg-field'
        }`}
      >
        <TextInput
          className="flex-1 py-3.5 text-[15px] text-ink"
          placeholderTextColor={COLORS.brand}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        />
      </View>
    </>
  );
}

// ============================================================
// LoginScreen (default export = route "/")
// ============================================================
export default function LoginScreen() {
  const { width: winW, height: winH } = useWindowDimensions();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [kb, setKb] = useState(0);
  const [splashDone, setSplashDone] = useState(false);

  const [rootW, setRootW] = useState(0);
  const [rootH, setRootH] = useState(0);
  const [topBarH, setTopBarH] = useState(0);
  const [heroBox, setHeroBox] = useState({ y: 0, h: 0 });
  const [innerBox, setInnerBox] = useState({ w: 0, h: 0 });

  // Sa totoong phone: buong screen. Sa web preview: sukat ng mismong phone frame.
  const isWeb = Platform.OS === 'web';
  const splashW = isWeb ? Math.min(rootW || winW, 480) : Math.max(Dimensions.get('screen').width, winW);
  const splashH = isWeb ? Math.min(rootH || winH, 1000) : Math.max(Dimensions.get('screen').height, winH);

  const screenH = rootH || winH;
  const SHEET_H = Math.max(Math.min(screenH * 0.62, 540), 420);

  const progress = useRef(new Animated.Value(0)).current;
  const intro = useRef(new Animated.Value(0)).current;

  const splash = useRef({
    scene: new Animated.Value(0),
    v: new Animated.Value(0), // logo
    text: new Animated.Value(0),
    out: new Animated.Value(0),
  }).current;

  // Splash timeline
  useEffect(() => {
    const rise = Easing.out(Easing.cubic);
    Animated.sequence([
      Animated.delay(300),
      Animated.parallel([
        Animated.timing(splash.scene, { toValue: 1, duration: SCENE_MS, easing: Easing.linear, useNativeDriver: true }),
        Animated.sequence([
          Animated.delay(200),
          Animated.timing(splash.v, { toValue: 1, duration: 900, easing: rise, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.delay(1500),
          Animated.timing(splash.text, { toValue: 1, duration: 700, easing: rise, useNativeDriver: true }),
        ]),
      ]),
      Animated.delay(600), // saglit na hold bago lumipat sa login
      Animated.parallel([
        Animated.timing(splash.out, {
          toValue: 1,
          duration: 1000,
          easing: Easing.bezier(0.76, 0, 0.24, 1),
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.delay(350),
          Animated.timing(intro, { toValue: 1, duration: 800, easing: rise, useNativeDriver: true }),
        ]),
      ]),
    ]).start(() => setSplashDone(true));
  }, []);

  const toggleSheet = (open) => {
    setIsOpen(open);
    if (!open) Keyboard.dismiss();
    progress.stopAnimation();
    Animated.timing(progress, {
      toValue: open ? 1 : 0,
      duration: 520,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      useNativeDriver: true,
    }).start();
  };

  // Log in: pumunta sa home.jsx
  const handleLogin = () => {
    // if (!email.trim() || !password) return; // <- i-uncomment para hindi makapasok kapag blangko
    Keyboard.dismiss();
    router.replace('/worker_home');
  };

  // Back button ng Android: isara muna ang card
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (isOpen) {
        toggleSheet(false);
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [isOpen]);

  // Keyboard (iOS): itaas ang card
  useEffect(() => {
    if (Platform.OS !== 'ios') return;
    const show = Keyboard.addListener('keyboardWillShow', (e) => setKb(e.endCoordinates.height));
    const hide = Keyboard.addListener('keyboardWillHide', () => setKb(0));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  // ---------- Hero: lumiliit at umaakyat kapag bukas ang card ----------
  const measured = rootH > 0 && innerBox.h > 0 && heroBox.h > 0;
  const targetBottom = screenH - SHEET_H - GAP;
  const available = targetBottom - (topBarH + GAP);

  let heroScaleEnd = 1;
  let heroDy = 0;
  let heroDx = 0;
  if (measured) {
    heroScaleEnd = Math.max(MIN_SCALE, Math.min(1, available / innerBox.h));
    const centerNow = heroBox.y + heroBox.h - HERO_PAD_BOTTOM - innerBox.h / 2;
    const centerFinal = targetBottom - (heroScaleEnd * innerBox.h) / 2;
    heroDy = Math.min(0, centerFinal - centerNow);
    heroDx = -((1 - heroScaleEnd) * innerBox.w) / 2;
  }

  const p = (out) => progress.interpolate({ inputRange: [0, 1], outputRange: out, ...clamp });
  const sheetY = p([SHEET_H + 60, 0]);
  const heroY = p([0, heroDy]);
  const heroX = p([0, heroDx]);
  const heroScale = p([1, heroScaleEnd]);
  const ctaY = p([0, 30]);
  const backdropOpacity = p([0, 0.4]);
  const ctaOpacity = progress.interpolate({ inputRange: [0, 0.35], outputRange: [1, 0], ...clamp });
  const introY = intro.interpolate({ inputRange: [0, 1], outputRange: [28, 0] });

  return (
    <View
      className="flex-1 bg-navy-dark"
      style={isWeb ? { maxWidth: 480, width: '100%', alignSelf: 'center' } : null}
      onLayout={(e) => {
        setRootW(e.nativeEvent.layout.width);
        setRootH(e.nativeEvent.layout.height);
      }}
    >
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Background image + overlays */}
      <ImageBackground source={BG_IMAGE} style={StyleSheet.absoluteFill} resizeMode="cover" />
      <View pointerEvents="none" className="absolute inset-0 bg-navy-dark/25" />
      <View pointerEvents="none" className="absolute inset-0 bg-black/15" />

      {/* Dim backdrop */}
      <Animated.View
        pointerEvents={isOpen ? 'auto' : 'none'}
        style={[StyleSheet.absoluteFill, { backgroundColor: '#000', opacity: backdropOpacity }]}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={() => toggleSheet(false)} />
      </Animated.View>

      {/* Content */}
      <Animated.View
        pointerEvents={isOpen ? 'none' : 'auto'}
        style={{ flex: 1, opacity: measured ? intro : 0, transform: [{ translateY: introY }] }}
      >
        {/* Top bar */}
        <View
          className="px-6 pb-2"
          style={{ paddingTop: TOP_PAD }}
          onLayout={(e) => setTopBarH(e.nativeEvent.layout.height)}
        >
          <View className="flex-row items-center">
            <Image
              source={LOGO}
              resizeMode="cover"
              style={{ width: 46, height: 46, borderRadius: 14, marginRight: 12, backgroundColor: '#fff' }}
            />
            <View className="flex-1">
              <Text className="text-[22px] font-black tracking-[4px] text-white">VALTA</Text>
              <Text className="mt-0.5 text-[11px] text-white/75">Enterprise and Building Solution</Text>
            </View>
          </View>
        </View>

        {/* Hero */}
        <View
          className="flex-1 justify-end px-6 pb-8"
          onLayout={(e) => setHeroBox({ y: e.nativeEvent.layout.y, h: e.nativeEvent.layout.height })}
        >
          <Animated.View
            onLayout={(e) => setInnerBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
            style={{ transform: [{ translateX: heroX }, { translateY: heroY }, { scale: heroScale }] }}
          >
            <View className="mb-3 flex-row items-center">
              <View className="mr-2.5 h-[3px] w-7 rounded-sm bg-white" />
              <Text className="text-[11px] font-extrabold tracking-[2.5px] text-white">PROJECT CONTROL CENTER</Text>
            </View>
            <Text className="text-[46px] font-extrabold leading-[52px] tracking-[-1.4px] text-white">
              Build smarter.{'\n'}
              Deliver <Text className="text-brand">on track.</Text>
            </Text>
          </Animated.View>
        </View>

        {/* Swipe to log in */}
        <Animated.View style={{ opacity: ctaOpacity, transform: [{ translateY: ctaY }] }}>
          <View className="mb-20 px-6 pb-8 ios:pb-10">
            <SwipeButton label="Swipe to log in" onComplete={() => toggleSheet(true)} />
          </View>
        </Animated.View>
      </Animated.View>

      {/* Sliding login card (frosted glass) */}
      <Animated.View
        pointerEvents={isOpen ? 'auto' : 'none'}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          height: SHEET_H,
          bottom: kb,
          transform: [{ translateY: sheetY }],
        }}
      >
        <View className="flex-1 overflow-hidden rounded-t-[32px] border border-b-0 border-white/40">
          {/* Blur (phone at web) */}
          <BlurView
            intensity={30}
            tint="light"
            experimentalBlurMethod="dimezisBlurView"
            style={StyleSheet.absoluteFill}
          />
          {/* Puting tint sa ibabaw ng blur (i-adjust ang bg-white/50) */}
          <View pointerEvents="none" className="absolute inset-0 bg-white/1" />

          <View className="items-center pb-2 pt-3">
            <View className="h-[5px] w-11 rounded-full bg-[#d5dbe5]" />
          </View>

          <View className="mb-5 flex-row items-start justify-between px-6 pt-2">
            <View>
              <Text className="text-2xl font-extrabold text-white">Welcome back!!</Text>
              <Text className="mt-1 text-[13px] text-white">Sign in to Valta</Text>
            </View>
            <PressableScale
              className="h-[34px] w-[34px] items-center justify-center rounded-full bg-field"
              onPress={() => toggleSheet(false)}
              scaleTo={0.88}
            >
              <Text className="text-sm font-bold text-ink">✕</Text>
            </PressableScale>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: BOTTOM_PAD }}
          >
            <Field
              label="Email"
              placeholder="you@valta.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              
            />
            <Field
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />

            <View className="mb-6 flex-row items-center justify-between">
              <PressableScale
                className="flex-row items-center"
                onPress={() => setShowPassword(!showPassword)}
                scaleTo={0.94}
              >
                <View
                  className={`mr-2 h-5 w-5 items-center justify-center rounded-md border-[1.5px] ${
                    showPassword ? 'border-primary bg-primary' : 'border-white'
                  }`}
                >
                  {showPassword && <Text className="text-xs font-extrabold text-white">✓</Text>}
                </View>
                <Text className="text-[13px] text-white">Show password</Text>
              </PressableScale>

              <Pressable>
                <Text className="text-[13px] font-semibold text-white">Forgot password?</Text>
              </Pressable>
            </View>

            <PressableScale className="items-center rounded-2xl bg-navy-mid/90 py-[17px]" scaleTo={0.97} onPress={handleLogin}>
              <Text className="text-base font-bold text-white">Log in</Text>
            </PressableScale>

            <Text className="mt-6 text-center text-[11px] tracking-[0.5px] text-white">
              Need access? Contact your administrator.
            </Text>
          </ScrollView>
        </View>
      </Animated.View>

      {/* Splash (pinakataas) */}
      {!splashDone && <SplashIntro a={splash} W={splashW} H={splashH} />}
    </View>
  );
}