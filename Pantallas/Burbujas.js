import React, { useEffect, useRef, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  View,
  ImageBackground,
  Pressable,
  Text,
  Dimensions,
} from "react-native";

import Header from "../components/Header";
import ProgressDots from "../components/ProgressDots";
import Bubble from "../components/Bubble";
import BubbleEffect from "../components/BubbleEffect";
import WinModal from "../components/WinModal";

const { width } = Dimensions.get("window");

const COLORS = [
  "#FF6B9D",
  "#A78BFA",
  "#34D399",
  "#FBBF24",
  "#60A5FA",
  "#F97316",
  "#E879F9",
  "#2DD4BF",
];

const TARGET = 5;
const SPAWN_INTERVAL = 1100;

let nextId = 0;

function createBubble() {
  const size = 50 + Math.random() * 40;

  return {
    id: nextId++,

    x:
      size / 2 +
      Math.random() * (width - size),

    y: 100,

    size,

    color:
      COLORS[
        Math.floor(
          Math.random() * COLORS.length
        )
      ],

    speed:
      0.15 +
      Math.random() * 0.25,
  };
}

export default function Burbujas({ navigation }) {
  const [started, setStarted] =
    useState(false);

  const [won, setWon] =
    useState(false);

  const [popped, setPopped] =
    useState(0);

  const [bubbles, setBubbles] =
    useState([]);

  const [effects, setEffects] =
    useState([]);

  const spawnTimer = useRef(null);
  const movementTimer = useRef(null);

  useEffect(() => {
    if (!started || won) return;

    spawnTimer.current = setInterval(() => {
      setBubbles((old) => [
        ...old,
        createBubble(),
      ]);
    }, SPAWN_INTERVAL);

    movementTimer.current = setInterval(() => {
      setBubbles((old) =>
        old
          .map((bubble) => ({
            ...bubble,
            y: bubble.y - bubble.speed,
          }))
          .filter((bubble) => bubble.y > -20)
      );
    }, 16);

    return () => {
      clearInterval(spawnTimer.current);
      clearInterval(movementTimer.current);
    };
  }, [started, won]);

  function popBubble(bubble) {
    setBubbles((old) =>
      old.filter((b) => b.id !== bubble.id)
    );

    setEffects((old) => [
      ...old,
      {
        id: bubble.id,
        x: bubble.x,
        y: bubble.y,
      },
    ]);

    setTimeout(() => {
      setEffects((old) =>
        old.filter(
          (e) => e.id !== bubble.id
        )
      );
    }, 500);

    setPopped((old) => {
      const value = old + 1;

      if (value >= TARGET) {
        setWon(true);
      }

      return value;
    });
  }

  function restart() {
    nextId = 0;

    setStarted(true);
    setWon(false);
    setPopped(0);
    setBubbles([]);
    setEffects([]);
  }
    return (
    <ImageBackground
      source={require("../assets/Burbujas.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <Header
          target={TARGET}
          popped={popped}
          onBack={() => navigation.navigate("Seleccion")}
        />

        <View style={{ marginTop: 95 }}>
        <ProgressDots
          target={TARGET}
          popped={popped}
        />
        </View>

        <View style={styles.gameArea}>
          {!started && (
            <Pressable
              style={styles.playButton}
              onPress={() => setStarted(true)}
            >
              <Text style={styles.playText}>
                ¡Jugar!
              </Text>
            </Pressable>
          )}

          {bubbles.map((bubble) => (
            <Bubble
              key={bubble.id}
              bubble={bubble}
              onPop={popBubble}
            />
          ))}

          {effects.map((effect) => (
            <BubbleEffect
              key={effect.id}
              effect={effect}
            />
          ))}
        </View>

        <WinModal
          visible={won}
          target={TARGET}
          restart={restart}
        />
      </SafeAreaView>
    </ImageBackground>
  );
}const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  container: {
    flex: 1,
  },

  gameArea: {
    flex: 1,
    overflow: "hidden",
  },

  playButton: {
    alignSelf: "center",
    marginTop: 220,
    backgroundColor: "white",
    paddingHorizontal: 60,
    paddingVertical: 20,
    borderRadius: 40,
    elevation: 5,
  },

  playText: {
    color: "#4338CA",
    fontSize: 28,
    fontWeight: "bold",
  },
});