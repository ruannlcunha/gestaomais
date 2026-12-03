import { AppError } from '../../config/errors/AppError.js';
import * as classRepository from '../../repository/class.repository.js';

export async function getClassService(classId) {
    const turma = await classRepository.findTurmaById(classId)

    if (!turma) {
        throw new AppError('Turma não existe.', 400);
    }

    const { id, nome, descricao, color, dia_cobranca, dia_vencimento, mensalidade_valor, matricula_valor } = turma

    return {
        id,
        name: nome,
        description: descricao,
        color: color,
        paymentDay: dia_cobranca,
        dueDay: dia_vencimento,
        paymentValue: mensalidade_valor,
        registrationValue: matricula_valor,
    }
}