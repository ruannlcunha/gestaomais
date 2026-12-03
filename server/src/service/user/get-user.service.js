import { AppError } from '../../config/errors/AppError.js';
import * as userRepository from '../../repository/user.repository.js';

export async function getUserService(userId) {
    const usuario = await userRepository.findUsuarioById(userId)

    if (!usuario) {
        throw new AppError('Usuário não existe.', 400);
    }

    const { id, nome, cpf, email } = usuario

    return {
        id,
        name: nome,
        cpf,
        email
    }
}