import { Audio } from "expo-av";

const sounds = {
    found: require("../assets/Sonidos/found.mp3"),
    win: require("../assets/Sonidos/win.mp3"),
};

export async function playSound(type) {
    const { sound } = await Audio.Sound.createAsync(sounds[type]);
    await sound.playAsync();
}