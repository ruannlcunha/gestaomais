import { AppError } from '../../config/errors/AppError.js';
import * as paymentRepository from '../../repository/payment.repository.js';

export async function payManualService(paymentId, data) {
    const payment = await paymentRepository.findMensalidadeById(paymentId)

    if (!payment) {
        throw new AppError('Mensalidade não existe.', 400);
    }

    const result = await paymentRepository.updateMensalidadePagoManual(data.observation, paymentId)

    return result;
}