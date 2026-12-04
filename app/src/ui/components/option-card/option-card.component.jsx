import { Text, TouchableOpacity, View } from "react-native";
import { ImageComponent } from "../image/image.component";
import { styles } from "./option-card.style";
import { COLORS, ROLES } from "../../../constants";

export function OptionCard({ option, role }) {
    const isAdm = role === ROLES.ADM

    return (
        <TouchableOpacity style={styles.optionCard} onPress={option.onPress}>
            <View style={[styles.optionImg, isAdm && { backgroundColor: COLORS.SECONDARY_ADM }, option.color && { backgroundColor: option.color }]}>
                <ImageComponent data={option.icon} style={{width: "90%", height: "90%"}}/>
            </View>
            <Text style={styles.optionName} adjustsFontSizeToFit>{option.text}</Text>
        </TouchableOpacity>
    )

}