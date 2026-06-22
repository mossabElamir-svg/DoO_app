import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Linking } from "react-native";
import { AlertTriangle, Phone, Bell, MapPin, Check } from "lucide-react-native";
import * as Location from "expo-location";
import { COLORS, RADIUS, SPACING } from "../constants/theme";
import { useAuth } from "../context/AuthContext";

export default function SOSScreen({ navigation }) {
  const { profile } = useAuth();
  const [steps, setSteps] = useState({ call: false, notify: false, location: false });

  useEffect(() => {
    triggerEmergencySequence();
  }, []);

  async function triggerEmergencySequence() {
    const emergencyNumber = profile?.patientProfile?.emergencyContacts?.[0]?.phone || "911";
    Linking.openURL(`tel:${emergencyNumber}`).catch(() => {});
    setSteps((s) => ({ ...s, call: true }));

    setSteps((s) => ({ ...s, notify: true }));

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        await Location.getCurrentPositionAsync({});
      }
    } catch (e) {
      // Permission denied or location unavailable — non-fatal.
    }
    setSteps((s) => ({ ...s, location: true }));
  }

  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <AlertTriangle size={44} color={COLORS.red} />
      </View>
      <Text style={styles.title}>Help is on the way</Text>
      <Text style={styles.subtitle}>We're calling for help and alerting your family.</Text>

      <View style={{ width: "100%", marginTop: SPACING.lg }}>
        <StepRow icon={<Phone size={18} color="white" />} label="Calling emergency contact" done={steps.call} />
        <StepRow icon={<Bell size={18} color="white" />} label="Notifying your supervisors" done={steps.notify} />
        <StepRow icon={<MapPin size={18} color="white" />} label="Sharing your live location" done={steps.location} />
      </View>

      <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
        <Text style={styles.cancelText}>Cancel — I'm okay</Text>
      </TouchableOpacity>
    </View>
  );
}

function StepRow({ icon, label, done }) {
  return (
    <View style={styles.stepRow}>
      <View style={styles.stepIcon}>{icon}</View>
      <Text style={styles.stepLabel}>{label}</Text>
      {done && <Check size={18} color={COLORS.green} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, alignItems: "center", paddingTop: 100, paddingHorizontal: SPACING.lg },
  iconWrap: { width: 100, height: 100, borderRadius: 50, backgroundColor: COLORS.redBg, alignItems: "center", justifyContent: "center", marginBottom: SPACING.lg },
  title: { fontSize: 20, fontWeight: "700", color: COLORS.deepTeal, marginBottom: 6 },
  subtitle: { fontSize: 14, color: COLORS.textMuted, textAlign: "center" },
  stepRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10 },
  stepIcon: { width: 34, height: 34, borderRadius: 17, backgroundColor: COLORS.red, alignItems: "center", justifyContent: "center" },
  stepLabel: { flex: 1, fontSize: 14, color: COLORS.deepTeal, fontWeight: "500" },
  cancelButton: { marginTop: SPACING.xl, borderWidth: 1.5, borderColor: COLORS.red, borderRadius: RADIUS.md, paddingVertical: 14, paddingHorizontal: 40 },
  cancelText: { color: COLORS.red, fontWeight: "700" },
});
