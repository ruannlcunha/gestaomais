import { View } from "react-native"
import { styles } from "./table.style"

export function TableComponent({style, children}) {
    
    return <View style={[styles.tableComponent, style]}>
        {children}
    </View>

}