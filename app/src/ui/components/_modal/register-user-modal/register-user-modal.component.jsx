import { useEffect, useMemo, useState } from "react";
import { Modal, Pressable, ScrollView, TextInput, TouchableOpacity, Text, View } from "react-native";
import { COLORS } from "../../../../constants";
import { BodyBox, ButtonPrimary, UserCard } from "../../";
import { useInsertRegistration, useListUsers } from "../../../../hook/api";
import { useForm, useToast } from "../../../../hook";
export function RegisterUserModal({
    visible,
    onClose,
    classId,
    registeredUsers = [],
    onSuccess,
}) {
    const { listUsers } = useListUsers();
    const { insertRegistration } = useInsertRegistration();
    const { formData, handleChange } = useForm({ filter: "", generatePayment: false });
    const { toastSuccess, toastWarning } = useToast();
    const [usersData, setUsersData] = useState([]);

    useEffect(() => {
        if (visible) {
            handleChange("filter", "");
            fetchUsers();
        }
    }, [visible]);

    async function fetchUsers() {
        const response = await listUsers();
        if (response) setUsersData(response);
    }

    const filteredUsers = useMemo(() => {
        const registeredIds = new Set(
            (registeredUsers || []).map((u) => String(u.id))
        );

        return (Array.isArray(usersData) ? usersData : []).filter((_user) => {
            const isActive = _user.ativo !== false;
            const notRegistered = !registeredIds.has(String(_user.id));
            const matchesFilter = !formData.filter
                || _user.name?.toLocaleLowerCase().includes(formData.filter.toLocaleLowerCase());

            return isActive && notRegistered && matchesFilter;
        });
    }, [usersData, registeredUsers, formData.filter]);

    async function handleSelectUser(selectedUser) {
        if (!selectedUser?.id || !classId) {
            toastWarning("Não foi possível identificar o usuário ou a turma.");
            return;
        }

        const response = await insertRegistration(selectedUser.id, classId, { generatePayment: formData.generatePayment });

        if (response) {
            toastSuccess(`${selectedUser.name} matriculado com sucesso!`);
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
                        height: "75%",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <BodyBox title={"USUÁRIOS"} style={{ height: "85%", marginBottom: 10 }}>
                        <TextInput
                            style={{
                                width: "90%",
                                backgroundColor: COLORS.GREY_BACKGROUND || "#FFF",
                                borderRadius: 8,
                                paddingHorizontal: 12,
                                paddingVertical: 8,
                                fontSize: 16,
                                marginBottom: 8,
                            }}
                            value={formData.filter}
                            onChangeText={(text) => handleChange("filter", text)}
                            placeholder="Pesquisar Usuários."
                        />

                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => handleChange("generatePayment", !formData.generatePayment)}
                            style={{
                                width: "90%",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 10,
                                marginBottom: 10,
                                paddingVertical: 4,
                            }}
                        >
                            <View
                                style={{
                                    width: 22,
                                    height: 22,
                                    borderRadius: 4,
                                    borderWidth: 2,
                                    borderColor: COLORS.DARK_PRIMARY_USR || "#222",
                                    backgroundColor: formData.generatePayment
                                        ? (COLORS.PRIMARY_USR || "#0066CC")
                                        : "transparent",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                {formData.generatePayment && (
                                    <Text
                                        style={{
                                            color: COLORS.WHITE || "#FFF",
                                            fontSize: 14,
                                            fontWeight: "700",
                                            lineHeight: 16,
                                        }}
                                    >
                                        ✓
                                    </Text>
                                )}
                            </View>

                            <Text
                                style={{
                                    fontSize: 15,
                                    fontWeight: "600",
                                    color: COLORS.BLACK || "#111",
                                }}
                            >
                                Gerar cobrança de matrícula?
                            </Text>
                        </TouchableOpacity>

                        <ScrollView
                            style={{ width: "100%" }}
                            contentContainerStyle={{ alignItems: "center" }}
                            nestedScrollEnabled
                            keyboardShouldPersistTaps="handled"
                        >
                            {filteredUsers.length > 0 ? (
                                filteredUsers.map((_user, i) => (
                                    <UserCard
                                        key={_user.id ?? i}
                                        userObj={_user}
                                        onPress={handleSelectUser}
                                    />
                                ))
                            ) : (
                                <Text
                                    style={{
                                        fontSize: 16,
                                        color: COLORS.BLACK || "#333",
                                        textAlign: "center",
                                        marginTop: 16,
                                        paddingHorizontal: 12,
                                    }}
                                >
                                    Nenhum usuário disponível encontrado.
                                </Text>
                            )}
                        </ScrollView>
                    </BodyBox>

                    <ButtonPrimary
                        onPress={onClose}
                        style={{
                            width: "90%",
                            paddingVertical: 10,
                        }}
                    >
                        VOLTAR
                    </ButtonPrimary>
                </Pressable>
            </Pressable>
        </Modal>
    );
}