import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants";

export const styles = StyleSheet.create({
    optionCard: {
        width: '90%',
        height: 75,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: COLORS.GREY_TRANSPARENT,
        marginBottom: 10,
        backgroundColor: COLORS.WHITE_BACKGROUND,
    },
    optionImg: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 60,
        width: 60,
        backgroundColor: COLORS.SECONDARY_USR,
        borderRadius: 5,
    },
    optionName: {
        marginLeft: 10,
        fontSize: 20,
        color: COLORS.BLACK
    }
})