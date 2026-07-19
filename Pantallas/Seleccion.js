import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Animated,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import GameCard from "../components/GameCard";

const games = [
  {
    id: "bubbles",
    title: "Explota Burbujas",
    video: require("../assets/Videos/burbujas.mp4"),
    color: "#06B6D4",
    screen: "Burbujas",
  },
  {
    id: "colors",
    title: "Identifica el Color",
    video: require("../assets/Videos/color.mp4"),
    color: "#EC4899",
    screen: "Colores",
  },
  {
    id: "animals",
    title: "Cuenta los Animales",
    video: require("../assets/Videos/animal.mp4"),
    color: "#F97316",
    screen: "Animales",
  },
];

export default function Seleccion({ navigation }) {
  const titleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(titleAnim, {
      toValue: 1,
      friction: 6,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <ImageBackground
      source={require("../assets/Seleccion.jpg")}
      resizeMode="cover"
      style={styles.background}
    >
      <View style={styles.overlay}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate("Home")}
        >
          <Ionicons
            name="arrow-back"
            size={25}
            color="white"
          />

          <Text style={styles.backText}>
            Volver
          </Text>
        </TouchableOpacity>

        <Animated.Text
          style={[
            styles.title,
            {
              opacity: titleAnim,
              transform: [
                {
                  translateY: titleAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-40, 0],
                  }),
                },
              ],
            },
          ]}
        >
          Elige tu Juego 🎮
        </Animated.Text>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.gamesContainer}
        >
          {games.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onPress={() => navigation.navigate(game.screen)}
            />
          ))}
        </ScrollView>
      </View>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: "rgba(0,0,0,0.25)",
  },

  backButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginTop: 35,
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 25,
    backgroundColor: "rgba(0,0,0,0.35)",
  },

  backText: {
    color: "#FFF",
    fontSize: 17,
    marginLeft: 8,
    fontWeight: "600",
  },

  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#FFF",
    textAlign: "center",
    marginTop: 15,
    marginBottom: 15,

    textShadowColor: "rgba(0,0,0,0.4)",
    textShadowOffset: {
      width: 0,
      height: 3,
    },
    textShadowRadius: 8,
  },

  gamesContainer: {
    paddingTop:10,
  paddingBottom:50,
  gap:25,
  },
});
