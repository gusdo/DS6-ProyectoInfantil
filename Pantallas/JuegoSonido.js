import React, {
  useState,
  useContext,
  useRef
} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  Animated
} from 'react-native';

import { Audio } from 'expo-av';

import { EstrellasContext } from '../context/EstrellasContext';

const animales = [
  {
    nombre: 'vaca',
    imagen: require('../assets/Imagenes/vaca.png'),
    sonido: require('../assets/Sonidos/vaca.mp3')
  },
  {
    nombre: 'gato',
    imagen: require('../assets/Imagenes/gato.png'),
    sonido: require('../assets/Sonidos/gato.mp3')
  },
  {
    nombre: 'oveja',
    imagen: require('../assets/Imagenes/oveja.png'),
    sonido: require('../assets/Sonidos/oveja.mp3')
  }
];

export default function JuegoSonido({ navigation }) {

  const [animalActual, setAnimalActual] = useState(null);

  const {
    estrellas,
    agregarEstrella
  } = useContext(EstrellasContext);

  // ⭐ ANIMACIÓN
  const escalaEstrella = useRef(
    new Animated.Value(0)
  ).current;

  const [mostrarEstrella, setMostrarEstrella] =
    useState(false);

  function animarEstrella() {

    setMostrarEstrella(true);

    escalaEstrella.setValue(0);

    Animated.sequence([

      Animated.timing(escalaEstrella, {
        toValue: 1.5,
        duration: 500,
        useNativeDriver: true
      }),

      Animated.timing(escalaEstrella, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true
      })

    ]).start(() => {
      setMostrarEstrella(false);
    });
  }

  async function reproducirSonido() {

    const indice = Math.floor(
      Math.random() * animales.length
    );

    const animal = animales[indice];

    setAnimalActual(animal);

    const { sound } =
      await Audio.Sound.createAsync(
        animal.sonido
      );

    await sound.playAsync();
  }

  function verificarRespuesta(nombreAnimal) {

    if (!animalActual) {
      Alert.alert('Primero pulsa Play');
      return;
    }

    if (nombreAnimal === animalActual.nombre) {

      Alert.alert(
        '¡Correcto! 🎉',
        'Muy bien',
        [
          {
            text: 'OK',
            onPress: () => {

              agregarEstrella();
              animarEstrella();

            }
          }
        ]
      );

    } else {

      Alert.alert(
        'Incorrecto 😢',
        'Inténtalo nuevamente'
      );
    }
  }

  return (
    <View style={styles.container}>

      {/* ⭐ ESTRELLA ANIMADA */}
      {mostrarEstrella && (
        <Animated.Text
          style={[
            styles.estrellaAnimada,
            {
              transform: [
                { scale: escalaEstrella }
              ]
            }
          ]}
        >
          ⭐
        </Animated.Text>
      )}

      <Text style={styles.titulo}>
        ¿Qué animal escuchas?
      </Text>

      <Text style={styles.estrellas}>
        ⭐ {estrellas}
      </Text>

      <TouchableOpacity
        style={styles.play}
        onPress={reproducirSonido}
      >
        <Text style={styles.playText}>
          ▶ PLAY
        </Text>
      </TouchableOpacity>

      <View style={styles.animales}>

        <TouchableOpacity
          onPress={() =>
            verificarRespuesta('vaca')
          }
        >
          <Image
            source={animales[0].imagen}
            style={styles.imagen}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            verificarRespuesta('gato')
          }
        >
          <Image
            source={animales[1].imagen}
            style={styles.imagen}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            verificarRespuesta('oveja')
          }
        >
          <Image
            source={animales[2].imagen}
            style={styles.imagen}
          />
        </TouchableOpacity>

      </View>

      <TouchableOpacity
        style={styles.volver}
        onPress={() => navigation.navigate('Menu')}
      >
        <Text style={styles.textoVolver}>
          ⬅ Volver al menú
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    alignItems:'center',
    backgroundColor:'#D8F3FF',
    paddingTop:60
  },

  titulo:{
    fontSize:28,
    fontWeight:'bold'
  },

  estrellas:{
    fontSize:24,
    fontWeight:'bold',
    marginTop:15
  },

  play:{
    marginTop:30,
    backgroundColor:'#FF9800',
    padding:20,
    borderRadius:15
  },

  playText:{
    color:'white',
    fontSize:24,
    fontWeight:'bold'
  },

  animales:{
    flexDirection:'row',
    marginTop:50
  },

  imagen:{
    width:100,
    height:100,
    marginHorizontal:10
  },

  volver:{
    marginTop:40,
    backgroundColor:'#4CAF50',
    padding:12,
    borderRadius:12
  },

  textoVolver:{
    color:'white',
    fontSize:18,
    fontWeight:'bold'
  },

  estrellaAnimada:{
    position:'absolute',
    top:'40%',
    fontSize:120,
    zIndex:999
  }

});