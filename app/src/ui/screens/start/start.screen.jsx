import { ScrollView, TextInput, View } from "react-native"
import { BodyBox, ButtonPrimary, ContainerScreen, FooterMenu, Header, PasswordInput, TableComponent, TableContent, TableRow, TableText } from "../../components"
import { styles } from "./start.style"
import { COLORS, ICONS, ROLES } from "../../../constants"
import { useState } from "react"
import { useForm, useToast } from "../../../hook"
import { router } from "expo-router"
import { cleanCPF, formatCPF } from "../../../utils"
import { useCreateUser, useLogin } from "../../../hook/api"

const START_MENUS = [
    { id: 1, text: "LOGIN", icon: ICONS.LOGIN },
    { id: 2, text: "CADASTRO", icon: ICONS.REGISTER }
]

function LoginBody() {
    const { formData, handleChange } = useForm({ email: "", password: "" })
    const { login } = useLogin()

    async function handleLogin(_email, _password) {
        const response = await login(_email || formData.email, _password || formData.password);
        if (response?.data?.token) {
            const role = response?.data?.usuario?.role ?? response?.data?.user?.role ?? response?.data?.role;
            if (role === ROLES.USER) {
                router.replace("/user")
                return
            }
            router.replace("/adm")
            return
        }
    }

    return (
        <View style={styles.body}>
            <BodyBox title={"LOGIN"}>
                <TableComponent style={{ width: "90%" }}>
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
                                keyboardType="email-address"
                                autoCapitalize="none"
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
                                placeholder="Digite sua senha."
                            />
                        </TableContent>
                    </TableRow>
                </TableComponent>
            </BodyBox>
            <ButtonPrimary style={{ marginVertical: 10, width: 250 }} onPress={handleLogin}>ENTRAR</ButtonPrimary>
            {/* <ButtonPrimary style={{ marginVertical: 10, width: 250 }} onPress={()=>handleLogin("adm", "teste123")}>{"TESTE (ADM)"}</ButtonPrimary>
            <ButtonPrimary style={{ marginVertical: 10, width: 250 }} onPress={()=>handleLogin("joao@mail.com", "teste123")}>{"TESTE (João)"}</ButtonPrimary> */}
        </View>
    )
}

function RegisterBody() {
    const { formData, handleChange } = useForm({ name: "", cpf: "", email: "", password: "", confirmPassword: "" })
    const { createUser } = useCreateUser()
    const { toastWarning, toastSuccess } = useToast()

    async function handleRegister() {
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
            toastSuccess("Usuário criado. Realize login.")
            router.replace("/start")
        }
    }

    return (
        <View style={styles.body}>
            <BodyBox title={"CADASTRO"} style={{ height: '80%' }}>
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
                                    keyboardType="email-address"
                                    autoCapitalize="none"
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
            <ButtonPrimary style={{ marginVertical: 10, width: 250 }} onPress={handleRegister}>CADASTRAR</ButtonPrimary>
        </View>
    )
}

export function StartScreen() {
    const [selectedMenuId, setSelectedMenuId] = useState(1)

    return (
        <ContainerScreen style={[{ backgroundColor: COLORS.DARK_PRIMARY_USR }]}>
            <View style={styles.screen}>
                <Header />
                {selectedMenuId === 1 ? <LoginBody /> : <RegisterBody />}
                <FooterMenu menusArr={START_MENUS} selectedMenuId={selectedMenuId} setSelectedMenuId={setSelectedMenuId} />
            </View>
        </ContainerScreen>
    )
}