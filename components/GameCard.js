import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
  Animated,
} from "react-native";

import { VideoView, useVideoPlayer } from "expo-video";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function GameCard({ game, onPress }) {
  const scale = useRef(new Animated.Value(1)).current;

  const player = useVideoPlayer(game.video);

  useEffect(() => {
    player.loop = true;
    player.muted = true;
    player.play();
  }, [player]);

  const pressIn = () => {
    Animated.spring(scale, {
      toValue: 0.98,
      useNativeDriver: true,
      friction: 6,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 6,
    }).start();
  };

  return (
    <TouchableWithoutFeedback
      onPress={onPress}
      onPressIn={pressIn}
      onPressOut={pressOut}
    >
      <Animated.View
        style={[
          styles.card,
          {
            transform: [{ scale }],
          },
        ]}
      >
        <VideoView
          player={player}
          style={styles.video}
          nativeControls={false}
          allowsFullscreen={false}
          contentFit="cover"
        />

        <LinearGradient
          colors={[
            "transparent",
            "rgba(0,0,0,0.15)",
            "rgba(0,0,0,0.92)",
          ]}
          style={styles.gradient}
        />

        <View style={styles.bottomBar}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>
              {game.title}
            </Text>
          </View>

          <View
            style={[
              styles.playButton,
              {
                backgroundColor: game.color,
              },
            ]}
          >
            <Ionicons
              name="play"
              size={20}
              color="#FFF"
            />

            <Text style={styles.playText}>
              Jugar
            </Text>
          </View>
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}
const styles = StyleSheet.create({
  card: {
    height: 290,
    borderRadius: 24,
    overflow: "hidden",

    backgroundColor: "#000",

    marginBottom: 22,

    elevation: 8,

    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 6,
    },
  },

  video: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  gradient: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 130,
  },

  bottomBar: {
    position: "absolute",
    left: 20,
    right: 20,
    bottom: 20,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  titleContainer: {
    flex: 1,
    marginRight: 15,
  },

  title: {
    color: "#FFF",

    fontSize: 28,

    fontWeight: "bold",

    textShadowColor: "rgba(0,0,0,0.6)",

    textShadowOffset: {
      width: 0,
      height: 2,
    },

    textShadowRadius: 8,
  },

  playButton: {
    flexDirection: "row",

    alignItems: "center",

    justifyContent: "center",

    paddingHorizontal: 18,

    paddingVertical: 10,

    borderRadius: 50,

    minWidth: 120,
  },

  playText: {
    color: "#FFF",

    marginLeft: 6,

    fontWeight: "bold",

    fontSize: 16,
  },
});