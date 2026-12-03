import { View } from "react-native";
import { styles } from "./container-screen.style"
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function ContainerScreen({ children, style = [] }) {
    const insets = useSafeAreaInsets();
    return <View style={[
        styles.container,
        {
            paddingTop: insets.top,
            paddingBottom: insets.bottom
        },
        ...style,
    ]}>
        {children}
    </View>
};