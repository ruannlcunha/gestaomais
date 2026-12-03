import * as classRepository from '../../repository/class.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function updateClassService(classId, data) {
    const turma = await classRepository.findTurmaById(classId);

    if(!turma) {
        throw new AppError('Turma não encontrada.', 404);
    }
    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await classRepository.updateTurmaById(keys, values, classId);
    
    return result;
}