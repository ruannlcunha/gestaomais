import { ScrollView, Text, TouchableOpacity, View } from "react-native"
import { BodyBox, ClassCard, ContainerScreen, FooterBack, Header, OptionCard, PaymentCard, TableComponent, TableRow, TableText } from "../../components"
import { styles } from "./user-details.style"
import { COLORS, ICONS, PAYMENT_CATEGORY } from "../../../constants"
import { useEffect, useState } from "react"
import { useLocalSearchParams } from "expo-router"
import { formatCPF } from "../../../utils"
import { useGetUser, useGetUserClasses, useGetUserPayments, useSocket } from "../../../hook/api"
import { router } from "expo-router"

export function UserDetailsScreen() {
    const { socket } = useSocket()
    const { getUser } = useGetUser()
    const { getUserClasses } = useGetUserClasses()
    const { getUserPayments } = useGetUserPayments()
    const [userObj, setUserObj] = useState(null)
    const [classes, setClasses] = useState([])
    const { userId } = useLocalSearchParams()
    const [selectedPaymentCategory, setSelectedPaymentCategory] = useState(PAYMENT_CATEGORY.PENDING)
    const [pendingPayments, setPendingPayments] = useState([])
    const [endedPayments, setEndedPayments] = useState([])
    const OPTIONS = [
        { id: 1, text: "Alterar dados cadastrais", icon: ICONS.USER_DATA, onPress: () => { router.push(`/users/${userId}/change`) } }
    ]


    useEffect(() => {
        fetchUser()
        fetchClasses()
        fetchPayments()
        socket.on("users", async () => {
            fetchUser()
        });
        socket.on("classes", async () => {
            fetchClasses()
        });
        socket.on("payments", async () => {
            fetchPayments()
        });
    }, [userId])

    async function fetchUser() {
        const newUser = await getUser(userId)
        setUserObj(newUser)
    }

    async function fetchClasses() {
        const _classes = await getUserClasses(userId)
        setClasses(_classes)
    }

    async function fetchPayments() {
        const _payments = await getUserPayments(userId)
        const newPendingPayments = _payments.filter(_payment => !_payment.isPaid)
        const newEndedPayments = _payments.filter(_payment => _payment.isPaid)
        setPendingPayments(newPendingPayments)
        setEndedPayments(newEndedPayments)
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
                            <ScrollView
                                style={{ width: "100%" }}
                                contentContainerStyle={{ alignItems: "center" }}
                                nestedScrollEnabled
                            >
                                {
                                    classes.map((classObj, i) => <ClassCard key={i} classObj={classObj} />)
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
                            <ScrollView
                                style={{ width: "100%" }}
                                contentContainerStyle={{ alignItems: "center" }}
                                nestedScrollEnabled
                            >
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