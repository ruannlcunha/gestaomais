import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants";

export const styles = StyleSheet.create({
    footer: {
        flexDirection: 'row',
        width: '100%',
        height: '10%',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        borderTopWidth: 1,
        borderTopColor: COLORS.LIGHT_GREY,
        backgroundColor: COLORS.WHITE
    },
})