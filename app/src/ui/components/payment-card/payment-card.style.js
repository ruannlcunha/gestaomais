import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants";

export const styles = StyleSheet.create({
    paymentCard: {
        width: '90%',
        height: 75,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        borderBottomWidth: 1,
        borderBottomColor: COLORS.GREY_TRANSPARENT,
        marginBottom: 10,
        backgroundColor: COLORS.WHITE_BACKGROUND,
    },
    paymentImg: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 60,
        width: 60,
        backgroundColor: COLORS.GREY_BACKGROUND,
        borderRadius: 5,
    },
    paymentDetails: {
        height: '90%',
        width: '75%',
    },
    paymentName: {
        fontSize: 20,
        color: COLORS.BLACK,
        height: '32%',
        fontWeight: 700,
    },
    paymentDateSection: {
        width: "100%",
        height: "32%",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    paymentValue: {
        fontSize: 20,
        color: COLORS.BLACK,
        height: '32%',
        fontWeight: 700,
    },
})