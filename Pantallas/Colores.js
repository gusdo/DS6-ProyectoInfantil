import React, { useState, useCallback } from "react";

import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";



const ALL_COLORS = [

  { name:"Rojo", hex:"#EF4444" },

  { name:"Azul", hex:"#3B82F6" },

  { name:"Verde", hex:"#22C55E" },

  { name:"Amarillo", hex:"#EAB308" },

  { name:"Naranja", hex:"#F97316" },

  { name:"Morado", hex:"#A855F7" },

  { name:"Rosa", hex:"#EC4899" },

  { name:"Cian", hex:"#06B6D4" },

  { name:"Marrón", hex:"#92400E" },

  { name:"Gris", hex:"#6B7280" }

];



function pickRound(excludeHex){


  const pool =
    ALL_COLORS.filter(
      c=>c.hex!==excludeHex
    );


  const shuffled =
    [...pool].sort(
      ()=>Math.random()-0.5
    );


  const correct =
    shuffled[0];


  const options =
  [
    correct,
    ...shuffled.slice(1,4)
  ].sort(
    ()=>Math.random()-0.5
  );


  return {
    correct,
    options
  };

}



const TOTAL_ROUNDS = 3;






export default function Colores({navigation}){


const bgImage =
require("../assets/Colores.png");



const [started,setStarted] =
useState(false);


const [gameOver,setGameOver] =
useState(false);


const [roundIndex,setRoundIndex] =
useState(0);


const [round,setRound] =
useState(()=>pickRound());


const [score,setScore] =
useState(0);


const [streak,setStreak] =
useState(0);


const [answered,setAnswered] =
useState(false);


const [selected,setSelected] =
useState(null);


const [iconFeedback,setIconFeedback] =
useState(null);







const advance = useCallback(()=>{


if(roundIndex+1>=TOTAL_ROUNDS){

setGameOver(true);

return;

}



setRoundIndex(
r=>r+1
);


setRound(
prev=>pickRound(prev.correct.hex)
);


setAnswered(false);

setSelected(null);

setIconFeedback(null);



},[roundIndex]);









const handleAnswer=(opt)=>{


if(answered)
return;



setSelected(opt.hex);

setAnswered(true);



const correct =
opt.hex===round.correct.hex;



if(correct){


setScore(
s=>s+10+streak*2
);


setStreak(
s=>s+1
);


setIconFeedback(
"correct"
);



}else{


setStreak(0);

setIconFeedback(
"wrong"
);


}



setTimeout(()=>{

advance();

},800);



};








const restart=()=>{


setRoundIndex(0);

setScore(0);

setStreak(0);


setRound(
pickRound()
);


setAnswered(false);

setSelected(null);

setIconFeedback(null);

setGameOver(false);

setStarted(true);


};







/* ================= INICIO ================= */


if(!started){


return(


<ImageBackground

source={bgImage}

style={styles.bg}

>


<TouchableOpacity

style={styles.backButton}

onPress={()=>navigation.navigate("Seleccion")}

>


<Ionicons

name="arrow-back"

size={28}

color="black"

/>


<Text style={styles.backText}>

Volver

</Text>


</TouchableOpacity>





<Text style={styles.title}>

🎨 Identifica el Color

</Text>




<Pressable

onPress={()=>setStarted(true)}

style={styles.button}

>


<Text style={styles.buttonText}>

¡Empezar!

</Text>


</Pressable>




</ImageBackground>


);


}







/* ================= FINAL ================= */


if(gameOver){


const message =
score>=80
?
"🎉 ¡Felicidades!"
:
"💪 ¡Inténtalo de nuevo!";



return(

<ImageBackground

source={bgImage}

style={styles.bg}

>


<View style={styles.finalCard}>


<Text style={styles.finalTitle}>

{message}

</Text>



<Text style={styles.finalScore}>

{score}

</Text>



<Text style={styles.finalPts}>

PUNTOS

</Text>




<Pressable

style={styles.button}

onPress={restart}

>

<Text style={styles.buttonText}>

🔁 Reintentar

</Text>

</Pressable>





<Pressable

style={styles.exitButton}

onPress={()=>navigation.navigate("Seleccion")}

>


<Text style={styles.exitText}>

🚪 Salir al menú

</Text>


</Pressable>



</View>


</ImageBackground>

);


}
/* ================= JUEGO ================= */


return(

<ImageBackground

source={bgImage}

style={styles.bg}

>


<TouchableOpacity

style={styles.backButton}

onPress={()=>navigation.navigate("Seleccion")}

>


<Ionicons

name="arrow-back"

size={28}

color="black"

/>


<Text style={styles.backText}>

Volver

</Text>


</TouchableOpacity>







<View style={styles.header}>


<Text style={styles.score}>

{score} pts

</Text>


</View>







<View

style={[

styles.colorBox,

{

backgroundColor:
round.correct.hex

}

]}

/>









<View style={styles.grid}>


{

round.options.map((opt)=>{


const isCorrect =
opt.hex===round.correct.hex;


const isSelected =
selected===opt.hex;



let background="white";

let textColor=opt.hex;



if(answered){


if(isCorrect){

background="#22C55E";

textColor="white";


}

else if(isSelected){

background="#EF4444";

textColor="white";


}

else{

textColor="#999";

}


}





return(


<Pressable

key={opt.hex}

disabled={answered}

onPress={()=>handleAnswer(opt)}


style={[

styles.option,

{

backgroundColor:background

}

]


}


>


<Text

style={[

styles.optionText,

{

color:textColor

}

]


}

>

{opt.name}

</Text>


</Pressable>



);


})


}



</View>







{


iconFeedback &&


<View style={styles.overlay}>


<Text style={styles.icon}>


{

iconFeedback==="correct"

?

"✅"

:

"❌"

}


</Text>


</View>


}



</ImageBackground>


);


}
const styles = StyleSheet.create({


bg:{

flex:1,

justifyContent:"center",

alignItems:"center"

},



backButton:{

position:"absolute",

top:45,

left:25,

flexDirection:"row",

alignItems:"center",

backgroundColor:"rgba(255,255,255,0.85)",

paddingHorizontal:15,

paddingVertical:8,

borderRadius:20,

zIndex:10

},



backText:{

fontSize:18,

fontWeight:"bold",

marginLeft:5,

color:"black"

},



title:{

fontSize:34,

fontWeight:"bold",

color:"black",

marginBottom:30,

textAlign:"center"

},



button:{

backgroundColor:"white",

paddingHorizontal:35,

paddingVertical:15,

borderRadius:20,

marginTop:20,

elevation:5

},



buttonText:{

fontSize:22,

fontWeight:"bold",

color:"#6B21A8"

},



header:{

position:"absolute",

top:55,

right:30

},



score:{

fontSize:26,

fontWeight:"bold",

color:"black"

},



colorBox:{

width:220,

height:220,

borderRadius:25,

borderWidth:3,

borderColor:"black",

marginBottom:35

},



grid:{

width:"85%",

flexDirection:"row",

flexWrap:"wrap",

justifyContent:"space-between"

},



option:{

width:"48%",

paddingVertical:15,

borderRadius:15,

borderWidth:2,

borderColor:"black",

marginBottom:15,

alignItems:"center",

elevation:3

},



optionText:{

fontSize:22,

fontWeight:"bold"

},



overlay:{

position:"absolute",

top:0,

left:0,

right:0,

bottom:0,

justifyContent:"center",

alignItems:"center",

backgroundColor:"rgba(0,0,0,0.25)"

},



icon:{

fontSize:120

},



finalCard:{

backgroundColor:"white",

width:"85%",

padding:30,

borderRadius:25,

alignItems:"center",

elevation:10

},



finalTitle:{

fontSize:34,

fontWeight:"bold",

color:"#6B21A8",

textAlign:"center",

marginBottom:20

},



finalScore:{

fontSize:70,

fontWeight:"bold",

color:"black"

},



finalPts:{

fontSize:20,

color:"#777",

marginBottom:20

},



exitButton:{

backgroundColor:"#333",

paddingHorizontal:30,

paddingVertical:15,

borderRadius:20,

marginTop:15

},



exitText:{

fontSize:20,

fontWeight:"bold",

color:"white"

}


});