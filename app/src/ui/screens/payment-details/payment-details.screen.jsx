import { ScrollView, Text, View } from "react-native"
import { BodyBox, ButtonPrimary, ContainerScreen, FooterBack, Header, ImageComponent, ManualFinishPaymentModal, OptionCard, TableComponent, TableContent, TableRow, TableText } from "../../components"
import { styles } from "./payment-details.style"
import { COLORS, ICONS, PAYMENT_STATES, ROLES } from "../../../constants"
import { useEffect, useState } from "react"
import { router, useLocalSearchParams } from "expo-router"
import { currencyFormatter, formatDate, getMonth, validatesExpiredPayment } from "../../../utils"
import { useGetPayment, usePixPayment, useSocket } from "../../../hook/api"
import { useAuth } from "../../../context/AuthContext"

export function PaymentDetailsScreen() {
    const { user } = useAuth()
    const { socket } = useSocket()
    const { getPayment } = useGetPayment()
    const { generatePix } = usePixPayment()
    const [payment, setPayment] = useState(null)
    const [pixCode, setPixCode] = useState(null)
    const [isGeneratingPix, setIsGeneratingPix] = useState(false)
    const { paymentId } = useLocalSearchParams()
    const [isFinishManualModalOpen, setIsFinishManualModalOpen] = useState(false);
    const ADM_OPTIONS = [
        { id: 1, text: "Encerrar manual", icon: ICONS.SUCCESS_WHITE, onPress: () => { setIsFinishManualModalOpen(true) } }
    ]

    useEffect(() => {
        fetchPayment()
    }, [paymentId])

    useEffect(() => {
        if (!socket) return

        function handlePaymentsUpdate() {
            fetchPayment()
        }

        socket.on("payments", handlePaymentsUpdate)
        return () => {
            socket.off("payments", handlePaymentsUpdate)
        }
    }, [socket, paymentId])

    async function fetchPayment() {
        const newPayment = await getPayment(paymentId)
        setPayment(newPayment)
        if (!newPayment?.isPaid && newPayment?.paymentRegister?.code) {
            setPixCode(newPayment.paymentRegister.code)
        } else if (newPayment?.isPaid) {
            setPixCode(null)
        }
    }

    async function handleGeneratePix() {
        try {
            setIsGeneratingPix(true)
            const data = await generatePix(paymentId)
            if (data?.codigoPix) {
                setPixCode(data.codigoPix)
            }
        } finally {
            setIsGeneratingPix(false)
        }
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

    function renderManualSection() {
        return (
            <>
                <TableRow>
                    <TableText style={[styles.dataTableText, styles.dataTableTitle, { backgroundColor: COLORS.GREEN }]}>Pagamento:</TableText>
                </TableRow>
                <TableRow style={{ width: "100%" }}>
                    <TableText style={[styles.dataTableSubText, { width: "100%" }]}>Encerrado manualmente</TableText>
                </TableRow>
                <TableRow>
                    <TableText style={[styles.dataTableText, styles.dataTableTitle]}>Observação</TableText>
                </TableRow>
                <TableRow style={{ marginBottom: 5 }}>
                    <TableContent style={{ width: "100%", height: 100 }}>
                        <ScrollView style={{ width: "100%" }}>
                            <Text style={[styles.paymentDescription]} selectable>{payment.observation}</Text>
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
                        <BodyBox title={"DETALHES DE COBRANÇA"} style={{ marginVertical: 10 }}>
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
                                            <>
                                                <TableRow>
                                                    <TableText style={[styles.dataTableText, styles.dataTableTitle, { backgroundColor: COLORS.GREEN }]}>Pagar:</TableText>
                                                </TableRow>
                                                <View style={{ width: "100%", padding: 10, gap: 10 }}>
                                                    {!pixCode ? (
                                                        <ButtonPrimary onPress={handleGeneratePix} disabled={isGeneratingPix}>
                                                            {isGeneratingPix ? "GERANDO PIX..." : "GERAR CÓDIGO PIX"}
                                                        </ButtonPrimary>
                                                    ) : (
                                                        <>
                                                            <Text style={[styles.dataTableSubText, { fontWeight: "700" }]}>Código Pix (aguardando pagamento):</Text>
                                                            <ScrollView style={{ maxHeight: 90, backgroundColor: COLORS.GREY_BACKGROUND, borderRadius: 6, padding: 8 }}>
                                                                <Text style={styles.paymentDescription} selectable>{pixCode}</Text>
                                                            </ScrollView>
                                                        </>
                                                    )}
                                                </View>
                                            </>
                                            :
                                            payment.isPaidManual ?
                                                renderManualSection()
                                                : renderPaidSection()
                                    }
                                </TableComponent>
                            </ScrollView>
                        </BodyBox>
                        : null}
                    {
                        user?.role === ROLES.ADM && payment && !payment?.isPaid ?
                            <>
                                <ManualFinishPaymentModal
                                    visible={isFinishManualModalOpen}
                                    onClose={() => setIsFinishManualModalOpen(false)}
                                    paymentId={payment?.id}
                                    paymentObj={payment}
                                    onSuccess={() => {
                                        router.back()
                                    }}
                                />
                                <BodyBox title={"OPÇÕES"} style={{ height: "30%", marginBottom: 10 }}>
                                    <ScrollView style={{ width: "100%" }} contentContainerStyle={{ alignItems: "center" }}>
                                        {
                                            ADM_OPTIONS.map((option, i) => <OptionCard key={i} option={option} role={ROLES.ADM} />)
                                        }
                                    </ScrollView>
                                </BodyBox>
                            </>
                            : null
                    }
                </View>
                <FooterBack />
            </View>
        </ContainerScreen>
    )
}