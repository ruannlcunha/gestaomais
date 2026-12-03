import { Text, TouchableOpacity, View } from "react-native";
import { COLORS, ICONS } from "../../../constants";
import { ImageComponent } from "../image/image.component";
import { styles } from "./footer-menu.style";


function FooterButton({icon, text, id, selectedMenuId, setSelectedMenuId}) {

    function handleSelectMenu(id) {
        setSelectedMenuId(id)
    }

    return (
        <TouchableOpacity
            style={[styles.footerButton, id === selectedMenuId && { borderTopColor: COLORS.PRIMARY_USR }]}
            onPress={() => handleSelectMenu(id)}
        >
            <ImageComponent data={icon || ICONS.LOGO} style={{ height: 30, width: 30 }} />
            <Text style={[{ fontSize: 16, fontWeight: 700 }, id === selectedMenuId && { color: COLORS.PRIMARY_USR }]}>{text}</Text>
        </TouchableOpacity>
    )

}

export function FooterMenu({ menusArr, selectedMenuId, setSelectedMenuId }) {

    return (
        <View style={styles.footer}>
            {
                menusArr.map((menu, i)=> {
                    return <FooterButton key={i} icon={menu.icon} text={menu.text} id={menu.id} selectedMenuId={selectedMenuId} setSelectedMenuId={setSelectedMenuId}/>
                })
            }
        </View>
    )

}