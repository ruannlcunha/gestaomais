import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { ImageComponent } from "../image/image.component";
import { ICONS } from "../../../constants";
import { styles } from "./user-card.style";
import { router } from "expo-router";
import { DeleteRegistrationModal } from "../";

export function UserCard({
    userObj,
    canUnregister = false,
    classId,
    onUnregisterSuccess,
    onPress,
}) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    function handleCardPress() {
        if (onPress) {
            onPress(userObj);
            return;
        }
        router.push(`users/${userObj.id}`);
    }

    return (
        <>
            <View style={styles.userCard}>
                <TouchableOpacity
                    style={styles.userInfoArea}
                    onPress={handleCardPress}
                >
                    <View style={[styles.userImg]}>
                        <ImageComponent data={ICONS.USER_WHITE} style={{ width: "90%", height: "90%" }} />
                    </View>
                    <Text style={styles.userName} numberOfLines={1} adjustsFontSizeToFit>
                        {userObj.name}
                    </Text>
                </TouchableOpacity>

                {canUnregister && (
                    <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={() => setIsModalOpen(true)}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                        <ImageComponent data={ICONS.DELETE} style={{ width: 26, height: 26 }} />
                    </TouchableOpacity>
                )}
            </View>

            <DeleteRegistrationModal
                visible={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                userId={userObj.id}
                classId={classId}
                userName={userObj.name}
                onSuccess={onUnregisterSuccess}
            />
        </>
    );
}