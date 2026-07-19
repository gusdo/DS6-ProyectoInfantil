import React from "react";
import { StyleSheet } from "react-native";
import { Image } from "expo-image";

const DEFAULT_SIZE = 80;
const MIN_SIZE = 70;

const images = {
    gato: require("../assets/Imagenes/gato.png"),
    horse: require("../assets/Imagenes/horse.png"),
    leon: require("../assets/Imagenes/leon.png"),
    oveja: require("../assets/Imagenes/oveja.png"),
    perro: require("../assets/Imagenes/perro.png"),
    rana: require("../assets/Imagenes/rana.png"),
    vaca: require("../assets/Imagenes/vaca.png"),
};

export default function GameObject({
    type,
    centerX,
    centerY,
    found,
    visible = true,
    size = DEFAULT_SIZE,
}) {
    if (!visible) return null;

    const objectSize = Math.max(MIN_SIZE, size);
    const source = images[type] || images.gato;

    return (
        <Image
            source={source}
            style={[
                styles.object,
                {
                    width: objectSize,
                    height: objectSize,
                    left: centerX - objectSize / 2,
                    top: centerY - objectSize / 2,
                    opacity: found ? 0.7 : 1,
                },
            ]}
            contentFit="contain"
        />
    );
}

const styles = StyleSheet.create({
    object: {
        position: "absolute",
    },
});