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

const colores = [
  {
    nombre: 'Rojo',
    color: 'red'
  },
  {
    nombre: 'Azul',
    color: 'blue'
  },
  {
    nombre: 'Verde',
    color: 'green'
  }
];

export default function JuegoColor({ navigation }) {

  const [colorActual, setColorActual] = useState(null);

  const {
    estrellas,
    agregarEstrella
  } = useContext(EstrellasContext);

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

  function nuevoColor() {

    const indice = Math.floor(
      Math.random() * colores.length
    );

    setColorActual(colores[indice]);
  }

  useEffect(() => {
    nuevoColor();
  }, []);

  function verificarRespuesta(respuesta) {

    if (respuesta === colorActual.nombre) {

      Alert.alert(
        '¡Correcto! 🎉',
        'Muy bien',
        [
          {
            text: 'OK',
            onPress: () => {

              agregarEstrella();
              animarEstrella();
              nuevoColor();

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

  if (!colorActual) return null;

  return (
    <View style={styles.container}>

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
        ¿Qué color es este?
      </Text>

      <Text style={styles.estrellas}>
        ⭐ {estrellas}
      </Text>

      <View
        style={[
          styles.circulo,
          {
            backgroundColor:
              colorActual.color
          }
        ]}
      />

      <TouchableOpacity
        style={styles.boton}
        onPress={() =>
          verificarRespuesta('Rojo')
        }
      >
        <Text style={styles.textoBoton}>
          Rojo
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() =>
          verificarRespuesta('Azul')
        }
      >
        <Text style={styles.textoBoton}>
          Azul
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() =>
          verificarRespuesta('Verde')
        }
      >
        <Text style={styles.textoBoton}>
          Verde
        </Text>
      </TouchableOpacity>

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
    backgroundColor: '#FFF8DC',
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

  circulo: {
    width: 180,
    height: 180,
    borderRadius: 90,
    marginTop: 40,
    marginBottom: 40
  },

  boton: {
    width: '70%',
    backgroundColor: '#4CAF50',
    padding: 15,
    marginVertical: 8,
    borderRadius: 15
  },

  textoBoton: {
    color: 'white',
    fontSize: 22,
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