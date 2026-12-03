import { ScrollView, TextInput, View } from "react-native"
import { BodyBox, ButtonPrimary, ContainerScreen, FooterBack, Header, TableComponent, TableContent, TableRow, TableText } from "../../components"
import { styles } from "./change-user.style"
import { COLORS } from "../../../constants"
import { useForm, useToast } from "../../../hook"
import { cleanCPF, formatCPF } from "../../../utils"
import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"
import { useGetUser, useUpdateUser } from "../../../hook/api"

export function ChangeUserScreen() {
    const { getUser } = useGetUser()
    const { updateUser } = useUpdateUser()
    const { formData, setFormData, handleChange } = useForm({ name: "", cpf: "", email: "" })
    const [userObj, setUserObj] = useState(null)
    const { userId } = useLocalSearchParams()
    const { toastWarning, toastSuccess } = useToast()

    useEffect(() => {
        fetchUser()
    }, [])

    useEffect(() => {
        if (userObj) {
            setFormData({ name: userObj.name, cpf: userObj.cpf, email: userObj.email })
        }
    }, [userObj])

    async function fetchUser() {
        const newUser = await getUser(userId)
        setUserObj(newUser)
    }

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

        const response = await updateUser(userId, { nome: formData.name, cpf: formData.cpf, email: formData.email })
        if (response) {
            toastSuccess("Dados do usuário alterados com sucesso.")
            router.back()
        }
    }

    return (
        <ContainerScreen style={[{ backgroundColor: COLORS.DARK_PRIMARY_USR }]}>
            <View style={styles.screen}>
                <Header />
                <View style={styles.body}>
                    <BodyBox title={"ALTERAR DADOS CADASTRAIS"} style={{ height: '55%' }}>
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