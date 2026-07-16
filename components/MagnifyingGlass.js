import React, { useRef } from "react";
import {
    Animated,
    PanResponder,
    Image,
    StyleSheet,
    View,
} from "react-native";

const LENS_SIZE = 170;
const ZOOM = 2;

export default function MagnifyingGlass({
    onMove,
    gardenSource,
}) {

    // 📌 posición visual de la lupa
    const position = useRef(
        new Animated.ValueXY({ x: 90, y: 250 })
    ).current;

    // 📌 posición interna del centro de la lupa
    const lensPos = useRef({ x: 0, y: 0 }).current;

    const panResponder = useRef(
        PanResponder.create({

            onStartShouldSetPanResponder: () => true,

            onPanResponderMove: (event) => {

                const x = event.nativeEvent.pageX;
                const y = event.nativeEvent.pageY;

                // 🔵 mover la lupa visualmente
                position.setValue({
                    x: x - LENS_SIZE / 2,
                    y: y - LENS_SIZE / 2,
                });

                // 🔴 guardar centro real
                lensPos.x = x;
                lensPos.y = y;

                // 🔴 enviar al padre (detección)
                onMove?.(x, y);
            },
        })
    ).current;

    return (
        <Animated.View
            {...panResponder.panHandlers}
            style={[
                styles.container,
                { transform: position.getTranslateTransform() },
            ]}
        >

            {/* 🔵 CRISTAL (ZOOM REAL) */}
            <View style={styles.crystal}>
                <Image
                    source={gardenSource}
                    style={[
                        styles.image,
                        {
                            transform: [
                                { scale: ZOOM },

                                // 🔥 corrige el desplazamiento del zoom
                                { translateX: -lensPos.x * (ZOOM - 1) },
                                { translateY: -lensPos.y * (ZOOM - 1) },
                            ],
                        },
                    ]}
                    resizeMode="cover"
                />
            </View>

            {/* 🔴 CENTRO DEBUG */}
            <View style={styles.centerDot} />

            {/* 🔘 BORDE DE LUPA */}
            <Image
                source={require("../assets/Imagenes/lupa.png")}
                style={styles.border}
                resizeMode="contain"
            />

        </Animated.View>
    );
}
const styles = StyleSheet.create({

    container: {
        position: "absolute",
        width: LENS_SIZE,
        height: LENS_SIZE,
        zIndex: 999,
    },

    crystal: {
        position: "absolute",
        width: LENS_SIZE,
        height: LENS_SIZE,
        borderRadius: LENS_SIZE / 2,
        overflow: "hidden",
    },

    image: {
        width: "100%",
        height: "100%",
    },

    centerDot: {
        position: "absolute",
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "red",
        top: "50%",
        left: "50%",
        marginLeft: -4,
        marginTop: -4,
        zIndex: 9999,
    },

    border: {
        position: "absolute",
        width: "100%",
        height: "100%",
    },
});