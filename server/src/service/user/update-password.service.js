import * as userRepository from '../../repository/user.repository.js';
import bcrypt from 'bcrypt';
import { AppError } from "../../config/errors/AppError.js"

export async function updatePasswordService(userId, data) {
    const user = await userRepository.findUsuarioById(userId);

    if (!user) {
        throw new AppError('Usuário não encontrado.', 404);
    }

    const validePassword = await bcrypt.compare(data.actualPassword, user.senha);
    if (!validePassword) {
        throw new AppError('Senha não corresponde à atual.', 400);
    }

    const newPassword = await bcrypt.hash(data.newPassword, 10)
    const result = await userRepository.updateUsuarioSenhaById(newPassword, userId);

    return result;
}