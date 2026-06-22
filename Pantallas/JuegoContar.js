import React, {
  useState,
  useEffect,
  useContext,
  useRef
} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated
} from 'react-native';

import { EstrellasContext } from '../context/EstrellasContext';

export default function JuegoContar({ navigation }) {

  const [cantidadCorrecta, setCantidadCorrecta] = useState(1);
  const [opciones, setOpciones] = useState([]);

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

  function nuevaRonda() {

    const correcta = Math.floor(Math.random() * 5) + 1;

    let opcionesTemp = [correcta];

    while (opcionesTemp.length < 3) {

      const numero = Math.floor(Math.random() * 5) + 1;

      if (!opcionesTemp.includes(numero)) {
        opcionesTemp.push(numero);
      }
    }

    opcionesTemp.sort(() => Math.random() - 0.5);

    setCantidadCorrecta(correcta);
    setOpciones(opcionesTemp);
  }

  useEffect(() => {
    nuevaRonda();
  }, []);

  function verificarRespuesta(numero) {

    if (numero === cantidadCorrecta) {

      Alert.alert(
        '¡Correcto! 🎉',
        'Muy bien',
        [
          {
            text: 'OK',
            onPress: () => {

              agregarEstrella();
              animarEstrella();
              nuevaRonda();

            }
          }
        ]
      );

    } else {

      Alert.alert(
        'Incorrecto 😢',
        'Cuenta nuevamente'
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
        ¿Cuántos animales hay?
      </Text>

      <Text style={styles.estrellas}>
        ⭐ {estrellas}
      </Text>

      <Text style={styles.animales}>
        {'🐶 '.repeat(cantidadCorrecta)}
      </Text>

      {opciones.map((opcion, index) => (
        <TouchableOpacity
          key={index}
          style={styles.boton}
          onPress={() => verificarRespuesta(opcion)}
        >
          <Text style={styles.textoBoton}>
            {opcion}
          </Text>
        </TouchableOpacity>
      ))}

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

  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingTop: 50
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold'
  },

  estrellas: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 15
  },

  animales: {
    fontSize: 50,
    marginVertical: 40,
    textAlign: 'center'
  },

  boton: {
    width: '60%',
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 15,
    marginVertical: 10
  },

  textoBoton: {
    color: 'white',
    fontSize: 24,
    textAlign: 'center',
    fontWeight: 'bold'
  },

  volver: {
    marginTop: 30,
    backgroundColor: '#FF9800',
    padding: 12,
    borderRadius: 12
  },

  textoVolver: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },

  estrellaAnimada: {
    position: 'absolute',
    top: '40%',
    fontSize: 120,
    zIndex: 999
  }

});