import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Animated,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";


const games = [
  {
    id: "bubbles",
    title: "Explota Burbujas",
    description: "¡Revienta las burbujas antes de que escapen!",
    emoji: "🫧",
    color: "#06B6D4",
    screen: "Burbujas",
  },

  {
    id: "colors",
    title: "Identifica el Color",
    description: "¿Cuál es el color correcto?",
    emoji: "🎨",
    color: "#EC4899",
    screen: "Colores",
  },

  {
    id: "animals",
    title: "Cuenta los Animales",
    description: "¿Cuántos animales hay en la imagen?",
    emoji: "🦁",
    color: "#F97316",
    screen: "Animals",
  },
];



export default function Seleccion({ navigation }) {


  const titleAnim = useRef(new Animated.Value(0)).current;


  useEffect(()=>{

    Animated.timing(titleAnim,{
      toValue:1,
      duration:600,
      useNativeDriver:true
    }).start();


  },[]);



  return (

    <ImageBackground

      source={require("../assets/Seleccion.jpg")}

      resizeMode="cover"

      style={styles.background}

    >


      <View style={styles.overlay}>


        {/* Botón volver */}

        <TouchableOpacity

          style={styles.backButton}

          onPress={()=>navigation.navigate("Home")}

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
              opacity:titleAnim,
              transform:[
                {
                  translateY:titleAnim.interpolate({
                    inputRange:[0,1],
                    outputRange:[-20,0]
                  })
                }
              ]
            }
          ]}

        >

          Elige tu Juego 🎮

        </Animated.Text>






        <View style={styles.gamesContainer}>


          {
            games.map((game,index)=>{


              const animation =
                useRef(new Animated.Value(0)).current;


              Animated.timing(animation,{
                toValue:1,
                duration:500,
                delay:index*150,
                useNativeDriver:true
              }).start();



              return(

                <Animated.View

                  key={game.id}

                  style={{

                    opacity:animation,

                    transform:[
                      {
                        translateX:
                        animation.interpolate({
                          inputRange:[0,1],
                          outputRange:[-50,0]
                        })
                      }
                    ]

                  }}

                >


                <TouchableOpacity

                  style={[
                    styles.card,
                    {
                      backgroundColor:game.color
                    }
                  ]}

                  activeOpacity={0.85}

                  onPress={()=>
                    navigation.navigate(game.screen)
                  }

                >



                  <View style={styles.emojiBox}>

                    <Text style={styles.emoji}>
                      {game.emoji}
                    </Text>

                  </View>




                  <View style={styles.info}>

                    <Text style={styles.gameTitle}>
                      {game.title}
                    </Text>


                    <Text style={styles.description}>
                      {game.description}
                    </Text>


                  </View>



                </TouchableOpacity>


                </Animated.View>


              );


            })

          }



        </View>


      </View>


    </ImageBackground>

  );

}




const styles = StyleSheet.create({

background:{

  flex:1

},


overlay:{

  flex:1,

  padding:25,

  backgroundColor:"rgba(0,0,0,0.25)"

},


backButton:{

  flexDirection:"row",

  alignItems:"center",

  marginTop:40,

  gap:8

},


backText:{

  color:"#fff",

  fontSize:18

},


title:{

  fontSize:38,

  fontWeight:"bold",

  color:"#fff",

  textAlign:"center",

  marginTop:30,

  marginBottom:50

},



gamesContainer:{

  gap:20

},



card:{

  borderRadius:25,

  padding:20,

  flexDirection:"row",

  alignItems:"center",

  elevation:10,

},



emojiBox:{

  width:80,

  height:80,

  backgroundColor:"rgba(255,255,255,0.25)",

  borderRadius:20,

  justifyContent:"center",

  alignItems:"center",

},



emoji:{

  fontSize:45

},



info:{

  flex:1,

  marginLeft:20

},



gameTitle:{

  fontSize:22,

  fontWeight:"bold",

  color:"#fff"

},



description:{

  color:"rgba(255,255,255,0.9)",

  fontSize:14,

  marginTop:5

}


});