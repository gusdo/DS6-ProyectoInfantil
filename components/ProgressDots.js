import React from "react";
import { View, StyleSheet } from "react-native";

export default function ProgressDots({ target, popped }) {
  return (
    <View style={styles.container}>
      {Array.from({ length: target }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index < popped && styles.dotFilled,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "gray",
    marginHorizontal: 6,
    backgroundColor: "transparent",
  },

  dotFilled: {
    backgroundColor: "#34D399",
    borderColor: "#34D399",
  },
});