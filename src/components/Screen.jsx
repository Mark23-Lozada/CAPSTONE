import { ScrollView } from 'react-native';

// Pare-parehong scroll container para sa bawat tab
export default function Screen({ children }) {
  return (
    <ScrollView
      className="flex-1 bg-field"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 20, paddingBottom: 24 }}
    >
      {children}
    </ScrollView>
  );
}