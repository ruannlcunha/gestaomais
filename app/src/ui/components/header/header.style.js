import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants";

export const styles = StyleSheet.create({
    header: {
        width: '100%',
        height: '10%',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
    },
    headerText: {
        fontSize: 28,
        fontWeight: 700,
        color: COLORS.WHITE,
        textAlign: 'center',
    },
    admTitle: {
        fontSize: 28,
        fontWeight: 700,
        color: COLORS.WHITE,
        textAlign: 'center',
    },
})