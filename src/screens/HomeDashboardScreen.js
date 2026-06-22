import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, RefreshControl } from "react-native";
import { Plus, Bell } from "lucide-react-native";
import { COLORS, RADIUS, SPACING } from "../constants/theme";
import StatusRing from "../components/StatusRing";
import { useAuth } from "../context/AuthContext";

const MOCK_FAMILY = [
  { id: "1", name: "Mom — Layla", status: "green", note: "BP 122/78 · 10:02 AM", last: "Active 12m ago" },
  { id: "2", name: "Dad — Walid", status: "amber", note: "Missed morning medication", last: "Active 3h ago" },
  { id: "3", name: "Grandma Noor", status: "red", note: "SpO2 91% — needs attention", last: "Active 4m ago" },
];

export default function HomeDashboardScreen({ navigation }) {
  const { profile } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [family, setFamily] = useState(MOCK_FAMILY);

  function onRefresh() {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 600);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={{ width: 24 }} />
        <Text style={styles.headerTitle}>DoO</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Notifications")}>
          <Bell size={22} color={COLORS.deepTeal} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={family}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: SPACING.lg, paddingBottom: 110 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListHeaderComponent={
          <View style={{ marginBottom: SPACING.lg }}>
            <Text style={styles.greeting}>Your family</Text>
            <Text style={styles.greetingSub}>Everyone you're watching over, in one place.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.memberCard} onPress={() => navigation.navigate("PatientProfile", { member: item })}>
            <StatusRing status={item.status} />
            <View style={{ flex: 1, marginLeft: SPACING.md }}>
              <Text style={styles.memberName}>{item.name}</Text>
              <Text style={styles.memberNote}>{item.note}</Text>
              <Text style={styles.memberLast}>{item.last}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListFooterComponent={
          <TouchableOpacity style={styles.connectButton} onPress={() => navigation.navigate("Connect")}>
            <Plus size={18} color={COLORS.teal} />
            <Text style={styles.connectButtonText}>Connect a family member</Text>
          </TouchableOpacity>
        }
      />

      <TouchableOpacity style={styles.sosButton} onPress={() => navigation.navigate("SOS")}>
        <Text style={styles.sosButtonText}>SOS — Emergency</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.lg,
    paddingTop: 56,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surface,
  },
  headerTitle: { fontSize: 19, fontWeight: "700", color: COLORS.deepTeal },
  greeting: { fontSize: 22, fontWeight: "700", color: COLORS.deepTeal },
  greetingSub: { fontSize: 14, color: COLORS.textMuted, marginTop: 4 },
  memberCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: 14,
    marginBottom: SPACING.sm,
  },
  memberName: { fontWeight: "700", color: COLORS.deepTeal, fontSize: 15 },
  memberNote: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  memberLast: { fontSize: 11.5, color: COLORS.textFaint, marginTop: 3 },
  connectButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1.5,
    borderColor: COLORS.teal,
    borderStyle: "dashed",
    borderRadius: RADIUS.lg,
    paddingVertical: 14,
    marginTop: SPACING.xs,
  },
  connectButtonText: { color: COLORS.teal, fontWeight: "700", fontSize: 14 },
  sosButton: {
    position: "absolute",
    bottom: 28,
    left: 32,
    right: 32,
    backgroundColor: COLORS.red,
    borderRadius: RADIUS.pill,
    paddingVertical: 16,
    alignItems: "center",
    shadowColor: COLORS.red,
    shadowOpacity: 0.35,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  sosButtonText: { color: "white", fontWeight: "700", fontSize: 15, letterSpacing: 0.3 },
});
