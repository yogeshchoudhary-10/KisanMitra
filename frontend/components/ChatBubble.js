import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, typography } from "../theme";

export default function ChatBubble({ text, sender }) {
  const isUser = sender === "user";
  return (
    <View
      style={[
        styles.container,
        isUser ? styles.userContainer : styles.botContainer,
      ]}
      accessible
      accessibilityRole="text"
      accessibilityLabel={isUser ? `You said: ${text}` : `Bot: ${text}`}
    >
      <Text style={[styles.text, isUser ? styles.userText : styles.botText]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
    maxWidth: "78%",
    padding: 12,
    borderRadius: 14,
  },
  userContainer: {
    backgroundColor: colors.secondary,
    alignSelf: "flex-end",
    borderBottomRightRadius: 4,
  },
  botContainer: {
    backgroundColor: "#fff",
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#eee",
    borderBottomLeftRadius: 4,
  },
  text: { ...typography.body, lineHeight: 22 },
  userText: { color: "#fff" },
  botText: { color: colors.text },
});
