import { created, ok } from '../config/http/response.js';
import { getPaymentService } from '../service/payment/get-payment.service.js';

export async function getPayment(req, res) {
    const { paymentId } = req.params;
    const result = await getPaymentService(paymentId);
    return ok(res, result);
}
