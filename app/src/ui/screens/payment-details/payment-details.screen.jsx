import { ScrollView, Text, View } from "react-native"
import { BodyBox, ContainerScreen, FooterBack, Header, ImageComponent, TableComponent, TableContent, TableRow, TableText } from "../../components"
import { styles } from "./payment-details.style"
import { COLORS, ICONS, MONTHS, PAYMENT_STATES } from "../../../constants"
import { useEffect, useState } from "react"
import { useLocalSearchParams } from "expo-router"
import { currencyFormatter, formatDate, getMonth, validatesExpiredPayment } from "../../../utils"
import { useGetPayment } from "../../../hook/api"

export function PaymentDetailsScreen() {
    const { getPayment } = useGetPayment()
    const [payment, setPayment] = useState(null)
    const { paymentId } = useLocalSearchParams()

    useEffect(() => {
        fetchPayment()
    }, [])

    async function fetchPayment() {
        const newPayment = await getPayment(paymentId)
        setPayment(newPayment)
    }

    function getPaymentIcon() {
        const isExpired = validatesExpiredPayment(payment)
        return payment?.isPaid ? ICONS.SUCCESS : isExpired ? ICONS.ALERT : ICONS.PENDING
    }

    function getState() {
        const isExpired = validatesExpiredPayment(payment)
        return payment?.isPaid ? PAYMENT_STATES.PAID : isExpired ? PAYMENT_STATES.EXPIRED : PAYMENT_STATES.PENDING
    }

    function renderPaidSection() {
        return (
            <>
                <TableRow>
                    <TableText style={[styles.dataTableText, styles.dataTableTitle, { backgroundColor: COLORS.GREEN }]}>Comprovante de Pagamento:</TableText>
                </TableRow>
                <TableRow style={{ width: "100%" }}>
                    <TableText style={[styles.dataTableSubText, styles.dataTableTitle, { width: "65%" }]}>
                        Data de pagamento:
                    </TableText>
                    <TableText style={[styles.dataTableSubText, { width: "35%" }]}>{formatDate(payment.paymentRegister.date)}</TableText>
                </TableRow>
                <TableRow>
                    <TableText style={[styles.dataTableText, styles.dataTableTitle]}>Código</TableText>
                </TableRow>
                <TableRow style={{ marginBottom: 5 }}>
                    <TableContent style={{ width: "100%", height: 100 }}>
                        <ScrollView style={{ width: "100%" }}>
                            <Text style={[styles.paymentDescription]} selectable>{payment.paymentRegister.code}</Text>
                        </ScrollView>
                    </TableContent>
                </TableRow>
            </>
        )
    }

    return (
        <ContainerScreen style={[{ backgroundColor: COLORS.DARK_PRIMARY_USR }]}>
            <View style={styles.screen}>
                <Header />
                <View style={styles.body}>
                    {payment ?
                        <BodyBox title={"DETALHES DE COBRANÇA"} style={{ marginVertical: 10, height: "90%" }}>
                            <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                                <View style={styles.headerDetails}>
                                    <View style={[styles.paymentImg, payment.color && { backgroundColor: COLORS[payment.color] }]}>
                                        <ImageComponent data={getPaymentIcon()} style={{ width: "90%", height: "90%" }} />
                                    </View>
                                    <TableComponent style={{ width: "75%" }}>
                                        <TableRow>
                                            <TableText style={[styles.dataTableText, styles.dataTableTitle]}>Turma:</TableText>
                                        </TableRow>
                                        <TableRow>
                                            <TableText style={[styles.dataTableText]} adjustsFontSizeToFit>{payment.className}</TableText>
                                        </TableRow>
                                    </TableComponent>
                                </View>
                                <TableComponent style={{ width: "90%" }}>
                                    <TableRow style={{ width: "100%", justifyContent: "space-between" }}>
                                        <TableText style={[styles.dataTableText, styles.dataTableTitle, { width: "49%" }]}>Estado:</TableText>
                                        <TableText style={[styles.dataTableText, styles.dataTableTitle, { width: "49%" }]}>Valor:</TableText>
                                    </TableRow>
                                    <TableRow style={{ width: "100%", justifyContent: "space-between" }}>
                                        <TableText style={[styles.dataTableText, { width: "49%" }]}>{getState()}</TableText>
                                        <TableText style={[styles.dataTableText, { width: "49%" }]}>R${currencyFormatter.format(payment.value)}</TableText>
                                    </TableRow>
                                    <TableRow style={{ width: "100%", justifyContent: "space-between" }}>
                                        <TableText style={[styles.dataTableText, styles.dataTableTitle, { width: "49%" }]}>Mês:</TableText>
                                        <TableText style={[styles.dataTableText, styles.dataTableTitle, { width: "49%" }]}>Vencimento:</TableText>
                                    </TableRow>
                                    <TableRow style={{ width: "100%", justifyContent: "space-between", marginBottom: 5 }}>
                                        <TableText style={[styles.dataTableText, { width: "49%" }]}>{getMonth(payment.initialDate)}</TableText>
                                        <TableText style={[styles.dataTableText, { width: "49%" }]}>{formatDate(payment.dueDate)}</TableText>
                                    </TableRow>

                                    {
                                        getState() !== PAYMENT_STATES.PAID ?
                                            <TableRow>
                                                <TableText style={[styles.dataTableText, styles.dataTableTitle, { backgroundColor: COLORS.GREEN }]}>Pagar:</TableText>
                                            </TableRow>
                                            :
                                            renderPaidSection()
                                    }
                                </TableComponent>
                            </ScrollView>
                        </BodyBox>
                        : null}
                </View>
                <FooterBack />
            </View>
        </ContainerScreen>
    )
}   