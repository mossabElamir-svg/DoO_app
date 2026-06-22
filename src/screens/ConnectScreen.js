import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import QRCode from "react-native-qrcode-svg";
import { QrCode, Hash } from "lucide-react-native";
import { COLORS, SPACING } from "../constants/theme";
import { useAuth } from "../context/AuthContext";
import { createInvitation } from "../services/connectionService";

export default function ConnectScreen() {
  const { user } = useAuth();
  const [mode, setMode] = useState("qr");
  const [invite, setInvite] = useState(null);

  useEffect(() => {
    if (user) {
      createInvitation(user.uid)
        .then(setInvite)
        .catch((err) => Alert.alert("Couldn't create invitation", err.message));
    }
  }, [user]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connect</Text>

      <View style={styles.toggleRow}>
        <ToggleBtn active={mode === "qr"} onPress={() => setMode("qr")} icon={<QrCode size={16} color={mode === "qr" ? "white" : COLORS.deepTeal} />} label="QR Code" />
        <ToggleBtn active={mode === "code"} onPress={() => setMode("code")} icon={<Hash size={16} color={mode === "code" ? "white" : COLORS.deepTeal} />} label="Numeric Code" />
      </View>

      {mode === "qr" ? (
        <View style={styles.qrWrap}>
          <View style={styles.qrBox}>
            {invite ? <QRCode value={JSON.stringify({ inviteId: invite.inviteId })} size={180} color={COLORS.deepTeal} /> : <Text>Generating...</Text>}
          </View>
          <Text style={styles.helperText}>Ask your family member to scan this code with their DoO app.</Text>
        </View>
      ) : (
        <View style={styles.qrWrap}>
          <Text style={styles.codeText}>{invite ? invite.code.split("").join(" ") : "----"}</Text>
          <Text style={styles.helperText}>Share this code. It expires in 10 minutes.</Text>
        </View>
      )}
    </View>
  );
}

function ToggleBtn({ active, onPress, icon, label }) {
  return (
    <TouchableOpacity style={[styles.toggleBtn, active && styles.toggleBtnActive]} onPress={onPress}>
      {icon}
      <Text style={[styles.toggleLabel, active && styles.toggleLabelActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, padding: SPACING.lg, paddingTop: 60 },
  title: { fontSize: 19, fontWeight: "700", color: COLORS.deepTeal, marginBottom: SPACING.lg },
  toggleRow: { flexDirection: "row", gap: 8, marginBottom: SPACING.lg },
  toggleBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
  },
  toggleBtnActive: { backgroundColor: COLORS.deepTeal },
  toggleLabel: { fontWeight: "700", fontSize: 13, color: COLORS.deepTeal },
  toggleLabelActive: { color: "white" },
  qrWrap: { alignItems: "center", paddingVertical: 30 },
  qrBox: { width: 220, height: 220, borderRadius: 20, backgroundColor: COLORS.surface, alignItems: "center", justifyContent: "center", marginBottom: SPACING.lg },
  codeText: { fontSize: 38, fontWeight: "700", letterSpacing: 8, color: COLORS.deepTeal, marginBottom: SPACING.lg },
  helperText: { fontSize: 14, color: COLORS.textMuted, textAlign: "center", paddingHorizontal: 20 },
});
