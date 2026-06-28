import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text, TouchableOpacity } from "react-native";

import Garden from "../components/Garden";
import GameObject from "../components/GameObject";
import MagnifyingGlass from "../components/MagnifyingGlass";

import { isNear } from "../utils/gameUtils";
import level1 from "../data/contar/level1";

export default function JuegoContar() {

    // ============================
    // ESTADOS
    // ============================

    const [gardenSize, setGardenSize] = useState({ width: 0, height: 0 });

    const [gardenPosition, setGardenPosition] = useState({ x: 0, y: 0 });

    const [objects, setObjects] = useState(level1.objects);

    const [lensPosition, setLensPosition] = useState({ x: 0, y: 0 });

    const [options, setOptions] = useState([]);

    const [showResult, setShowResult] = useState(false);

    const [isCorrect, setIsCorrect] = useState(null);

    // 🔥 conteo FIJO (no cambia aunque encuentres insectos)
    const [totalAnimals] = useState(level1.objects.length);

    // ============================
    // GENERAR OPCIONES
    // ============================

    function generateOptions(correct) {

        const opts = new Set();
        opts.add(correct);

        while (opts.size < 4) {
            const random = correct + Math.floor(Math.random() * 5 - 2);
            if (random > 0) opts.add(random);
        }

        return Array.from(opts).sort(() => Math.random() - 0.5);
    }

    // ============================
    // INICIALIZAR OPCIONES
    // ============================

    useEffect(() => {
        setOptions(generateOptions(totalAnimals));
    }, []);

    // ============================
    // DETECTAR INSECTOS
    // ============================

    function checkInsects(lensX, lensY) {

        if (gardenSize.width === 0 || gardenSize.height === 0) return;

        const adjustedX = lensX - gardenPosition.x;
        const adjustedY = lensY - gardenPosition.y;

        setObjects((prev) => {

            let changed = false;

            const updated = prev.map((item) => {

                if (item.found) return item;

                const objectX = item.x * gardenSize.width;
                const objectY = item.y * gardenSize.height;

                if (isNear(adjustedX, adjustedY, objectX, objectY, 70)) {
                    changed = true;
                    return { ...item, found: true };
                }

                return item;
            });

            return changed ? updated : prev;
        });
    }

    // ============================
    // RESPUESTA DEL JUGADOR
    // ============================

    function checkAnswer(selected) {

        setIsCorrect(selected === totalAnimals);
        setShowResult(true);
    }

    // ============================
    // RENDER
    // ============================

    return (

        <View style={styles.container}>

            {/* 🌿 JARDÍN */}
            <Garden
                source={level1.background}
                onSizeChange={setGardenSize}
                onPositionChange={setGardenPosition}
            >

                {gardenSize.width > 0 &&
                    objects.map((item) => {

                        const centerX = item.x * gardenSize.width;
                        const centerY = item.y * gardenSize.height;

                        const lensX = lensPosition.x - gardenPosition.x;
                        const lensY = lensPosition.y - gardenPosition.y;

                        const visible = isNear(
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
                    })}
            </Garden>

            {/* 🔍 LUPA */}
            <MagnifyingGlass
                gardenSource={level1.background}
                onMove={(x, y) => {
                    setLensPosition({ x, y });
                    checkInsects(x, y);
                }}
            />

            {/* 🎯 OPCIONES 2x2 */}
            <View style={styles.optionsContainer}>
                {options.map((opt, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.optionButton}
                        onPress={() => checkAnswer(opt)}
                    >
                        <Text style={styles.optionText}>{opt}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* 🎉 RESULTADO */}
            {showResult && (
                <View style={styles.modal}>
                    <Text style={styles.modalText}>
                        {isCorrect ? "🎉 ¡Correcto!" : "❌ Intenta otra vez"}
                    </Text>

                    <TouchableOpacity
                        style={styles.modalButton}
                        onPress={() => setShowResult(false)}
                    >
                        <Text style={{ color: "white" }}>
                            Continuar
                        </Text>
                    </TouchableOpacity>
                </View>
            )}

        </View>
    );
}const styles = StyleSheet.create({

    container: {
        flex: 1,
    },

    optionsContainer: {
        position: "absolute",
        bottom: 30,
        width: "100%",
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
    },

    optionButton: {
        width: "40%",
        margin: 10,
        padding: 18,
        backgroundColor: "#4CAF50",
        borderRadius: 12,
        alignItems: "center",
    },

    optionText: {
        fontSize: 22,
        color: "white",
        fontWeight: "bold",
    },

    modal: {
        position: "absolute",
        top: "35%",
        left: "10%",
        right: "10%",
        backgroundColor: "white",
        padding: 30,
        borderRadius: 20,
        alignItems: "center",
        zIndex: 9999,
    },

    modalText: {
        fontSize: 22,
        marginBottom: 20,
        fontWeight: "bold",
    },

    modalButton: {
        backgroundColor: "#2196F3",
        padding: 12,
        borderRadius: 10,
    },
});