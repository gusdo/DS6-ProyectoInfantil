import React, { useState, useEffect } from "react";

import {
    View,
    StyleSheet,
    Text,
    TouchableOpacity,
    Pressable,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Garden from "../components/Garden";
import GameObject from "../components/GameObject";
import MagnifyingGlass from "../components/MagnifyingGlass";

import level1 from "../data/contar/level1";



function isNear(x1, y1, x2, y2, distance) {

    const dx = x1 - x2;
    const dy = y1 - y2;

    return Math.sqrt(dx * dx + dy * dy) < distance;

}




export default function Animales({ navigation }) {



    const [gardenSize, setGardenSize] =
        useState({
            width:0,
            height:0
        });



    const [gardenPosition, setGardenPosition] =
        useState({
            x:0,
            y:0
        });



    const [objects,setObjects] =
        useState(level1.objects);



    const [lensPosition,setLensPosition] =
        useState({
            x:0,
            y:0
        });



    const [options,setOptions] =
        useState([]);



    const [showResult,setShowResult] =
        useState(false);



    const [isCorrect,setIsCorrect] =
        useState(null);





    const totalAnimals =
        level1.objects.length;





    useEffect(()=>{

        generateOptions();

    },[]);







    function generateOptions(){


        const values = new Set();


        values.add(totalAnimals);



        while(values.size < 4){


            const random =

                totalAnimals +

                Math.floor(
                    Math.random()*5-2
                );



            if(random > 0){

                values.add(random);

            }


        }



        setOptions(

            Array.from(values)

            .sort(
                ()=>Math.random()-0.5
            )

        );


    }







    function checkAnimals(x,y){



        if(
            gardenSize.width === 0 ||
            gardenSize.height === 0
        ){

            return;

        }





        const adjustedX =
            x - gardenPosition.x;



        const adjustedY =
            y - gardenPosition.y;






        setObjects(prev =>

            prev.map(item=>{



                if(item.found){

                    return item;

                }





                const objectX =
                    item.x *
                    gardenSize.width;



                const objectY =
                    item.y *
                    gardenSize.height;







                if(

                    isNear(

                        adjustedX,

                        adjustedY,

                        objectX,

                        objectY,

                        70

                    )

                ){


                    return {

                        ...item,

                        found:true

                    };


                }





                return item;


            })

        );

    }








    function checkAnswer(value){



        setIsCorrect(

            value === totalAnimals

        );



        setShowResult(true);


    }







    return (

        <View style={styles.container}>


            {/* BOTON VOLVER */}

            <Pressable

                style={styles.backButton}

                onPress={()=>
                    navigation.navigate("Seleccion")
                }

            >

                <Ionicons

                    name="arrow-back"

                    size={35}

                    color="black"

                />


            </Pressable>





            {/* JARDIN */}

            <Garden

                source={level1.background}

                onSizeChange={setGardenSize}

                onPositionChange={setGardenPosition}

            >



                {

                    gardenSize.width > 0 &&


                    objects.map(item=>{


                        const centerX =

                            item.x *

                            gardenSize.width;



                        const centerY =

                            item.y *

                            gardenSize.height;





                        const lensX =

                            lensPosition.x -

                            gardenPosition.x;



                        const lensY =

                            lensPosition.y -

                            gardenPosition.y;







                        const visible =

                            isNear(

                                lensX,

                                lensY,

                                centerX,

                                centerY,

                                90

                            );






                        return (

                            <GameObject

                                key={item.id}

                                type={item.type}

                                centerX={centerX}

                                centerY={centerY}

                                found={item.found}

                                visible={visible}

                            />

                        );


                    })


                }



            </Garden>








            {/* LUPA */}

            <MagnifyingGlass


                gardenSource={level1.background}


                onMove={(x,y)=>{


                    setLensPosition({

                        x,

                        y

                    });



                    checkAnimals(x,y);



                }}


            />









            {/* RESPUESTAS */}

            <View style={styles.optionsContainer}>


                {

                    options.map(number=>(


                        <TouchableOpacity


                            key={number}


                            style={styles.optionButton}


                            onPress={()=>checkAnswer(number)}


                        >


                            <Text style={styles.optionText}>

                                {number}

                            </Text>


                        </TouchableOpacity>


                    ))


                }


            </View>








            {/* RESULTADO */}

            {

                showResult &&


                <View style={styles.modal}>


                    <Text style={styles.modalText}>


                        {

                            isCorrect

                            ?

                            "🎉 ¡Correcto!"

                            :

                            "❌ Intenta otra vez"

                        }


                    </Text>





                    <TouchableOpacity

                        style={styles.modalButton}

                        onPress={()=>
                            setShowResult(false)
                        }

                    >

                        <Text style={styles.modalButtonText}>

                            Continuar

                        </Text>


                    </TouchableOpacity>



                </View>


            }



        </View>


    );


}








const styles = StyleSheet.create({



    container:{

        flex:1

    },



    backButton:{


        position:"absolute",


        top:45,


        left:20,


        zIndex:9999,


        backgroundColor:"white",


        borderRadius:30,


        padding:6,


        elevation:5


    },





    optionsContainer:{


        position:"absolute",


        bottom:30,


        width:"100%",


        flexDirection:"row",


        flexWrap:"wrap",


        justifyContent:"center"


    },





    optionButton:{


        width:"40%",


        margin:10,


        padding:18,


        backgroundColor:"#F97316",


        borderRadius:20,


        alignItems:"center",


        elevation:5


    },





    optionText:{


        fontSize:25,


        fontWeight:"bold",


        color:"white"


    },





    modal:{


        position:"absolute",


        top:"35%",


        left:"10%",


        right:"10%",


        backgroundColor:"white",


        padding:30,


        borderRadius:25,


        alignItems:"center",


        elevation:10


    },





    modalText:{


        fontSize:28,


        fontWeight:"bold",


        marginBottom:20,


        textAlign:"center"


    },





    modalButton:{


        backgroundColor:"#2563EB",


        paddingHorizontal:30,


        paddingVertical:12,


        borderRadius:15


    },





    modalButtonText:{


        color:"white",


        fontWeight:"bold"


    }



});