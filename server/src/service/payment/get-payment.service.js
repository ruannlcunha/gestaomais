import { AppError } from '../../config/errors/AppError.js';
import * as paymentRepository from '../../repository/payment.repository.js';
import { formatTimeStamp } from '../../utils/format-date.util.js';

function extractPendingPixCode(comprovante) {
    if (!comprovante) return null;
    try {
        const parsed = JSON.parse(comprovante);
        return parsed?.qrCode || comprovante;
    } catch {
        return comprovante;
    }
}

export async function getPaymentService(paymentId) {
    const mensalidade = await paymentRepository.findMensalidadeById(paymentId);

    if (!mensalidade) {
        throw new AppError('Mensalidade não existe.', 400);
    }

    const {
        id,
        turma_nome,
        data_inicio,
        data_fim,
        valor,
        pago,
        is_matricula,
        comprovante,
        data_pagamento,
        observacao,
        pago_manual,
    } = mensalidade;

    const paymentRegister = pago
        ? {
              code: comprovante,
              date: data_pagamento ? formatTimeStamp(data_pagamento) : null,
          }
        : comprovante
          ? {
                code: extractPendingPixCode(comprovante),
                date: null,
            }
          : null;

    return {
        id,
        className: turma_nome,
        initialDate: formatTimeStamp(data_inicio),
        dueDate: formatTimeStamp(data_fim),
        value: valor,
        isPaid: pago,
        isRegistration: is_matricula,
        paymentRegister,
        observation: observacao,
        isPaidManual: pago_manual,
    };
}