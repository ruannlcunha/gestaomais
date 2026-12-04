import { TextInput } from "react-native"

export function DayInput({ value, onChange, placeholder = "Dia (1 a 31)" }) {
    function handleTextChange(text) {
        const onlyDigits = text.replace(/\D/g, "")
        if (onlyDigits === "") {
            onChange("")
            return
        }

        let num = parseInt(onlyDigits, 10)
        if (num > 31) num = 31
        onChange(num)
    }

    return (
        <TextInput
            style={{ fontSize: 18 }}
            value={value === "" || value === undefined || value === null ? "" : String(value)}
            onChangeText={handleTextChange}
            placeholder={placeholder}
            keyboardType="number-pad"
            maxLength={2}
        />
    )
}