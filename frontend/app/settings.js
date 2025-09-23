import React, { useEffect, useState } from "react";
import { View, Text, Switch, StyleSheet, SafeAreaView, TouchableOpacity } from "react-native";
import { colors, spacing, typography } from "../theme";
import { getUserPreferences, saveUserPreferences } from "../services/api";

export default function SettingsScreen() {
  const [voiceSupport, setVoiceSupport] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("hi"); // hi/en

  useEffect(() => {
    // fetch saved preferences if API available
    (async () => {
      try {
        const prefs = await getUserPreferences();
        if (prefs) {
          setVoiceSupport(!!prefs.voiceSupport);
          setNotifications(!!prefs.notifications);
          setLanguage(prefs.language || "hi");
        }
      } catch (e) {
        // ignore; defaults are fine
      }
    })();
  }, []);

  const persist = async (newPrefs) => {
    try {
      await saveUserPreferences(newPrefs);
    } catch (e) {
      // silently fail; optionally show toast
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Settings</Text>
        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Voice Support</Text>
            <Text style={styles.hint}>App will speak advisory in selected language</Text>
          </View>
          <Switch
            value={voiceSupport}
            onValueChange={(val) => {
              setVoiceSupport(val);
              persist({ voiceSupport: val, notifications, language });
            }}
            accessibilityLabel="Toggle voice support"
          />
        </View>

        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Notifications</Text>
            <Text style={styles.hint}>Receive weather & alert notifications</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={(val) => {
              setNotifications(val);
              persist({ voiceSupport, notifications: val, language });
            }}
            accessibilityLabel="Toggle notifications"
          />
        </View>

        <View style={styles.block}>
          <Text style={styles.label}>Language</Text>
          <View style={styles.langRow}>
            <TouchableOpacity
              style={[styles.langBtn, language === "hi" && styles.langActive]}
              onPress={() => {
                setLanguage("hi");
                persist({ voiceSupport, notifications, language: "hi" });
              }}
              accessibilityRole="button"
              accessibilityLabel="Select Hindi"
            >
              <Text style={styles.langText}>हिन्दी (Hindi)</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.langBtn, language === "en" && styles.langActive]}
              onPress={() => {
                setLanguage("en");
                persist({ voiceSupport, notifications, language: "en" });
              }}
              accessibilityRole="button"
              accessibilityLabel="Select English"
            >
              <Text style={styles.langText}>English</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.m },
  title: { ...typography.header, marginBottom: spacing.m },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.white,
    padding: spacing.m,
    marginBottom: spacing.s,
    borderRadius: 10,
  },
  label: { fontSize: 16, fontWeight: "600" },
  hint: { fontSize: 12, color: colors.grey, marginTop: 4 },
  block: { marginTop: spacing.m },
  langRow: { flexDirection: "row", marginTop: spacing.s },
  langBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: "#fff",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },
  langActive: { borderColor: colors.primary, backgroundColor: "#f6fbff" },
  langText: { fontSize: 14 },
});
