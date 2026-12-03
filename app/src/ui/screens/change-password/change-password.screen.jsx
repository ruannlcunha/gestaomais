import { ScrollView, TextInput, View } from "react-native"
import { BodyBox, ButtonPrimary, ContainerScreen, FooterBack, Header, PasswordInput, TableComponent, TableContent, TableRow, TableText } from "../../components"
import { styles } from "./change-password.style"
import { COLORS } from "../../../constants"
import { useForm, useToast } from "../../../hook"
import { router, useLocalSearchParams } from "expo-router"
import { useUpdatePassword } from "../../../hook/api"

export function ChangePasswordScreen() {
    const { updatePassword } = useUpdatePassword()
    const { toastWarning, toastSuccess } = useToast()
    const { formData, handleChange } = useForm({ password: "", newPassword: "", confirmPassword: "" })
    const { userId } = useLocalSearchParams()

    async function handleSubmit() {
        if (!formData.newPassword || !formData.password) {
            toastWarning("Preencha uma senha.")
            return
        }
        if (formData.newPassword.length < 8) {
            toastWarning("A senha deve ter no mínimo 8 dígitos.")
            return
        }
        if (formData.newPassword !== formData.confirmPassword) {
            toastWarning("A confirmação de senha deve ser igual a anterior preenchida.")
            return
        }

        const response = await updatePassword(userId, formData.password, formData.newPassword)
        if (response) {
            toastSuccess("Senha alterada. Refaça seu login.")
            router.replace("/start")
        }
    }

    return (
        <ContainerScreen style={[{ backgroundColor: COLORS.DARK_PRIMARY_USR }]}>
            <View style={styles.screen}>
                <Header />
                <View style={styles.body}>
                    <BodyBox title={"ALTERAR SENHA"} style={{ height: '55%' }}>
                        <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                            <TableComponent style={{ width: "90%" }}>

                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>Senha Atual</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 5 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <PasswordInput
                                            value={formData.password}
                                            onChangeText={(text) => handleChange("password", text)}
                                            placeholder="Digite sua senha atual."
                                        />
                                    </TableContent>
                                </TableRow>

                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>Nova Senha</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 5 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <PasswordInput
                                            value={formData.newPassword}
                                            onChangeText={(text) => handleChange("newPassword", text)}
                                            placeholder="Digite uma nova senha."
                                        />
                                    </TableContent>
                                </TableRow>

                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>Confirmar Senha</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 5 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <PasswordInput
                                            value={formData.confirmPassword}
                                            onChangeText={(text) => handleChange("confirmPassword", text)}
                                            placeholder="Digite a nova senha novamente."
                                        />
                                    </TableContent>
                                </TableRow>
                            </TableComponent>

                        </ScrollView>
                    </BodyBox>
                    <ButtonPrimary style={{ marginVertical: 10, width: 250, backgroundColor: COLORS.SECONDARY_USR, borderColor: COLORS.DARK_SECONDARY_USR }} onPress={handleSubmit}>
                        SALVAR
                    </ButtonPrimary>
                </View>

                <FooterBack />
            </View>
        </ContainerScreen>
    )
}   