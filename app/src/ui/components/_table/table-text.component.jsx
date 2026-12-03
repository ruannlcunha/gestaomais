import { Text } from "react-native"
import { styles } from "./table.style"

export function TableText({style, bold, size, children, ...props}) {

    return <Text {...props} style={[styles.tableText, bold && {fontWeight: 700}, size && {fontSize: size}, style]} selectable>
        {children}
    </Text>

}