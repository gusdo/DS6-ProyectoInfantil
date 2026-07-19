import React, { useEffect, useRef } from "react";
import { Audio } from "expo-av";

export default function BackgroundMusic() {

  const music = useRef(null);


  useEffect(() => {

    async function loadMusic() {

      try {

        const { sound } = await Audio.Sound.createAsync(

          require("../assets/music/gameMusic.mp3"),

          {
            isLooping: true,
            volume: 0.2,
          }

        );


        music.current = sound;


        await sound.playAsync();


      } catch(error) {

        console.warn(
          "[BackgroundMusic]",
          error
        );

      }

    }


    loadMusic();



    return () => {

      if(music.current){

        music.current.unloadAsync();

      }

    };


  }, []);



  return null;
}