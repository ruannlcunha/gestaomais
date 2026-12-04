import { Modal, Pressable, Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../../../../constants";
import { useDeleteRegistration } from "../../../../hook/api";
import { useToast } from "../../../../hook";

export function DeleteRegistrationModal({
    visible,
    onClose,
    userId,
    classId,
    userName,
    onSuccess,
}) {
    //const { deleteRegistration } = useDeleteRegistration();
    const deleteRegistration = ()=>{}
    const { toastSuccess } = useToast();

    async function handleConfirm() {
        const response = await deleteRegistration( userId, classId);
        onClose?.();

        if (response) {
            toastSuccess("Usuário desmatriculado com sucesso.");
            onSuccess?.();
        }
    }

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <Pressable
                onPress={onClose}
                style={{
                    flex: 1,
                    backgroundColor: "rgba(0,0,0,0.5)",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: 20,
                }}
            >
                <Pressable
                    onPress={(e) => e.stopPropagation()}
                    style={{
                        width: "100%",
                        maxWidth: 360,
                        backgroundColor: COLORS.WHITE || "#FFF",
                        borderRadius: 12,
                        padding: 20,
                    }}
                >
                    <Text
                        style={{
                            fontSize: 18,
                            fontWeight: "600",
                            color: COLORS.BLACK || "#111",
                            textAlign: "center",
                            marginBottom: 20,
                        }}
                    >
                        {`Você confirma a desmatrícula de "${userName}"?`}
                    </Text>

                    <View
                        style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            gap: 12,
                        }}
                    >
                        <TouchableOpacity
                            onPress={onClose}
                            style={{
                                flex: 1,
                                paddingVertical: 12,
                                borderRadius: 8,
                                borderWidth: 1,
                                borderColor: COLORS.DARK_PRIMARY_USR || "#666",
                                alignItems: "center",
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 16,
                                    fontWeight: "600",
                                    color: COLORS.DARK_PRIMARY_USR || "#333",
                                }}
                            >
                                CANCELAR
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={handleConfirm}
                            style={{
                                flex: 1,
                                paddingVertical: 12,
                                borderRadius: 8,
                                backgroundColor: COLORS.SECONDARY_USR || "#C62828",
                                alignItems: "center",
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 16,
                                    fontWeight: "600",
                                    color: COLORS.WHITE || "#FFF",
                                }}
                            >
                                CONFIRMAR
                            </Text>
                        </TouchableOpacity>
                    </View>
                </Pressable>
            </Pressable>
        </Modal>
    );
}