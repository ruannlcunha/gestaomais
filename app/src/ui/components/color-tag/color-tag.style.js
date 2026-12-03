import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants";

export const styles = StyleSheet.create({
    colorTag: {
        width: 'auto',
        height: 'auto',
        borderWidth: 2,
        borderColor: COLORS.PURE_BLACK,
        borderRadius: 5,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 2,
        backgroundColor: COLORS.BLUE,
    },
    colorTagText: {
        color: COLORS.WHITE,
        fontSize: 14,
        fontWeight: 700
    },
    colorTagIcon: {
        height: 14,
        width: 14,
    },
})