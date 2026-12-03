import { Text, TouchableOpacity, View } from "react-native";
import { ImageComponent } from "../image/image.component";
import { COLORS, ICONS } from "../../../constants";
import { styles } from "./class-card.style";
import { router } from "expo-router"

export function ClassCard({ classObj }) {

    return (
        <TouchableOpacity style={styles.classCard} onPress={()=>{router.push(`classes/${classObj.id}`)}}>
            <View style={[styles.classImg, classObj.color && {backgroundColor: COLORS[classObj.color]}]}>
                <ImageComponent data={ICONS.CLASS} style={{width: "90%", height: "90%"}}/>
            </View>
            <Text style={styles.className} adjustsFontSizeToFit>{classObj.name}</Text>
        </TouchableOpacity>
    )

}