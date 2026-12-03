import { Text, View } from "react-native";
import { ImageComponent } from "../image/image.component";
import { styles } from "./panel-card.style";

export function PanelCard({ title, value, icon }) {

    return (
        <View style={styles.panelCard}>
            <View style={[styles.panelImg]}>
                <ImageComponent data={icon} style={{width: "90%", height: "90%"}}/>
            </View>
            <View style={styles.panelDetails}>
                <Text style={styles.panelName} selectable>{title}</Text>
                <Text style={styles.panelValue} selectable>{value}</Text>
            </View>
        </View>
    )

}