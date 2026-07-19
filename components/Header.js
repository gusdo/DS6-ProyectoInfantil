import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Header({
  target,
  popped,
  onBack,
  hideBack = false,
}) {
  return (
    <View style={styles.container}>
      {!hideBack && (
        <Pressable
          onPress={onBack}
          style={styles.backButton}
        >
          <Ionicons
            name="arrow-back"
            size={34}
            color="black"
          />
        </Pressable>
      )}

      <Text style={styles.title}>
        Revienta {target} burbujas
      </Text>

      <Text style={styles.score}>
        {popped}/{target}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 50,
    left: 0,
    right: 0,
    zIndex: 9999,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    paddingHorizontal: 20,
  },

  backButton: {
    width: 45,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: "black",
    fontSize: 18,
    fontWeight: "bold",
  },

  score: {
    color: "black",
    fontSize: 24,
    fontWeight: "bold",
  },
});