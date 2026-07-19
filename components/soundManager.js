import { Audio } from "expo-av";
const sounds = {
    win: require("../assets/Sonidos/win.mp3"),
    gato: require("../assets/Sonidos/gato.mp3"),
    horse: require("../assets/Sonidos/caballo.mp3"),
    leon: require("../assets/Sonidos/leon.mp3"),
    oveja: require("../assets/Sonidos/oveja.mp3"),
    perro: require("../assets/Sonidos/perro.mp3"),
    rana: require("../assets/Sonidos/rana.mp3"),
    vaca: require("../assets/Sonidos/vaca.mp3"),
};

let audioModeInitialized = false;
const loadedSounds = {};
export async function ensureAudioMode() {
    if (audioModeInitialized) return;

    try {
        await Audio.setAudioModeAsync({

    allowsRecordingIOS: false,

    playsInSilentModeIOS: true,

    shouldDuckAndroid: false,

    playThroughEarpieceAndroid: false,

    staysActiveInBackground: false,

});

        audioModeInitialized = true;
    } catch (err) {
        console.warn("[soundManager] ensureAudioMode failed:", err);
    }
}
export async function preloadAllSounds() {
    // Vacío por ahora
}

async function playPreloadedSound(pre) {
    try {
        await pre.replayAsync();
    } catch (err) {
        console.warn("[soundManager]", err);
    }
}
export async function playSound(type) {

    const soundFile = sounds[type];

    if (!soundFile) return;


    try {

        const { sound } = await Audio.Sound.createAsync(
            soundFile,
            {
                volume:1,
                shouldPlay:true,
            }
        );


        sound.setOnPlaybackStatusUpdate((status)=>{

            if(status.didJustFinish){

                sound.unloadAsync();

            }

        });


    } catch(error){

        console.warn("[soundManager]", error);

    }

}