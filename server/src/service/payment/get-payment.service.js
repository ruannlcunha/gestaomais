import { AppError } from '../../config/errors/AppError.js';
import * as paymentRepository from '../../repository/payment.repository.js';
import { formatTimeStamp } from '../../utils/format-date.util.js';

export async function getPaymentService(paymentId) {
    const mensalidade = await paymentRepository.findMensalidadeById(paymentId)

    if (!mensalidade) {
        throw new AppError('Mensalidade não existe.', 400);
    }

    const {id, turma_nome, data_inicio, data_fim, valor, pago, is_matricula, comprovante, data_pagamento} = mensalidade

    return {
        id,
        className: turma_nome,
        initialDate: formatTimeStamp(data_inicio),
        dueDate: formatTimeStamp(data_fim),
        value: valor,
        isPaid: pago,
        isRegistration: is_matricula,
        paymentRegister: pago ? {code: comprovante, date: formatTimeStamp(data_pagamento)} : null
    }
}