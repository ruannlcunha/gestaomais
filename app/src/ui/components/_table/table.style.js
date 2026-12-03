import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants";

export const styles = StyleSheet.create({
    tableComponent: {},
    tableRow: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    tableText: {
        borderWidth: 2,
        borderColor: COLORS.PURE_BLACK,
        color: COLORS.WHITE,
        paddingHorizontal: 10,
    },
    tableContent: {
        borderWidth: 2,
        borderColor: COLORS.PURE_BLACK,
    },
})