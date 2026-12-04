import { AppError } from '../../config/errors/AppError.js';
import * as paymentRepository from '../../repository/payment.repository.js';

export async function payService(paymentId, receiptCode = null) {
    const payment = await paymentRepository.findMensalidadeById(paymentId);

    if (!payment) {
        throw new AppError('Mensalidade não existe.', 400);
    }

    if (payment.pago) {
        return { alreadyPaid: true, payment };
    }

    let receiptId = payment.pagamento_id;

    if (receiptId) {
        await paymentRepository.confirmPagamento(receiptId, receiptCode);
    } else {
        receiptId = await paymentRepository.insertPagamento(
            paymentId,
            receiptCode || 'Código do comprovante'
        );
    }

    const result = await paymentRepository.updateMensalidadePago(receiptId, paymentId);
    return result;
}