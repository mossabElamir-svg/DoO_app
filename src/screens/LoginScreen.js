import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { COLORS, RADIUS, SPACING } from "../constants/theme";
import { loginWithEmail } from "../services/authService";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert("Missing info", "Please enter your email and password.");
      return;
    }
    setLoading(true);
    try {
      await loginWithEmail({ email, password });
    } catch (err) {
      Alert.alert("Couldn't sign in", err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.header}>
        <Text style={styles.title}>DoO</Text>
        <Text style={styles.subtitle}>Stay close, from anywhere.</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor={COLORS.textFaint}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor={COLORS.textFaint}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.primaryButton} onPress={handleLogin} disabled={loading}>
          <Text style={styles.primaryButtonText}>{loading ? "Signing in..." : "Sign in"}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={styles.link}>New to DoO? Create an account</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, justifyContent: "center", paddingHorizontal: 28 },
  header: { alignItems: "center", marginBottom: 48 },
  title: { fontSize: 40, fontWeight: "700", color: COLORS.deepTeal },
  subtitle: { fontSize: 15, color: COLORS.textMuted, marginTop: 6 },
  form: { gap: SPACING.md },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: COLORS.deepTeal,
  },
  primaryButton: {
    backgroundColor: COLORS.deepTeal,
    borderRadius: RADIUS.pill,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: SPACING.sm,
  },
  primaryButtonText: { color: "white", fontWeight: "700", fontSize: 15 },
  link: { textAlign: "center", color: COLORS.teal, marginTop: SPACING.md, fontSize: 14 },
});
