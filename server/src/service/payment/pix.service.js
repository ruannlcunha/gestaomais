import { AppError } from '../../config/errors/AppError.js';
import * as paymentRepository from '../../repository/payment.repository.js';
import { payService } from './pay.service.js';

function formatEmvField(id, value) {
    const str = String(value);
    return `${id}${String(str.length).padStart(2, '0')}${str}`;
}

function crc16Ccitt(payload) {
    let crc = 0xffff;
    for (let i = 0; i < payload.length; i++) {
        crc ^= payload.charCodeAt(i) << 8;
        for (let bit = 0; bit < 8; bit++) {
            if ((crc & 0x8000) !== 0) {
                crc = ((crc << 1) ^ 0x1021) & 0xffff;
            } else {
                crc = (crc << 1) & 0xffff;
            }
        }
    }
    return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function buildPixCopiaECola({ paymentId, amount, merchantName = 'GESTAOMAIS', city = 'ESTEIO' }) {
    const txid = `MENS${paymentId}`;
    const gui = formatEmvField('00', 'br.gov.bcb.pix');
    const key = formatEmvField('01', process.env.PIX_KEY);
    const merchantAccountInfo = formatEmvField('26', `${gui}${key}`);
    const additionalDataField = formatEmvField('05', txid);

    const partialPayload =
        formatEmvField('00', '01') +
        merchantAccountInfo +
        formatEmvField('52', '0000') +
        formatEmvField('53', '986') +
        formatEmvField('54', Number(amount).toFixed(2)) +
        formatEmvField('58', 'BR') +
        formatEmvField('59', merchantName.slice(0, 25)) +
        formatEmvField('60', city.slice(0, 15)) +
        formatEmvField('62', additionalDataField) +
        '6304';

    return `${partialPayload}${crc16Ccitt(partialPayload)}`;
}

export async function generatePixForPayment(paymentId) {
    const payment = await paymentRepository.findMensalidadeById(paymentId);

    if (!payment) {
        throw new AppError('Mensalidade não existe.', 400);
    }

    if (payment.pago) {
        throw new AppError('Mensalidade já está paga.', 400);
    }

    if (payment.pagamento_id) {
        const existingReceipt = await paymentRepository.findPagamentoById(payment.pagamento_id);
        if (existingReceipt?.comprovante) {
            return {
                paymentId: payment.id,
                pagamentoId: existingReceipt.id,
                codigoPix: existingReceipt.comprovante,
                valor: payment.valor,
            };
        }
    }

    const codigoPix = buildPixCopiaECola({
        paymentId: payment.id,
        amount: payment.valor,
    });

    const receiptId = await paymentRepository.insertPixPagamento(payment.id, codigoPix);
    await paymentRepository.linkPagamentoToMensalidade(receiptId, payment.id);

    return {
        paymentId: payment.id,
        pagamentoId: receiptId,
        codigoPix,
        valor: payment.valor,
    };
}

export async function handlePixPaidNotification(
    paymentId,
    receiptCode = null,
    baseUrl = process.env.API_BASE_URL || 'http://localhost:3000',
    authToken = ''
) {
    const payment = await paymentRepository.findMensalidadeById(paymentId);

    if (!payment) {
        throw new AppError('Mensalidade não existe.', 404);
    }

    const response = await fetch(`${baseUrl}/payments/${paymentId}/pay`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...(authToken ? { Authorization: authToken } : {}),
        },
        body: JSON.stringify({
            receiptCode,
        }),
    });

    if (!response.ok) {
        return await payService(paymentId, receiptCode);
    }

    return await response.json();
}