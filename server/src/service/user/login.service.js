import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { AppError } from '../../config/errors/AppError.js';
import * as userRepository from '../../repository/user.repository.js';
import { SESSION_TIMEOUT } from '../../constants/index.js';

export async function loginService(data) {
    const usuario = await userRepository.findUsuarioByEmail(data.email);

    if (!usuario || !usuario.senha) {
        throw new AppError('Usuário inexistente ou senha inválida.', 400);
    }

    const senhaValida = await bcrypt.compare(data.password, usuario.senha);
    if (!senhaValida) {
        throw new AppError('Usuário inexistente ou senha inválida.', 400);
    }

    const token = jwt.sign(
        { sub: usuario.id, role: usuario.role },
        process.env.JWT_SECRET,
        { expiresIn: SESSION_TIMEOUT }
    );

    return {
        token,
        userId: usuario.id,
        role: usuario.role
    };
}