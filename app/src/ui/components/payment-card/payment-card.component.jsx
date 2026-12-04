import { Text, TouchableOpacity, View } from "react-native";
import { ImageComponent } from "../image/image.component";
import { COLORS, ICONS } from "../../../constants";
import { styles } from "./payment-card.style";
import { currencyFormatter, formatDate, getMonth, validatesExpiredPayment } from "../../../utils";
import { router } from "expo-router"


export function PaymentCard({ payment }) {
    const isExpired = validatesExpiredPayment(payment)
    const paymentIcon = payment.isPaid ? ICONS.SUCCESS : isExpired ? ICONS.ALERT : ICONS.PENDING
    const formatedDueDate = formatDate(payment.dueDate)
    
    return (
        <TouchableOpacity style={styles.paymentCard} onPress={()=>router.push(`/payments/${payment.id}`)}>
            <View style={[styles.paymentImg]}>
                <ImageComponent data={paymentIcon} style={{width: "80%", height: "80%"}}/>
            </View>
            <View style={styles.paymentDetails}>
                <Text style={styles.paymentName} adjustsFontSizeToFit>{payment.isRegistration && "Matrícula - "}{payment.className}</Text>
                <View style={styles.paymentDateSection}>
                    <Text style={[{fontSize: 20, textAlign: "left", color: COLORS.MID_GREY}]} adjustsFontSizeToFit>{getMonth(payment.initialDate)}</Text>
                    <Text style={[{fontSize: 20, textAlign: "right"}, {color: isExpired ? COLORS.PURE_RED : COLORS.MID_GREY}]} adjustsFontSizeToFit>V: {formatedDueDate}</Text>
                </View>
                <Text style={[styles.paymentValue, {color: isExpired ? COLORS.PURE_RED : COLORS.GREEN}]} adjustsFontSizeToFit>
                    R${currencyFormatter.format(payment.value)}
                </Text>
            </View>
        </TouchableOpacity>
    )

}