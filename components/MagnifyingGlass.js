import React, { useRef } from "react";
import {
    Animated,
    PanResponder,
    Image,
    StyleSheet,
    View,
} from "react-native";

export const LENS_SIZE = 170;
const ZOOM = 2.8;
const TOUCH_OFFSET_Y = 0;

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
    const dragOffset = useRef({ x: 0, y: 0 }).current;

    const panResponder = useRef(
        PanResponder.create({

            onStartShouldSetPanResponder: () => true,

            onPanResponderGrant: (event) => {
                const touchX = event.nativeEvent.pageX;
                const touchY = event.nativeEvent.pageY;
                const current = position.__getValue();

                dragOffset.x = touchX - current.x;
                dragOffset.y = touchY - current.y;
                // update lensPos and notify
                const lx = current.x + LENS_SIZE / 2;
                const ly = current.y + LENS_SIZE / 2;
                lensPos.x = lx;
                lensPos.y = ly;
                onMove?.(lensPos.x, lensPos.y);
            },

            onPanResponderMove: (event) => {
                const x = event.nativeEvent.pageX - dragOffset.x;
                const y = event.nativeEvent.pageY - dragOffset.y;

                position.setValue({ x, y });

                lensPos.x = x + LENS_SIZE / 2;
                lensPos.y = y + LENS_SIZE / 2;

                // debug log movement
                console.log(`[MagnifyingGlass] move (${lensPos.x.toFixed(1)}, ${lensPos.y.toFixed(1)})`);
                onMove?.(lensPos.x, lensPos.y);
            },
        })
    ).current;

    // Notify initial position on mount
    React.useEffect(() => {
        const current = position.__getValue();
        const lx = current.x + LENS_SIZE / 2;
        const ly = current.y + LENS_SIZE / 2;
        lensPos.x = lx;
        lensPos.y = ly;
        onMove?.(lx, ly);
    }, []);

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

            {/*  BORDE DE LUPA */}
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

    border: {
        position: "absolute",
        width: "100%",
        height: "100%",
    },
});