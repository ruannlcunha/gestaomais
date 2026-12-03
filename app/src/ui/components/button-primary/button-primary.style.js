import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants";

export const styles = StyleSheet.create({
  buttonPrimary: {
    backgroundColor: COLORS.PRIMARY_USR,
    margin: 3,
    paddingVertical: 8,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.DARK_PRIMARY_USR,
    borderStyle: 'solid',
    borderRadius: 2,
  },
  buttonText: {
    color: COLORS.WHITE,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
});