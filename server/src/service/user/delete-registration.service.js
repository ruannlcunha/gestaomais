import * as userRepository from '../../repository/user.repository.js';
import * as classRepository from '../../repository/class.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function deleteRegistrationService(userId, classId) {
    const usuario = await userRepository.findUsuarioById(userId);
    const turma = await classRepository.findTurmaById(classId);

    if (!usuario) {
        throw new AppError('Usuário não encontrado.', 404);
    }
    if (!turma) {
        throw new AppError('Turma não encontrada.', 404);
    }

    const result = await userRepository.deleteRegistrationByUsuarioAndTurma(userId, classId);

    return result
}