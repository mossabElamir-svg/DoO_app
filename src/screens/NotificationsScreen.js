import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { Pill, Activity, Check } from "lucide-react-native";
import { COLORS, SPACING } from "../constants/theme";

const MOCK_NOTIFICATIONS = [
  { id: "1", icon: "pill", color: COLORS.amber, title: "Dad missed his 9 AM medication", time: "3h ago" },
  { id: "2", icon: "activity", color: COLORS.red, title: "Grandma Noor — low oxygen reading", time: "4m ago" },
  { id: "3", icon: "check", color: COLORS.green, title: "Mom logged her morning blood pressure", time: "12m ago" },
];

function NotifIcon({ type }) {
  const props = { size: 16, color: "white" };
  if (type === "pill") return <Pill {...props} />;
  if (type === "activity") return <Activity {...props} />;
  return <Check {...props} />;
}

export default function NotificationsScreen() {
  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={{ padding: SPACING.lg, paddingTop: 60 }}
      data={MOCK_NOTIFICATIONS}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <View style={[styles.iconCircle, { backgroundColor: item.color }]}>
            <NotifIcon type={item.icon} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  row: { flexDirection: "row", gap: 12, alignItems: "flex-start", paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: COLORS.surface },
  iconCircle: { width: 30, height: 30, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 14, color: COLORS.deepTeal, fontWeight: "500" },
  time: { fontSize: 12, color: COLORS.textFaint, marginTop: 2 },
});
