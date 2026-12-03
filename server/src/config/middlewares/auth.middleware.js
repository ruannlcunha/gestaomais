import jwt from 'jsonwebtoken';
import { AppError } from '../errors/AppError.js';

export function checkToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(new AppError('Sessão inválida. É necessário fazer login para continuar.', 401));
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET || 'troque-essa-chave-no-env'
        );

        // Disponibiliza os dados do payload para controllers/services seguintes
        req.usuario = {
            id: decoded.sub,
            role: decoded.role,
        };

        return next();
    } catch (error) {
        // Cobre token expirado (TokenExpiredError), malformado ou assinatura inválida
        return next(new AppError('Sessão inválida ou expirada. É necessário fazer login para continuar.', 401));
    }
}