import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants";

export const styles = StyleSheet.create({
    screen: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    body: {
        width: '100%',
        height: '80%',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.WHITE_BACKGROUND
    },
    dataTableText: {
        color: COLORS.BLACK,
        width: '100%',
        fontSize: 20,
    },
    dataTableSubText: {
        color: COLORS.BLACK,
        fontSize: 16,
    },
    dataTableTitle: {
        backgroundColor: COLORS.PRIMARY_USR,
        borderColor: COLORS.DARK_PRIMARY_USR,
        color: COLORS.WHITE,
        fontWeight: 700,
    },
    headerDetails: {
        width: '90%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        marginBottom: 5,
    },
    paymentImg: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 75,
        width: 75,
        backgroundColor: COLORS.GREY_BACKGROUND,
        borderRadius: 5,
    },
    paymentDescription: {
        color: COLORS.BLACK,
        paddingHorizontal: 5,
        fontSize: 18,
    },
})