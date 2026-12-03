import { View } from "react-native"
import { styles } from "./table.style"

export function TableRow({style, children}) {
    return <View style={[styles.tableRow, style]}>
        {children}
    </View>

}
