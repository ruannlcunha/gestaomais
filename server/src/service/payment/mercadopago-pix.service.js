import crypto from "crypto";
import { AppError } from "../../config/errors/AppError.js";
import * as paymentRepository from "../../repository/payment.repository.js";
import { payService } from "./pay.service.js";

const MP_API_BASE = "https://api.mercadopago.com";

function getAccessToken() {
    const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
    if (!token) {
        throw new AppError("MERCADOPAGO_ACCESS_TOKEN não configurado no servidor.", 500);
    }
    return token;
}

export async function generatePixForPayment(paymentId, payerEmail = "pagador@gestaomais.com.br") {
    const payment = await paymentRepository.findMensalidadeById(paymentId);

    if (!payment) {
        throw new AppError("Mensalidade não existe.", 400);
    }

    if (payment.pago) {
        throw new AppError("Mensalidade já está paga.", 400);
    }

    if (payment.pagamento_id) {
        const existingReceipt = await paymentRepository.findPagamentoById(payment.pagamento_id);
        if (existingReceipt?.comprovante) {
            let codigoPix = existingReceipt.comprovante;
            try {
                const parsed = JSON.parse(existingReceipt.comprovante);
                codigoPix = parsed?.qrCode || codigoPix;
            } catch {
                // mantém string direta se não for JSON
            }

            return {
                paymentId: payment.id,
                pagamentoId: existingReceipt.id,
                codigoPix,
                valor: payment.valor,
            };
        }
    }

    const idempotencyKey = crypto.randomUUID();
    const response = await fetch(`${MP_API_BASE}/v1/payments`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getAccessToken()}`,
            "X-Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify({
            transaction_amount: Number(payment.valor),
            description: `Mensalidade #${payment.id} - ${payment.turma_nome || "Turma"}`,
            payment_method_id: "pix",
            external_reference: String(payment.id),
            payer: {
                email: payerEmail,
            },
        }),
    });

    const mpData = await response.json();

    if (!response.ok) {
        throw new AppError(
            mpData?.message || "Falha ao gerar cobrança Pix no Mercado Pago.",
            response.status || 502
        );
    }

    const txData = mpData?.point_of_interaction?.transaction_data || {};
    const codigoPix = txData.qr_code;

    if (!codigoPix) {
        throw new AppError("Mercado Pago não retornou o código Pix Copia e Cola.", 502);
    }

    const receiptPayload = JSON.stringify({
        mpPaymentId: String(mpData.id),
        qrCode: codigoPix,
    });

    const receiptId = await paymentRepository.insertPixPagamento(payment.id, receiptPayload);
    await paymentRepository.linkPagamentoToMensalidade(receiptId, payment.id);

    return {
        paymentId: payment.id,
        pagamentoId: receiptId,
        mpPaymentId: String(mpData.id),
        codigoPix,
        qrCodeBase64: txData.qr_code_base64 || null,
        valor: payment.valor,
    };
}

export async function fetchMercadoPagoPayment(mpPaymentId) {
    const response = await fetch(`${MP_API_BASE}/v1/payments/${mpPaymentId}`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${getAccessToken()}`,
        },
    });

    if (!response.ok) {
        throw new AppError("Não foi possível consultar o pagamento no Mercado Pago.", response.status || 502);
    }

    return await response.json();
}

export async function processMercadoPagoWebhook(body) {
    const topic = body?.type || body?.topic;
    const mpPaymentId = body?.data?.id || (topic === "payment" ? body?.id : null);

    if (!mpPaymentId || (topic && topic !== "payment")) {
        return { ignored: true, paid: false };
    }

    const mpPayment = await fetchMercadoPagoPayment(mpPaymentId);

    if (mpPayment.status !== "approved") {
        return { ignored: true, paid: false, status: mpPayment.status };
    }

    const paymentId = Number(mpPayment.external_reference);
    if (!paymentId) {
        throw new AppError("Pagamento aprovado no Mercado Pago sem external_reference válido.", 400);
    }

    const payment = await paymentRepository.findMensalidadeById(paymentId);
    if (!payment) {
        throw new AppError("Mensalidade vinculada ao pagamento não encontrada.", 404);
    }

    if (payment.pago) {
        return { alreadyPaid: true, paid: false, paymentId };
    }

    const receiptCode = `MP-PIX-${mpPayment.id}`;
    const result = await payService(paymentId, receiptCode);

    return {
        paid: true,
        paymentId,
        receiptCode,
        result,
    };
}