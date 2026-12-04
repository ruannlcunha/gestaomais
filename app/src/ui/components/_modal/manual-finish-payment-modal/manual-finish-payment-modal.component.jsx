import { useEffect } from "react";
import { Modal, Pressable, Text, TextInput, View } from "react-native";
import { COLORS } from "../../../../constants";
import { BodyBox, ButtonPrimary } from "../../";
import { useForm, useToast } from "../../../../hook";
import { usePayManual } from "../../../../hook/api";

export function ManualFinishPaymentModal({
    visible,
    onClose,
    paymentId,
    paymentObj,
    onSuccess,
}) {
    const { formData, handleChange, setFormData } = useForm({ observation: "" });
    const { toastSuccess, toastWarning } = useToast();
    const { payManual } = usePayManual();

    const targetPaymentId = paymentId ?? paymentObj?.id;

    useEffect(() => {
        if (visible) {
            setFormData({ observation: "" });
        }
    }, [visible]);

    async function handleConfirm() {
        if (!targetPaymentId) {
            toastWarning("Não foi possível identificar a mensalidade.");
            return;
        }

        const trimmedObservation = formData.observation.trim();

        const response = await payManual(targetPaymentId, trimmedObservation);

        if (response) {
            toastSuccess("Mensalidade finalizada com sucesso!");
            onClose?.();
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
                    paddingHorizontal: 16,
                }}
            >
                <Pressable
                    onPress={(e) => e.stopPropagation()}
                    style={{
                        width: "100%",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <BodyBox title={"FINALIZAR MENSALIDADE"} style={{ marginBottom: 10, paddingVertical: 14 }}>
                        <Text
                            style={{
                                width: "90%",
                                fontSize: 16,
                                fontWeight: "600",
                                color: COLORS.BLACK || "#111",
                                textAlign: "center",
                                marginBottom: 12,
                            }}
                        >
                            {paymentObj?.className
                                ? `Confirmar finalização manual da mensalidade de "${paymentObj.className}"?`
                                : "Confirmar finalização manual desta mensalidade?"}
                        </Text>

                        <Text
                            style={{
                                width: "90%",
                                fontSize: 15,
                                fontWeight: "600",
                                color: COLORS.BLACK || "#111",
                                marginBottom: 6,
                            }}
                        >
                            Observação
                        </Text>

                        <TextInput
                            style={{
                                width: "90%",
                                height: 110,
                                backgroundColor: COLORS.GREY_BACKGROUND || "#FFF",
                                borderRadius: 8,
                                paddingHorizontal: 12,
                                paddingVertical: 10,
                                fontSize: 16,
                                color: COLORS.BLACK || "#111",
                                textAlignVertical: "top",
                                marginBottom: 14,
                            }}
                            value={formData.observation}
                            onChangeText={(text) => handleChange("observation", text)}
                            placeholder="Digite uma observação (opcional)..."
                            multiline
                        />

                        <View style={{ width: "90%", gap: 10 }}>
                            <ButtonPrimary
                                onPress={handleConfirm}
                                style={{
                                    width: "100%",
                                    paddingVertical: 10,
                                    backgroundColor: COLORS.SECONDARY_USR,
                                    borderColor: COLORS.DARK_SECONDARY_USR,
                                }}
                            >
                                CONFIRMAR
                            </ButtonPrimary>

                            <ButtonPrimary
                                onPress={onClose}
                                style={{
                                    width: "100%",
                                    paddingVertical: 10,
                                }}
                            >
                                CANCELAR
                            </ButtonPrimary>
                        </View>
                    </BodyBox>
                </Pressable>
            </Pressable>
        </Modal>
    );
}