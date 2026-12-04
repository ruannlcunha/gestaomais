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
    loginTableTitle: {
        backgroundColor: COLORS.PRIMARY_USR,
        borderColor: COLORS.DARK_PRIMARY_USR,
        width: '100%',
        fontSize: 20,
    },
    loginTableForm: {
        borderColor: COLORS.DARK_PRIMARY_USR,
        width: '100%',
    },
})