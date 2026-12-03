import { Text, TouchableOpacity } from "react-native"
import { useSound } from "../../../hook"
import { styles } from "./button-primary.style.js"

export function ButtonPrimary({ children, onPress, style, stylesArray, textStyle, disabled, disabledPress, sound }) {
    const { playSound } = useSound()

    function handlePress() {
        if(!disabled) {
            onPress ? onPress() : ()=>{}
        }
        else {
            disabledPress ? disabledPress() : ()=>{}
        }
    }

    function handlePressIn() {
        if(!disabled) {
            sound ? playSound(sound) () : null
        }
    }

    function getStyles() {
        let newStyles = [{...styles.buttonPrimary, ...style}, disabled && {opacity: 0.25}]
        if(stylesArray?.length) {
            newStyles = [...newStyles, ...stylesArray]
        }
        return newStyles
    }

    return (
        <TouchableOpacity style={getStyles()} onPress={handlePress} onPressIn={handlePressIn}>
            <Text style={{...styles.buttonText, ...textStyle}}>{children}</Text>
        </TouchableOpacity>
    )

}
