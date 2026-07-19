import React, { useRef, useEffect } from "react";
import { View, StyleSheet, findNodeHandle, UIManager, Platform } from "react-native";
import { Image } from "expo-image";

export default function Garden({
    source,
    onSizeChange,
    onPositionChange,
    children,
}) {

    function handleLayout(event) {

    const {
        width,
        height,
        x,
        y
    } = event.nativeEvent.layout;

        console.log(`[Garden] layout width=${width.toFixed(1)} height=${height.toFixed(1)} x=${x.toFixed(1)} y=${y.toFixed(1)}`);

    onSizeChange({
        width,
        height
    });

    if (onPositionChange) {
        onPositionChange({
            x,
            y
        });
    }
}

    const containerRef = useRef(null);

    useEffect(() => {
        // Attempt to measure the container in case onLayout didn't fire or reported zeros
        const t = setTimeout(() => {
            try {
                const node = findNodeHandle(containerRef.current);
                if (!node) return;

                // UIManager.measure works across platforms
                UIManager.measure(node, (fx, fy, w, h, px, py) => {
                    if (w && h) {
                        // On Android, measure returns px,py as relative to root differently; ensure numbers
                        const pxn = Number(px) || 0;
                        const pyn = Number(py) || 0;
                        console.log(`[Garden] measured w=${w.toFixed(1)} h=${h.toFixed(1)} px=${pxn.toFixed(1)} py=${pyn.toFixed(1)}`);
                        onSizeChange({ width: w, height: h });
                        if (onPositionChange) onPositionChange({ x: pxn, y: pyn });
                    }
                });
            } catch (e) {
                console.warn('[Garden] measure failed', e);
            }
        }, 300);

        return () => clearTimeout(t);
    }, []);

    return (
        <View
            style={styles.container}
            onLayout={handleLayout}
            ref={containerRef}
        >
            <Image
                source={source}
                style={styles.garden}
                contentFit="contain"
                onLayout={(e) => {
                    const { width, height, x, y } = e.nativeEvent.layout;
                    // Image layout is relative to the container; compute absolute position via measure
                    try {
                        const node = findNodeHandle(containerRef.current);
                        if (node) {
                            UIManager.measure(node, (fx, fy, cw, ch, px, py) => {
                                const imgPx = px + x;
                                const imgPy = py + y;
                                console.log(`[Garden] image onLayout w=${width} h=${height} imgPx=${imgPx.toFixed(1)} imgPy=${imgPy.toFixed(1)}`);
                                onSizeChange({ width, height });
                                if (onPositionChange) onPositionChange({ x: imgPx, y: imgPy });
                            });
                        } else {
                            onSizeChange({ width, height });
                            if (onPositionChange) onPositionChange({ x, y });
                        }
                    } catch (err) {
                        console.warn('[Garden] image onLayout measure failed', err);
                        onSizeChange({ width, height });
                        if (onPositionChange) onPositionChange({ x, y });
                    }
                }}
            />

            {children}

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: "100%",
        position: "relative",
    },

    garden: {
        width: "100%",
        height: "100%",
    },
});