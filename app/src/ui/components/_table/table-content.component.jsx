
import { View } from "react-native"
import { styles } from "./table.style"

export function TableContent({style, children, ...props}) {

    return <View {...props} style={[styles.tableContent, style]}>
        {children}
    </View>

}