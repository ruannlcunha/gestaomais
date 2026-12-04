import { ScrollView, TextInput, View } from "react-native"
import { BodyBox, ButtonPrimary, ContainerScreen, FooterBack, Header, PasswordInput, TableComponent, TableContent, TableRow, TableText } from "../../components"
import { styles } from "./create-user.style"
import { COLORS } from "../../../constants"
import { useForm, useToast } from "../../../hook"
import { cleanCPF, formatCPF } from "../../../utils"
import { router } from "expo-router"
import { useCreateUser } from "../../../hook/api"

export function CreateUserScreen() {
    const { createUser } = useCreateUser()
    const { formData, handleChange } = useForm({ name: "", cpf: "", email: "" })
    const { toastWarning, toastSuccess } = useToast()

    async function handleSubmit() {
        if (!formData.name) {
            toastWarning("Preencha o seu nome.")
            return
        }
        if (!formData.cpf || formData.cpf.length < 11) {
            toastWarning("CPF inválido.")
            return
        }
        if (!formData.email || !formData.email.includes("@")) {
            toastWarning("E-mail inválido")
            return
        }
        if (!formData.password) {
            toastWarning("Preencha uma senha.")
            return
        }
        if (formData.password.length < 8) {
            toastWarning("A senha deve ter no mínimo 8 dígitos.")
            return
        }
        if (formData.password !== formData.confirmPassword) {
            toastWarning("A confirmação de senha deve ser igual a anterior preenchida.")
            return
        }

        const response = await createUser(formData.name, formData.cpf, formData.email, formData.password)
        if (response) {
            toastSuccess("Usuário criado com sucesso.")
            router.back()
        }
    }

    return (
        <ContainerScreen style={[{ backgroundColor: COLORS.DARK_PRIMARY_USR }]}>
            <View style={styles.screen}>
                <Header />
                <View style={styles.body}>
                    <BodyBox title={"CRIAR USUÁRIO"} style={{ height: '75%' }}>
                        <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                            <TableComponent style={{ width: "90%" }}>
                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>Nome</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 5 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <TextInput
                                            style={{ fontSize: 18 }}
                                            value={formData.name}
                                            onChangeText={(text) => handleChange("name", text)}
                                            placeholder="Digite seu nome."
                                        />
                                    </TableContent>
                                </TableRow>

                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>CPF</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 5 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <TextInput
                                            style={{ fontSize: 18 }}
                                            value={formatCPF(formData.cpf)}
                                            onChangeText={(text) => handleChange("cpf", cleanCPF(text))}
                                            placeholder="000.000.000-00"
                                            keyboardType="numeric"
                                            maxLength={14}
                                        />
                                    </TableContent>
                                </TableRow>

                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>E-Mail</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 5 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <TextInput
                                            style={{ fontSize: 18 }}
                                            value={formData.email}
                                            onChangeText={(text) => handleChange("email", text)}
                                            placeholder="Digite seu e-mail."
                                            autoComplete={"email"}
                                        />
                                    </TableContent>
                                </TableRow>
                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>Senha</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 5 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <PasswordInput
                                            value={formData.password}
                                            onChangeText={(text) => handleChange("password", text)}
                                            placeholder="Digite uma senha."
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
                                            placeholder="Digite a senha novamente."
                                        />
                                    </TableContent>
                                </TableRow>

                            </TableComponent>

                        </ScrollView>
                    </BodyBox>
                    <ButtonPrimary style={{ marginVertical: 10, width: 250, backgroundColor: COLORS.SECONDARY_USR, borderColor: COLORS.DARK_SECONDARY_USR }} onPress={handleSubmit}>
                        CONFIRMAR
                    </ButtonPrimary>
                </View>

                <FooterBack />
            </View>
        </ContainerScreen>
    )
}   