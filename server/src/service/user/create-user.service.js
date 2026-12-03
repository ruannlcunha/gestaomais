import bcrypt from 'bcrypt';
import * as userRepository from '../../repository/user.repository.js';

export async function createUserService(data) {
    const novaSenha = await bcrypt.hash(data.password, 10)
    const usuarioId = await userRepository.insertUsuario(data.name, data.cpf, data.email, novaSenha)

    return usuarioId;
}