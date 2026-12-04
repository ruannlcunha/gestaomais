import { ok } from '../config/http/response.js';
import { getIO } from '../config/socket/socket.config.js';
import { getPaymentService } from '../service/payment/get-payment.service.js';
import { payManualService } from '../service/payment/pay-manual.service.js';
import { payService } from '../service/payment/pay.service.js';
import { generatePixForPayment, processMercadoPagoWebhook } from '../service/payment/mercadopago-pix.service.js';

export async function getPayment(req, res) {
    const { paymentId } = req.params;
    const result = await getPaymentService(paymentId);
    return ok(res, result);
}

export async function generatePix(req, res) {
    const { paymentId } = req.params;
    const payerEmail = req.user?.email || req.body?.email;
    const result = await generatePixForPayment(paymentId, payerEmail);
    return ok(res, result);
}

export async function mercadopagoWebhook(req, res) {
    const result = await processMercadoPagoWebhook(req.body);
    if (result?.paid) {
        getIO().emit("payments");
    }
    return ok(res, result);
}

export async function pay(req, res) {
    const { paymentId } = req.params;
    const result = await payService(paymentId, req.body?.receiptCode);
    getIO().emit("payments");

    return ok(res, result);
}

export async function payManual(req, res) {
    const { paymentId } = req.params;
    const result = await payManualService(paymentId, req.body);
    getIO().emit("payments");

    return ok(res, result);
}