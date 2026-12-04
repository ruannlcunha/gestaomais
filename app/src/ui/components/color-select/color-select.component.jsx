import { useState } from "react"
import { Modal, Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { COLORS } from "../../../constants"

const COLOR_KEYS = Object.keys(COLORS)

export function ColorSelect({ value, onChange }) {
    const [open, setOpen] = useState(false)

    // Agora `value` representa o nome da key (ex: "BLUE")
    const selectedKey = COLOR_KEYS.includes(value) ? value : COLOR_KEYS[0]
    const currentColorHex = COLORS[selectedKey]

    return (
        <>
            <TouchableOpacity
                onPress={() => setOpen(true)}
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingVertical: 6,
                }}
            >
                <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                    <View
                        style={{
                            width: 22,
                            height: 22,
                            borderRadius: 11,
                            backgroundColor: currentColorHex,
                            borderWidth: 1,
                            borderColor: "#333",
                        }}
                    />
                    <Text style={{ fontSize: 16, fontWeight: "600" }}>{selectedKey}</Text>
                </View>
                <Text style={{ fontSize: 14, opacity: 0.7 }}>▼</Text>
            </TouchableOpacity>

            <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
                <Pressable
                    onPress={() => setOpen(false)}
                    style={{
                        flex: 1,
                        backgroundColor: "rgba(0,0,0,0.5)",
                        justifyContent: "center",
                        padding: 20,
                    }}
                >
                    <Pressable
                        onPress={(e) => e.stopPropagation()}
                        style={{
                            backgroundColor: COLORS.WHITE || "#FFF",
                            borderRadius: 12,
                            maxHeight: "70%",
                            padding: 16,
                        }}
                    >
                        <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 12 }}>
                            Escolha uma cor
                        </Text>

                        <ScrollView>
                            {COLOR_KEYS.map((key) => {
                                const hex = COLORS[key]
                                const isSelected = key === selectedKey

                                return (
                                    <TouchableOpacity
                                        key={key}
                                        onPress={() => {
                                            onChange(key)
                                            setOpen(false)
                                        }}
                                        style={{
                                            flexDirection: "row",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            paddingVertical: 10,
                                            paddingHorizontal: 8,
                                            borderRadius: 8,
                                            backgroundColor: isSelected ? "rgba(0,0,0,0.08)" : "transparent",
                                            marginBottom: 4,
                                        }}
                                    >
                                        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                                            <View
                                                style={{
                                                    width: 22,
                                                    height: 22,
                                                    borderRadius: 11,
                                                    backgroundColor: hex,
                                                    borderWidth: 1,
                                                    borderColor: "#333",
                                                }}
                                            />
                                            <Text style={{ fontSize: 16 }}>{key}</Text>
                                        </View>
                                        {isSelected && <Text style={{ fontWeight: "700" }}>✓</Text>}
                                    </TouchableOpacity>
                                )
                            })}
                        </ScrollView>
                    </Pressable>
                </Pressable>
            </Modal>
        </>
    )
}