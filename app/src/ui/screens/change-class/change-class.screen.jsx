import { ScrollView, TextInput, View } from "react-native"
import { BodyBox, ButtonPrimary, ColorSelect, ContainerScreen, CurrencyInput, DayInput, FooterBack, Header, TableComponent, TableContent, TableRow, TableText } from "../../components"
import { styles } from "./change-class.style"
import { COLORS } from "../../../constants"
import { useForm, useToast } from "../../../hook"
import { router, useLocalSearchParams } from "expo-router"
import { useGetClass, useUpdateClass } from "../../../hook/api"
import { useEffect, useState } from "react"

export function ChangeClassScreen() {
    const { updateClass } = useUpdateClass()
    const { getClass } = useGetClass()
    const [classObj, setClassObj] = useState(null)
    const { classId } = useLocalSearchParams()
    const { formData, setFormData, handleChange } = useForm({
        name: "",
        description: "",
        color: "BLUE",
        paymentDay: 1,
        dueDay: 2,
        paymentValue: 0,
        registrationValue: 0,
    })
    const { toastWarning, toastSuccess } = useToast()

    useEffect(() => {
        fetchClass()
    }, [])

    useEffect(() => {
        if (classObj) {
            setFormData({
                name: classObj.name,
                description: classObj.name,
                color: classObj.color,
                paymentDay: classObj.paymentDay,
                dueDay: classObj.dueDay,
                paymentValue: classObj.paymentValue,
                registrationValue: classObj.registrationValue,
            })
        }
    }, [classObj])

    async function fetchClass() {
        const newUser = await getClass(classId)
        setClassObj(newUser)
    }

    async function handleSubmit() {
        if (!formData.name.trim()) {
            toastWarning("Preencha o nome da turma")
            return
        }

        const paymentDayNumber = Number(formData.paymentDay) || 1
        const dueDayNumber = Number(formData.dueDay) || 1
        const paymentValueDouble = Number(formData.paymentValue) || 0
        const registrationValueDouble = Number(formData.registrationValue) || 0

        if (paymentDayNumber>= dueDayNumber) {
            toastWarning("O vencimento da mensalidade deve ser menor que a data de cobrança.")
            return
        }

        const response = await updateClass(
            classId,
            {
                name: formData.name.trim(),
                description: formData.description.trim(),
                color: formData.color,
                paymentDay: paymentDayNumber,
                dueDay: dueDayNumber,
                paymentValue: paymentValueDouble,
                registrationValue: registrationValueDouble,
            }
        )

        if (response) {
            toastSuccess("Turma criada com sucesso.")
            router.back()
        }
    }

    return (
        <ContainerScreen style={[{ backgroundColor: COLORS.DARK_PRIMARY_USR }]}>
            <View style={styles.screen}>
                <Header />
                <View style={styles.body}>
                    <BodyBox title={"ALTERAR TURMA"} style={{ height: "75%" }}>
                        <ScrollView
                            style={{ width: "100%" }}
                            contentContainerStyle={{ alignItems: "center", paddingBottom: 20 }}
                            keyboardShouldPersistTaps="handled"
                        >
                            <TableComponent style={{ width: "90%" }}>
                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>Nome</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 8 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <TextInput
                                            style={{ fontSize: 18 }}
                                            value={formData.name}
                                            onChangeText={(text) => handleChange("name", text)}
                                            placeholder="Digite o nome da turma."
                                        />
                                    </TableContent>
                                </TableRow>

                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>Descrição</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 8 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <TextInput
                                            style={{ fontSize: 18, height: 150, verticalAlign: 'top' }}
                                            value={formData.description}
                                            onChangeText={(text) => handleChange("description", text)}
                                            placeholder="Digite uma descrição."
                                            multiline
                                        />
                                    </TableContent>
                                </TableRow>

                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>Cor</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 8 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <ColorSelect
                                            value={formData.color}
                                            onChange={(selectedColor) => handleChange("color", selectedColor)}
                                        />
                                    </TableContent>
                                </TableRow>

                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>Dia de Pagamento</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 8 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <DayInput
                                            value={formData.paymentDay}
                                            onChange={(day) => handleChange("paymentDay", day)}
                                            placeholder="1"
                                        />
                                    </TableContent>
                                </TableRow>

                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>Dia de Vencimento</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 8 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <DayInput
                                            value={formData.dueDay}
                                            onChange={(day) => handleChange("dueDay", day)}
                                            placeholder="1"
                                        />
                                    </TableContent>
                                </TableRow>

                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>Valor da Mensalidade</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 8 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <CurrencyInput
                                            value={formData.paymentValue}
                                            onChange={(val) => handleChange("paymentValue", val)}
                                        />
                                    </TableContent>
                                </TableRow>

                                <TableRow>
                                    <TableText style={styles.loginTableTitle}>Valor da Matrícula</TableText>
                                </TableRow>
                                <TableRow style={{ marginBottom: 8 }}>
                                    <TableContent style={styles.loginTableForm}>
                                        <CurrencyInput
                                            value={formData.registrationValue}
                                            onChange={(val) => handleChange("registrationValue", val)}
                                        />
                                    </TableContent>
                                </TableRow>
                            </TableComponent>
                        </ScrollView>
                    </BodyBox>

                    <ButtonPrimary
                        style={{
                            marginVertical: 10,
                            width: 250,
                            backgroundColor: COLORS.SECONDARY_USR,
                            borderColor: COLORS.DARK_SECONDARY_USR,
                        }}
                        onPress={handleSubmit}
                    >
                        SALVAR
                    </ButtonPrimary>
                </View>

                <FooterBack />
            </View>
        </ContainerScreen>
    )
}