import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Modal,
  Animated,
} from "react-native";


export default function WinModal({
  visible,
  target,
  restart,
}) {

  const scale = useRef(
    new Animated.Value(0.7)
  ).current;


  useEffect(() => {

    if (visible) {

      scale.setValue(0.7);

      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        friction: 6,
      }).start();

    }

  }, [visible]);


  return (

    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >

      <View style={styles.overlay}>

        <Animated.View
          style={[
            styles.card,
            {
              transform: [
                {
                  scale,
                },
              ],
            },
          ]}
        >

          <Text style={styles.emoji}>
            🎉
          </Text>


          <Text style={styles.title}>
            ¡Ganaste!
          </Text>


          <Text style={styles.description}>
            Reventaste {target} burbujas
          </Text>


          <Pressable
            style={styles.button}
            onPress={restart}
          >

            <Text style={styles.buttonText}>
              Jugar de nuevo
            </Text>

          </Pressable>


        </Animated.View>


      </View>

    </Modal>

  );
}



const styles = StyleSheet.create({

  overlay: {
    flex: 1,

    backgroundColor:
      "rgba(0,0,0,0.65)",

    justifyContent: "center",
    alignItems: "center",

  },


  card: {

    backgroundColor: "white",

    width: "80%",

    padding: 30,

    borderRadius: 30,

    alignItems: "center",

  },


  emoji: {

    fontSize: 60,

    marginBottom: 15,

  },


  title: {

    fontSize: 32,

    fontWeight: "bold",

    color: "#4338CA",

    marginBottom: 10,

  },


  description: {

    fontSize: 17,

    color: "#777",

    marginBottom: 25,

  },


  button: {

    backgroundColor: "#4F46E5",

    paddingVertical: 15,

    paddingHorizontal: 30,

    borderRadius: 20,

  },


  buttonText: {

    color: "white",

    fontWeight: "bold",

    fontSize: 18,

  },

});