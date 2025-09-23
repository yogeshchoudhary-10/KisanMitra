import React, { useState } from "react";
import { TouchableOpacity, StyleSheet, Platform, AccessibilityInfo } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Speech from "expo-speech";
import * as Permissions from "expo-permissions";
import * as SpeechRec from "expo-speech"; // placeholder for STT: platform-specific integration may be required
import { colors } from "../theme";

/**
 * Note: Expo does not include a cross-platform speech-to-text API out of the box.
 * For hackathon/demo use, this component calls onRecord with a mocked text or integrates native STT via a future library.
 */

export default function VoiceButton({ onRecord = () => { } }) {
  const [listening, setListening] = useState(false);

  const handlePress = async () => {
    // Quick accessibility announcement
    AccessibilityInfo.announceForAccessibility("Recording started. Speak now.");
    setListening(true);

    // For hackathon/demo: mock STT (replace with real STT integration later)
    setTimeout(() => {
      const mocked = "मौसम कैसा रहेगा आज"; // sample Hindi text
      onRecord(mocked);
      // Optionally speak back confirmation
      Speech.speak("Received voice input. Processing.");
      setListening(false);
    }, 1400);
  };

  return (
    <TouchableOpacity
      style={[styles.button, listening && styles.buttonActive]}
      onPress={handlePress}
      accessibilityLabel="Record voice input"
      accessibilityHint="Tap to start voice input. App will convert your speech to text."
    >
      <Ionicons name={listening ? "mic" : "mic-outline"} size={22} color="#fff" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    padding: 10,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  buttonActive: {
    backgroundColor: "#0b3b5a",
  },
});
