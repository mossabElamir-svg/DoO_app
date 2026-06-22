import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Phone } from "lucide-react-native";
import { COLORS, RADIUS, SPACING } from "../constants/theme";
import StatusRing from "../components/StatusRing";

function Section({ title, children }) {
  return (
    <View style={{ marginBottom: SPACING.lg }}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}

function VitalRow({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export default function PatientProfileScreen({ route }) {
  const member = route?.params?.member ?? { name: "Family member", status: "green", last: "" };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: SPACING.lg, paddingTop: 60 }}>
      <View style={styles.headerRow}>
        <StatusRing status={member.status} size={64} />
        <View style={{ marginLeft: SPACING.md }}>
          <Text style={styles.name}>{member.name}</Text>
          <Text style={styles.last}>{member.last}</Text>
        </View>
      </View>

      <Section title="Latest vitals">
        <VitalRow label="Blood pressure" value="122/78 mmHg" />
        <VitalRow label="Heart rate" value="76 bpm" />
        <VitalRow label="Oxygen (SpO2)" value="97%" />
        <VitalRow label="Blood sugar" value="104 mg/dL" />
      </Section>

      <Section title="Medication compliance">
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: "86%" }]} />
          </View>
          <Text style={styles.progressLabel}>86%</Text>
        </View>
        <Text style={styles.progressSub}>This week · 1 missed dose</Text>
      </Section>

      <Section title="Emergency contacts">
        <View style={styles.row}>
          <View>
            <Text style={styles.contactName}>Sara (Daughter)</Text>
            <Text style={styles.contactPhone}>+1 555 0192</Text>
          </View>
          <Phone size={18} color={COLORS.teal} />
        </View>
        <View style={styles.row}>
          <View>
            <Text style={styles.contactName}>Dr. Haddad</Text>
            <Text style={styles.contactPhone}>+1 555 0440</Text>
          </View>
          <Phone size={18} color={COLORS.teal} />
        </View>
      </Section>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  headerRow: { flexDirection: "row", alignItems: "center", marginBottom: SPACING.lg },
  name: { fontSize: 19, fontWeight: "700", color: COLORS.deepTeal },
  last: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  sectionTitle: { fontSize: 13, fontWeight: "700", color: COLORS.teal, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: SPACING.sm },
  sectionBody: { backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, padding: 14 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8 },
  rowLabel: { fontSize: 14, color: "#5B7873" },
  rowValue: { fontSize: 14, fontWeight: "700", color: COLORS.deepTeal },
  progressTrack: { flex: 1, height: 8, backgroundColor: COLORS.surfaceAlt, borderRadius: 8, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: COLORS.green },
  progressLabel: { fontWeight: "700", color: COLORS.deepTeal, fontSize: 14 },
  progressSub: { fontSize: 12.5, color: COLORS.textMuted, marginTop: 6 },
  contactName: { fontSize: 14, fontWeight: "700", color: COLORS.deepTeal },
  contactPhone: { fontSize: 12.5, color: COLORS.textMuted },
});
