import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants";

export const styles = StyleSheet.create({
    footer: {
        flexDirection: 'row',
        width: '100%',
        height: '10%',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        backgroundColor: COLORS.WHITE_BACKGROUND
    },
    footerButton: {
        height: '100%',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.WHITE,
        margin: 0,
        borderTopColor: COLORS.WHITE,
        borderTopWidth: 3
    },
})