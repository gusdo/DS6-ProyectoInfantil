import React, { useEffect, useRef } from "react";
import {
  Pressable,
  Animated,
  StyleSheet,
  View,
} from "react-native";

export default function Bubble({ bubble, onPop }) {
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 5,
      tension: 80,
    }).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          left: bubble.x - bubble.size / 2,
          top: `${bubble.y}%`,
          width: bubble.size,
          height: bubble.size,
          transform: [{ scale }],
        },
      ]}
    >
      <Pressable
        style={{ flex: 1 }}
        onPress={() => onPop(bubble)}
      >
        <View
          style={[
            styles.bubble,
            {
              backgroundColor: bubble.color,
            },
          ]}
        >
          {/* Brillo */}
          <View style={styles.highlight} />
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
  },

  bubble: {
    flex: 1,
    borderRadius: 999,

    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.45)",

    justifyContent: "center",
    alignItems: "center",

    opacity: 0.9,
  },

  highlight: {
    position: "absolute",

    top: "18%",
    left: "22%",

    width: "28%",
    height: "18%",

    borderRadius: 999,

    backgroundColor: "rgba(255,255,255,0.7)",

    transform: [{ rotate: "-25deg" }],
  },
});