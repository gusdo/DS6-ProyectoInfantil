import React, { useEffect, useRef, useState } from "react";

import {
  Animated,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import BackgroundMusic from "./components/BackgroundMusic";
import Seleccion from "./Pantallas/Seleccion";
import Colores from "./Pantallas/Colores";
import Burbujas from "./Pantallas/Burbujas";
import Animales from "./Pantallas/Animales";
import { preloadAllSounds, ensureAudioMode } from "./components/soundManager";

const Stack = createNativeStackNavigator();

function Home({ navigation }) {
  const logoScale = useRef(new Animated.Value(0)).current;
  const logoPulse = useRef(new Animated.Value(1)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const buttonTranslate = useRef(new Animated.Value(40)).current;
  const [nombre, setNombre] = useState("");
  const cargarNombre = async () => {
  try {
    const guardado = await AsyncStorage.getItem("nombreUsuario");

    if (guardado) {
      setNombre(guardado);
    }
  } catch (e) {
    console.log(e);
  }
};
const guardarNombre = async () => {
  try {
    const nombreLimpio = nombre.trim();

    if (!nombreLimpio) return;

    await AsyncStorage.setItem("nombreUsuario", nombreLimpio);

    navigation.navigate("Seleccion");
  } catch (e) {
    console.log(e);
  }
};
  // Combinamos ambas escalas multiplicándolas para que coexistan perfectamente
  const combinedLogoScale = Animated.multiply(logoScale, logoPulse);

  useEffect(() => {
    cargarNombre();
    // 1. Animación de entrada secuencial y paralela
    Animated.sequence([
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 5,
        tension: 60,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(buttonTranslate, {
          toValue: 0,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // 2. Animación infinita del pulso (Limpia al desmontar el componente)
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(logoPulse, {
          toValue: 1.05,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(logoPulse, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );
    
    pulseAnimation.start();

    // Buena práctica: detener el loop si el usuario sale de la pantalla
    return () => pulseAnimation.stop();
  }, []);

  return (
    <>
      <StatusBar barStyle="light-content" />

      <ImageBackground
        source={require("./assets/Home.png")}
        resizeMode="cover"
        style={styles.background}
      >
        <View style={styles.overlay}>
          <Animated.Image
            source={require("./assets/Logo.png")}
            resizeMode="contain"
            style={[
              styles.logo,
              {
                transform: [
                  { scale: combinedLogoScale } // Un solo scale unificado
                ],
              },
            ]}
          />

          <Animated.View style={{ opacity: titleOpacity }}>
            <Text style={styles.title}>KidsPark</Text>
            <Text style={styles.subtitle}>¡Aprender jugando es divertido!</Text>
          </Animated.View>
<View style={styles.inputContainer}>
  <Text style={styles.inputLabel}>
    ¿Cómo te llamas?
  </Text>

  <TextInput
    placeholder="Escribe tu nombre..."
    placeholderTextColor="#999"
    value={nombre}
    onChangeText={setNombre}
    maxLength={20}
    style={styles.input}
  />
</View>
          <Animated.View
            style={{
              opacity: titleOpacity,
              transform: [{ translateY: buttonTranslate }],
            }}
          >
            <TouchableOpacity
              style={styles.button}
              onPress={guardarNombre}
            >
              <Text style={styles.buttonText}>Empezar</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </ImageBackground>
    </>
  );
}

export default function App() {
  useEffect(() => {
    async function initAudio() {
      await ensureAudioMode();
      await preloadAllSounds();
    }

    initAudio().catch((err) =>
      console.warn("App audio init failed", err)
    );
  }, []);

  return (
    <>
      <BackgroundMusic />
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Seleccion" component={Seleccion} />
          <Stack.Screen name="Colores" component={Colores} />
          <Stack.Screen name="Burbujas" component={Burbujas} />
          {/* Corregido el name de "Animals" a "Animales" si coincide con tu flujo de traducción */}
          <Stack.Screen name="Animales" component={Animales} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  logo: {
    width: 240,
    height: 240,
    marginBottom: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 22,
    color: "#FFFFFF",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 60,
  },
  button: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 18,
    paddingHorizontal: 70,
    borderRadius: 50,
    elevation: 8,
  },
  buttonText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#6C4CF1",
  },
  inputContainer: {
  width: "100%",
  alignItems: "center",
  marginBottom: 35,
},

inputLabel: {
  fontSize: 20,
  fontWeight: "bold",
  color: "#FFF",
  marginBottom: 10,
},

input: {
  width: "85%",
  backgroundColor: "#FFF",
  borderRadius: 30,
  paddingHorizontal: 20,
  paddingVertical: 14,
  fontSize: 20,
  textAlign: "center",
  borderWidth: 3,
  borderColor: "#FFD54F",
  elevation: 6,
},
});