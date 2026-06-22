import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { COLORS, RADIUS, SPACING } from "../constants/theme";
import { registerWithEmail } from "../services/authService";

const ROLES = [
  { key: "patient", label: "Patient", desc: "I want family to monitor my health" },
  { key: "supervisor", label: "Supervisor", desc: "I want to monitor a family member" },
  { key: "both", label: "Both", desc: "I monitor others and am monitored too" },
];

export default function RegisterScreen({ navigation }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("supervisor");
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!fullName || !email || !password) {
      Alert.alert("Missing info", "Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      await registerWithEmail({ email, password, fullName, role });
    } catch (err) {
      Alert.alert("Couldn't create account", err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 28, paddingTop: 60 }}>
      <Text style={styles.title}>Create your account</Text>
      <Text style={styles.subtitle}>Set up DoO for your family.</Text>

      <View style={{ marginTop: SPACING.lg, gap: SPACING.md }}>
        <TextInput style={styles.input} placeholder="Full name" placeholderTextColor={COLORS.textFaint} value={fullName} onChangeText={setFullName} />
        <TextInput style={styles.input} placeholder="Email" placeholderTextColor={COLORS.textFaint} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor={COLORS.textFaint} value={password} onChangeText={setPassword} secureTextEntry />
      </View>

      <Text style={styles.sectionLabel}>I am a...</Text>
      <View style={{ gap: SPACING.sm }}>
        {ROLES.map((r) => (
          <TouchableOpacity
            key={r.key}
            style={[styles.roleCard, role === r.key && styles.roleCardActive]}
            onPress={() => setRole(r.key)}
          >
            <Text style={[styles.roleLabel, role === r.key && styles.roleLabelActive]}>{r.label}</Text>
            <Text style={[styles.roleDesc, role === r.key && styles.roleDescActive]}>{r.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={handleRegister} disabled={loading}>
        <Text style={styles.primaryButtonText}>{loading ? "Creating account..." : "Create account"}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>Already have an account? Sign in</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  title: { fontSize: 26, fontWeight: "700", color: COLORS.deepTeal },
  subtitle: { fontSize: 14, color: COLORS.textMuted, marginTop: 4 },
  sectionLabel: { fontSize: 13, fontWeight: "700", color: COLORS.teal, textTransform: "uppercase", letterSpacing: 0.5, marginTop: SPACING.lg, marginBottom: SPACING.sm },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: COLORS.deepTeal,
  },
  roleCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 14,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  roleCardActive: { borderColor: COLORS.deepTeal, backgroundColor: "#EAF3F1" },
  roleLabel: { fontWeight: "700", color: COLORS.deepTeal, fontSize: 15 },
  roleLabelActive: { color: COLORS.deepTeal },
  roleDesc: { fontSize: 12.5, color: COLORS.textMuted, marginTop: 2 },
  roleDescActive: { color: COLORS.teal },
  primaryButton: {
    backgroundColor: COLORS.deepTeal,
    borderRadius: RADIUS.pill,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: SPACING.lg,
  },
  primaryButtonText: { color: "white", fontWeight: "700", fontSize: 15 },
  link: { textAlign: "center", color: COLORS.teal, marginTop: SPACING.md, marginBottom: 30, fontSize: 14 },
});
