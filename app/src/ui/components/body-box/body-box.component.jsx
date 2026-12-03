import { Text, View } from "react-native";
import { styles } from "./body-box.style";


export function BodyBox({title, style, children}) {

    return (
        <View style={[styles.bodyBox, style]}>
            <View style={styles.header}>
                <Text style={styles.title} selectable>{title}</Text>
            </View>
            {children}
        </View>
    )

}