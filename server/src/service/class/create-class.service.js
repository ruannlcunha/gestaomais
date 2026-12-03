import * as classRepository from '../../repository/class.repository.js';

export async function createClassService(data) {
    const classId = await classRepository.insertTurma(data.name, data.description, data.color, data.paymentDay, data.dueDay, data.paymentValue, data.registrationValue)

    return classId;
}