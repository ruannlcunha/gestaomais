import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants";

export const styles = StyleSheet.create({
    userCard: {
        width: '90%',
        height: 75,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: COLORS.GREY_TRANSPARENT,
        marginBottom: 10,
        backgroundColor: COLORS.WHITE_BACKGROUND,
    },
    userInfoArea: {
        flex: 1,
        height: '100%',
        flexDirection: 'row',
        alignItems: 'center',
    },
    userImg: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 60,
        width: 60,
        backgroundColor: COLORS.PRIMARY_USR,
        borderRadius: 5,
    },
    userName: {
        flex: 1,
        marginLeft: 10,
        marginRight: 8,
        fontSize: 20,
        color: COLORS.BLACK,
    },
    deleteButton: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 44,
        width: 44,
        marginRight: 5,
        borderRadius: 5,
        borderWidth: 2,
        borderColor: COLORS.BLACK,
        backgroundColor: COLORS.RED,
    },
});