import React, { useEffect, useRef } from "react";
import {
  Animated,
  Text,
  StyleSheet,
} from "react-native";

export default function BubbleEffect({ effect }) {

  const scale = useRef(
    new Animated.Value(0.5)
  ).current;

  const opacity = useRef(
    new Animated.Value(1)
  ).current;


  useEffect(() => {

    Animated.parallel([
      Animated.timing(scale, {
        toValue: 2,
        duration: 500,
        useNativeDriver: true,
      }),

      Animated.timing(opacity, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),

    ]).start();

  }, []);


  return (
    <Animated.View
      style={[
        styles.container,
        {
          left: effect.x - 20,
          top: `${effect.y}%`,

          opacity,

          transform: [
            {
              scale,
            },
          ],
        },
      ]}
    >

      <Text style={styles.text}>
        💥
      </Text>

    </Animated.View>
  );
}


const styles = StyleSheet.create({

  container: {
    position: "absolute",
    zIndex: 20,
  },


  text: {
    fontSize: 40,
  },

});