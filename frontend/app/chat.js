import React, { useEffect, useRef, useState } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  Animated,
  Alert,
} from "react-native";
import ChatBubble from "../components/ChatBubble";
import VoiceButton from "../components/VoiceButton";
import ImageUpload from "../components/ImageUpload";
import PrimaryButton from "../components/PrimaryButton";
import { getAdvisory, detectPest, getWeather } from "../services/api";
import { mockOfflineTips } from "../services/mockData";
import { colors, spacing, typography } from "../theme";

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    { id: "welcome", text: "नमस्ते! Ask about crops, weather, or pests.", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const flatRef = useRef(null);
  const sendAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // scroll to bottom when messages change
    if (flatRef.current) {
      flatRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const pushMessage = (msg) => {
    setMessages((prev) => [...prev, { id: Date.now().toString(), ...msg }]);
  };

  const handleSend = async (text) => {
    const trimmed = text?.trim();
    if (!trimmed) return;
    pushMessage({ text: trimmed, sender: "user" });
    setInput("");
    setLoading(true);
    animateSend();
    try {
      // First try advisory endpoint
      const advisory = await getAdvisory({ query: trimmed, language: "hi" });
      if (advisory?.response) {
        pushMessage({ text: advisory.response, sender: "bot" });
      } else {
        pushMessage({ text: "Sorry, could not fetch advice. Showing tips.", sender: "bot" });
        // fallback offline tip if available
        const tip = mockOfflineTips[0]?.tip || "Try basic soil test.";
        pushMessage({ text: tip, sender: "bot" });
      }
    } catch (err) {
      pushMessage({ text: "Service error. Showing cached tips.", sender: "bot" });
      const tip = mockOfflineTips[0]?.tip || "Try basic soil test.";
      pushMessage({ text: tip, sender: "bot" });
    } finally {
      setLoading(false);
    }
  };

  const animateSend = () => {
    Animated.sequence([
      Animated.timing(sendAnim, { toValue: 0.85, duration: 120, useNativeDriver: true }),
      Animated.timing(sendAnim, { toValue: 1, duration: 120, useNativeDriver: true }),
    ]).start();
  };

  const handleImageUpload = async (image) => {
    pushMessage({ text: "Image uploaded, analyzing...", sender: "user" });
    setLoading(true);
    try {
      const res = await detectPest({ image });
      if (res?.diseaseName) {
        pushMessage({ text: `Detected: ${res.diseaseName}\nTreatment: ${res.treatment}`, sender: "bot" });
      } else {
        pushMessage({ text: "Could not identify pest. Try clearer image.", sender: "bot" });
      }
    } catch (e) {
      pushMessage({ text: "Detection failed. Please try again.", sender: "bot" });
    } finally {
      setLoading(false);
    }
  };

  const handleVoice = (text) => {
    handleSend(text);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <FlatList
          ref={flatRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ChatBubble text={item.text} sender={item.sender} />}
          contentContainerStyle={styles.list}
          accessibilityLabel="Chat messages"
        />
        <View style={styles.footer}>
          <View style={styles.leftActions}>
            <VoiceButton onRecord={handleVoice} accessibilityLabel="Record voice input" />
            <ImageUpload onUpload={handleImageUpload} accessibilityLabel="Upload leaf image" />
          </View>
          <View style={styles.inputArea}>
            <TextInput
              style={styles.input}
              value={input}
              onChangeText={setInput}
              placeholder="Type your question here (Hindi/English)"
              placeholderTextColor="#666"
              returnKeyType="send"
              onSubmitEditing={() => handleSend(input)}
              accessible
              accessibilityLabel="Chat input"
            />
          </View>
          <Animated.View style={{ transform: [{ scale: sendAnim }] }}>
            <PrimaryButton
              title={loading ? "" : "Send"}
              onPress={() => handleSend(input)}
              disabled={loading}
              accessibilityLabel="Send message"
            />
          </Animated.View>
        </View>
        {loading && (
          <View style={styles.loading}>
            <ActivityIndicator size="small" color={colors.primary} />
            <Text style={styles.loadingText}>Processing...</Text>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1 },
  list: { padding: spacing.m, paddingBottom: 10 },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.s,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    backgroundColor: colors.white,
  },
  leftActions: { flexDirection: "row", gap: 8 },
  inputArea: { flex: 1, marginHorizontal: 8 },
  input: {
    height: 44,
    borderRadius: 8,
    backgroundColor: "#f2f6f2",
    paddingHorizontal: 12,
    ...typography.body,
    color: colors.text,
  },
  loading: {
    position: "absolute",
    bottom: 90,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  loadingText: { marginTop: 6, color: colors.grey },
});
