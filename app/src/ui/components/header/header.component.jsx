import { Text, View } from "react-native";
import { COLORS, ICONS, ROLES } from "../../../constants";
import { styles } from "./header.style";
import { ImageComponent } from "../image/image.component";

export function Header({role}) {
    const isAdm = role === ROLES.ADM

    return (
        <>
        <View style={[styles.header, {backgroundColor: isAdm ? COLORS.DARK_PRIMARY_ADM : COLORS.DARK_PRIMARY_USR}]}>
            <ImageComponent data={ICONS.LOGO} style={{ height: 50, width: 50, marginLeft: 20 }} />
            <View style={{ flexDirection: 'row', marginLeft: -10 }}>
                <Text style={styles.headerText}>Gestão</Text>
                <Text style={[styles.headerText, { color: COLORS.SECONDARY_USR }]}>Mais</Text>
            </View>
            {isAdm ? <Text style={[styles.headerText, { fontSize: 24, marginRight: 20, marginLeft: -25 }]}>ADM</Text> : <View style={{ width: '10%' }} />}
        </View>
        </>
    )

}