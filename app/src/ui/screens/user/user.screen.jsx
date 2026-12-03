import { ScrollView, Text, TouchableOpacity, View } from "react-native"
import { BodyBox, ClassCard, ContainerScreen, FooterMenu, Header, OptionCard, PaymentCard, TableComponent, TableRow, TableText } from "../../components"
import { styles } from "./user.style"
import { COLORS, ICONS, PAYMENT_CATEGORY } from "../../../constants"
import { useEffect, useState } from "react"
import { formatCPF } from "../../../utils"
import { router } from "expo-router"
import { useGetUser, useGetUserClasses, useGetUserPayments, useLogout } from "../../../hook/api"
import { useAuth } from "../../../context/AuthContext"
import { useSocket } from "../../../hook/api/_base/use-socket.hook"

const USER_MENUS = [
    { id: 1, text: "INÍCIO", icon: ICONS.HOME },
    { id: 2, text: "PERFIL", icon: ICONS.USER }
]

function HomeBody({ user }) {
    const { getUserPayments } = useGetUserPayments()
    const { getUserClasses } = useGetUserClasses()
    const [classes, setClasses] = useState([])
    const [selectedPaymentCategory, setSelectedPaymentCategory] = useState(PAYMENT_CATEGORY.PENDING)
    const [pendingPayments, setPendingPayments] = useState([])
    const [endedPayments, setEndedPayments] = useState([])

    useEffect(() => {
        fetchPayments()
        fetchClasses()
    }, [])

    async function fetchClasses() {
        const _classes = await getUserClasses(user.id)
        setClasses(_classes)
    }

    async function fetchPayments() {
        const _payments = await getUserPayments(user.id)
        const newPendingPayments = _payments.filter(_payment => !_payment.isPaid)
        const newEndedPayments = _payments.filter(_payment => _payment.isPaid)
        setPendingPayments(newPendingPayments)
        setEndedPayments(newEndedPayments)
    }

    return (
        <View style={styles.body}>
            <BodyBox title={"MINHAS TURMAS"} style={{ marginVertical: 10, height: "40%" }}>
                <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                    {
                        classes.map((classObj, i) => <ClassCard key={i} classObj={classObj} />)
                    }
                </ScrollView>
            </BodyBox>

            <BodyBox title={"MINHAS MENSALIDADES"} style={{ height: "50%" }}>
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
        </View>
    )
}

function ProfileBody({ user }) {
    const { getUser } = useGetUser()
    const { socket } = useSocket()
    const { logout } = useLogout()
    const [userData, setUserData] = useState(null)
    const PROFILE_OPTIONS = [
        { id: 1, text: "Alterar dados cadastrais", icon: ICONS.USER_DATA, onPress: () => { router.push(`/users/${user.id}/change`) } },
        { id: 2, text: "Alterar senha", icon: ICONS.KEY, onPress: () => { router.push(`/users/${user.id}/password`) } },
        { id: 3, text: "Sair da conta", icon: ICONS.LOGOUT, onPress: handleLogout },
    ]

    useEffect(() => {
        fetchUser()
        socket.on("users", async () => {
            fetchUser()
        });
    }, [user, socket]);

    async function fetchUser() {
        const _user = await getUser(user.id)
        setUserData(_user)
    }

    function handleLogout() {
        if (logout()) {
            router.replace("/start")
        }
    }

    return (
        <View style={styles.body}>
            <BodyBox title={"DADOS CADASTRAIS"} style={{ marginVertical: 10, height: "45%" }}>
                <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                    {userData ?
                        <TableComponent style={{ width: "90%" }}>
                            <TableRow>
                                <TableText style={[styles.dataTableText, styles.dataTableTitle]}>Nome</TableText>
                            </TableRow>
                            <TableRow style={{ marginBottom: 5 }}>
                                <TableText style={[styles.dataTableText]}>{userData.name}</TableText>
                            </TableRow>

                            <TableRow>
                                <TableText style={[styles.dataTableText, styles.dataTableTitle]}>CPF</TableText>
                            </TableRow>
                            <TableRow style={{ marginBottom: 5 }}>
                                <TableText style={[styles.dataTableText]}>{formatCPF(userData.cpf)}</TableText>
                            </TableRow>

                            <TableRow>
                                <TableText style={[styles.dataTableText, styles.dataTableTitle]}>E-Mail</TableText>
                            </TableRow>
                            <TableRow style={{ marginBottom: 5 }}>
                                <TableText style={[styles.dataTableText]}>{userData.email}</TableText>
                            </TableRow>
                        </TableComponent>
                        : null}
                </ScrollView>
            </BodyBox>
            <BodyBox title={"CONFIGURAÇÕES"} style={{ marginVertical: 10, height: "45%" }}>
                <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                    {
                        PROFILE_OPTIONS.map((option, i) => <OptionCard key={i} option={option} />)
                    }
                </ScrollView>
            </BodyBox>

        </View>
    )
}

export function UserScreen() {
    const [selectedMenuId, setSelectedMenuId] = useState(1)
    const { user } = useAuth();

    return (
        <ContainerScreen style={[{ backgroundColor: COLORS.DARK_PRIMARY_USR }]}>
            <View style={styles.screen}>
                <Header />
                {selectedMenuId === 1 ? <HomeBody user={user} /> : <ProfileBody user={user} />}
                <FooterMenu menusArr={USER_MENUS} selectedMenuId={selectedMenuId} setSelectedMenuId={setSelectedMenuId} />
            </View>
        </ContainerScreen>
    )
}   