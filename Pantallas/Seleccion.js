import React, { useEffect, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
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
  const [nombre, setNombre] = useState("");

useEffect(() => {
  Animated.spring(titleAnim, {
    toValue: 1,
    friction: 6,
    useNativeDriver: true,
  }).start();

  cargarNombre();
}, []);

const cargarNombre = async () => {
  try {
    const valor = await AsyncStorage.getItem("nombreUsuario");

    if (valor) {
      setNombre(valor);
    }
  } catch (e) {
    console.log(e);
  }
};

  return (
    <ImageBackground
      source={require("../assets/Seleccion.jpg")}
      resizeMode="cover"
      style={styles.background}
    >
        <View style={styles.overlay}>

<ScrollView
  showsVerticalScrollIndicator={false}
  contentContainerStyle={styles.container}
>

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

  <View style={styles.welcomeCard}>
    <Text style={styles.welcomeEmoji}>
      🌈✨
    </Text>

    <Text style={styles.welcomeTitle}>
      ¡Hola, {nombre || "Amiguito"}! 👋
    </Text>

    <Text style={styles.welcomeSubtitle}>
      ¿Qué quieres jugar hoy?
    </Text>
  </View>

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

  {games.map((game) => (
  <View
    key={game.id}
    style={{ marginBottom: 25 }}
  >
    <GameCard
      game={game}
      onPress={() => navigation.navigate(game.screen)}
    />
  </View>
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
  backgroundColor: "rgba(0,0,0,0.25)"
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
    marginTop: 20,
    marginBottom: 25,

    textShadowColor: "rgba(0,0,0,0.4)",
    textShadowOffset: {
      width: 0,
      height: 3,
    },
    textShadowRadius: 8,
  },
  container: {
paddingHorizontal: 20,
  paddingBottom: 50,
},
  welcomeCard: {
  backgroundColor: "rgba(255,255,255,0.95)",
  borderRadius: 28,
  paddingVertical: 18,
  paddingHorizontal: 20,
  marginTop: 10,
  marginBottom: 20,

  borderWidth: 4,
  borderColor: "#FFD93D",

  alignItems: "center",

  elevation: 8,
},

welcomeEmoji: {
  fontSize: 26,
  marginBottom: 4,
},

welcomeTitle: {
  fontSize: 28,
  fontWeight: "bold",
  color: "#6C4CF1",
},
welcomeSubtitle: {
  marginTop: 5,
  fontSize: 18,
  color: "#555",
  fontWeight: "600",
},
});
