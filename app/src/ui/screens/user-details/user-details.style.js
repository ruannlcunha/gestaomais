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
    paymentCategoryList: {
        width: '90%',
        borderRadius: 10,
        backgroundColor: COLORS.GREY_BACKGROUND,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        padding: 5,
    },
    paymentCategory: {
        width: '45%',
        borderRadius: 5,
    },
})