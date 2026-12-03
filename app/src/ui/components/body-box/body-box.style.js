import { StyleSheet } from 'react-native';
import { COLORS } from '../../../constants';

export const styles = StyleSheet.create({
    bodyBox: {
        width: '90%',
        borderWidth: 3,
        borderColor: COLORS.DARK_PRIMARY_USR,
        borderRadius: 2,
        alignItems: 'center',
        paddingVertical: 20,
        backgroundColor: COLORS.WHITE,
    },
    header: {
        width: '90%',
        paddingBottom: 2,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.GREY_TRANSPARENT,
        marginBottom: 10,
    },
    title: {
        fontSize: 20,
        color: COLORS.BLACK,
        fontWeight: 700
    }
})