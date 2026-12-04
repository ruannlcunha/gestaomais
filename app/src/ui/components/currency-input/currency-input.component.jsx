import { useEffect, useState } from "react"
import { Text, TextInput, View } from "react-native"
import { formatNumberToBRL } from "../../../utils"

export function CurrencyInput({ value, onChange, placeholder = "0,00" }) {
    const [displayText, setDisplayText] = useState(() => formatNumberToBRL(value))

    useEffect(() => {
        setDisplayText(formatNumberToBRL(value))
    }, [value])

    function handleTextChange(text) {
        const digits = text.replace(/\D/g, "")

        if (!digits) {
            setDisplayText("0,00")
            onChange(0)
            return
        }

        const numericValue = Number(digits) / 100
        setDisplayText(formatNumberToBRL(numericValue))
        onChange(numericValue)
    }

    return (
        <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text style={{ fontSize: 18, fontWeight: "700", marginRight: 6 }}>R$</Text>
            <TextInput
                style={{ fontSize: 18, flex: 1 }}
                value={displayText}
                onChangeText={handleTextChange}
                placeholder={placeholder}
                keyboardType="numeric"
            />
        </View>
    )
}