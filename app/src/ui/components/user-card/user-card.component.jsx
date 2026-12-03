import { Text, TouchableOpacity, View } from "react-native";
import { ImageComponent } from "../image/image.component";
import { ICONS } from "../../../constants";
import { styles } from "./user-card.style";
import { router } from "expo-router"

export function UserCard({ userObj }) {

    return (
        <TouchableOpacity style={styles.userCard} onPress={()=>{router.push(`users/${userObj.id}`)}}>
            <View style={[styles.userImg]}>
                <ImageComponent data={ICONS.USER_WHITE} style={{width: "90%", height: "90%"}}/>
            </View>
            <Text style={styles.userName} adjustsFontSizeToFit>{userObj.name}</Text>
        </TouchableOpacity>
    )

}