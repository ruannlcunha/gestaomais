import * as userRepository from '../../repository/user.repository.js';
import * as classRepository from '../../repository/class.repository.js';
import * as paymentRepository from '../../repository/payment.repository.js';
import { AppError } from '../../config/errors/AppError.js';

export async function insertRegistrationService(userId, classId, data) {
    const usuario = await userRepository.findUsuarioById(userId);
    const turma = await classRepository.findTurmaById(classId);
    const matricula = await userRepository.findMatriculaByUsuarioAndTurma(userId, classId)
    console.log(matricula)

    if (!usuario) {
        throw new AppError('Usuário não encontrado.', 404);
    }
    if (!turma) {
        throw new AppError('Turma não encontrada.', 404);
    }
    if (matricula) {
        throw new AppError('Esse usuário já está matriculado nessa turma.', 404);
    }

    const registrationId = await userRepository.insertMatricula(userId, classId)
    
    let generatedPaymentId = null
    if (data.generatePayment) {
        generatedPaymentId = await paymentRepository.insertMensalidadeMatricula(registrationId, turma.matricula_valor)
    }

    return {
        registrationId,
        generatedPaymentId
    };
}