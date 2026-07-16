import React from "react";
import { StyleSheet } from "react-native";
import { Image } from "expo-image";

const SIZE = 80; //tamaño de los animales

const images = {
    ladybug: require("../assets/Imagenes/ladybug.png"),
    ant: require("../assets/Imagenes/ant.png"),
    worm: require("../assets/Imagenes/worm.png"),
};

export default function GameObject({
    type,
    centerX,
    centerY,
    found,
    visible = true,
}) {

    if (!visible) return null;

    return (
        <Image
            source={images[type]}
            style={[
                styles.object,
                {
                    left: centerX - SIZE / 2,
                    top: centerY - SIZE / 2,
                    opacity: found ? 0.4 : 1,
                },
            ]}
            contentFit="contain"
        />
    );
}

const styles = StyleSheet.create({
    object: {
        position: "absolute",
        width: SIZE,
        height: SIZE,
    },
});