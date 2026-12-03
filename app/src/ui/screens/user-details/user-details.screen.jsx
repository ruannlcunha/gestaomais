import { ScrollView, Text, TouchableOpacity, View } from "react-native"
import { BodyBox, ClassCard, ContainerScreen, FooterBack, Header, OptionCard, PaymentCard, TableComponent, TableRow, TableText } from "../../components"
import { styles } from "./user-details.style"
import { COLORS, ICONS, PAYMENT_CATEGORY } from "../../../constants"
import { useEffect, useState } from "react"
import { useLocalSearchParams } from "expo-router"
import { formatCPF } from "../../../utils"

const USERS_DATA = [
    { id: 1, name: "João da Silva", cpf: "01234567890", email: "pessoa@mail.com" },
    { id: 2, name: "Maria da Silva", cpf: "01234567890", email: "pessoa@mail.com" },
    { id: 3, name: "Theo da Silva", cpf: "01234567890", email: "pessoa@mail.com" },
    { id: 4, name: "Helen da Silva", cpf: "01234567890", email: "pessoa@mail.com" },
    { id: 5, name: "Maicon da Silva", cpf: "01234567890", email: "pessoa@mail.com" },
]
const CLASSES_TEST = [
    { id: 1, name: "Turma de Terça Feira", color: "RED" },
    { id: 2, name: "Turma de Quarta Feira", color: "PURPLE" },
]

const PAYMENTS_TEST = [
    { id: 1, className: "Turma de Terça Feira", month: 11, dueDate: "2026-11-30", value: 120.99, isPaid: false },
    { id: 2, className: "Turma de Quarta Feira", month: 11, dueDate: "2026-11-10", value: 99.90, isPaid: false },
    { id: 3, className: "Turma de Terça Feira", month: 10, dueDate: "2026-10-30", value: 120.99, isPaid: true },
    { id: 4, className: "Turma de Quarta Feira", month: 10, dueDate: "2026-10-10", value: 99.90, isPaid: true },
    { id: 5, className: "Turma de Terça Feira", month: 9, dueDate: "2026-09-30", value: 120.99, isPaid: true },
    { id: 6, className: "Turma de Quarta Feira", month: 9, dueDate: "2026-09-10", value: 99.90, isPaid: true },
]


const OPTIONS = [
    { id: 1, text: "Alterar dados cadastrais", icon: ICONS.USER_DATA, onPress: () => { } }
]

export function UserDetailsScreen() {
    const [userObj, setUserObj] = useState(null)
    const { userId } = useLocalSearchParams()
    const [selectedPaymentCategory, setSelectedPaymentCategory] = useState(PAYMENT_CATEGORY.PENDING)
    const [pendingPayments, setPendingPayments] = useState([])
    const [endedPayments, setEndedPayments] = useState([])

    useEffect(() => {
    }, [])

    useEffect(() => {
        fetchUser()
        const _payments = PAYMENTS_TEST
        const newPendingPayments = _payments.filter(_payment => !_payment.isPaid)
        const newEndedPayments = _payments.filter(_payment => _payment.isPaid)
        setPendingPayments(newPendingPayments)
        setEndedPayments(newEndedPayments)
    }, [userId])

    function fetchUser() {
        const newUser = USERS_DATA.find(_user => _user.id == userId)
        setUserObj(newUser)
    }

    return (
        <ContainerScreen style={[{ backgroundColor: COLORS.DARK_PRIMARY_USR }]}>
            <View style={styles.screen}>
                <Header />
                <View style={styles.body}>
                    <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                        <BodyBox title={"DADOS DO USUÁRIO"} style={{ marginVertical: 10 }}>
                            {userObj ?
                                <TableComponent style={{ width: "90%" }}>
                                    <TableRow>
                                        <TableText style={[styles.dataTableText, styles.dataTableTitle]}>Nome</TableText>
                                    </TableRow>
                                    <TableRow style={{ marginBottom: 5 }}>
                                        <TableText style={[styles.dataTableText]}>{userObj.name}</TableText>
                                    </TableRow>

                                    <TableRow>
                                        <TableText style={[styles.dataTableText, styles.dataTableTitle]}>CPF</TableText>
                                    </TableRow>
                                    <TableRow style={{ marginBottom: 5 }}>
                                        <TableText style={[styles.dataTableText]}>{formatCPF(userObj.cpf)}</TableText>
                                    </TableRow>

                                    <TableRow>
                                        <TableText style={[styles.dataTableText, styles.dataTableTitle]}>E-Mail</TableText>
                                    </TableRow>
                                    <TableRow style={{ marginBottom: 5 }}>
                                        <TableText style={[styles.dataTableText]}>{userObj.email}</TableText>
                                    </TableRow>
                                </TableComponent>
                                : null}
                        </BodyBox>


                        <BodyBox title={"TURMAS MATRICULADAS"} style={{ marginVertical: 10, height: 300 }}>
                            <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                                {
                                    CLASSES_TEST.map((classObj, i) => <ClassCard key={i} classObj={classObj} />)
                                }
                            </ScrollView>
                        </BodyBox>

                        <BodyBox title={"MENSALIDADES DO USUÁRIO"} style={{ height: 400 }}>
                            <View style={styles.paymentCategoryList}>
                                <TouchableOpacity
                                    style={[styles.paymentCategory, selectedPaymentCategory === PAYMENT_CATEGORY.PENDING && { backgroundColor: COLORS.WHITE }]}
                                    onPress={() => setSelectedPaymentCategory(PAYMENT_CATEGORY.PENDING)}
                                >
                                    <Text style={{ fontSize: 20, width: "100%", textAlign: "center" }} adjustsFontSizeToFit>PENDENTES</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.paymentCategory, selectedPaymentCategory === PAYMENT_CATEGORY.ENDED && { backgroundColor: COLORS.WHITE }]}
                                    onPress={() => setSelectedPaymentCategory(PAYMENT_CATEGORY.ENDED)}
                                >
                                    <Text style={{ fontSize: 20, width: "100%", textAlign: "center" }} adjustsFontSizeToFit>FINALIZADAS</Text>
                                </TouchableOpacity>
                            </View>
                            <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                                {
                                    selectedPaymentCategory === PAYMENT_CATEGORY.PENDING ?
                                        pendingPayments.map((payment, i) => <PaymentCard key={i} payment={payment} />)
                                        : endedPayments.map((payment, i) => <PaymentCard key={i} payment={payment} />)
                                }
                            </ScrollView>
                        </BodyBox>

                        <BodyBox title={"OPÇÕES"} style={{ marginTop: 10 }}>
                            {
                                OPTIONS.map((option, i) => <OptionCard key={i} option={option} />)
                            }
                        </BodyBox>
                    </ScrollView>
                </View>
                <FooterBack />
            </View>
        </ContainerScreen>
    )
}   