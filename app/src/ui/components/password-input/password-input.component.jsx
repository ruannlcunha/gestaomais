import { TextInput, TouchableOpacity, View } from "react-native"
import { ImageComponent } from "../image/image.component"
import { ICONS } from "../../../constants"
import { useState } from "react"

export function PasswordInput({ value, onChangeText, placeholder = "Digite sua senha." }) {
    const [showPassword, setShowPassword] = useState(false)

    return (
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <TextInput
                style={{ fontSize: 18, flex: 1, paddingRight: 8 }}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                autoComplete={"password"}
                secureTextEntry={!showPassword}
            />
            <TouchableOpacity
                onPress={() => setShowPassword((prev) => !prev)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
                <ImageComponent
                    data={showPassword ? ICONS.SHOW : ICONS.HIDE}
                    style={[{ width: 32, height: 32, marginHorizontal: 10, opacity: showPassword ? 0.75 : 0.5}]}
                />
            </TouchableOpacity>
        </View>
    )
}