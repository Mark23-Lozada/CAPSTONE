import { useState } from 'react';
import { Platform, ScrollView, Text, View } from 'react-native';
import { USER_NAME } from '../../constants/worker';

// Shadow sa iOS lang; sa Android, manipis na border
const CARD = Platform.select({
  ios: { shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } },
  default: { borderWidth: 1, borderColor: 'rgba(15, 23, 42, 0.06)' },
});

const TABS = ['Today', 'Week', 'Month'];

const DATA = {
  Today: { timeIn: '08:00 AM', timeOut: '05:00 PM', hours: '8h 0m', percent: 100, label: 'of 8h target' },
  Week:  { timeIn: '07:58 AM', timeOut: '05:05 PM', hours: '38h 20m', percent: 96, label: 'of 40h target' },
  Month: { timeIn: '08:03 AM', timeOut: '05:02 PM', hours: '162h 45m', percent: 92, label: 'of 176h target' },
};

function Stat({ icon, label, value }) {
  return (
    <View className="flex-1 rounded-2xl bg-white/15 p-3">
      <Text className="text-[16px]">{icon}</Text>
      <Text className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-white/70">
        {label}
      </Text>
      <Text
        className="mt-0.5 text-[16px] font-extrabold text-white"
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {value}
      </Text>
    </View>
  );
}

export default function WorkerHome() {
  const [tab, setTab] = useState('Today');
  const d = DATA[tab];

  return (
    <ScrollView
      className="flex-1 bg-field"
      showsVerticalScrollIndicator={false}
      // paddingBottom: para hindi matakpan ng floating tab bar ang ilalim
      contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
    >
      

      {/* ===== Overview / Attendance ===== */}
     {/* ===== Overview / Attendance (Daily) ===== */}
<View
  className="mb-4 mt-5 overflow-hidden rounded-3xl bg-brand"
  style={[{ width: '100%' }, CARD]}
>
  {/* Navbar */}
  <View className="flex-row items-center justify-between bg-white/15 px-5 py-3">
    <View>
      <Text className="text-[15px] font-extrabold text-white">Attendance</Text>
      <Text className="text-[11px] text-white/70">
        {new Date().toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        })}
      </Text>
    </View>

    {/* Status pill */}
    <View className="flex-row items-center rounded-full bg-white/20 px-3 py-1.5">
      <View className="mr-2 h-2 w-2 rounded-full bg-green-300" />
      <Text className="text-[12px] font-bold text-white">On duty</Text>
    </View>
  </View>

  {/* Columns */}
  <View className="flex-row px-2 py-5">
    {/* Time In */}
    <View className="flex-1 items-center">
      <Text className="text-[12px] text-white/80">Time In</Text>
      <Text className="mt-1 text-[18px] font-extrabold text-white">08:00 AM</Text>
    </View>

    <View className="w-px bg-white/30" />

    {/* Time Out */}
    <View className="flex-1 items-center">
      <Text className="text-[12px] text-white/80">Time Out</Text>
      <Text className="mt-1 text-[18px] font-extrabold text-white">05:00 PM</Text>
    </View>

    <View className="w-px bg-white/30" />

    {/* Hours Worked */}
    <View className="flex-1 items-center">
      <Text className="text-[12px] text-white/80">Hours Worked</Text>
      <Text className="mt-1 text-[18px] font-extrabold text-white">8h 0m</Text>
    </View>
  </View>
</View>
      <View className="flex-row justify-between">
        {/* ===== Projects ===== */}
        <View className="mb-4 rounded-3xl bg-white p-4" style={[{ width: '48.5%' }, CARD]}>
          <Text className="mb-3 text-[13px] font-bold text-ink">Projects</Text>
          <View className="h-24 items-center justify-center rounded-2xl border border-dashed border-muted/60 bg-field">
            <Text className="text-[12px] text-muted">Content here</Text>
          </View>
        </View>

        {/* ===== Tasks ===== */}
        <View className="mb-4 rounded-3xl bg-white p-4" style={[{ width: '48.5%' }, CARD]}>
          <Text className="mb-3 text-[13px] font-bold text-ink">Tasks</Text>
          <View className="h-24 items-center justify-center rounded-2xl border border-dashed border-muted/60 bg-field">
            <Text className="text-[12px] text-muted">Content here</Text>
          </View>
        </View>
      </View>

      {/* ===== Recent activity ===== */}
      <View className="mb-4 rounded-3xl bg-white p-4" style={[{ width: '100%' }, CARD]}>
        <Text className="mb-3 text-[13px] font-bold text-ink">Recent activity</Text>
        <View className="h-24 items-center justify-center rounded-2xl border border-dashed border-muted/60 bg-field">
          <Text className="text-[12px] text-muted">Content here</Text>
        </View>
      </View>
    </ScrollView>
  );
}