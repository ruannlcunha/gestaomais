import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants";

export const styles = StyleSheet.create({
    panelCard: {
        width: '90%',
        height: 75,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: COLORS.GREY_TRANSPARENT,
        marginBottom: 10,
    },
    panelImg: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 60,
        width: 60,
        backgroundColor: COLORS.PRIMARY_ADM,
        borderRadius: 5,
    },
    panelDetails: {
        height: '90%',
        width: '75%',
    },
    panelName: {
        height: '50%',
        marginLeft: 10,
        fontSize: 18,
        color: COLORS.BLACK,
        fontWeight: 700,
    },
    panelValue: {
        height: '50%',
        marginLeft: 10,
        fontSize: 18,
        color: COLORS.BLACK,
        backgroundColor: COLORS.WHITE_BACKGROUND,
        borderRadius: 5,
        paddingLeft: 10,
    },
})