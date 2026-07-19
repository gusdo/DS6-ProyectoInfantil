import React, { useState, useEffect, useRef } from "react";

import {
    Animated,
    View,
    StyleSheet,
    Text,
    TouchableOpacity,
    Pressable,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Garden from "../components/Garden";
import GameObject from "../components/GameObject";
import MagnifyingGlass, { LENS_SIZE } from "../components/MagnifyingGlass";
import { playSound } from "../components/soundManager";

import level1 from "../data/contar/level1";
import { ensureAudioMode, preloadAllSounds } from "../components/soundManager";

function isNear(x1, y1, x2, y2, distance) {
    const dx = x1 - x2;
    const dy = y1 - y2;
    return Math.sqrt(dx * dx + dy * dy) < distance;
}

function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
}

function generateRandomObjects(objects) {
    const count = Math.min(
        objects.length,
        Math.max(4, Math.floor(Math.random() * objects.length) + 1)
    );

    const selected = [...objects].sort(() => Math.random() - 0.5).slice(0, count);
    const placed = [];
    const minDistance = 0.22;

    return selected.map((item) => {
        let x;
        let y;
        let tries = 0;

        do {
            x = randomInRange(0.12, 0.88);
            y = randomInRange(0.16, 0.78);
            tries += 1;
        } while (
            placed.some((pos) => isNear(x, y, pos.x, pos.y, minDistance)) &&
            tries < 80
        );

        placed.push({ x, y });
        const size = Math.max(70, 80 - Math.floor(Math.random() * 15));

        return {
            ...item,
            x,
            y,
            size,
            found: false,
        };
    });
}

function generateOptions(correct) {
    const values = new Set();
    values.add(correct);

    while (values.size < 4) {
        const random = correct + Math.floor(Math.random() * 5 - 2);
        if (random > 0) values.add(random);
    }

    return Array.from(values).sort(() => Math.random() - 0.5);
}

export default function Animales({ navigation }) {
    const [gardenSize, setGardenSize] = useState({ width: 0, height: 0 });
    const [gardenPosition, setGardenPosition] = useState({ x: 0, y: 0 });
    const [objects, setObjects] = useState([]);
    const [totalAnimals, setTotalAnimals] = useState(0);
    const [lensPosition, setLensPosition] = useState({ x: 0, y: 0 });
    const [options, setOptions] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [showAnswerPanel, setShowAnswerPanel] = useState(false);
    const [isCorrect, setIsCorrect] = useState(null);
    const [points, setPoints] = useState(0);
    const [hintText, setHintText] = useState("Busca con la lupa y luego toca Contar");
    const backScale = useRef(new Animated.Value(1)).current;

    const GLASS_RADIUS = LENS_SIZE / 2 - 30; // Hit area only inside the mirror glass
    const DEBUG_LENS_Y_OFFSET = 125;
    const DEBUG_LENS_X_OFFSET = -10; // move visual marker left
    const DEBUG_RADIUS_SCALE = 0.75; // visual scale for debug circle and detection radius
    const DEBUG_GLASS_RADIUS = GLASS_RADIUS * DEBUG_RADIUS_SCALE;
    const currentOverlapRef = useRef(null);

    useEffect(() => {
        const generated = generateRandomObjects(level1.objects);
        setObjects(generated);
        setTotalAnimals(generated.length);
        setOptions(generateOptions(generated.length));
        ensureAudioMode().catch(() => {});
        preloadAllSounds().catch(() => {});
    }, []);

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(backScale, {
                    toValue: 1.05,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(backScale, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, [backScale]);

    function checkAnimals(x, y) {
        if (gardenSize.width === 0 || gardenSize.height === 0) {
            return;
        }

        const debugLensX = x + DEBUG_LENS_X_OFFSET;
        const debugLensY = y + DEBUG_LENS_Y_OFFSET;
        const lensX = debugLensX - gardenPosition.x;
        const lensY = debugLensY - gardenPosition.y;
        const lensInside =
            lensX >= 0 &&
            lensX <= gardenSize.width &&
            lensY >= 0 &&
            lensY <= gardenSize.height;

        let nearestIndex = -1;
        let nearestDistance = Infinity;

        objects.forEach((item, index) => {
            const objectX = item.x * gardenSize.width;
            const objectY = item.y * gardenSize.height;
            const distance = Math.hypot(lensX - objectX, lensY - objectY);

            if (distance <= DEBUG_GLASS_RADIUS && distance < nearestDistance) {
                nearestDistance = distance;
                nearestIndex = index;
            }
        });

        if (nearestIndex === -1 || !lensInside) {
            currentOverlapRef.current = null;
            return;
        }

        const foundItem = objects[nearestIndex];
        const isSameOverlap = currentOverlapRef.current === foundItem.id;

        if (isSameOverlap) {
            return;
        }

        currentOverlapRef.current = foundItem.id;
        playSound(foundItem.type);
        setPoints((prevPoints) => prevPoints + 2);
        setHintText("¡Bien! Encontraste un animal.");
    }

    useEffect(() => {
        if (gardenSize.width === 0 || gardenSize.height === 0 || objects.length === 0) return;
        checkAnimals(lensPosition.x, lensPosition.y);
    }, [lensPosition, gardenPosition, gardenSize, objects.length]);

async function checkAnswer(value) {
    const correct = value === totalAnimals;
    setIsCorrect(correct);

    if (correct) {
        await playSound("win"); // 🔊 Reproducir sonido de victoria
        setPoints((prevPoints) => prevPoints + 10);
        setHintText("¡Muy bien! Respuesta correcta.");
    } else {
        setHintText("No, sigue buscando con la lupa.");
    }

    setShowResult(true);
}

    function resetGame() {
        const generated = generateRandomObjects(level1.objects);
        setObjects(generated);
        setTotalAnimals(generated.length);
        setOptions(generateOptions(generated.length));
        setShowResult(false);
        setShowAnswerPanel(false);
        setIsCorrect(null);
        setHintText("Arrastra la lupa para buscar animales");
        currentOverlapRef.current = null;
    }

    return (
        <View style={styles.container}>
            <Animated.View style={[styles.backWrapper, { transform: [{ scale: backScale }] }]}> 
                <Pressable
                    style={styles.backButton}
                    onPress={() => navigation.navigate("Seleccion")}
                >
                    <Ionicons name="arrow-back" size={20} color="black" />
                    <Text style={styles.backText}>Volver</Text>
                </Pressable>
            </Animated.View>
            <View style={styles.header}>
                <View style={styles.headerInfo}>
                    <Text style={styles.title}>Cuenta animales</Text>
                    <Text style={styles.subtitle}>{hintText}</Text>
                </View>
                <View style={styles.scoreCard}>
                    <Text style={styles.scoreLabel}>Puntos</Text>
                    <Text style={styles.scoreValue}>{points}</Text>
                </View>
            </View>

            {/* Debug overlay: show lens and object centers */}
            <View pointerEvents="none" style={StyleSheet.absoluteFill}>
                {/* draw glass radius (visual only, scaled) */}
                <View
                    style={{
                        position: "absolute",
                        left: lensPosition.x + DEBUG_LENS_X_OFFSET - GLASS_RADIUS * DEBUG_RADIUS_SCALE,
                        top: lensPosition.y + DEBUG_LENS_Y_OFFSET - GLASS_RADIUS * DEBUG_RADIUS_SCALE,
                        width: GLASS_RADIUS * 2 * DEBUG_RADIUS_SCALE,
                        height: GLASS_RADIUS * 2 * DEBUG_RADIUS_SCALE,
                        borderRadius: GLASS_RADIUS * DEBUG_RADIUS_SCALE,
                        borderWidth: 2,
                        borderColor: "rgba(255,0,0,0.35)",
                        backgroundColor: "rgba(255,0,0,0.05)",
                    }}
                />

                {/* lens marker (moved left and larger) */}
                <View
                    style={{
                        position: "absolute",
                        left: lensPosition.x + DEBUG_LENS_X_OFFSET - 17,
                        top: lensPosition.y + DEBUG_LENS_Y_OFFSET - 17,
                        width: 34,
                        height: 34,
                        borderRadius: 17,
                        backgroundColor: "rgba(255,0,0,0.95)",
                        borderWidth: 3,
                        borderColor: "white",
                        zIndex: 9999,
                    }}
                />

                {gardenSize.width > 0 &&
                    objects.map((item) => {
                        const centerX = item.x * gardenSize.width;
                        const centerY = item.y * gardenSize.height;
                        const screenX = gardenPosition.x + centerX - 8;
                        const screenY = gardenPosition.y + centerY - 8;

                        return (
                            <View key={`dbg-${item.id}`}>
                                <View
                                    style={{
                                        position: "absolute",
                                        left: screenX,
                                        top: screenY,
                                        width: 16,
                                        height: 16,
                                        borderRadius: 8,
                                        backgroundColor: "rgba(0,255,0,0.9)",
                                        borderWidth: 2,
                                        borderColor: "white",
                                    }}
                                />
                                <View
                                    style={{
                                        position: "absolute",
                                        left: screenX + 18,
                                        top: screenY - 4,
                                    }}
                                >
                                    <Text style={{ color: "white", fontSize: 12 }}>{item.type}</Text>
                                </View>
                            </View>
                        );
                    })}

                {gardenSize.width === 0 && (
                    <View style={{ position: "absolute", left: 20, top: 80 }}>
                        <Text style={{ color: "white", fontWeight: "700" }}>Garden size unknown (debug)</Text>
                    </View>
                )}
            </View>
            {!showAnswerPanel && (
                <Pressable
                    style={styles.showPanelButton}
                    onPress={() => setShowAnswerPanel(true)}
                >
                    <Text style={styles.showPanelText}>Contar</Text>
                </Pressable>
            )}

            <View style={styles.gameArea}>
                <Garden
                    source={level1.background}
                    onSizeChange={setGardenSize}
                    onPositionChange={setGardenPosition}
                >
                    {!showAnswerPanel &&
                        gardenSize.width > 0 &&
                        objects.map((item) => {
                            const centerX = item.x * gardenSize.width;
                            const centerY = item.y * gardenSize.height;
                            const lensX = lensPosition.x + DEBUG_LENS_X_OFFSET - gardenPosition.x;
                            const lensY = lensPosition.y + DEBUG_LENS_Y_OFFSET - gardenPosition.y;
                            const visible = isNear(
                                lensX,
                                lensY,
                                centerX,
                                centerY,
                                DEBUG_GLASS_RADIUS
                            );

                            return (
                                    (() => {
                                        const lensInside =
                                            lensX >= 0 &&
                                            lensX <= gardenSize.width &&
                                            lensY >= 0 &&
                                            lensY <= gardenSize.height;

                                        const distancePx = Math.hypot(lensX - centerX, lensY - centerY);
                                        const finalVisible = lensInside && distancePx < DEBUG_GLASS_RADIUS;

                                        return (
                                            <GameObject
                                                key={item.id}
                                                type={item.type}
                                                centerX={centerX}
                                                centerY={centerY}
                                                found={item.found}
                                                visible={finalVisible}
                                                size={item.size}
                                            />
                                        );
                                    })()
                            );
                        })}
                </Garden>
                {!showAnswerPanel && (
                    <MagnifyingGlass
                        gardenSource={level1.background}
                        onMove={(x, y) => {
                            setLensPosition({ x, y });
                        }}
                    />
                )}
            </View>

            {showAnswerPanel && (
                <View style={styles.optionsPanel}>
                    <Text style={styles.questionText}>¿Cuántos hay?</Text>
                    <View style={styles.optionsContainer}>
                        {options.map((number) => (
                            <TouchableOpacity
                                key={number}
                                style={styles.optionButton}
                                onPress={() => checkAnswer(number)}
                            >
                                <Text style={styles.optionText}>{number}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                    <TouchableOpacity
                        style={styles.continueButton}
                        onPress={() => setShowAnswerPanel(false)}
                    >
                        <Text style={styles.continueButtonText}>Volver a buscar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
                        <Text style={styles.resetButtonText}>Reiniciar juego</Text>
                    </TouchableOpacity>
                </View>
            )}

            {showResult && (
                <View style={styles.modal}>
                    <Text style={styles.modalText}>
                        {isCorrect ? "🎉 ¡Correcto!" : "❌ Intenta otra vez"}
                    </Text>
                    <TouchableOpacity
                        style={styles.modalButton}
                        onPress={() => setShowResult(false)}
                    >
                        <Text style={styles.modalButtonText}>Continuar</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8FAFC",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 18,
        backgroundColor: "#E0F2FE",
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 6,
    },
    headerInfo: {
        flex: 1,
        paddingRight: 12,
    },
    title: {
        fontSize: 28,
        fontWeight: "900",
        color: "#0F172A",
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 15,
        color: "#334155",
        marginBottom: 4,
    },
    headerTip: {
        fontSize: 13,
        color: "#475569",
        marginTop: 6,
    },
    backWrapper: {
        position: "absolute",
        top: 6,
        left: 14,
        zIndex: 10000,
    },
    backButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "rgba(255,255,255,0.98)",
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 22,
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowRadius: 8,
        elevation: 6,
    },
    backText: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
        marginLeft: 8,
    },
    showPanelButton: {
        position: "absolute",
        right: 20,
        bottom: 28,
        backgroundColor: "#2563EB",
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 26,
        elevation: 8,
        zIndex: 999,
        shadowColor: "#000",
        shadowOpacity: 0.18,
        shadowRadius: 10,
    },
    showPanelText: {
        color: "white",
        fontSize: 15,
        fontWeight: "700",
    },
    continueButton: {
        marginTop: 14,
        backgroundColor: "#10B981",
        paddingVertical: 14,
        borderRadius: 20,
        alignItems: "center",
    },
    continueButtonText: {
        color: "white",
        fontWeight: "700",
        fontSize: 16,
    },
    scoreCard: {
        backgroundColor: "#2563EB",
        paddingVertical: 14,
        paddingHorizontal: 18,
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
    },
    scoreLabel: {
        color: "#E0F2FE",
        fontSize: 12,
        textTransform: "uppercase",
        letterSpacing: 1,
        marginBottom: 4,
    },
    scoreValue: {
        color: "white",
        fontSize: 26,
        fontWeight: "900",
    },
    gameArea: {
        flex: 1,
        marginHorizontal: 16,
        marginTop: 10,
        borderRadius: 28,
        overflow: "hidden",
        backgroundColor: "#F8FAFC",
        elevation: 2,
    },
    optionsPanel: {
        padding: 16,
        backgroundColor: "rgba(255,255,255,0.95)",
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowRadius: 20,
        elevation: 10,
    },
    questionText: {
        fontSize: 22,
        fontWeight: "700",
        color: "#0F172A",
        textAlign: "center",
        marginBottom: 12,
    },
    optionsContainer: {
        width: "100%",
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 10,
    },
    optionButton: {
        width: "40%",
        minWidth: 120,
        margin: 8,
        padding: 18,
        backgroundColor: "#F97316",
        borderRadius: 20,
        alignItems: "center",
        elevation: 5,
    },
    optionText: {
        fontSize: 25,
        fontWeight: "800",
        color: "white",
    },
    resetButton: {
        marginTop: 16,
        alignSelf: "center",
        backgroundColor: "#2563EB",
        paddingHorizontal: 26,
        paddingVertical: 14,
        borderRadius: 20,
        elevation: 3,
    },
    resetButtonText: {
        color: "white",
        fontWeight: "700",
        fontSize: 16,
    },
    modal: {
        position: "absolute",
        top: "35%",
        left: "10%",
        right: "10%",
        backgroundColor: "white",
        padding: 30,
        borderRadius: 25,
        alignItems: "center",
        elevation: 10,
    },
    modalText: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
    },
    modalButton: {
        backgroundColor: "#2563EB",
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 15,
    },
    modalButtonText: {
        color: "white",
        fontWeight: "bold",
    },
});
