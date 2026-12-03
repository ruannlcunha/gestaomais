import { Text, View } from "react-native";
import { ImageComponent } from "../image/image.component";
import { styles } from "./color-tag.style";
import { COLORS } from "../../../constants";

export function ColorTag({children, icon, color, borderColor, fontSize}) {

    return (
        <View style={[
            styles.colorTag, color && {backgroundColor: color},
            color === COLORS.BLACK && {borderColor: COLORS.WHITE},
            borderColor && {borderColor}
            ]}
        >
            <Text style={[styles.colorTagText, fontSize && {fontSize}]}>{children}</Text>
            {icon?<ImageComponent data={icon} style={[styles.colorTagIcon, fontSize && {height: fontSize, width: fontSize}]}/>:null}
        </View>
    )

}