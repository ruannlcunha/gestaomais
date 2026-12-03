import * as userRepository from '../../repository/user.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function updateUserService(userId, data) {
    const usuario = await userRepository.findUsuarioById(userId);

    if(!usuario) {
        throw new AppError('Usuário não encontrado.', 404);
    }
    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.some(value=>value === 'senha' || value === 'role' || value === 'id')) {
        throw new AppError('Um parâmetro inválido foi enviado.', 400);
    }
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await userRepository.updateUsuarioById(keys, values, userId);
    
    return result;
}