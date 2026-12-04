
import * as userRepository from '../../repository/user.repository.js';
import { formatTimeStamp } from '../../utils/format-date.util.js';
import { getYearMonthScore } from '../../utils/get-date.util.js';

export async function getUserPaymentsService(userId) {
    const payments = await userRepository.findAllUsuarioMensalidadeByUsuarioId(userId);

    const paymentsResponse = payments
        .slice()
        .sort((a, b) => getYearMonthScore(b.data_inicio) - getYearMonthScore(a.data_inicio))
        .map((payment) => {
            const { id, turma_nome, data_inicio, data_fim, valor, pago, is_matricula } = payment;
            return {
                id,
                className: turma_nome,
                initialDate: formatTimeStamp(data_inicio),
                dueDate: formatTimeStamp(data_fim),
                value: valor,
                isPaid: pago,
                isRegistration: is_matricula,
            };
        });

    return paymentsResponse;
}