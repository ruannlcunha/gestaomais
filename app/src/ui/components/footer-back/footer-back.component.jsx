import { View } from "react-native";
import { styles } from "./footer-back.style";
import { router } from "expo-router"
import { ButtonPrimary } from "../";

export function FooterBack() {

    return (
        <View style={styles.footer}>
            <ButtonPrimary onPress={()=>{router.back()}} style={{width: "75%"}}>VOLTAR</ButtonPrimary>
        </View>
    )

}