import * as classRepository from '../../repository/class.repository.js';
import * as registrationRepository from '../../repository/registration.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function deleteClassService(classId) {
    const turma = await classRepository.findTurmaById(classId);
    const matriculas = await registrationRepository.findAllMatriculaByTurmaId(classId)

    if (!turma) {
        throw new AppError('Turma não encontrada.', 404);
    }
    const deletedRegistrations = []

    for (let i = 0; i < matriculas.length; i++) {
        const matricula = matriculas[i]
        const response = await registrationRepository.deleteMatriculaById(matricula.id);
        if (response) {
            deletedRegistrations.push(matricula.id)
        }
    }

    const result = await classRepository.deleteClassById(classId);

    return {
        classId: result,
        deletedRegistrations
    };
}