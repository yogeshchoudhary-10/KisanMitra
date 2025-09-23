import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { colors } from "../theme";

export default function ImageUpload({ onUpload = () => { } }) {
  const pickImage = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (permission.granted === false) {
        return alert("Permission to access photos is required.");
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.7,
        allowsEditing: true,
      });
      if (!result.canceled) {
        // expo >= 48 returns assets array; support both shapes
        const asset = result.assets ? result.assets[0] : result;
        onUpload(asset);
      }
    } catch (e) {
      console.error("Image pick error", e);
    }
  };

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={pickImage}
      accessibilityLabel="Upload image for pest detection"
    >
      <Ionicons name="image-outline" size={22} color="#fff" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.secondary,
    padding: 10,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
});
